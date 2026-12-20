---
id: technology/data-and-science/ml-training-and-feature-stores
pillar: technology
subdomain: data-and-science
tags: [machine-learning, feature-store, data-leakage, training, validation]
file_types: ["*.py", "*.ipynb", "*.sql", "*.yaml", "*.yml"]
---
# Domain Playbook: ML Training and Feature Stores

*Covers: Temporal/target leakage checks, point-in-time feature joins, dataset splits, class imbalance, and train-serve parity.*

## Map
- **Problem Framing & Baseline**: Verify target definition, prediction timestamp (`T0`), decision latency, and naive heuristic baseline before training.
- **Temporal & Entity Splits**: Map train/val/test split boundaries by time and entity ID (user/account/device) to block leakage.
- **Point-in-Time Feature Joins**: Trace offline backfill queries vs online serving lookups (`event_ts <= T0 - feature_delay`).
- **Preprocessing & Fit Scope**: Confirm scalers, encoders, imputers, and oversamplers (SMOTE) are fit strictly on train folds inside CV.
- **Artifact & Line-of-Sight Registry**: Verify model weights, feature schema versions, and calibration curves are atomically coupled.

## Simulate
- **Leakage Canary Probe**: Compute single-feature AUC/correlation on train vs out-of-time test; flag any feature with AUC > 0.90 or sudden drop > 0.15 in prod.
- **Point-in-Time Replay Parity**: Sample 1,000 online prediction logs and recompute offline features at exact logged `T0`; require >= 99.9% exact float/category match (max rel diff < 1e-5).
- **Naive Baseline Gate**: Compute majority-class, last-value persistence, and simple logistic regression metrics; require candidate model to beat baseline by >= 2% absolute or meaningful cost delta.
- **Memory & Throughput Sizing**: Calculate `(batch_size * seq_or_feature_dim * dtype_bytes * 4_for_grads_opt) < 0.85 * GPU_VRAM`; verify checkpoint interval <= 15 min on spot/preemptible nodes.
- **Slice Calibration Check**: Evaluate ECE / Brier score and recall across top 5 minority segments (not just aggregate AUC).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Target/future leakage | Feature updated post-outcome joined via `ON user_id` | Offline AUC 0.98 collapses to 0.52 in live serving |
| Random split on time series | Standard `train_test_split` on sequential user events | Model memorizes session context; fails completely on next month |
| Global scaler fit pre-split | `StandardScaler().fit(X_all)` before CV split | Optimistic validation metrics and subtle distribution mismatch |
| Offline-online feature skew | Batch SQL uses `COALESCE(..., 0)` while online uses `NaN` | Silent prediction shift or NaN propagation in production |
| Unweighted accuracy on 1% class | Optimizing accuracy on fraud/churn dataset | Constant-zero dummy model hits 99% accuracy with 0% recall |
| Missing feature staleness TTL | Upstream Kafka consumer stalls for 6 hours | Model serves 6-hour-old features as live state |

## Edge Cases
- **Cold-start entity / null burst**: New user has 0 historical events; verify fallback priors and non-zero imputation behavior.
- **Delayed label feedback**: Conversion/chargeback arrives 14-30 days after `T0`; recent training window suffers right-censored false negatives.
- **Entity overlap across splits**: Same household/IP/org appears in both train and test in fraud/recsys tasks.
- **Floating-point vs SQL Decimal skew**: Python `float32` vs Snowflake `NUMBER(38,6)` shifts tree split thresholds near boundary values.

## Personas
- **Optimistic Notebook Data Scientist**: Shuffles rows randomly and celebrates 99% validation accuracy without an out-of-time holdout.
- **Feature-Store Skew Hunter**: Diffs logged online feature vectors against historical backfill SQL row-by-row.
- **Spot-Instance Trainer**: Assumes 12-hour training job never gets preempted and loses 11 hours with no mid-epoch checkpoint.
- **Minority-Slice Auditor**: Inspects error rates for low-volume regions, new accounts, and edge demographics masked by global averages.

## Line-Level & Implementation Checks
- **Pipeline fit-vs-transform isolation**: Verify `StandardScaler`, `SimpleImputer`, `TargetEncoder`, and `SMOTE` are wrapped inside `sklearn.pipeline.Pipeline` (or fit strictly on `X_train`), never called on `X_all` prior to `split()`.
- **Point-in-time join inequalities**: Check offline feature-backfill SQL uses `feature_ts <= label_ts - INTERVAL ...` (strictly `ASOF JOIN` / causal window) and never `ON a.entity_id = b.entity_id` without time bounds.
- **Time-based & group-based splitting**: Confirm sequential or entity-grouped datasets use `TimeSeriesSplit` / `GroupKFold` rather than `train_test_split(..., shuffle=True)`.
- **Solver & checkpoint error handling**: Verify training loops check `model.converged_` / `loss.isnan()` and save checkpoints atomically (`torch.save(tmp); os.replace(tmp, final)`).

## Verification Commands
- `pytest -q tests/ml/` — runs leakage-canary, point-in-time join parity, and preprocessing-isolation tests.
- `ruff check .` / `mypy src/` — checks Python training and feature-pipeline type/lint hygiene.
- `sqlfluff lint feature_repo/` — validates offline feature-store SQL definitions.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
- **Accuracy Paradox on Severely Imbalanced Datasets**: Evaluating a binary classifier on a 99-to-1 imbalanced dataset using overall accuracy rewards a degenerate model that always predicts the negative class. Use precision-recall AUC or precision at fixed recall thresholds for imbalanced classification.
- **Fitting Preprocessing Scalers Before Train-Test Split**: Fitting normalization scalers or missing-value imputers on the full dataset before splitting leaks test distribution statistics into training and inflates validation scores. Fit all preprocessing transformers strictly on the training fold and transform held-out splits.
- **Feature Store Training-Serving Skew From Dual Transform Code**: Computing model features in offline SQL notebooks for training and re-implementing them separately in online application code introduces silent numerical drift in null handling, bucketing, and time zones. Define feature transformations once in a shared pipeline or managed feature store reused by both training and serving.
- **Share Feature Transformation Code Between Offline and Online Paths**: Execute the exact same feature transformation definition for both offline training backfills and online inference lookups rather than maintaining separate SQL and application-code implementations, because divergent null-handling or rounding logic creates silent training-serving skew.
- **Resuming ML Training Without Optimizer State Causes Loss Spike**: Saving only model weights (`model.state_dict()`) on preemptible/spot training checkpoints without saving optimizer momentum, LR scheduler step, and RNG state causes a sharp loss spike upon resume. Save full training state dicts atomically on every checkpoint.
- **PyTorch DataLoader With num_workers=0 Starves GPU Compute**: Running PyTorch `DataLoader` with the default `num_workers=0` and `pin_memory=False` performs all image/text preprocessing synchronously on the main thread, leaving expensive GPUs idle between batches. Set `num_workers > 0` and `pin_memory=True` for GPU training.
- **ML Feature Store Point in Time Data Leakage**: When joining offline features for ML training dataset generation, fetching the latest feature values without point-in-time time-travel joins leaks future information into training features; enforce entity event-timestamp join constraints in feature pipelines.
- **Training-Serving Skew From Divergent Feature Transformations**: Implementing feature transformations in Python/Pandas for offline training and re-implementing them in SQL or Go for online serving introduces subtle rounding, timezone, or null-handling skew. Share one transformation definition or serve from a unified feature store.
- **Gradient Accumulation Without Loss Scaling Multiplies Effective LR**: Accumulating gradients over `N` micro-batches without dividing the loss by `N` (`loss / accum_steps`) sums `N` gradients instead of averaging them, multiplying the effective learning rate by `N` and causing training divergence. Always normalize loss by `accum_steps`.
- **Evaluating Imbalanced Classifier With Raw Accuracy Masks Minority Failure**: Optimizing or gating a fraud or anomaly classifier on overall `accuracy` when positives are <1% rewards trivial majority-class predictions that miss all positive cases. Evaluate with PR-AUC, F1, or recall at fixed precision.
- **Out-of-Fold Target Encoding Omitted Causes Overfitting Leakage**: Computing high-cardinality categorical target encoding (`mean(y)` per category) across the entire training set before cross-validation leaks the target label into the features and severely overfits rare categories. Compute target encoding strictly out-of-fold with smoothing.
- Using `train_test_split(shuffle=True)` on time-ordered events lets future observations leak into training folds, inflating backtest accuracy. Use chronological walk-forward splits with a purge gap between train and validation windows.
- Running model training without fixing Python, NumPy, and PyTorch/JAX random seeds—and without logging dataset snapshot hashes—makes metric regressions impossible to reproduce. Pin all PRNG seeds and log dataset/code hashes per run.
- When offline training uses batch SQL aggregations while online inference computes features in application code, subtle null-handling or windowing drift degrades accuracy; share one feature definition or log point-in-time snapshots.
- Joining historical training labels to feature snapshots using naive equality keys rather than point-in-time as-of joins leaks future updates backward into training rows and produces illusory offline accuracy. Enforce strict event-time point-in-time lookups across all training dataset builders.

