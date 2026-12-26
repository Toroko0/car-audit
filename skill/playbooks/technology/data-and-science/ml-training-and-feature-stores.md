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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Split train and test data before fitting scalers, imputers, or feature selectors, and wrap them with the estimator inside a `Pipeline`; fitting preprocessing on the full dataset leaks test distribution statistics and inflates evaluation metrics.
- Using `train_test_split(shuffle=True)` on time-ordered events lets future observations leak into training folds, inflating backtest accuracy. Use chronological walk-forward splits with a purge gap between train and validation windows.
- **Evaluating Imbalanced Classifier With Raw Accuracy Masks Minority Failure**: Optimizing or gating a fraud or anomaly classifier on overall `accuracy` when positives are <1% rewards trivial majority-class predictions that miss all positive cases. Evaluate with PR-AUC, F1, or recall at fixed precision.
- **Gradient Accumulation Without Loss Scaling Multiplies Effective LR**: Accumulating gradients over `N` micro-batches without dividing the loss by `N` (`loss / accum_steps`) sums `N` gradients instead of averaging them, multiplying the effective learning rate by `N` and causing training divergence. Always normalize loss by `accum_steps`.
- **PyTorch DataLoader With num_workers=0 Starves GPU Compute**: Running PyTorch `DataLoader` with the default `num_workers=0` and `pin_memory=False` performs all image/text preprocessing synchronously on the main thread, leaving expensive GPUs idle between batches. Set `num_workers > 0` and `pin_memory=True` for GPU training.
- **Resuming ML Training Without Optimizer State Causes Loss Spike**: Saving only model weights (`model.state_dict()`) on preemptible/spot training checkpoints without saving optimizer momentum, LR scheduler step, and RNG state causes a sharp loss spike upon resume. Save full training state dicts atomically on every checkpoint.
- **Out-of-Fold Target Encoding Omitted Causes Overfitting Leakage**: Computing high-cardinality categorical target encoding (`mean(y)` per category) across the entire training set before cross-validation leaks the target label into the features and severely overfits rare categories. Compute target encoding strictly out-of-fold with smoothing.
- Compute online and offline feature values through a single shared transformation definition and verify zero point-in-time drift on sampled records. Maintaining separate SQL batch and real-time service implementations silently degrades live model accuracy.
- Enforce strict backward-looking time windows anchored strictly before the prediction timestamp on every time-series aggregation feature. Centered or unshifted rolling windows leak future outcomes directly into offline training.
- Training forecasting models exclusively on quiet baseline months fails dramatically when promotions, holidays, or price shifts arrive. Include explicit calendar and promo indicator features across full annual cycles.
