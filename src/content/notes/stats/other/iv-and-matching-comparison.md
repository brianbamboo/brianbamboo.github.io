---
title: "A comparison of instrumental variables and matching methods"
date: 2026-12-22T12:00:00
description: "A review when to use one or the other."
tags: ["instrumental variables", "matching", "notes"]
draft: false
---

So recently, I refreshed my knowledge about instrumental variables and matching methods. While I've used matching methods in the past for work-related projects, I've never really used instrumental variables - and learning more about them made me realize *I probably should have been*. So here's a quick table comparing the two methods:

| Dimension | Instrumental Variables (IV) | Propensity Score Matching (PSM) |
| --- | --- | --- |
| Core assumption | Clean nudge (exclusion restriction, monotonicity, relevance) | No unmeasured confounders (conditional ignorability) |
| Hidden user intent | Handled via random nudge assignment | Biased if unmeasured traits affect both opt-in and outcome |
| Who the estimate covers | Compliers only (LATE) | Opted-in users (ATT) or all users (ATE) |
| Data needed | Randomized encouragement experiment | Historical logs with rich pre-treatment features |
| Statistical power | Low when nudge lift is small (scales with 1 / c²) | Much higher when overlap between groups is good |

### Case 1

Let's say we roll out a feature silently to half the population (a randomized experiment), with no nudge, we see some level of organic adoption, and we want to understand the impact of adopting on adopters. Is IV or PSM more appropriate here?

**Instrumental variables are better overall because it blocks unobserved confounding by isolating the variation in adoption due to randomization.**
- Step 1 isolates variation in the treatment (adoption) due to the instrument (treatment assignment).
- Step 2 regresses the outcome on fitted adoption values to estimate the causal effect explained by treatment assignment.
- Standard errors must be calculated using a 2SLS estimator.
- Randomization also automatically satisfies exclusion restriction (being assigned to treatment $Z=1$ can only impact the outcome via adoption) and monotonocity (no defiers).
- The only concern is relevance, which we can understand by looking at the adoption rate. If adoption rate is low, then *weak-instrument bias* remains a concern.

**Why not PSM?**
* Unobserved confounding - more engaged users tend to adopt. We can try to use some proxies for engagement as matching variables, but instrumental variables is able to balance all traits through random assignment as the instrument $Z$.

### Case 2

Let's say we roll out a feature to 100% of the population without randomization. We see some level of organic adoption, and we want to understand the impact of adopting on adopters Is IV or PSM more appropriate here?

**PSM is more appropriate in general**, *unless* we can identify some instrument that works as quasi-random source of variation to explain a particular user's propensity to adopt without impacting the outcome in some other way.

When running PSM:
- Use pre-adoption covariates.
- Align time windows (risk-set/time-dependent matching).
- Check covariate balance before matching.

Examples:
    - App-version or platform lag - differences-in-differences IV
    - Eligibility cutoffs - fuzzy regression discontinuity - local IV
    - Accidental outages or caching delays - natural encouragement design