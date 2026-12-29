---
title: "The Effect - Notes from Chapters 14 through 15"
date: 2026-12-28T12:00:00
description: "Notes from reading The Effect chapters 14 through 15."
tags: ["reading", "notes"]
draft: false
---

## Chapter 14 - Matching

- Why do we match? Because choosing a sample in which there is no variation in a variable $W$ closes any open backdoors that $W$ sits on. 
- *Matching* is the process of closing back doors between treatment and outcome by constructing comparison groups that are similar according to a set of matching variables.
- Matching and regression are two different approaches to closing backdoors.
    - Matching reduces differences in the distribution of the matching variables between control and treatment (reducing or eliminating between group variation). 
    - Regression minimizes the sum of squared residuals given a set of control variables by choosing the coefficients on the treatment and control variables (control variables are the way that regression controls for between group/predictor-value variation).
    - Overall, matching is more flexible (less assumptions on functional form and residual distribution) and avoids extrapolation in extreme areas of the predictor distribution as well as areas where the control and treatment groups have no overlap.
    - However, matching drops unmatched units (shrinking the effective sample size and potentially changing which population the estimate applies to) and typically produces higher variance estimates than regression when the regression model is correctly specified.

**Weighted averages**

- Matching methods create a set of *weights* $w$ for each observation, designed to make the control and treatment groups comparable.
- We then construct a *weighted mean* to estimate the treatment effect.

**Where do the weights come from?***

- There are many types of **matching procedures**, or ways of generating weights.
- What they have in common: use a set of *matching variables* to construct a set of weights that *reduces between-group variation* in the matching variables.
- Example:
    - Suppose you have a control group that is 500 men and 500 women, and a treatment group that is 80 men and 20 women.
    - You can create naïve weights as follows:
        - Control men = 80/500 = 0.16 weight
        - Control women = 20/500 = 0.04 weight
    - The reweighted gender balance in control is:
        - 0.16 * 500 = 80 men
        = 0.04 * 500 = 20 women.
    - So now the gender backdoor has been closed! (in this single-variable backdoor toy example. Of course, in real-life there are likely more backdoors to account for.)
    - This matching procedure produces an ATT (average treatment effect on the treated), by matching the treatment distribution.

**Matching in concept: a single matching variable**

- Choices to make:
    1. What are our matching criteria (variables)?
    2. Are we selecting matches (observations) or constructing a matched weighted sample (creating observation weights)?
    3. If we're selecting matches, how many?
    4. If we're constructing weights, how will weights decay with distance?
    5. What is the worst acceptable match?

**1. What will our matching criteria be?**

- Two main approaches - distance matching and propensity score matching.
- *Distance matching* - observations are similar if they have similar values of the matching variables.
- *Propensity score matching* - observations are similar if they have similar probability of treatment (treatment propensity).
- Key difference:
    - Propensity score *does not* try to balance the matching variables, as long as the overall treatment propensities are similar.
        - In expectation, this will happen naturally, but it is not a *goal* of the PSM process.
    - Distance matching *does* apply a penalty for significant differences in any of the matching variables.
- Note that we are only interested in closing backdoors (variables that affect both the treatment and the outcome).
    - If we match on variables that aren't confounders, that can harm the estimate.
        - Controlling for colliders and mediators introduces bias.
        - Controlling for instruments can increase variance.
            - Since instruments predict treatment, it will push treatment propensity towards more extreme values and reduce areas of common overlap, which is undesirable for matching.
            - If unmeasured confounders remain, controlling for the instrument (and removing the quasi-random variation) can amplify the remaining bias by the confounders.
        - Controlling for outcome-only predictors can reduce variance by explaining extra variation in the outcome. However, including these incorrectly in the propensity score model can introduce extra noise.
    - If we also fail to include matching variables that are confounders, that can also harm the estimate.
- Note that *building a propensity score model with a regression approach relies on regression assumptions*, but PSM can also be conducted with a non-parametric model.

**2. Are we selecting matches (observations) or constructing a matched weighted sample (creating observation weights)?**

- Selecting matches - picking control observations to be *in* or *out* of the matched control sample.
- Constructing a matched weighted sample - for each treated observation, look at all the control observations and weight by distance (e.g. kernel weighting, among other methods).
- Selecting matches can be more interpretable but less desirable statistically (less stable) than using a weighted approach.
- If you are using propensity score matching, you should **definitely** use the weighting approach.

**3. If we're selecting matches, how many?**

- Methods: one-to-one matching; *k*-nearest-neighbor matching; radius matching (calipers to limit the distance).
- Also decide: matching *with* or *without* replacement.
- The decisions come down to the bias-variance tradeoff:
    - Including more matches introduces bias (less accurate candidates included and backdoors potentially left open due to less plausible comparability) but reduces variance (more stable estimate, lower sampling variation).
- For deciding *with* or *without* replacement:
    - *With* replacement could increase variance but reduce bias (best match to each observation, but less observation independence / effective sample size results in higher sampling variation).
    - However, one benefit of *with* replacement is the matching is not order-dependent, which is not the case in matching *without* replacement.

**4. If we're constructing weights, how will weights decay with distance?**

- Main approaches to weighting: *kernel-based matching estimators* and *inverse probability weighting*.
- *Kernel function* - a function that takes a distance as input and outputs a weight.
    - A popular kernel is the *Epanechnikov kernel*, which is defined as $K(x) = \frac{3}{4} (1-x^2)$ for $x \in (-1, 1)$, where $x$ is the bandwidth-scaled distance $d/h$ ($d$ = distance, and $h$ = bandwidth).
    - The *Epanechnikov kernel* is also popular because it minimized asymptotic mean integrated squared error, which is the difference between a variable's estimated and actual densities.
    - Variables should be standardized before calculating distance so the different variable scales do not factor into the difference.
- After computing the kernel weights, we can then compute a "weighted mean of untreated matches" to compare to each treated observation.
- *Inverse probability weighting*
    - Designed for use with a propensity score.
    - Each observation is weighted by the inverse of the probability that it had the treatment value it had.
    - Intuitively, this makes the treatment and control group more similar because:
        - The largest treatment weights go to the treated with the lowest treatment propensity, so we upweight observations that are *most like the untreated group*, and vice versa.
    - Weighting groups with IPW gives you an *ATE*, instead of just an *ATT*.
        - In this approach, the treatment weights reweight the treatment group to effectively represent a pseudo-treated full population.
        - The untreated weights do the same thing to obtain a pseudo-untreated full population.
        - In the *ATT* example, we only weighted the untreated to match the treated (unchanged) population.

**Inverse probability weighting**

- Weighting is the preferred matching method to estimate causal effects as long as you've got a big enough sample and a flexible way to estimate the propensity score.
- Downsides:
    - IPW can be unstable with extreme treatment propensity values (observations can get huge weights and dominate the effect).
    - One approach to dealing with this is to *trim* extreme propensity values, but this comes with the expected downsides of discarding information.
    - Another approach is to turn propensity scores into odds ratios ($p/(1-p)$) and then rescale the odds ratios in treatment and control separately so they add up to 1.

**5. What is the worst acceptable match?**

- *Calipers* or *bandwidths* are used to set the maximum distance (or difference in propensity score) allowed for an acceptable match.
- Usually defined in *standard deviations* of the matching variable or propensity score.
- In *exact matching* the caliper is set to 0. 
- In *coarsened exact matching* the caliper is set to a predefined bin width.
- Selecting the correct caliper/bandwidth is a decision that has a bias-variance tradeoff.
    - A wider bandwidth has higher potential bias and lower variance, and vice versa.
- There is literature on *optimal bandwidth selection* that provides methods to select optimal bandwidths based on some optimization criterion (details not provided here).

**Multiple matching variables**

- When matching on multiple variables, you can also use a combination of matching procedures, for example, if trying to understand the effect of a policy change: exact match on industry, but distance or propensity score match on other attributes.

**Distance matching**

- *Mahalanobis distance* - distance between $A$ and $B$ that accounts for both variable scales and correlations between the matching variables via the inverse covariance matrix $\Sigma^{-1}$ (whereas the square root of summed squared differences on standardized variables alone is standardized Euclidean distance).

$$
D_M(x_A, x_B) = \sqrt{(x_A - x_B)^T \Sigma^{-1} (x_A - x_B)}
$$

- *Why is it helpful to multiply by the inverse of the covariance matrix?* It keeps our matching procedure from matching multiple times by a latent characteristic that is correlated with multiple predictors. By accounting for the covariance, the intuition is it only matches on a correlated characteristic "once", even if that characteristic shows up in multiple predictors.
- *Curse of dimensionality*
    - The more matching variables you add, the further away things seem (the harder it is to find an acceptable match at a fixed bandwidth).

**Coarsened exact matching**

- Instead of collapsing all variables into a single distance variable to match on, we match on every single variable (coarsened matching/bins for continuous variables).
- Bins need to be constructed carefully, as they can be a way to leave back doors open.
- This approach is very computationally expensive for high numbers of matching variables but aims for "exact" matching.
- Treated and control observations are kept only if they have at least one match in the other group; matched treated units get weight 1, and matched control units are weighted by the treated-to-control count ratio within their matching bin combination (scaled by the overall matched control-to-treated ratio).
    - Note that there doesn't necessarily need to be a "matching" procedure - you can just compute the weight by aggregating the count of treated/untreated in each bin.
- CEM should not be used with small sample sizes and a large number of matching variables, because it will likely lead to low percentage of matches being found and large percentage of observations being dropped - you should check the match rate (or drop rate) to understand whether you should continue using CEM.
- CEM is popular in *big data/data science* because there are usually a sufficient number of observations / large sample size. Exact matches are also sometimes called *doppelgangers*.

**Entropy balancing**

- The idea of *entropy balancing* is that instead of aggregating and matching, we *enforce restrictions* on the distance between treatment and control based on *moment conditions* (mean, variance, skew, etc.).
- Sort of like "the method of moments but for matching".
- The idea is to set up a Lagrange multiplier and solve the weight-searching problem - a straightforward idea, but implementation can be complex.
- The main benefits of entropy balancing as an approach are that the matching criteria are directly specified (and solved for). In PSM, you need to iteratively match and check for balance, etc. However, both are still subject to the same causal DAG assumptions.

**Propensity score weighting with multiple matching variables**

- While you can use the propensity score to *match*, modern advice is to directly use *inverse probability weighting*.
- How should we estimate the propensity score?
    - Typically this is done via logit and probit regression, but any nonparametric method can also be used.
    - Anything that is a backdoor between TreatmentPropensity and Outcome should be included in the propensity model.
    - To validate a propensity score model, you can run a *stratification test*: within bins of TreatmentPropensity, are matching variables still related to the treatment?
        - If the propensity score model captured treatment assignment well, then within bins there should be no more link between matching variables and treatment (matching variables should be balanced across control/treatment within each bin).
        - If the stratification test reveals imbalance (and bin width is specified correctly), there is something wrong with the propensity score specification.
- When to use a non-regression based method for PSM?
    - Whn we expect high degrees of nonlinearity and high dimensionality (for matching variables).
    - Lots of candidates, but *high dimensional propensity score estimation* is a good tool.
    - Machine learning is also good at predicting stuff with a lot of dimensions/variables - two common methods are *regularized regression* and *boosted regression*.

**Assumptions for matching - conditional independence**

- In addition to regression assumptions (when using a regression method for propensity score modeling), the main assumption that applies in matching is the *conditional independence assumption* - this says that the set of matching variables we've chosen is enough to close all back doors.

**Assumptions for matching - common support**

- *Common support* is the assumption that there are appropriate (and *substantial*) control observations to match each treated observation against and vice versa, whatever matching method you choose.
- Common support is fairly easy to check for - you can compare matching variable distributions or propensity score distributions between control and treated. The distributions themselves don't need to match, because you can reweight - but if there are no observations in a particular band, that's a potential problem (poor comparability and/or dropped observations), or if there are few observations, that could lead to higher sampling variation.
- In propensity score matching, we should also check that propensity scores aren't bunched near 0 or 1, as well (leading to extreme inverse probability weights).
- We can also check for match rate/drop rate in addition to comparing the distributions to understand how big of an issue we're encountering (or not).
- A common practice is to limit the matched data to the range of common support, but again, the amount of dropped data under this constraint should be taken in account.

**Assumptions for matching - balance**

- *Balance* is the assumption that our approach to selecting a matched group has closed back doors for the variables that we are interested in. In the real world, we'll never get *perfect* balance. So how do we check if balance is *good enough*?
- In terms of how to do it - we can check for balance, and if it's violated, we can go back to the matching procedure - so it's an *iterative process*.
- *Balance table* - a common way of checking for balance. Compare means and standardized mean differences before and after matching, and also report the p-value from a difference in means test. We should expect no significant difference in means for "good" balance. We can also run a *Kolmogorov-Smirnov (K-S) test* to compare the distributions.

**Estimation with matched data**

- While calculating the weighted mean is easy, standard errors are not, because uncertainty from estimating weights for the matching method is not captured; we need to adjust for this so the standard errors are accurate.
- This is complex and typically we should rely on the matching software to adjust for us.
- An exception is the *bootstrap standard error* which can be applied to matching estimates. We can re-sample with replacement and run our matching procedure many, many times to obtain an empirical distribution of the estimate uncertainty. However, bootstrap standard errors are only advisable when we are conducting "weighted observation" matching, and not "selecting observations in/out" matching.

**Combining matching and regression**

- You can run a regression on matched data and include the propensity score in the model. However, in general IPW is preferred because it doesn't assume a functional form between treatment and outcome; the downsides of using the wrong functional form in regression are high compared to the benefits. 
- If you want to carve the treatment effect up with interaction terms, outcome regression generally handles this more smoothly than vanilla IPW, because IPW may encounter cells with tiny numbers of observations compared to regression which smooths the relationship.
- *Doubly-robust estimation* is the preferred way of combining IPW and regression, and it takes the best of both worlds - if just one of the regression model or propensity score model is misspecified, the model will still work (unless both are misspecified.)
    - This is a characteristic of one of any number of *doubly robust estimators* - not just one.
- *Wooldridge doubly-robust estimator* procedure:
    - Estimate propensity score $p$ and obtain the inverse probability weights.
    - Estimate the outcome regression using only treated observations, with the matching variables as covariates and IPW as weights (weighted regression).
    - Repeat only using untreated observations.
    - Produce predictions for "treated" and "untreated" on the whole sample using the two outcome regressions.
    - Compare the predictions to estimate the causal effect; use bootstrap to obtain standard errors (or the Wooldridge heteroskedasticity-robust errors described in Wooldridge (2010))
- *Augmented inverse probability weighted estimator (AIPWE)*
    - Main difference from Wooldridge - include an augmented term in the final weighting that adjusts the results based on the degree of misspecification.
- *Entropy balancing* - already discussed above, is doubly-robust - even though the forms are not defined explicitly, a *log-linear* form is implied for the treatment odds model and a *linear* form is implied for the outcome regression. As long as one of those is correct, entropy balancing will produce the correct effect.

**Matching and treatment effects**

- One cool thing is that matching can give you just about any treatment effect average you want.
- Matching by selecting observations to compare to treated gives you an ATT.
    - While regression gives a *variance-weighted* treatment effect, matching gives a *distribution-weighted* treatment effect.
- Matching by standard IPW gives you an ATE, though you can adjust weights to produce other kinds of treatment effects.

**Getting other treatment effects from matching**

- To get an ATUT, just reverse the matching procedure.
- You can then weight the ATT and ATUT to get the ATE, or just use standard IPW as already mentioned.
- To get ATT using IPW, weight the untreated group by $p/(1-p)$. For ATUT, weight the treated group by $(1-p)/p$.

## Chapter 15 - Simulation

- *What is simulation?* The process of using a random process that we have control over to produce data and statistics that help us understand, summarize, and describe the process.
- Because you control all the inputs, you know what the model should output (and can use any unexpected output to debug).
- Simulation is a great first way to check if a tool or method makes sense before diving into it with real, messy data.
- Simulation is particularly powerful to understand *sampling variation and standard errors*.
- Simulation also helps us understand *how robust an estimation method is to violations of its assumptions*.

** Specific cases of creating data**
- To create panel data, create an individual-data set (with individual predictors) with an individual-time data set (with time predictors) and merge/cross the two when creating the outcome variable $Y$.
- Heteroskedasticity - *vary the variance* by observation*, usually by making the variance depend on the predictor values - make sure it is not set to a constant value.
- Clustered data - create a clustered error term at the group level to add to the outcome *in addition* to the *random error term*.

**Power analysis with simulation**

- *Why is it a good idea?* Really tiny effects are hard to find - we need higher $var(X)$, lower $var(\varepsilon)$, higher sample size $N$, and less correlation between X and the controls.
- Low power means not only "you won't find the real effect", but also that "the effects you find are more likely to be false or inflated".
- This is because low power implies you don't have sufficient sample size to detect an effect relative to the effect you expect. Because of the small (relative) sample size, sampling variation (noise) is also likely to be disproportionate. So the ratio of signal to noise will be lower, and significant effects are more likely to be noise-driven than in high-power studies.
- Prediction error is mainly about how much Y varies with the "total variation" represented by all the predictors. 
- The coefficient standard error is about maximizing "uncorrelated variation" with other predictors which aids in coefficient identification. The more correlated predictors are, the less certain we are about the split of the effect.

**Power analysis summary**

- Power analysis depends on 4 key pieces (5 including power):
    - The true effect size (unobserved)
    - The amount of variation in the treatment (not shared with controls)
    - The amount of unexplained variation in the outcome $Y$ (aka residual noise)
    - The sample size
- With these 4 pieces, we can compute the power. Or hold any other 4 variables constant and solve for the fifth.
- Intuitively:
    - True effect size = a higher magnitude effect is easier to distinguish from another (easier to be statistically different)
    - Variation of the treatment = the information provided by the treatment about the signal = more variation is better
    - Residual noise = the random noise that competes with the signal = less noise is better
    - Sample size = more sample is more information = higher is better
- Statistical power = true positive rate.

**Bootstrap simulation**

- Sampling with replacement - can be done on real data.
- Bootstrap follows some basic assumptions - if the data is clustered, use the clustered bootstrap, if the error terms are correlated, there needs to be adjustments.
- *Bias correction in bootstrap procedures* - BCa confidence intervals look at the proportion of times that a bootstrap estimate is lower than the non-bootstrapped estimate and the skew of the distribution and then generate CIs that account for this, which can be used for hypothesis testing.

**Bootstrap variants**

- *Clustered bootstrap* - use with clustered or panel data.
- *Block bootstrap* - same as clustered bootstrap with a different name by convention when resampling on time series data.
- *Residual resampling* - run the model to obtain the residuals, lock X and then resample the residuals to see how it changes the model.
    - One way of answering the question "how sensitive is our model to noise?"
    - As opposed to the normal bootstrap that answers "how sensitive is our estimate to the data"?
- *Wild bootstrap* - works with heteroskedasticity as well as clustered data.
    - Follow the general outline of residual resampling, but first transform + multiply the residuals before estimating and iterating.
    - There are a few choices for transformation function - Martin (2017) - Wild Bootstrap - is a recommended introduction.