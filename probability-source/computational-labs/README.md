# Optional Probability computational labs

These standalone Python labs complement the canonical Probability lessons. They are optional and are not required to build or run the Limitless web app.

## Poisson process simulation

Requires Python 3.10+ and NumPy.

```bash
python -m pip install -r probability-source/computational-labs/requirements.txt
python probability-source/computational-labs/poisson_process_lab.py
```

The script simulates exponential inter-arrival times and checks the Poisson count law, thinning, superposition, and the conditional-uniformity property of arrival times. A fixed seed makes the demonstration reproducible.
