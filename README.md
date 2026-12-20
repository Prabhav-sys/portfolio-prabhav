# 💳 Credit Card Fraud Detection

> **Problem:** Only **0.17%** of transactions in the dataset are fraudulent. Build a classifier that catches as many real frauds as possible while keeping false alerts within a realistic review budget - and prove it with the *right* metrics, not accuracy.

![Python](https://img.shields.io/badge/Python-3.10+-3776AB?logo=python&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-1.4+-F7931E?logo=scikitlearn&logoColor=white)
![Pandas](https://img.shields.io/badge/Pandas-2.x-150458?logo=pandas&logoColor=white)
![NumPy](https://img.shields.io/badge/NumPy-1.26+-4D77CF?logo=numpy&logoColor=white)
![Matplotlib](https://img.shields.io/badge/Matplotlib-3.x-11557C?logo=matplotlib&logoColor=white)
![Seaborn](https://img.shields.io/badge/Seaborn-0.13+-4C72B0?logo=seaborn&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📌 Table of Contents

- [Business Context](#-business-context)
- [Dataset](#-dataset)
- [Why Accuracy Is Wrong Here](#-why-accuracy-is-wrong-here)
- [Approach](#-approach)
- [Project Structure](#-project-structure)
- [Roadmap / Progress](#-roadmap--progress)
- [Results](#-results)
- [How to Run](#-how-to-run)
- [Key Learnings](#-key-learnings)
- [References](#-references)

---

## 🎯 Business Context

Payment processors review flagged transactions manually. Every **false alert** wastes an analyst's time; every **missed fraud** costs the bank money and the customer trust. This project frames fraud detection as a **cost-sensitive classification problem**:

| Decision | Real-world cost |
|---|---|
| Miss a fraud (False Negative) | Direct financial loss + chargeback + lost trust |
| Flag a legit transaction (False Positive) | Analyst review time + customer friction |
| Correctly catch a fraud (True Positive) | ✅ Goal |

The model is therefore evaluated on **how many frauds it catches at a fixed alert budget** - not on raw accuracy.

---

## 📂 Dataset

| Property | Value |
|---|---|
| Source | [Kaggle - Credit Card Fraud Detection (ULB, 2013)](https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud) |
| Rows | 284,807 transactions |
| Fraud cases | **492 (0.172%)** - extreme class imbalance |
| Features | 30 columns: `Time`, `Amount`, `V1`-`V28` (PCA-anonymized for confidentiality) |
| Target | `Class` - `0` = legit, `1` = fraud |
| Size | ~150 MB CSV (**not committed to git** - see below) |

**Getting the data:**
1. Download from Kaggle (free account): https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud
2. Place the CSV in `data/creditcard.csv` (this folder is git-ignored)
3. Or in Colab: upload to Google Drive -> `pd.read_csv("/content/drive/MyDrive/datasets/creditcard.csv")`

> ⚠️ The CSV is intentionally excluded from this repository (GitHub blocks files >100 MB). Follow the link above to reproduce.

---

## ⚠️ Why Accuracy Is Wrong Here

A model that predicts **"no fraud" for every transaction** scores **99.83% accuracy** - while catching **zero** frauds.

```
Accuracy of a lazy all-negative model: 284,315 / 284,807 = 99.83%
Recall of the same model:                    0 / 492   =  0.00%   <- useless
```

That is why this project reports:

| Metric | Why it matters here |
|---|---|
| **Precision** | Of the transactions we flag, how many were actually fraud? (alert quality) |
| **Recall** | Of all real frauds, how many did we catch? (coverage) |
| **F1** | Harmonic balance of the two |
| **PR-AUC** | Primary metric - precision-recall curve area; **ROC-AUC is misleading under 0.17% imbalance** |
| **Recall @ K alerts/day** | Business-facing metric: frauds caught within a fixed review budget |

---

## 🛠️ Approach

### Pipeline

```
Raw CSV
  |
  +- 1. EDA ------------------- class distribution, Time/Amount views,
  |                              V1-V28 correlation heatmap, fraud vs legit
  |
  +- 2. Preprocessing --------- RobustScaler on Time & Amount
  |                              Stratified train/test split (BEFORE any resampling!)
  |
  +- 3. Baseline -------------- Logistic Regression (untouched data)
  |                              -> shows why accuracy fails
  |
  +- 4. Imbalance strategies -- compare, inside CV folds only:
  |         +- class_weight="balanced"
  |         +- SMOTE (imbalanced-learn)
  |         +- Random undersampling
  |
  +- 5. Model comparison ------ LogisticRegression · RandomForest ·
  |                              XGBoost · LightGBM
  |                              + RandomizedSearchCV (stratified k-fold)
  |
  +- 6. Threshold tuning ------ move the decision threshold along the
  |                              PR curve -> pick operating point that fits
  |                              an alert budget (e.g. <=100 alerts/day)
  |
  +- 7. Final evaluation ------ untouched test set -> PR-AUC, confusion
                                 matrix, recall@budget, calibration
```

### ⚠️ The two mistakes this project deliberately avoids

1. **SMOTE before train/test split** -> data leakage (synthetic samples derived from test data). Resampling happens **only inside cross-validation folds** (via `imblearn.pipeline.Pipeline`).
2. **Reporting accuracy** on a 0.17% positive class -> always pair it with the confusion matrix and PR metrics.

---

## 📁 Project Structure

```
credit-card-fraud-detection/
├── README.md                  <- you are here
├── requirements.txt           <- pinned dependencies
├── .gitignore                 <- excludes data/, models/, *.csv
├── notebooks/
│   ├── 01_eda.ipynb           <- Day 1: exploratory data analysis
│   ├── 02_baseline.ipynb      <- Day 2: preprocessing + baseline model
│   ├── 03_imbalance.ipynb     <- Day 3: SMOTE vs class weights vs undersampling
│   ├── 04_models.ipynb        <- Day 4: model comparison + hyperparameter tuning
│   └── 05_threshold_final.ipynb <- Day 5: threshold tuning + final report
├── src/                       <- reusable functions (scoring, plots)
│   └── utils.py
├── models/                    <- saved best model (joblib) [git-ignored]
├── data/                      <- creditcard.csv [git-ignored]
└── docs/                      <- plots exported for the README
```

---

## 🗺️ Roadmap / Progress

- [x] **Day 0** - Repo setup, dataset downloaded, environment verified
- [ ] **Day 1** - EDA: class imbalance plot, Time/Amount distributions, correlation heatmap
- [ ] **Day 2** - Preprocessing + Logistic Regression baseline (demonstrate accuracy trap)
- [ ] **Day 3** - Imbalance handling: SMOTE vs class weights vs undersampling
- [ ] **Day 4** - RandomForest / XGBoost / LightGBM comparison + RandomizedSearchCV
- [ ] **Day 5** - Threshold tuning to alert budget + final test-set report
- [ ] **Day 6** - Polish: Streamlit demo, exported plots, README results

---

## 📊 Results

> _To be filled as the project progresses - honest numbers only, updated after each notebook._

### Model comparison (test set, stratified split)

| Model | PR-AUC | Recall | Precision | F1 | Notes |
|---|---|---|---|---|---|
| Dummy (always "no fraud") | - | 0.000 | - | 0.000 | 99.83% accuracy, 0 frauds caught |
| Logistic Regression (baseline) | TBD | TBD | TBD | TBD | |
| + class weights | TBD | TBD | TBD | TBD | |
| + SMOTE | TBD | TBD | TBD | TBD | |
| RandomForest | TBD | TBD | TBD | TBD | |
| **XGBoost (final)** | **TBD** | **TBD** | **TBD** | **TBD** | |

### Business-facing metric

| Alert budget | Fraud caught | Recall @ budget |
|---|---|---|
| TBD transactions/day | TBD / 492 | TBD% |

---

## 🚀 How to Run

### Local

```bash
git clone https://github.com/Prabhav-sys/credit-card-fraud-detection.git
cd credit-card-fraud-detection

python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

pip install -r requirements.txt

# put the Kaggle CSV in data/creditcard.csv first (see Dataset section)
jupyter notebook notebooks/01_eda.ipynb
```

### Google Colab

1. Open [colab.research.google.com](https://colab.research.google.com)
2. `File -> Save a copy in GitHub` -> select this repository (first time: authorize GitHub)
3. Upload `creditcard.csv` to Drive, mount Drive, run cells top-to-bottom

### Push updates (Colab -> GitHub)

```python
# run in a Colab cell after saving your notebook
!git clone https://github.com/Prabhav-sys/credit-card-fraud-detection.git
%cd credit-card-fraud-detection
!git add .
!git commit -m "Day 1: EDA notebook"
!git push https://<YOUR_GITHUB_TOKEN>@github.com/Prabhav-sys/credit-card-fraud-detection.git
```
_(or simply use `File -> Save a copy in GitHub` - no token needed)_

---

## 💡 Key Learnings

_This section grows as the project does - it is what interviewers actually read._

- **Accuracy is a trap under extreme imbalance** - a 99.83%-accurate model can be worth nothing
- **Order matters:** split first, resample later - otherwise SMOTE leaks test information
- **The right metric is chosen by the business cost**, not by habit: PR-AUC for model selection, recall@budget for deployment
- **Threshold != 0.5:** the decision cutoff is a business knob (analyst capacity), not a library default

---

## 📚 References

- Dataset: Kaggle - [Credit Card Fraud Detection (ULB)](https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud)
- Original paper: Dal Pozzolo et al., *A Learned Benchmark for Unbalanced Classification* (2015)
- `scikit-learn` docs - [Precision, Recall & F1](https://scikit-learn.org/stable/modules/model_evaluation.html)
- `imbalanced-learn` docs - [SMOTE](https://imbalanced-learn.org/stable/references/generated/imblearn.over_sampling.SMOTE.html)
- Course follow-along: freeCodeCamp *10-Hour Machine Learning Course*

---
