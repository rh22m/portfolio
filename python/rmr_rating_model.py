"""
RMR (Rally-Duration-Based Matchmaking & Rating) Core Model
Author: 5dplata (Sangyun Lim)
Description:
    Computes rally-weighted skill rating adjustments for recreational and competitive
    badminton matches by incorporating rally duration and stroke tempo alongside
    match outcome expectations.
"""

from __future__ import annotations
import numpy as np
import pandas as pd


def expected_win_probability(player_rmr: float, opponent_rmr: float, scale: float = 400.0) -> float:
    """Calculate logistic expected win probability between two players."""
    return 1.0 / (1.0 + 10.0 ** ((opponent_rmr - player_rmr) / scale))


def compute_rally_intensity_weight(
    rally_duration_sec: float,
    stroke_count: int,
    baseline_duration: float = 25.0,
    min_weight: float = 0.70,
    max_weight: float = 1.85,
) -> float:
    """
    Compute rally intensity multiplier based on rally duration and shot tempo.
    Longer rallies with higher stroke frequency carry stronger skill differentiation.
    """
    if rally_duration_sec <= 0:
        return min_weight
    tempo = stroke_count / rally_duration_sec
    raw_weight = 0.75 + (rally_duration_sec / baseline_duration) * 0.55 + (tempo - 1.0) * 0.20
    return float(np.clip(raw_weight, min_weight, max_weight))


def update_rmr_single_rally(
    player_rmr: float,
    opponent_rmr: float,
    rally_won: int,
    rally_duration_sec: float,
    stroke_count: int,
    k_factor: float = 24.0,
) -> tuple[float, float, float]:
    """
    Update a player's RMR score after a single rally.

    Returns:
        (rally_weight, delta_rmr, updated_rmr)
    """
    exp_prob = expected_win_probability(player_rmr, opponent_rmr)
    weight = compute_rally_intensity_weight(rally_duration_sec, stroke_count)
    delta = round(k_factor * weight * (float(rally_won) - exp_prob), 2)
    updated = round(player_rmr + delta, 2)
    return round(weight, 3), delta, updated


def evaluate_rally_dataframe(df: pd.DataFrame, k_factor: float = 24.0) -> pd.DataFrame:
    """Apply RMR calculation across a rally dataset and append analytical columns."""
    result = df.copy()
    weights = []
    recomputed_deltas = []

    for _, row in result.iterrows():
        w, d, _ = update_rmr_single_rally(
            player_rmr=float(row["pre_rmr"]),
            opponent_rmr=float(row["pre_rmr"]),
            rally_won=int(row["rally_won"]),
            rally_duration_sec=float(row["rally_duration_sec"]),
            stroke_count=int(row["stroke_count"]),
            k_factor=k_factor,
        )
        weights.append(w)
        recomputed_deltas.append(d)

    result["rally_intensity_weight"] = weights
    result["stroke_tempo_hz"] = (result["stroke_count"] / result["rally_duration_sec"]).round(3)
    result["symmetric_delta_rmr"] = recomputed_deltas
    return result


if __name__ == "__main__":
    sample_path = "../data/reco_rally_sample.csv"
    df_sample = pd.read_csv(sample_path)
    evaluated = evaluate_rally_dataframe(df_sample)
    summary = (
        evaluated.groupby("skill_tier", as_index=False)
        .agg(
            rallies=("rally_id", "count"),
            avg_duration_sec=("rally_duration_sec", "mean"),
            avg_tempo_hz=("stroke_tempo_hz", "mean"),
            avg_intensity_weight=("rally_intensity_weight", "mean"),
            mean_post_rmr=("post_rmr", "mean"),
        )
        .round(2)
    )
    print("=== RECO RMR Tier Summary ===")
    print(summary.to_string(index=False))
