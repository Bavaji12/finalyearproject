# ML Pipeline

1. Dataset inspection and class/label verification.
2. Missing-value, duplicate, and leakage auditing.
3. 80/10/10 split where related packets do not leak across subsets.
4. Feature scaling and label encoding with saved preprocessing configuration.
5. 128-64-6 ReLU/Softmax MLP with Adam, early stopping, and checkpointing.
6. Optional binary baseline and comparative Random Forest/XGBoost evaluation.
7. Novelty detection, confidence calibration, abstention, and explainability.
8. Controlled payload-only robustness tests; packet identity/header/command fields remain unchanged.

No performance claims or synthetic metrics are included because no validated dataset or trained model is present.
