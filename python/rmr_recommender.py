"""
RECO — RMR Skill Rating & Personalized Racket Spec Recommender
Author: Lim Sang-yun (5dplata / GitHub: rh22m)
"""

from dataclasses import dataclass
from typing import Dict, List


@dataclass
class MatchLog:
    player_score: int
    opponent_score: int
    avg_rally_sec: float
    swing_speed_index: float   # 0.0 ~ 1.0 (MediaPipe wrist/elbow angular velocity)
    footwork_stability: float  # 0.0 ~ 1.0 (MediaPipe hip-ankle balance score)


def calculate_rmr_delta(log: MatchLog, current_rmr: int = 1000) -> int:
    """Calculate RMR point change incorporating rally duration and score margin."""
    won = log.player_score > log.opponent_score
    margin_ratio = (log.player_score - log.opponent_score) / max(log.player_score, log.opponent_score, 1)
    rally_factor = min(max(log.avg_rally_sec / 8.5, 0.75), 1.35)

    base = 22 if won else -16
    delta = round((base + margin_ratio * 10) * rally_factor)
    return max(current_rmr + delta, 100)


def recommend_racket_spec(rmr: int, log: MatchLog) -> Dict[str, str]:
    """Map RMR tier and MediaPipe kinematic metrics to optimal racket specifications."""
    if rmr < 1050 or log.swing_speed_index < 0.45:
        return {
            "tier": "Bronze / Silver Entry",
            "weight": "4U (80–84g) · Head-Light",
            "shaft": "Flexible",
            "tension": "23–24 lbs",
            "focus": "스윙 스윗스팟 확보 및 손목 부담 완화",
        }
    if rmr < 1250 or log.swing_speed_index < 0.72:
        return {
            "tier": "Gold All-Round",
            "weight": "4U (82–84g) · Even-Balance",
            "shaft": "Medium",
            "tension": "25–26 lbs",
            "focus": "드라이브 반응성과 클리어 비거리 균형",
        }
    return {
        "tier": "Platinum / Diamond Attack",
        "weight": "3U / 4U · Head-Heavy",
        "shaft": "Stiff",
        "tension": "27–28 lbs",
        "focus": "고속 스매시 타구 에너지 전달 극대화",
    }


if __name__ == "__main__":
    sample_log = MatchLog(
        player_score=21,
        opponent_score=16,
        avg_rally_sec=9.4,
        swing_speed_index=0.68,
        footwork_stability=0.81,
    )
    updated_rmr = calculate_rmr_delta(sample_log, current_rmr=1000)
    spec = recommend_racket_spec(updated_rmr, sample_log)
    print(f"Updated RMR: {updated_rmr} -> {spec}")
