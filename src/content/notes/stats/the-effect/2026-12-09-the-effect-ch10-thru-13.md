---
title: "The Effect - Notes from Chapters 10 through 13"
date: 2026-12-09T12:00:00
description: "Notes from reading The Effect chapters 10 through 13."
tags: ["reading", "notes"]
draft: false
---

## Chapter 10 - Treatment Effects

*Heterogeneous treatment effects*

*External validity*

**Susan Athey and Guido Imbens** - worked on causal inference for machine learning.

There are many ways of definining types of treatment effect averages (to calculate on a population), but they fall into two main categories:

- Treatment effects where we count only the effects of *some people* but not others
- Treatment effects where we count *everyone*, but some are weighted differently

**Intention-to-Treat (ITT) effect** - measurement of an opt-in feature including both users that used and didn't use the feature.
- Combines both compliance behavior (the effect of treatment assignment on actually taking/using the treatment) and the treatment effect among users who adopt it.
- Look at the effect of treatment *assignment*, not treatment *adherence*.
- Can be *interpreted* as a weighted average treatment effect, where adherence to treatment = the weight.
- Note: It's not *exactly* a weighted average, though, because a weight of zero still affects the average (each additional observation increases the denominator). A more accurate interpretation might be a "diluted average".

**Average Treatment effect (ATE)** - measurement of the average treatment effect on everyone.

**Average Treatment on the treated (ATT)** - measurement of the average treatment effect on the treated.

**Average Treatment on the untreated (ATUT)** - measurement of the average treatment effect on the untreated.

The following formula always holds:

$$
ATE = p \cdot ATT + (1 - p) \cdot ATUT
$$

In an A/B test, $ATE = ATT = ATUT$ because randomization eliminates selection bias.

In a **non-randomized** A/B test this is more complex. The formula for ATE still holds, but $ATT \neq ATUT$ due to selection bias. Estimating them is harder because it's not as straightforward to construct the counterfactuals - you must rely on quasi-experimental methods such as:

- Matching / propensity scores (to estimate ATT and ATUT using observed covariates)
- Differences-in-differences (to estimate ATT over time)
- Instrumental variables (to estimate the Local Average Treatment Effect, or LATE, when unobserved confounders exist)

The reason that understanding ATT and ATUT are so important particularly in social science research is because in real life, treatment is often *non-random*, and the treated and untreated populations differ in meaningful, measurable ways.

*Marginal treatment effect (MTE)*

- Can be thought of as the "limit" of the local average treatment effect, when you isolate to the population that is "just at the margin" of saying yes to being treated (in an observational study).
- The treatment effect of the next person who would get treatment if treatment rates expanded.
- Typically (but not always!), to compute MTE, you need a propensity score model that includes an instrumental variable.

*Weighted average treatment effect (WATE)*

- Often a function of the experiment design, where we decide ahead of time some individuals should matter more than others; commonly seen in survey weighting.
- **Variance-weighted ATE (VWATE)* - example of a WATE where we give a heavier weight to subgroups that have higher variance in the treatment $T$ - the higher variance gives us more information about how the treatment is related to the outcome.
    - VWATE is basically the output of a standard OLS regression when you control for covariates (such as group indicators or fixed effects).
- *Distribution-weighted average treatment effects (DWATE)* - example of a WATE where we give a heavier weight to subgroups with more common covariate values - arises naturally from "matching" - e.g. picking a sample of untreated observations to "match" the treated.
- *Local average treatment effect (LATE)* - example of a WATE where we assign weights based on how much additional treatment each individual would get if assigned to treatment. Individuals who respond more heavily to exogeneous variation are weighted more. We might not always want this.

*Example of VWATE*:

- Demean the outcome and the treatment variables in each group by subtracting mean(outcome) from each individual's outcome variable and mean(treatment) from each individual's treatment variable. This eliminates confounding.
- Run a regression, which will automatically weight groups with higher variance more, to obtain the VWATE.

*How does demeaning eliminate confounding?*

- Demeaning eliminates confounding by cutting the statistical link between the confounder (group membership) and both the treatment and the outcome. 
- Prior to the demeaning, mean(treatment) and mean(outcome) are potentially different for each group. The back door is "group membership", which has arrows in the causal DAG towards both treatment and outcome.
- But after the demeaning, mean(treatment) = mean(outcome) = 0 for all groups. Knowing the group label doesn't tell us anything about mean(treatment) or mean(outcome).
- Note that to obtain an accurate point estimate of the treatment effect, **you only need to demean the treatment** (thus closing the backdoor / removing the impact that group membership has on treatment).
- Demeaning (in general) removes the variance due to differences between groups. 
    - Demeaning the treatment removes the differences between groups on the treatment, allowing us to obtain an unbiased estimate of the treatment effect.
    - Demeaning the outcome removes the differences between groups on the outcome, reducing variance in the outcome overall (what is left is only within group variance).

Note on demeaning:

- It may seem like demeaning is great because it's always removing variance. However, when estimating the treatment effect, the effect on the coefficient standard error depends on the ratio of variance being removed in the outcome vs. variance being removed in the treatment. See the formula:

$$
\text{Variance }\hat{\beta}= \frac{\text{Residual Variance (Unexplained Noise in }Y)}{\text{Total Variation in Treatment }T} = \frac{\sigma^2}{\Sigma(T_i - \bar{T})^2}
$$

- If group membership is weakly correlated with the treatment and strongly correlated with the outcome, SEs will shrink.
- If group membership is strongly correlated with the treatment and weakly correlated with the outcome, SEs will increase.

However, in practice, in causal inference, we should always do both:
- You should *never* only demean the outcome variable when estimating treatment effect, because this will bias the point estimate of the regression coefficient.
- After demeaning the treatment variable only SEs will increase naturally - so regardless of the scale between the two, it makes sense to demean the outcome to finish reducing the variance (a "free lunch").
- In practice, **there are no real benefits to demeaning the outcome only**; it will always produce a biased regression coefficient estimate.

The treatment effect you get isn't necessarily a choice you make. It's a consequence of your research design, and **almost entirely determined by the source of treatment variation you use**.

- If we perform a truly randomized experiment on a representative sample and don't need to do any adjustment, we have an **average treatment effect (ATE)**.
- If we perform a randomized experiment with a non-representative sample, all of our variation is in our sample, so we are getting an effect conditional on being in our sample, so this is a **conditional average treatment effect (CATE).**
- If after closing backdoors, remaining variation in treatment varies across individuals or groups, then we are likely getting a **weighted average treatment effect (WATE)**. We can weight these by subtracting out explained variance (variance-weighted) or by picking control observations (distribution-weighted).

**The estimator matters, too** - for example, we can take the variance-weighted treatment effect and weight by the inverse of variance to obtain the average treatment effect.

**Why does any of this matter, anyway?** The reason we care about causal effects if because we want to know what will happen if we intervene. Treatment effect averages change considerably what we can infer about what will happen based on the estimate we get in our analysis. In general, you want to:

- Think about what an intervention would look like - will it be in the form of a policy that could be implemented, or in understanding how the world works?
- Think about a treatment effect average that will match the intervention.
- Again, the treatment effect average we are interested in depends on our research question - we are not just about the overall effect, but *who our effect is for*.

## Chapter 11 - Causality with Less Modeling

*Fixed effects* - a method where individuals are observed multiple times, and a control for that individual is added. This controls for all individual variables that do not change over time.

Another way of controlling for backdoors without explicitly identifying them all is to select a *control group*. This is straightforward in a randomized experiment, but *how is it done in an observational study?* 

- We try to find *particular comparisons* of treatment and control that are the same - what **should** be the same between treatment and control for a fair comparison?
- We can also assume that the averages are different, but that *changes over time* are similar (differences-in-differences).

Testing whether our assumptions are true is rarely possible - they typically aren't about observable things. However, what we can do is run **robustness tests**. These are ways of either:

- Checking whether we can disprove an assumption.
- Redoing our analysis in a way that doesn't rely on that assumption and seeing if the result changes.

In other words, *does the result hold up* when we try to disprove it or relax assumptions?

An example of a robustness test is seeing what "zero correlation" relationships our causal diagram implies and then testing if that's true in our data. An example of a robustness test that you could run on the "parallel trends" assumption for differences-in-differences is testing whether or not group membership is really uncorrelated with changes over time in our data. This is more convincing than just doing a visual examination of the trend.

If a non-zero relationship shows up for our robustness test where we expect zero relationship, that is evidence against the assumptions we made for our research design.

*Placebo test* - robustness test where you pretend that the treatment is assigned somewhere that it isn't. If a relationship shows up, then something is suspicious!

Note: all assumptions are wrong at some level. Our concern is mainly whether or not an assumption is wrong *enough to cause serious problems*.

*Partial identification* - we only keep the assumptions we are confident about, and then we use a *range of possibilities* over the things we are uncertain about. Also known as *set identification*. The output of this approach is a *range of treatment effect estimates* rather than a single value.

- Partial identification methods are quite technical and are not covered in this book. A gentle introduction is available in Gangl (2013) - Partial identification and sensitivity analysis.

Last note: if something is too good to true (sounds like it could never happen), that it probably is.

## Chapter 12 - Opening the Toolbox

Recap of how to use these methods:

- First, we want to model our data-generating process and draw a causal diagram.
- Then, we want to see if our diagram looks like one of our known template causal diagrams?
- If so, then there is a predefined method we can use for that research design, and we can focus on computation / statistical issues rather than design issues.

Notes on template research designs are in Chapters 16 through 20.

## Chapter 13 - Regression

For a one-predictor regression, the coefficient is 

$$
\frac{Cov(X,Y)}{Var(X)}
$$

This formula can be extended naturally as well to multivariate regression:

$$
\hat{\beta}=(X^TX)^{-1}X^Ty
$$

The first term represents the "inverse variance of X" and the second represents the "covariance of X and y". In this formulation the covariance matrix of X contains all the covariances between predictors as well. Note that there is an implicit $\frac{1}{n-1}$ term in both that cancels out, and that technically the matrices need to be centered, but with an intercept term in $X$ the arithmetic works out such that $\hat{\beta}$ is calculated as if they were centered.

- **Residual** - The difference between a prediction and the actual outcome. Residuals are unexplained by our model. Consists of both true error (irreducible) and prediction (model-based) error.
- **(True) error** - The difference between the actual outcome and the prediction we'd make if we had infinite observations to estimate our prediction. Error is random, unexplained variation in general. True error is irreducible.
    - True error contains everything that causes Y that is not included in our model.

Assumptions about the error term $\epsilon$:

- Exogeneity - $X$ must be **uncorrelated** (not necessarily *unrelated*) with $\epsilon$ on average. If it is correlated, then something in $\epsilon$ is a confounder. Other less common reasons for exogeneity to fail are reverse causality ($Y$ causes $X$), and measurement error in $X$. 
    - If the treatment and the error are correlated, then we have **endogeneity**, i.e. the effect of $X$ is not identified.

The standard error of the coefficient(s) $\beta$ is defined, in the single-predictor format, as:

$$
\sqrt{\sigma^2/(var(X)n)}
$$

Based on these formulas, how can we shrink the standard error of the coefficients? We can:

- Shrink the residual standard error (predict better).
- Increase the variation in X.
- Use a large sample (increase $n$).

**Standard error** - the standard deviation of a sampling distribution.

The problem with significance testing - the threshold of 0.05 is rather arbitrary. You should use significance testing, but you should not take it too seriously - you should also *not* usually choose your model via coefficient significant, but via other, better methods (such as creating a causal model that lays out your assumptions clearly).

Specifically, if our goal is causal inference or explanation/theory testing, it often benefits us to keep variables in that are important to our causal model even if the coefficients appear insignificant (both statistically or practically) because *the consequences of omitted variable bias can be quite substantial* to our treatment effect estimate. 

- Note: obviously if a collider is controlled for in our model this will cause bias, so we should make sure to not include colliders in the regression if possible.

On the other hand, if our goal is prediction and a variable adds little predictive/explanatory value, we should not worry about dropping it.

Hypothesis testing is *not* about pinning down a true value or really determining "true" and "false". It's primarily about showing that **our data are unlikely to have originated from certain theoretical distributions.**

t-statistic for a regression coefficient: 

$$
\hat{\beta}/se(\hat{\beta})
$$

**Things to remember about statistical significance:**

- Just because an estimate is not statistically significant doesn't mean it's wrong.
- Never change your methods with the goal of "hacking" for statistical significance. This makes all your results turn into garbage.
- Statistical significance only makes a statement about the likelihood of your data given your null hypothesis. It doesn't say anything about the probability that the effect you found is true, or whether it matters.
    - This matters in particular for social science research - with a large enough sample size, any non-zero effect can become "statistically significant" - but a 0.0000001 effect may not mean anything practically.
- You should think not only about the estimates, but also about the precision of your estimates - significance testing helps with that. You could also have massive standard errors that appear non-significant but that do contain true relationships (false negatives). You can also think about precision in general, aside from a null hypothesis (size of standard error compared to the coefficient estimate). You could also test a range of null hypotheses instead of just zero (but watch out to control for multiple testing!) Significance testing is just a tool in the toolkit, and you should be careful how you use it.

**A note about significance stars in regression tables**

- These are typically weird because significance levels should be chosen pre-hoc. It's not really correct to interpret * as "less significant" than **, even though it does allow us to make statements about the probability that either data had been generated from a theoretical distribution. All this to say that the practice of comparing significance stars can be iffy.

**$R^2$ and Adjusted $R^2$**

- $R^2$ - measures the proportion of variance in the outcome explained by our predictors.
- Adjusted $R^2$ - $R^2$, except controlled for the number of predictors that we have in our model - helps control against adding too many predictors that don't provide much explanatory value.
- It seems unintuitive but adding a completely random, uncorrelated, independent variable to a model can explain variation in the outcome. It may not explain *much* variation but it will explain some variation overall; a finite sample will almost always have a non-zero sample correlation by pure luck.

**F-statistic**

- Tests the hypothesis that all the non-intercept coefficients in the model are zero at once, and tests how unlike your results are given that null hypothesis.

**RMSE vs. RSE**

- These two metrics are very similar, and definitions vary mainly in the denominator used: Root Mean Squared Error (RMSE) divides by $n$, while Residual Standard Error divides by $n-p-1$.
- The two metrics are also used for different purposes, generally:
    - RMSE is used **to evaluate out-of-sample predictive accuracy** (machine learning/test sets).
    - RSE is used **to estimate true error standard deviation** ($\sigma$) for statistical inference.
- The two roughly converge for large $n >> p$.
- In general, both of these metrics are more related to **prediction** (concerned with *prediction* error and standard deviation) rather than **causal inference** (concerned with standard error and bias in the *coefficients*).

For causal inference, as long as we have included the factors that are related to the treatment and to the outcome (controlling for confounders and not for colliders or mediators), then the treatment effect is *identified*, and our problem is solved, even if the amount of overall variation in the outcome that the treatment explains is not high (e.g. low $R^2$). However, high standard error will also affect the precision of our estimate, even if it's unbiased. The moral? Don't fixate on $R^2$, focus on making sure your causal model describing the relationship between the treatment and the outcome is well-thought out and adjusted for appropriately.

**What does the intercept term mean in a regression?**

- It represents the average value of the outcome when all covariates are zero. Of course, all covariates being zero could be a really weird (or implausible) set of values, depending on your dataset, so we can just think of it as a "baseline" for your regression, even if it may not be super interpretable.
- If we want the intercept term to become more interpretable, one common approach is to mean-center continuous predictors. This will then make the intercept represent the average outcome at the "average" value of every predictor for the reference group (all categorical / dummy / binary variables = 0). That also might not make sense, but might make more sense - depends again on your dataset and your intended use case!

**Why can't OLS support perfect multicollinearity in the predictors?**

- Because this makes the parameters unidentifiable - infinitely many combinations of the same predictors can produce the same output.
- High multicollinearity is also problematic because it causes numerical instability (from inverting a near singular matrix) and it explodes the variance in the coefficient estimates.

**What is an F-test used for?**

- An F-test is used to compare OLS models with nested predictors and make a statement about whether or not the two models (sets of predictors) are different in a statistically significant way (in improving the model's fit on the outcome).

**Regression interpretations on polynomials and interactions**

- When interpreting polynomials and interactions, we often have to interpret multiple coefficients together to make sense of the relationship with the outcome. You can't "hold everything else constant" anymore, because multiple predictors are directly related with each other, and the marginal effect (slope) of a change in an input is often a combination of multiple coefficients.
- To interpret marginal effects for continuous variables, you can also take the first partial derivative with respect to the predictor being changed.

**Why not use polynomials all the time**?

- The model may not call for it; apart from that, they may not add much additional value.
- This can lead to overfitting, which is problematic if our goal is generalization. High-order polynomials can behave particularly weird near the end ranges of our predictors.
- *How should you decide to use a polynomial?*
    - Understand or have a hypothesis about the data generating process / relationship between the predictors and the outcome.
    - Examine the residuals or outcome values for polynomial structure.
    - As a general rule of thumb, you typically don't want to go beyond cubic unless there's a really good reason to.
    - *Hierarchy principle.* If you have a higher-order polynomial, you should almost always also have all lower-order terms in your model as well.
    - You can also use variable selection procedures, e.g. *LASSO*.

**Notes on logarithm transformations**

- Natural log (ln) transformation is often used with right-skewed predictors. Left-skewed variables are less common, but you can handle them with squaring/cubing, or reflecting the data and then applying a "right-skew" transformation. This can help the data behave better with regression, by spreading out tightly clustered values while pulling in high-leverage (extreme) values.
- On top of transforming variables to adjust for variance and observation leverage, we should think about what relationship we expect for the predictor to have with the outcome. Applying a logarithm can transform a multiplicative relationship to be additive (and match our OLS model shape). Common shapes:
    - Log-log: power-law / elasticity shapes - $X$ is in the base ($X^\beta$)
    - Log-level: exponential growth - $X$ is in the exponent in relation ($e^{\beta X}$) to $Y$
    - Level-log: diminishing returns - logarithm is applied only to transform $X$
- The logarithm transformation can't handle zero values - how do we deal with this?
    - Transform by adding 1 to the predictors with zero values - simple, but not really recommended - hard to interpret.
    - Use the square root transformation instead - pulls down large observations, but not as much as the log. Loses the percent increase interpretation.
    - Use the **inverse hyperbolic sine transformation** - $\ln (x + \sqrt{x^2+1})$ - usually recommended - preserves logarithm properties for reasonably large values (above 10).
- Actually, all of the above workarounds lose the percentage-increase interpretation, because these don't really work with zero-predictor values by nature.

**Winsorizing**

- Popular in finance - the practice of capping extreme distributions by replacing values beyond a chosen threshold (e.g., below the 1st percentile or above the 99th percentile) with the value at that cutoff percentile.
- Works well because it maintains observation count and ordering while controlling a bit for observation leverage.

**Variable standardization**

- This changes the interpretation of the baseline. Demeaning allows us to interpret the intercept baseline as the "mean" value of the predictors. Standardizing (dividing by the standard deviation) allows us to think in terms of standard deviation increases instead of unit increases. This can help when predictor units are at vastly differing scales.

**Notes on interactions**

- Interpret them with care; include them intentionally - don't go fishing for effects without having a hypothesis about why you're including an interaction in your model.
- Interaction effect estimates are noisy - we are basically combining the effect of two noisy things (the individual effect estimates) and trying to understand the difference. Interaction effects are extremely hard to measure in small samples. Noisy estimates are problematic because they are more likely to be spurious (even if significant, due to sampling variation).

**Nonlinear regression**

- Basic linear functions in the predictors such as ($\beta_0 + \beta_1 X$) have at least two behavioral constraints by definition: they change smoothly with respect to changes in the predictors (no discontinuities or stepwise changes), and they continue forever in either direction (no ceilings or floors). 
- When real-world data has sharp thresholds, saturation ceilings, or complex curves, nonlinear regression (or flexible basis functions like step functions and splines) is more appropriate.
- The type of nonlinear regression we choose is usually based on the outcome variable.
    - Binary: probit or logit models
    - Count: Poisson models
    - Categorical (multi-outcome): multinomial logit or probit models
    - Censored data: tobit models
- Sometimes people still use OLS for these cases, because each other type of regression comes with its own set of assumptions, and are sometimes more difficult to compute numerically (OLS has a closed-form solution, making computation more straightforward under most cases).
    - As one example, unmodeled heteroskedasticity will result in wrong coefficient estimates in probit or logit models, and may be more difficult to diagnose than using OLS with a binary outcome, where heteroskedasticity will show up in the residuals by guarantee.
    - Using OLS with a binary outcome is called a **linear probability model**.
- While people use linear probability models, the main argument against doing so is that strange things can happen when we are estimating a model that (we know) is the incorrect model, in unpredictable ways. There is also no guarantee that OLS comes up with the correct effect estimates under an incorrect model.
- *A key difference between OLS with nonlinear terms and nonlinear regression*
    - In OLS with nonlinear terms, the nonlinear effect is mediated by values of *the predictors* $X$.
    - In nonlinear regression, the nonlinear effect is mediated by *the predicted level of the outcome* $E[Y|X]$.

**Generalized linear models**

- A linear model that runs its linear index through the inverse link function $F$ in order to produce a prediction: in a logit regression, $F^{-1}$ is the logit function, in probit regression, $F^{-1}$ is the probit function, etc.

$$
F^{-1}(E[Y|X]) = X\beta
$$

we can interpret the coefficients similarly to how we would in OLS.

Logit link function:

$$
F(x) = \frac{e^x}{1+e^x}
$$

The probit link function is $\Phi(x)$, where $\Phi$ is the CDF of the standard normal distribution.

**Interpreting GLMs**

- Interpreting GLMs is a little less straightforward than OLS, but can be done relatively easily as long as you use calculus to find the marginal effects. The catch, though, is that the marginal effects are, as mentioned above, never isolated to a particular variable, but also dependent on the predicted value of the outcome for that given set of variables.
- Two ways to typically go about interpreting GLMs:
    - Marginal effect at the mean - take the mean of all predictors, predict the outcome, and then calculate the marginal effect at that predicted outcome - *not recommended*, because an observation with the mean of all predictors may not exist!
    - **Average marginal effect** - calculate each individual observation's marginal effect given their predicted outcome, and then average across all the marginal effects - this is the standard approach.
        - You can also calculate any number of additional statistics off of this distribution of marginal effects (e.g. median, SD, etc.), making it a more robust approach.

**Why your standard errors are probably wrong**

- We compute standard errors not just to compute the statistical significance of our coefficient estimates, but to understand the sampling distribution of our estimates, which in turn helps us understand:
    - Plausible range of estimates
    - Confidence intervals + statistical significance
    - Plausible/theoretical population distributions
- However, in order for our standard errors to be valid, **our error term assumptions must be valid** - if not, our standard errors are not correct. The error term assumptions are as follows:
    - Errors ($\epsilon$) are normally distributed about zero, conditional on $X$ (exogeneity).
    - Errors are independent and identically distributed (i.i.d.).
    - Errors are homoskedastic (constant variance).
- If any of these assumptions are violated, then our standard errors are wrong.

**Fixing your standard errors - heteroskedasticity**

- Sandwich estimator - estimator for the coefficient standard error where in the numerator, each $X$ term's contribution is weighted up or down by some varying scaling factor, instead of a single constant RSE estimate. More specifically:

$$
Var(\hat{\beta}) =  \frac{\Sigma (X_i - \bar{X})^2 \sigma_i^2}{(\Sigma (X_i - \bar{X})^2)^2} = \frac{\sigma^2}{n \cdot var(X)}, \text{under homoscedasticity }, \sigma_i^2 = \sigma^2
$$

- Under the sandwich estimator, we drop homoscedasticity, and we set $\sigma_i^2 = w_i^2$, where $w_i$ is some weighting factor.
- Huber-White estimator - sandwich estimator where $w_i = e_i$, the residual for observation $i$. In effect, this weights observations with larger residuals more in the variation calculation - when residuals are largest at the end range of the predictors, this will tend to increase the standard errors; when residuals are largest near the mean value, this will tend to decrease the standard errors. 
    - The estimator is heteroskedasticity-robust, meaning the standard error will converge to the true standard error as the sample size grows, in other words, **asymptotically valid and consistent**.
    - Small-sample fixes: Huber-White can actually refer to a family of estimators HC0-HC3. The estimator described above is HC0. However, software packages often use HC1, HC2, HC3 estimators which have a slightly different $w_i$ weighting factor but also handle small-sample SE underestimation better. (There are also HC4, HC5 estimators, but these are less commonly used.)
    - HC* stands for Heteroskedasticity-Consistent.

**Fixing your standard errors - correlated errors**

- Correlated errors will also result in underestimating the standard error in normal OLS.
- To fix this, we must first understand the structure of the correlation.
- Autocorrelation: we can use **heteroskedasticity and autocorrelation-consistent (HAC)** errors.
- Newey-West estimator is an extension of the HC0 estimator that adds an additional adjustment for autocorrelation (downweighted cross-terms across residuals and predictors at nearby time lags) to the variance numerator.
- Spatial autocorrelation - **Conley spatial standard errors** are an estimator to adjust for spatial correlation.

**Fixing your standard errors - hierarchical structure**

- Clustered standard errors - estimators to use when we believe clusters, groups, or hierarchical structure exists.
- **Liang-Zeger standard errors** - most common form of clustered standard errors, where we specify the grouping when computing the standard errors - this allows us to account for correlation within errors within each grouping.
    - Work best when you have large numbers of clusters, e.g. over 50. Less than that, and we might want to use **wild cluster bootstrap standard errors**, which are a mix between clustered standard errors and bootstrap standard errors.
- Because we must specify the groupings, the output is also dependent on us specifying the *right* grouping, or making the right assumptions about how errors are correlated/clustered.
- One common approach if you don't know the level at which errors should be clustered is to *cluster at the level of treatment*. 
    - For example, if treatment is assigned at the school level, then cluster errors at the school level. If treatment is assigned at the classroom level, then cluster at the classroom level.
- Clustering decisions often require a lot of subject matter expertise and context, but can be applied quite flexibly to capture various types of error correlation.

**Bootstrap standard errors**

- Bootstrap is a statistical procedure where you use sampling with replacement to estimate the sampling distribution of a particular statistic.
- We can use the bootstrap procedure to also estimate **bootstrap standard errors**.
- Bootstraps don't perform super well on small sample sizes (limits the sampling variability).
- Bootstraps also don't perform well with extreme value distributions or correlated data.

**Additional regression concerns - sample weights**

- In real life, survey samples are rarely drawn truly at random. Some people are easier to survey than others. In addition, some sampling methods don't even try to sample at random, instead sampling based on convenience, location, or any number of other characteristics. 
- When this happens, we want to reweight our *biased* sample so that it is more representative of the population we are hoping to study, in particular if our sampling methods produced a sample that differs from our population of interest.
- This is **weighted least squares**, which is generalized form of OLS with weights, where coefficient estimates are:

$$
\hat{\beta} = \frac{\Sigma_i w_i (X_i -\bar{X_w})(Y_i - \bar{Y_w})}{\Sigma_i w_i (X_i - \bar{X_w})^2}
$$

- In OLS, $w_i$ is any constant $c$.
- **Inverse probability weighting (IPW) / survey sampling weights** - In weighted least squares for sampling adjustments, we weight each individual by the inverse of the probability that they were included in the sample. For example, if we know the population ratio of men to women is 500 to 500, but our sample contains 70 men and 30 women, we would weight men by 500/70 = 7.143 and weight women by 500/30 = 16.667.
- **Frequency weighting** - Another reason to use sample weights is when working with *aggregated data*. When you don't have individual data but you're interested in understanding effects on the individual level, you can weight the aggregated data by the number of individuals associated with a particular group - this doesn't return the loss of between-individual variation, but you can at least weight the aggregated values by the number of individuals they represent.
    - *Ecological fallacy* - by using aggregated data to make statements about the individuals, we are assuming that group-level relationships are extensible to individual-level relationships - this may not be the case.
- **Inverse variance weighting** - used when we suspect the observations or group means have different variances ($w_i = 1/\sigma_i^2$). When applied to aggregate group means, these will produce the same coefficient estimates as frequency weights, but will calculate standard errors differently. Frequency weights use the unaggregated sample size to compute $\sigma$, while inverse variance weights use the aggregated sample size. Therefore, frequency weighting will always produce smaller SEs.
    - To recap, inverse variance weighting is versatile, and can be used in a variety of situations where we suspect heteroskedasticity of the error term:
        - When working with aggregated data and we suspect group means have different standard errors
        - When working with unaggregated data and we suspect observations have different standard errors
        - When conducting a meta-analysis and we are combining estimates with different levels of precision (standard errors)

**Additional regression concerns - collinearity**

- High levels of collinearity between predictors lead to numerical instability and inflated standard errors.
- *Why?* While perfect collinearity leads to unidentifiable coefficients, near-collinearity causes the model to overfit coefficients to the few observations that are not collinear (since for collinear observations the model has no way of optimizing). These few observations have undue impact on the coefficient estimates overall, which is the source of the instability and wide standard errors.
- How to avoid collinearity? Think through your model and why you're adding each predictor in relation to the other variables.
- **Dimensional reduction methods** can also make sure you're avoiding collinearity. These include:
    - Latent factor analysis
    - Principal components analysis
- **Variance Inflation Factor (VIF)** - Another tool that can help us understand whether there's "too much" collinearity. This is defined for variable $j$ as $1/(1-R_j^2)$, where $R_j^2$ is the $R^2$ from regressing $j$ on all the other variables in the model. If $j$ is explained well by the other variables in the model, there exists multicollinearity and VIF will increase proportional to the degree of multicollinearity.
    - VIF > 5 or VIF > 10 are a common rule of thumb for removing a variable from a model for disproportionate multicollinearity.
    - However, we shouldn't use cutoffs blindly - we should think about what we're trying to answer and whether this variable is necessary to keep in the model in relation to our research question or not.

**Additional regression concerns - measurement error**

- *Measurement error*, also known as *errors-in-variables*, is error from when a variable in our data is an inexact representation of the true variable or *latent value*, due to measurement, imprecision, or using a proxy.
- *Latent value / latent variable* - a value or variable that is part of our model, but unobserved.
- *Classical measurement error* in a predictor attenuates effects because it increases variances in the predictor $Var(X)$ while not affecting the $Cov(X, Y)$.
    - In order to fix this, some people just treat the coefficient estimate as a lower bound (or upper bound for negative effects), assuming attenuation due to measurement error.
- Measurement error in $Y$ can also exist, but gets wrapped up into our residual error term in regression, so it's not as concerning as measurement errors in $X$.
- *Non-classical measurement error* - when the error is related to the value of $X$. One example is binary variables, where the value of the variable constrains the possible values of the measurement error. With continuous variables, we could expect certain ranges of values to have higher measurement error than other ranges. Note that without context, this can appear as a form of heteroskedasticity, but the nuance between measurement error and classical heteroskedasticity is the source of the imprecision.
    - Heteroskedasticity is not interpreted to bias $\hat{\beta}$ because we interpret the value as precise, but we interpret measurement error as biasing $\hat{\beta}$ because we interpret the observed value as imprecise or erroneously reported in some way. In order to differentiate between the two, we *need context* as to what would cause heteroskedasticity vs. measurement error.
- When you suspect measurement error exists it's **extremely important** to clarify whether we suspect it to be *classical* (independent of $X$) or *non-classical* (related to $X$ in some way), because the way we handle each case is very different.
    - For more info, see *Measurement Error Models*.
- *How can we address measurement error?*
    - Deming regression & Total Least Squares - accounts for error in both X and Y using a known error-variance ratio
    - General method of moments (GMM) - uses moment conditions built from repeated noisy measurements to estimate parameters consistently without needing the full likelihood
    - Instrumental variables (IV) - a common approach - uses an instrument correlated with true $X^*$ but uncorrelated with the measurement error. See Chapter 19.

**Penalized regression**

What do we do when we have too many candidates for inclusion as controls? How can we perform variable or model selection with a principled approach?

- One way is penalized regression. This takes the objective of OLS (minimizing the sum of squared residuals) and also adds a penalty term $\lambda F(\beta)$ that encourages us to penalize large values of beta coefficients in some way. 
- This is a trick originating from machine learning, usually with the goal of out-of-sample-prediction, but we can also use it for model/variable selection.
- Ridge regression = penalized regression with an L2-norm penalty function; LASSO = penalized regression with an L1-norm penalty function.
- A large value of $\lambda$ increases shrinkage of the $\beta$ coefficients.
- You can apply penalties to not only OLS, but any regression method, such as logit or probit.
- **LASSO** works more effectively as a variable selection operator because its penalty function tends to send a lot of coefficients to zero.
    - In the context of causal inference, note that we don't always want LASSO to perform automatic variable selection - we can avoid this by telling LASSO to always include certain variables in the model, or to add our required variables back in even after LASSO drops them.
- **Post-LASSO OLS** - Because LASSO shrinks variable effects, note that it also returns biased coefficients when it comes to causal inference. This means that for causal inference, a better approach is two-step: use LASSO to select variables in a principled way, and then run OLS on the selected variables so that coefficients are unbiased 
(given the assumptions).
    - **Double Selection LASSO** - Post-LASSO OLS has the risk of introducing omitted variable bias - so economists typically run two separate LASSOs procedure - one predicting the treatment $D$ and one predicting the outcome $Y$ and include the union of controls selected by either step, including the treatment variable.
    - Coefficient p-values from a LASSO variable selection can be unreliable, as with any post-hoc variable selection process.
- *Variables must be standardized before performing LASSO* - this is because the scale of the coefficient is sensitive (in OLS, inversely proportional) to the scale of the variable.

**How do you choose $\lambda$ for LASSO?**

- You can set this manually, or choose it through cross-validation. 
- Using the cross-validation approach means that across a grid of $\lambda$, we can optimize for the $\lambda$ that gives us the best out-of-sample prediction performance.
