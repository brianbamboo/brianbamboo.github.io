---
title: "Generalized method of moments - a toy example"
date: 2026-12-22T12:00:00
description: "A worked example of generalized method of moments with overidentification."
tags: ["instrumental variables", "notes"]
draft: false
---

Realistic GMM Toy Example (4 people, 2 instruments, with noise)

$Y=5X$

### Data (true effect $\beta_0 = 5$, plus noise)

| Person | Wage (`Y`) | Schooling (`X`) | `Z1` (steady) | `Z2` (noisy) |
| :---: | :---: | :---: | :---: | :---: |
| 1 | 62 | 12 | 1 | 2 |
| 2 | 77 | 16 | 0 | -1 |
| 3 | 71 | 14 | -1 | -1 |
| 4 | 58 | 12 | 0 | 0 |

---

### Moment definitions (`g1` and `g2`)

Each moment is the sample average of `(instrument * residual)`, where `r_i = Y_i - beta * X_i`:

- **`g1(beta) = (1/4) * sum(Z1_i * r_i)`**
  `g1(beta) = [1*(62 - 12*beta) + 0*(77 - 16*beta) + (-1)*(71 - 14*beta) + 0*(58 - 12*beta)] / 4`
  `g1(beta) = (-9 + 2*beta) / 4`

- **`g2(beta) = (1/4) * sum(Z2_i * r_i)`**
  `g2(beta) = [2*(62 - 12*beta) + (-1)*(77 - 16*beta) + (-1)*(71 - 14*beta) + 0*(58 - 12*beta)] / 4`
  `g2(beta) = (-24 + 6*beta) / 4`

---

### What each instrument alone thinks `beta` should be

- **Using only `Z1`:** `g1(beta) = (-9 + 2*beta) / 4 = 0` gives **`beta_1 = 4.50`**.
- **Using only `Z2`:** `g2(beta) = (-24 + 6*beta) / 4 = 0` gives **`beta_2 = 4.00`**.

---

### Step 1: Rough first guess (equal weights `w1 = 1, w2 = 1`)

Minimize `g1(beta)^2 + g2(beta)^2`:

**`beta_step1 = 4.05`**

---

### Step 2: Measure each instrument's variance at `beta = 4.05`

Compute each person's residual `r_i = Y_i - 4.05 * X_i`, multiply by `Z`, and square:

| Person | `r_i` | `m1_i = Z1_i * r_i` | `m1_i^2` | `m2_i = Z2_i * r_i` | `m2_i^2` |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | 13.4 | 13.4 | 179.56 | 26.8 | 718.24 |
| 2 | 12.2 | 0.0 | 0.00 | -12.2 | 148.84 |
| 3 | 14.3 | -14.3 | 204.49 | -14.3 | 204.49 |
| 4 | 9.4 | 0.0 | 0.00 | 0.0 | 0.00 |
| **Sum** | — | **-0.9** | **384.05** | **0.3** | **1071.57** |

- **Averages (the moments `g`):** `g1 = -0.225`, `g2 = 0.075`
- **Variances `Var_hat(g_k) = (1/n) * ((1/n) * sum(m_ki^2))`:**
  - `Var_hat(g1) = 384.05 / 16 = 24.00`
  - `Var_hat(g2) = 1071.57 / 16 = 66.97`

---

### Step 3: Weights (`w_k = 1 / Var_hat(g_k)`)

- **`w1 = 1 / 24.00 = 0.0417`**
- **`w2 = 1 / 66.97 = 0.0149`**

`Z1` gets about **`2.79x`** the weight of `Z2`, so when GMM re-minimizes `w1 * g1(beta)^2 + w2 * g2(beta)^2`, it leans closer to `Z1`'s estimate (`4.50`) than `Z2`'s (`4.00`).