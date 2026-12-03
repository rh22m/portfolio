"""
MediaPipe 3D Pose Kinematic Injury Prevention Evaluator
Author: 5dplata (Sangyun Lim)
Description:
    Calculates 3D joint angles from MediaPipe Pose landmarks and evaluates
    badminton-specific biomechanical injury risk (shoulder impingement, knee valgus,
    and elbow hyperextension).
"""

from __future__ import annotations
import numpy as np
import pandas as pd


THRESHOLDS = {
    "shoulder_abduction_warn": 165.0,
    "knee_valgus_warn": 15.0,
    "elbow_extension_warn": 174.0,
}


def calculate_joint_angle_3d(
    point_a: tuple[float, float, float],
    point_b: tuple[float, float, float],
    point_c: tuple[float, float, float],
) -> float:
    """
    Calculate the 3D angle (in degrees) at vertex point_b formed by segments BA and BC.
    """
    a = np.asarray(point_a, dtype=float)
    b = np.asarray(point_b, dtype=float)
    c = np.asarray(point_c, dtype=float)

    ba = a - b
    bc = c - b

    norm_ba = np.linalg.norm(ba)
    norm_bc = np.linalg.norm(bc)
    if norm_ba == 0.0 or norm_bc == 0.0:
        return 0.0

    cosine_angle = np.clip(np.dot(ba, bc) / (norm_ba * norm_bc), -1.0, 1.0)
    return round(float(np.degrees(np.arccos(cosine_angle))), 2)


def score_biomechanical_risk(
    shoulder_abduction_deg: float,
    elbow_extension_deg: float,
    knee_valgus_deg: float,
    landing_impact_index: float,
) -> dict[str, object]:
    """
    Compute composite injury risk score (0-100), risk level, and triggered alerts.
    """
    alerts = []
    if shoulder_abduction_deg >= THRESHOLDS["shoulder_abduction_warn"]:
        alerts.append("Shoulder Impingement Risk (>165 deg)")
    if knee_valgus_deg >= THRESHOLDS["knee_valgus_warn"]:
        alerts.append("Knee Valgus Stress (>15 deg)")
    if elbow_extension_deg >= THRESHOLDS["elbow_extension_warn"]:
        alerts.append("Elbow Hyperextension (>174 deg)")

    raw_score = (
        max(0.0, (shoulder_abduction_deg - 150.0) * 1.45)
        + max(0.0, (knee_valgus_deg - 10.0) * 2.65)
        + max(0.0, (elbow_extension_deg - 168.0) * 1.80)
        + landing_impact_index * 0.28
    )
    score = round(float(np.clip(raw_score, 12.0, 96.0)), 1)

    if score >= 65.0:
        level = "HIGH"
    elif score >= 42.0:
        level = "MODERATE"
    else:
        level = "LOW"

    return {
        "injury_risk_score": score,
        "risk_level": level,
        "alerts": alerts if alerts else ["Optimal Kinematic Alignment"],
    }


def evaluate_pose_dataframe(df: pd.DataFrame) -> pd.DataFrame:
    """Batch-evaluate kinematic trials and attach alert flags."""
    result = df.copy()
    alert_summaries = []

    for _, row in result.iterrows():
        res = score_biomechanical_risk(
            shoulder_abduction_deg=float(row["shoulder_abduction_deg"]),
            elbow_extension_deg=float(row["elbow_extension_deg"]),
            knee_valgus_deg=float(row["knee_valgus_deg"]),
            landing_impact_index=float(row["landing_impact_index"]),
        )
        alert_summaries.append("; ".join(res["alerts"]))

    result["alert_summary"] = alert_summaries
    return result


if __name__ == "__main__":
    sample_path = "../data/pose_kinematics_sample.csv"
    df_pose = pd.read_csv(sample_path)
    evaluated = evaluate_pose_dataframe(df_pose)
    summary = (
        evaluated.groupby("stroke_type", as_index=False)
        .agg(
            trials=("trial_id", "count"),
            mean_shoulder_deg=("shoulder_abduction_deg", "mean"),
            mean_knee_valgus_deg=("knee_valgus_deg", "mean"),
            mean_risk_score=("injury_risk_score", "mean"),
            high_risk_count=("risk_level", lambda s: int((s == "HIGH").sum())),
        )
        .round(2)
    )
    print("=== MediaPipe 3D Pose Kinematic Summary ===")
    print(summary.to_string(index=False))
