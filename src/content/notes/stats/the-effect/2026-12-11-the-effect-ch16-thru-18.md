---
title: "The Effect - Notes from Chapters 16 through 18"
date: 2026-12-11T12:00:00
description: "Notes from reading The Effect chapters 16 through 18."
tags: ["reading", "notes"]
draft: false
---

## Chapter 16 - Fixed Effects

**Controlling for unobserved confounders**

- What if we can't figure out the correct causal diagram that will tell us what to control for? Or what if we can't measure some of the ones we should control for?
- *Fixed effects* is a way for controlling for *all* variables that are *constant within some category*. Essentially, it controls at some fixed level of a hierarchy, or an "individual", whether "individual" means person, company, school, or country, etc.
- What does this mean exactly? Maybe it's easier to see with some examples. By controlling for town, we also control for all variables that are essentially constant at the town-level. By controlling for an individuals person, we also control for all variables that are essentially constant at the individual-level or "fixed over time" (their history, gender - mostly, etc.).
- Note that we do *not* control for variables that *vary* within the control variable (usually over time).
- Note this also means that after controlling for fixed effects, we are no longer able to understand the effect of any nested variable (that was controlled for being fixed over time). This matters if it's important to our regression.

**Fixed effects**

- *Fixed effects* does essentially the same thing as controlling for a categorical variable. It controls for between-group variation and isolates within-group variation.

**Fixed effects regression estimators**

$$
Y_it = \beta_i + \beta_1 X_{it} + \varepsilon_{it}
$$

- Compared to a regular regression, $\beta_i$ now varies (and controls for between-group variation) - this would be the same coefficient resulting from adding a binary control variable for the group indicator.
- *Methods:*
    - (Method 1) Demean the outcome and the predictors (to remove between-group variation and isolate within-group variation), and then run the regression to obtain the slope for within-group variation.
    - (Method 2) Add a binary control variable for every country (except one, or leave the intercept out - this is to prevent perfect linear dependence among the predictors). This is rarely done in practice because it can make regressions very unwieldy if you have hundreds of binary control variables.
- The $R^2$ output from the regressions depending on Method 1 or Method 2 are different. This is because Method 1 uses "within-group variation" as the denominator and Method 2 includes "between-group variation" in the denominator along with the explained variation by the binary control variables.
- Note: While fixed effect estimates can be used to understand "the effect of the control variable controlling for the predictors", they can rarely be interpreted causally because the time-varying variables are (naturally) not fixed over time.
- Reminder: because fixed effects focuses on within-group variation, groups with more within-group variation "count more" when estimating the aggregate relationship of the outcome to within-group variation.
    - You can adjust for this by using weights if needed.

**Two-way fixed effects**

- We can control for multiple fixed effects (e.g. one fixed effect for individual and one fixed effect for year), for example:

$$
Y_it = \beta_i + \beta_t \beta_1 X_{it} + \varepsilon_{it}
$$

- This approach leaves the variance relative to what we'd expect given that individual and given that year (note this is not given that individual in that year - each individual is observed only once in each year - we are differencing out the individual means across all years and the year means across all individuals).
- In order for a fixed effect control to be effective (or do anything at all), it needs to *vary across individuals in a way different from the other fixed effects controls* - for example, if you control for individual, adding another control for city won't help if the city is fixed at the individual level (it's already being controlled for through individual).
- Two way fixed effects are usually estimated using a method called *alternating projections* (details not described here).

**Random effects**

- It turns out that fixed effects is, statistically, a relatively weak way of allowing intercepts vary between individuals. 
- If we don't have a lot of observations per individual, then the individual fixed effects estimates are extremely noisy, which also applies to our (within-group) treatment effect estimate.
- Random effects takes a slightly different approach - essentially, it applies some structure on them - specifically it assumes that the fixed effects $\beta_i$ come from a known random distribution, e.g. a normal distribution.
- The benefits of imposing this structure are:
    - Makes estimates more precise (lowers standard errors).
    - Improves the estimation of the individual $\beta_i$ effects.
    - Uses a weighted average of between and within variation.
    - Solves the same back door problem that fixed effects does if the $\beta_i$ terms are unrelated to the right-hand side variables $X_{it}$.
- In practice, unless you've run a randomized experiment, it's very unlikely that $X_{it}$ is independent of the individual effects. For this reason, **fixed effects is typically preferred to random effects.**

**Clustered standard errors**

- If the error terms are not independent, then OLS will provide incorrect standard errors. For fixed effects, where there are known fixed effects (group structure), it is almost always preferable to use clustered standard errors to mirror the group structure.
- TK
- TK

**Fixed effects in nonlinear models**

- Problems that arise when trying to use a fixed effect in a nonlinear model
    - TK
    - TK
- What can you do instead?
    - Use a linear model with a nonlinear dependent variable (binary or ordinal)
    - Use a nonlinear model that is designed to work with fixed effects (not described in detail here)
- TK

**Advanced random effects**

- *Multi-level model* - a model in which the coefficients themselves are allowed to vary over the samplel potentially with other variables explaining how they vary.
- Modern approaches to random effects are *hierarchical*, or *multi-level*.
- Let's say we have the model:

$$
Y_{it} = \beta_i + \beta_1 X_{it} + \varepsilon_{it}
$$

- We also say that:

$$
\beta_i = \beta_0 + \lambda_1 Z_i + \mu_i
$$

where $Z_i$ is a set of individual-level variables that determine the individual effect.
- Because we are modeling $\beta_i$ directly, it allows us to deal with the correlation between $\beta_i$ and $X_{it}$ (e.g. within $Z_i$).
- In the multi-level structure, $\beta_i$ models the "between group variation", and $Y_{it}$ models the "within group variation".

## Chapter 17 - Event Studies

**What is an event study?**

- Track one "individual" across multiple periods.
- Similar to an "observational" study.
- Other terms: statistical process control, interrupted time series.
- Event studies can be performed with or without control groups.
- There are two things to think about hard when you're trying to do an event study:
    - Is the treatment the only thing that changed from before-event to after-event?
    - How can we close the backdoor (causal path) through Time?

**The tricky part of an event study is closing the backdoor path through Time.**

- Things are *always* changing over time.
- The way to "close the backdoor" is by *predicting the counterfactual*.
- We can:
    - Ignore it (context-dependent - flat trend or small time ranges).
    - Predict after-event data using before-event data (predict a counterfactual).
    - Predict after-event data using after-event data.
- All three options are intended to work only with a "short time horizon" - longer time horizons mean that the event-based predictions are more likely to degrade - unless you have extremely high confidence in your understanding of the data-generating process.

**Event studies in the stock market**

- Event studies are common in the stock market, because we expect that the market is efficient, and takes into account all public knowledge about the company.
- Pick an "estimation period" and an "observation period".
- Use the "estimation period" to estimate a model:
    - Means-adjusted returns model $(\hat{R} = \bar{R})$
    - Market-adjusted returns model $(\hat{R} = R_m)$
    - Risk-adjusted returns model (fit a regression to the estimation period): $R = \alpha + \beta R_m $
- Using the model, calculate the "abnormal return": $AR = R - \hat{R}$

**What can we do with the daily effects?**

- Compute a significance test - calculate standard error of AR on the whole window, and calculate the t-statistic of your day of interest.
- Compute the average daily return or cumulative return on the observation period.
- How can we conduct a significance test on average or cumulative returns?
- *Cross-sectional test* - compute average or cumulative AR across multiple firms to obtain a standard error. This does not account for many things such as time series correlation, increased volatility, correlation between firms, etc.
- Other options (not detailed here): Patell's test, Standardized Cross-Sectional Test, Adjusted Standardized Cross-Sectional Test.

**Event studies with regression**

- A finance event study is good for events that result in a short-term effect spike. What about other types of effects?
- We can try an event study design with regression:
    1. Estimate one regression of the outcome on the time period before the event.
    2. Estimate one regression of the outcome on the time period after the event.
    3. Compare the two regressions.
- Example:

$$
Outcome = \beta_0 + \beta_1 t + \beta_2 After + \beta_3 t \times After + \varepsilon
$$

- Upsides: can get a more-precise estimate of the time effect day by day
- Downside: the effect is shaped by how you define the functional form of the regression (linear, polynomial)
- Downside: Statistical significance tests are not valid if autocorrelation exists
     - You can handle these using heteroskedasticitiy or autocorrelation-robust standard errors (Ch 13)

**Event studies with multiple affected groups**

- Example of a change that affects multiple groups: EU directive that affects every member state.
- We can treat the entire collection of groups as just one group, but this throws out variation, so we're losing information.
- We can treat each group separately and get an effect for each group.
    - This allows you to compute distributions on the immediate/average/cumulative effect.
- We can also computed a fixed effecfts regression across the groups:

$$
Outcome = \beta_i + \beta_1 t + \beta_2 After + \beta_3 t \times After + \varepsilon
$$

- If we want to just calculate the effect spike for a particular day, we can use:

$$
Outcome = \beta_0 + \beta_t \times I(\text{day} = t) + \varepsilon
$$

- This is calculating the effect spike on day $t$, $\beta_t$ with controlling for the baseline in the "reference period" $\beta_0$.
- We should use autocorrelation-robust / clustered standard errors to account for the time correlation as well as the grouped nature of the data.
- If we see "pre-event" effects using this approach, this suggests that our model is incorrectly specified - we should try to understand and build the trend into our model.
- In a multiple-group event study, we need to be careful how we construct a counterfactual - any method that doesn't rely on using other groups to predict counterfactuals is fine.

**Forecasting properly with time series methods - a peek**

- ARMA  = autoregression moving-average model. 
- An AR(1) model looks like $Y_t = \beta_0 + \beta_1 Y_{t-1} + \varepsilon$.
- A MA(1) model looks like $Y_t = \beta_0 + (\varepsilon_t + \theta \varepsilon_{t-1})$.
- An ARMA(2,1) model looks like $Y_t = \beta_0 + \beta_1 Y_{t-1} + \beta_2 Y_{t-2} + (\varepsilon_t + \theta \varepsilon_{t-1})$.
- You can add additional components to an ARMA model:
    - S (Seasonality)
    - X (eXogenous predictors)
    - I (Integration term - differences the daily data instead of forecasting the absolute daily value)
- Incorporating these 3 components produces a SARIMAX model.

**The joint-test problem**

- To some extent: all causal inference designs rely on producing accurate counterfactuals for inference.
- Therefore, all inferences are also dependent on the validity of the assumed counterfactual model.
- How can you feel confident about the counterfactual model? One way is the *placebo test*.
    - Compute the model using simulation under random dates, many of which nothing should have happened - we expect the average effect to be zero.

## Chapter 18 - Differences-in-Differences

**Across within variation**

- Differences-in-differences is basically an event study, where we have an untreated control group.
- What do we need to do to close backdoors?
    - Control for group fixed effects and be left with the "within variation" for each group (closes Group backdoor).
    - Control for time differences across groups to close the backdoor for Time.
- In short, this is: $(treated/after - treated/before) - (untreated/after - untreated/before)$

**Untreated groups and parallel trends**

- The most important requirement for differences-in-differences in for the control to satisfy the *parallel trends assumption*.
- *Parallel trends assumption* - if no treatment occurred, the difference between treated and untreated would remain the same pre- and post-treatment.
- Main things to check for parallel trends assumption (for plausibility):
    1. There's no particular reason to believe the untreated group would change around treatment time.
    2. The treated group and untreated group are generally similar in many ways.
    3. The treated group and untreated groups had similar trajectories for the dependent variable before treatment.
- To test the similarity of prior trends, we can apply a *placebo test*.
- Think about what form of the dependent variable parallel trends should hold for - i.e. the untransformed variable or some transformed version, such as the logarithm.

**Two-way fixed effects**

- The classical approach to perform differences-in-differences is via a two-way fixed effects regression:

$$
Y = \alpha_g + \alpha_t + \beta_1 Treated + \varepsilon
$$

- The coefficient on $Treated$ is the differences-in-differences effect (only for OLS - differences-in-differences can be used with nonlinear regression but the coefficient interpretation requires some additional work).

**Test of prior trends**

- Aside from inspecting the trends visually, we can conduct a test of prior trends by running the following regression:

$$
Y = \alpha_g + \beta_1 Time + \beta_2 Time \times Group + \varepsilon
$$

- If we reject the null hypothesis that $\beta_2 = 0$, then parallel trends assumption likely does not hold and the test of prior trends fails.
- Some researchers attempt to add "controls for trends" to the research design, but this risks controlling away some of the treatment effect as well.

**Placebo test**

- Run the differences-in-differences model for a period where we know treatment did not occur.
- If we find an "effect" for that treatment date, it's likely that the parallel trends assumption does not hold.
- We can also run the placebo test for multiple treatment dates to obtain a distribution and see where the true treatment date fits in the distribution - this is called *randomization inference*.

**Long-term effects**

- How can we modify differences-in-differences to support *dynamic treatment effects* (increasing or decreasing) over time?
    - A common way of doing this is to first generate a centered time variable (subtracting the treatment period such that treatment is at $t=0$).
    - Then, interact the $Treatment$ variable with time indicator variables:

$$
Y = \alpha_g + \alpha_t + \beta_{-T1} Treated + \beta_{-(T1-1)} Treated + ... \beta_{-1} Treated + \beta_{1} Treated + ... +\beta_{T2} Treated + \varepsilon
$$

- Keep in mind that in the dynamic effects approach:
    - The data used to estimate each individual period effect is less than the data used to estimate one aggregate treatment effect - so the precision of our estimates will be worse.
    - All the estimates are relative to the treatment effect in the reference period $t=0$ - this should be zero, but is not estimated by the regression itself.
    - The way to present this graphically is with a series of effect estimates (where the effect at $t=0$ is pinned at zero) and confidence intervals.

**Rollout designs and multiple treatment periods**

- When you have staggered rollouts, you can't just apply differences-in-differences naively, because the relative timing of treatment leads to cross-contamination and violation of parallel trends.
- The Goodman-Bacon decomposition is one way to understand how much of a problem the use of two-way fixed effects is by comparing how much weight the just-treated vs. already-treated comparisons are getting relative to the cleaner treated vs. untreated comparisons.

**Doing multiple treatment periods right**

- Models for dynamic treatment effects can be modified for use with staggered rollout. 
    - First, they separate out time periods when the effects take place.
    - Second, they help us understand the plausibility of prior trends and see how the effect changes over time.
    - Third, because they allow us to see how the effect evolves, they also allow us to separate out violations of parallel trends and fix them.
- How to modify dynamic treatment effects for staggered rollout (Sun-Abraham):
    - First, center each group relative to the treatment period.
    - Next, run the dynamic effects model with centered-on-treatment-time x group membership variables. This allows us to calculate for each treated group, for each centered-on-treatment time period (relative event time), what the treatment effect vs. the never-treated cohort is.
    - We can then choose to create a weighted treatment effect estimate across the groups in any way we want - the standard way is to weight by group size, among cohorts observed at that relative period.
- Another method (Callaway-Sant'Anna):
    - Instead of aggregating the individual staggered estimates into one weighted treatment effect, just estimate a separate treatment effect per individual treatment time.
    - Use inverse probability weighting to improve the estimate.
    - Each group-time treatment effect is based on comparing the outcomes of that group-time vs. the never-treated groups (reweighted using pre-treatment covariates if needed).
    - You can then use these individual group-time treatment effects in various ways: aggregate via weighting, use them to estimate dynamic treatment effects, etc.
- In the basic setup, there is not really a meaningful difference between the Sun-Abraham and Callaway-Sant'Anna approaches.
    - Callaway-Sant'Anna handles pre-treatment covariate adjustment better with doubly robust/inverse probability weighting (Ch 14).

**Picking an untreated group with matching**

- Differences-in-differences only works if the comparison group is good - you really need parallel trends to hold.
- If you have a bunch of untreated groups to choose from, what do you do?
    - Aggregate them (weight if needed), or match them.
- The idea behind matching:
    - Match the untreated groups on pre-treatment covariates (PSM), or produce a set of weights for the untreated groups based on the degree of similarity to the treated groups (IPW).
- You can also use the synthetic control method:
    - Match not only on prior covariates, but also on prior outcomes (Ch 21).

**Benefits of matching**

- Matching provides an additional guarantee against backdoors between "becomes a treated group" and "evolution of the outcome in the post-treatment period".
- More plainly, it's likely that certain groups are treated and others are not *because of certain characteristics* that might have caused parallel trends to be violated *even without treatment* (if observable).
- While we can't prove this is the case, matching gives us additional confidence that we are performing an appropriate comparison by (theoretically) closing backdoors between treatment and evolution of the outcome.
- We can go one step further and use **doubly-robust differences-in-differences**.

**Regression to the mean and differences-in-differences**

- Matching can cause problems in DiD when:
    - We match units from groups with different underlying mean levels on noisy pre-treatment outcomes.
- Even across a large population, those errors do not cancel out: to match a treated unit's pre-treatment value, matching systematically pulls untreated units from the opposite tail of their own distribution, creating regression-to-the-mean bias when temporary shocks fade.
- Note the matching problem is only unique to random temporary shocks:
    - **Random temporary shocks** average out to zero across unmatched groups, unless you match on pre-treatment outcome levels across groups with different permanent averages, which filters the control pool asymmetrically and turns random noise into systematic regression-to-the-mean bias.
    - **Systematic temporary shocks** (like Ashenfelter's dip) break parallel trends right out of the gate, so they bias plain unmatched DiD as well as matched DiD.

**The unfurling logic of differences-in-differences**

- Slope differences-in-differences: we can use differences-in-differences not just for changes in average outcomes, but also changes in relationships - they use the same overall formulation.
- You can also perform quantile differences-in-differences to see how a treatment affects the shape (quantiles) of a distribution.
- There is also a differences-in-differences-in-differences model: DIDID: this is used to help strengthen the parallel trends assumption - this mainly works if treatment affects a geographic or legal area (such as a state or prefecture) but there are known subgroups or subpopulations that are unaffected.
