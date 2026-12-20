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
