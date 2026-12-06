---
id: technology/data-and-science/ml-training-and-feature-stores
pillar: technology
subdomain: data-and-science
tags: [machine-learning, feature-store, data-leakage, training, validation]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
