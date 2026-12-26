#!/usr/bin/env python3
"""Optional simulation lab for homogeneous Poisson processes.

The implementation is independently written for Limitless. Its inter-arrival
simulation approach was informed by the MIT-licensed source listed in
EXTERNAL_SOURCE_ATTRIBUTIONS.md.
"""

from __future__ import annotations

import math
from collections.abc import Sequence

import numpy as np
from numpy.typing import NDArray

FloatArray = NDArray[np.float64]
IntArray = NDArray[np.int64]


def _validate(rate: float, horizon: float, n_paths: int) -> None:
    if not math.isfinite(rate) or rate <= 0:
        raise ValueError("rate must be finite and strictly positive")
    if not math.isfinite(horizon) or horizon < 0:
        raise ValueError("horizon must be finite and non-negative")
    if not isinstance(n_paths, int) or n_paths < 1:
        raise ValueError("n_paths must be a positive integer")


def simulate_arrivals(
    rate: float,
    horizon: float,
    n_paths: int,
    rng: np.random.Generator,
) -> tuple[FloatArray, ...]:
    """Simulate event times up to horizon using exponential inter-arrivals."""
    _validate(rate, horizon, n_paths)
    paths: list[FloatArray] = []
    for _ in range(n_paths):
        time = 0.0
        events: list[float] = []
        while True:
            time += float(rng.exponential(scale=1.0 / rate))
            if time > horizon:
                break
            events.append(time)
        paths.append(np.asarray(events, dtype=np.float64))
    return tuple(paths)


def simulate_first_k_arrivals(
    rate: float,
    n_paths: int,
    k: int,
    rng: np.random.Generator,
) -> FloatArray:
    """Return the first k event times for each of n_paths independent paths."""
    if not math.isfinite(rate) or rate <= 0:
        raise ValueError("rate must be finite and strictly positive")
    if not isinstance(n_paths, int) or n_paths < 1:
        raise ValueError("n_paths must be a positive integer")
    if not isinstance(k, int) or k < 1:
        raise ValueError("k must be a positive integer")
    gaps = rng.exponential(scale=1.0 / rate, size=(n_paths, k))
    return np.cumsum(gaps, axis=1, dtype=np.float64)


def counts_from_paths(paths: Sequence[FloatArray]) -> IntArray:
    """Count the events on each simulated path."""
    return np.fromiter((len(path) for path in paths), dtype=np.int64, count=len(paths))


def simulate_counts_direct(
    rate: float,
    horizon: float,
    n_paths: int,
    rng: np.random.Generator,
) -> IntArray:
    """Sample N(horizon) directly from its Poisson distribution."""
    _validate(rate, horizon, n_paths)
    return rng.poisson(lam=rate * horizon, size=n_paths).astype(np.int64)


def thin_paths(
    paths: Sequence[FloatArray],
    keep_probability: float,
    rng: np.random.Generator,
) -> tuple[tuple[FloatArray, ...], tuple[FloatArray, ...]]:
    """Split each path into independently retained and discarded events."""
    if not math.isfinite(keep_probability) or not 0 <= keep_probability <= 1:
        raise ValueError("keep_probability must lie in [0, 1]")
    kept: list[FloatArray] = []
    discarded: list[FloatArray] = []
    for path in paths:
        mask = rng.random(len(path)) < keep_probability
        kept.append(np.asarray(path[mask], dtype=np.float64))
        discarded.append(np.asarray(path[~mask], dtype=np.float64))
    return tuple(kept), tuple(discarded)


def superpose_paths(*processes: Sequence[FloatArray]) -> tuple[FloatArray, ...]:
    """Merge independent path collections by path index and sort event times."""
    if not processes:
        return tuple()
    n_paths = len(processes[0])
    if any(len(process) != n_paths for process in processes):
        raise ValueError("all process collections must have the same path count")
    merged = []
    for i in range(n_paths):
        combined = np.concatenate([process[i] for process in processes])
        merged.append(np.sort(combined).astype(np.float64, copy=False))
    return tuple(merged)


def conditional_arrivals_given_count(
    horizon: float,
    count: int,
    n_paths: int,
    rng: np.random.Generator,
) -> FloatArray:
    """Sample ordered arrival times conditional on exactly count events."""
    if not math.isfinite(horizon) or horizon <= 0:
        raise ValueError("horizon must be finite and strictly positive")
    if not isinstance(count, int) or count < 1:
        raise ValueError("count must be a positive integer")
    if not isinstance(n_paths, int) or n_paths < 1:
        raise ValueError("n_paths must be a positive integer")
    uniforms = rng.uniform(0.0, horizon, size=(n_paths, count))
    return np.sort(uniforms, axis=1)


def _within_sigma(observed: float, expected: float, standard_error: float, sigma: float = 6.0) -> None:
    if abs(observed - expected) > sigma * standard_error:
        raise AssertionError(
            f"observed {observed:.6f}, expected {expected:.6f}, "
            f"tolerance {sigma * standard_error:.6f}"
        )


def run_demo(seed: int = 20261225, n_paths: int = 30_000) -> None:
    """Run reproducible numerical checks of core Poisson-process properties."""
    rng = np.random.default_rng(seed)
    rate, horizon = 2.0, 3.0
    mean_count = rate * horizon

    paths = simulate_arrivals(rate, horizon, n_paths, rng)
    counts = counts_from_paths(paths)
    _within_sigma(
        float(counts.mean()),
        mean_count,
        math.sqrt(mean_count / n_paths),
    )
    _within_sigma(
        float(counts.var(ddof=1)),
        mean_count,
        mean_count * math.sqrt(2.0 / (n_paths - 1)),
    )

    first = simulate_first_k_arrivals(rate, n_paths, 1, rng)[:, 0]
    _within_sigma(float(first.mean()), 1.0 / rate, 1.0 / (rate * math.sqrt(n_paths)))

    kept, discarded = thin_paths(paths, 0.3, rng)
    kept_counts = counts_from_paths(kept)
    _within_sigma(float(kept_counts.mean()), 0.3 * mean_count,
                  math.sqrt(0.3 * mean_count / n_paths))
    _within_sigma(float(counts_from_paths(discarded).mean()), 0.7 * mean_count,
                  math.sqrt(0.7 * mean_count / n_paths))

    second = simulate_arrivals(3.0, horizon, n_paths, rng)
    merged = superpose_paths(paths, second)
    merged_counts = counts_from_paths(merged)
    _within_sigma(float(merged_counts.mean()), 5.0 * horizon,
                  math.sqrt(5.0 * horizon / n_paths))

    conditional = conditional_arrivals_given_count(horizon, 3, n_paths, rng)
    first_mean = float(conditional[:, 0].mean())
    last_mean = float(conditional[:, -1].mean())
    _within_sigma(first_mean, horizon / 4.0,
                  math.sqrt(3.0 * horizon**2 / (4.0**2 * 5.0 * n_paths)))
    _within_sigma(last_mean, 3.0 * horizon / 4.0,
                  math.sqrt(3.0 * horizon**2 / (4.0**2 * 5.0 * n_paths)))

    print(f"Poisson count mean/variance: {counts.mean():.3f} / {counts.var(ddof=1):.3f} (target {mean_count:.1f})")
    print(f"First arrival mean: {first.mean():.4f} (target {1.0 / rate:.4f})")
    print(f"Thinned count mean: {kept_counts.mean():.3f} (target {0.3 * mean_count:.1f})")
    print(f"Superposed count mean: {merged_counts.mean():.3f} (target {5.0 * horizon:.1f})")
    print(f"Conditional first/last arrival means: {first_mean:.3f} / {last_mean:.3f}")


if __name__ == "__main__":
    run_demo()
