---
title: "The Effect - Notes from Chapters 19 through 21"
date: 2026-12-22T12:00:00
description: "Notes from reading The Effect chapters 19 through 21."
tags: ["reading", "notes"]
draft: false
---

## Chapter 19 - Instrumental Variables

**Introduction to instrumental variables**

- Instrumental variables are more like using a mold to build a statue, rather than chipping away at a block of marble.
- They use a source of variation that allows you to isolate just the front-door path you are interested in.
- By isolating the front-door path, there are no backdoors by design.
- *Instrumental variables design* - we look in the real world for a source of randomization that has no backdoors, and use that to mimic a randomized controlled experiment.

**Summary of how it works**

- How it works:
    - Use the instrument to explain the treatment.
    - Remove any part of the treatment that is not explained by the instrument.
    - Use the instrument to explain the outcome.
    - Remove any part of the outcome that is not explained by the instrument.
    - Look at the relationship between instrument-explained outcome and instrument-explained treatment.
- Note that this is the opposite of controlling for a variable: when controlling for a variable, we removed the variation explained by the control variable and looked at the relationship between the remaining unexplained outcome and treatment variation. 
- Now, we are looking at the relationship between the variation explained by the instrument.
- This is because *the part explained by the instrument Z is the part with no back doors*.

**Assumptions for instrumental variables**

- In addition to OLS assumptions:
    - Monotonicity - the relationship between IV and the treatment (endogenous variable) is always of the same sign
    - Relevance - $X$ (the treatment) must be related to $Z$ (the instrument).
        - In the simple setup, we get $Cov(Z,Y) / Cov(Z,X)$ as the relationship. We can see that if the relationship is zero, the relationship is undefined.
        - If the covariance is low, this is a *weak instrument* and is likely to jump around due to sampling variation.
    - Validity - $Z$ is a variable that has no open backdoors of its own.
        - Any paths between the instrument $Z$ and the outcome $Y$ must pass through the treatment $X$ or be closed.
- Achieving validity is really hard - it's hard to justify that there exists a variable strongly related to treatment that somehow isn't related to all of the other hard-to-control backdoors that the treatment had in the first place.
- There is a lot of history of IV usage that we thought sounded pretty good but turned out to not work well.

**Examples of validity failing in IV studies**

- Study of effect of population health on economic growth:
    - Acemoglu/Johnson used timing of new medical technology as an IV to study the effect of population health on economic growth. The effect they found was negative.
    - Bloom, Canning, and Fink pointed out that the effect of new medical technology on population health depends on pre-existing population health, which in turn depends on pre-existing economic factors, which then impacts economic growth. After controlling for the pre-existing economic factors backdoor, the relationship between population health + economic growth flipped to positive.
- Rainfall as an instrumental variable
    - It might seem reasonable to treat rainfall as an exogenous variable.
    - Miguel, Satyanath, and Sergenti (2004) used rainfall as an IV for the effect of economic growth on conflict, and find that a negative change of 5pp raises the chances of civil war by 50%.
    - Sarsons (2015) looked at data from India and found that the relationship between rainfall and conflict is similar in areas irrigated by dams and those without dams. This implies that rainfall is causing conflict by some mechanism other than rainfall (since areas irrigated by dams aren't as dependent rainfall for income). Some potential hypotheses: rainfall spurring migration, rainfall making it difficult to riot or protest, rainfall causing spillover from non-dam-fed areas to dam-fed areas, etc.

**How to use instrumental variables properly**

1. Find an instrument $Z$ that truly comes outside of the system due to true randomness of some type (real randomization, or random errors) 
2. Find an instrument that makes the validity assumption *close to being true*.
3. Use IV in settings where randomness is really more believable - in particular in situation with "imperfect compliance".

**Canonical designs**

- There are a few canonical examples of instrumental variables: 
    - Charter school lotteries.
    - Random experiments with imperfect compliance.
    - Judge assignment ($JudgeHarshness$ as an instrument for $Punishment$ to understand the relationship on later outcomes)
    - The military draft as an instrument for military service (or going to college, if not drafted).
    - Compulsory schooling as an instrument for years of education.
    - Direction of the wind as an instrument for pollution.
    - Whether your first two children are the same sex as an instrument for having a third.
    - Mendellian randomization (gene randomization) as an instrument for something else.
- Bartik Shift-Share IV
    - In this design, shared economy-wide trends are combined with the distribution of industries across different regions as an instrument for economic activity.

**Instrumental variables estimators - 2SLS**

- The canonical way to perform IV is *two-stage least squares*, or 2SLS.
    - Regress the treatment on the instrument.
    - Regress the outcome on the instrument-explained treatment.
    - Note that our standard errors are wrong if we just use OLS for step 2, because the instrument-explained treatment is predicted/fitted, so it contains more uncertainty than a normal predictor.
- As a reminder, this produces $Cov(Z,Y) / Cov(Z,X)$ as an estimate of the relationship.
- Upsides of 2SLS:
    - Easy to implement and understand
    - Flexible
- Downsides of 2SLS:
    - Does not perform well in small samples, because there is a higher chance of a "nonzero by random chance" effect between non-$X$ parts of $Y$ and $Z$ showing up (these are uncontrolled backdoors). In a large sample, this will be driven down towards zero due to the law of large numbers.

**Instrumental variables estimators - generalized method of moments estimation**

- GMM is an approach to estimation that is broader than - but can be used for - instrumental variables.
- The idea is:
    - Construct statistical moments (means, variances, covariances) that should hold true based on your model, to then compute the coefficients $\beta$. 
- With a single instrument, GMM produces the same answer as 2SLS.
- Things are more interesting with heteroskedasticity or multiple instruments.
- When the number of instruments > number of treatment / endogenous variables, this is called *overidentification*.
- When your model is overidentified, GMM and 2SLS diverge, and GMM will be more accurate asymptotically, at least if there's heteroskedasticity involved.
- *How does this work, specifically?*
    - In overidentified cases, GMM needs to weight which conditions are more important because it's impossible to satisfy them all, so it weights the conditions by how noisy they are (more specifically, by the inverse covariance of the moments).
    - In large samples, this approach results in less sampling variation and more precise estimates.
- *Limited-information maximum likelihood (LIML)*

**Instrumental variables and treatment effects**

- Instrumental variables estimates a local average treatment effect (we are estimating the treatment effect explained by the instrument).
- Typically, you can think of the treatment effects as being weighted by the effect of the instrument on probability of treatment (for each observation).
- Common terminology used in instrumental variables:
    - Compliers - observations affected by the instrument in the expected direction.
    - Always-takers/never-takers - observations that entirely unaffecgted by the instrument
    - Defiers - observations affected by the instrument in the opposite of the expected direction.
- If all observations are affected by the instrument positively, then we get the the ATE among compliers. Note that this is unlikely.
- We also need to assume that there are no defiers - this produces negative weights, which really mess up the weighted averages.
    - This assumption is the *monotocity assumption* that was mentioned earlier.
    - When using instrumental variables, you should think carefully about whether or not the instrument will cause any effect in the opposite direction for some observations than for the others - this will impact the study validity.
- An example: having two kids of the same gender has been used as an instrument for having a third child.
    - But is it possible that having two kids of the same gender will negatively impact the probability of having a third child? Maybe parents are scared of having 3 children of the same gender? If so, this could violate the monotonicity assumption.

**Checking the instrumental variables assumptions - relevance and weak instruments**

- *Weak instrument problem* - when our instrument $Z$ only predicts $X$ weakly, this makes our estimates very unstable.
- The way you test this is via a *first-stage F-statistic test*, also known as an *underidentification test*.
    - Regress the treatment on the controls and instrument(s).
    - Determine whether this model is significant via a joint F test on the instruments.
- *How big does the F-statistic need to be?*
    - The bigger the F-statistic, the less bias we'll encounter.
    - Weak instruments lead to bias because the instrument will have a non-zero relationship with the error term by random chance.
    - Using this tradeoff, we can calculate the bias with instrumental variables relative to the bias from running OLS on its own.
- *TL;DR*
    - We calculate the F-statistic on the first-stage regression of $X$ on the controls, with and without the instruments.
    - We can calculate $1/F$ as a rough approximation to how much of the OLS bias remains in the 2SLS bias.
        - The $1/F$ approximation breaks down in certain cases, so this should be checked with care.
    - Note that the 2SLS bias could still be large as an absolute number, it just tells us how much of the OLS bias was removed as a ratio.
- *Anderson-Rubin confidence intervals* - an IV approach more robust to weak instruments.

**Testing for validity**

- We want to test if there are any open back doors between the instrument and the outcome $Y$.
- This means checking if $Z$ is related to the second-stage error term $\varepsilon$.
- Why can't we regress $Z$ on the residuals of the second-stage regression $r$?
    - In a one-instrument regression, $Z$ will be uncorrelated with $r$ by definition. (Why?)
- What can we do instead?
    - One approach (**bad**) that you see a lot that doesn't make any sense is to run the second-stage model but include $Z$ as a control.
- *Durbin-Wu-Hausman* test - this test is used to compare the results of two models:
    - One may have inconsistent results if some assumptions are wrong.
    - One relies on weaker assumptions but is less precise.
    - If the two models produce similar results, we can assume the assumptions aren't so wrong, and so we can use the more precise model (the first one).
- In the context of IV, we can use Durbin-Wu-Hausman in two ways:
    1. Compare OLS to IV. If the results are different, we should use IV.
    2. Compare two IV models in an overidentification test. If the results are different, it's likely that our additional instruments are invalid.
- In practice, we perform overidentification tests using other tests:
    - 2SLS: More commonly with Sargan tests - compare second-stage residuals (computed with $X_i$) with the instruments.
        - Sargan requires homoskedasticity (also required under OLS assumptions).
    - GMM: More commonly with Hansen tests.
        - Hansen supports heteroskedasticity and clustering (also works with 2SLS).
- Often these test are used to support usage of a poor (or just plain bad) instrument, which is wrong. Ideally, these tools are used to understand whether a theoretically *good* instrument is just associated with a poor sample. Just because a validity test passes doesn't mean the instrument is automatically OK to use.
- Another issue with IV is that using multiple instruments generates different LATE for each instrument.
    - There are a variety of ways to handle / pool the multiple LATEs (not detailed here).

**How the pros do it - don't just test for weakness, fix it**

- In the single endogenous variable/single instrument case, we can adjust the uncertainty by constructing the CI using *Anderson-Rubin confidence intervals* - this just increases the uncertainty (for accuracy) when we report the IV estimates but doesn't actually fix anything about the weak instruments.
- *Limited-information maximum likelihood (LIML)* - this approach subtracts an additional portion of the residual to obtain the fitted values $\hat{X_i}$, i.e.

$$
\hat{X_i} = X_i - \kappa \hat{v_i}
$$

- When $\kappa = 0$, this is just OLS. When $\kappa = 1$, this is just 2SLS. When $\kappa > 1$, this is LIML.
- Another way of adjusting $\kappa$ is to use Fuller's $\alpha$.
- This approach reduces weak instrument bias, but also reduces precision.
- Formula for k-class estimator:

$$
\hat{\beta}(\kappa) = \frac{\sum_{i=1}^{n} (X_i - \kappa \hat{v}_i)\, Y_i}{\sum_{i=1}^{n} (X_i - \kappa \hat{v}_i)\, X_i}
$$

- Error formula:

$$
\hat{\beta}(\kappa) - \beta = \frac{\sum_{i=1}^{n} \hat{X}_i \varepsilon_i - (\kappa - 1)\sum_{i=1}^{n} \hat{v}_i \varepsilon_i}{\sum_{i=1}^{n} \hat{X}_i^2 - (\kappa - 1)\sum_{i=1}^{n} \hat{v}_i^2}
$$

- As a mental model, we can see how precision decreases with $\kappa$ increasing - the denominator of the error formula decreases, causing the estimation error to swing more wildly. The decrease in bias has to do more with asymptotics, the details of which I won't include here.

**Way past LATE**

- There is a wide literature on approaches to IV estimation that can give ATEs other than LATE. 
- Two mentioned:
    1. Heckman/Vytlacil use an approach where you can bin an instrumental variable that takes on different values, and then average the marginal treatment effect distribution to obtain an ATE.
    2. You can use 2SLS with correlated random coefficients, which try to model unobserved individual variation.
- The intuition: IV only measures the effect on *compliers* - these two methods try to account for the always-takers and never-takers as well.

**Nonlinear instrumental variables**

- It is highly advised not to use nonlinear regression for 2SLS, because it will not behave the way you expect.
- You *can* use a linear probability model in the first stage, but this also comes with all the usual downsides of linear probability models.
- The best approach depends on where you want to model the linearity.
- For binary treatments, we can use Wooldridge's approach:
    - First, run a probit on the first stage (regress treatment on the instrument).
    - Then, use the predicted values in place of the instrument in 2SLS.
- Another way is to run a "treatment effect regression", which directly estimates both the probit stage and linear second stage at the same time.
- The main difference between the two: treatment effect regression has a joint normality of errors assumption, while Wooldridge's procedure does not. If the assumption is wrong, treatment effect regression produces biased estimates, while Wooldridge's stays consistent.
- For binary outcomes, you can use the control function approach:
    - First, regress the treatment on the instrument and control variables.
    - Then, regress the outcome on the treatment, control variables, and first-step residuals.
    - For linear regressions, 2SLS and control function approach will produce the same results.
    - For nonlinear regressions (i.e. linear first-stage on continuous treatment, probit second stage), the control function will work correctly while 2SLS will not.
- If *both the treatment and the outcome are binary*:
    - It's common to use a *bivariate probit model*.
    - We can use the treatment effect regression approach and estimate two probit models at the same time.

**Okay, you can have a little validity violation**

- What kind of inferences can you still get if validity doesn't hold?
- Two popular approaches:
    1. Try to do what you can with a mostly-valid instrument.
    2. Make up for invalidity by using a large number of instruments.
- Instead of throwing out the instrument entirely - we can consider *how bad the validity violation is*, and then come up with a range of plausible estimates based on the range of plausible violations.
    - This is a type of *partial identification*.
- Another approach to come up with *another assumption* that's more plausible than validity: for example, that correlation exists between the instrument and the second-stage error term, but is smaller than the correlation between the treatment and the second-stage error term. 
    - If we do this, this also allows to produce a partial-identification range.
- Obviously, we need to check if our alternative assumptions are plausible - but it's one solution if we know validity seems implausible.
- In the "large number of instruments" approach, LASSO is used to perform instrument selection and control variable selection - details are not provided here, but know that that's another way that invalidity in IV approaches are handled.

## Chapter 20 - Regression Discontinuity

- Real-life example of a cutoff - San Diego/Tijuana border - at this point median income drops from $50,000 to $20,000.
- Terminology:
    - Running variable (also known as a *forcing variable*) - this is the variable that determines whether you're treated or not.
    - Cutoff - the value of the running variable that determines treatment (or not).
    - Bandwidth - the width around the cutoff you consider comparable on either side.
- In real life, a lot of policies are designed with cutoffs in mind.
- Other cutoff examples, time zones, politics (winning with 50.01% of the vote)
- To use regression discontinuity, we need to believe that the discontinuity wouldn't be present *without the treatment*.
- Regression discontinuity is an example of *front-door path isolation* - treatment is isolated through the cutoff.

**How to perform regression discontinuity**

- Steps:
    1. Choose a method for predicting the outcome on each side of the cutoff.
    2. Choose a bandwidth (optional).
- Sharp regression discontinuity - being on either side of the cutoff changes your probability of treatment to 0% to 100%.
- Fuzzy regression discontinuity - being on either side of the cutoff increases your probability of treatment by a step function, but not to 100% - there is some chance of receiving or not receiving treatment on either side of the cutoff.
    - An example of a fuzzy discontinuity is retirement age - there is a jump, but not to 100%.

**Assumptions**

- The assumption underlying regression discontinuity is that the cutoff (and thus the treatment) is the only factor that is causing the discontinuity.
- If there is something else other than the treatment that changes at the cutoff, we may not be measuring exactly what we are intending to (or separate it fromthe effect of other covariates).
- If we use too wide of a bandwidth, the assumption that the two sides are comparable (i.e. observations on either side far from the cutoff) potentially starts to degrade. This is a tradeoff of less sample vs. comparability.
- What kind of treatment effect are we calculating? A LATE around the cutoff; a weighted average treatment effect for those on the margin of receiving treatment.

**How is it performed?**
- Typically, we use heteroskedasticity-robust standard errors.
- Regression discontinuity intentionally omits control variables - the whole assumption is the assignment around the cutoff is as-good-as-random. Adding controls means you don't believe the assumptions required from regression discontinuity.
- It's important to select the right functional shape (as it always is in OLS), but has a particular risk of problems in regression discontinuity as higher-order polynomials behave weirdly near the ends of the regression. Therefore, it's not recommended to go past a second-order polynomial.
- *Local regression* - We can use different kernels, but the high level concept is the regression fits a different set of (weighted) observations for each values of $X$.
    - *Kernel regression* is if we predict the average at each point.
    - *LOESS* is the most common type of local regression - it estimates a local linear or local polynomial regression at each point.
        - Locally estimated scatterplot smoothing

**Uruguay government transfers and political support study**

- This study looks at a poverty alleviation program in Uruguay where a government cut checks to the population at a certain income cutoff.
- They *predicted* income using a variety of other covariates to decide the cutoff, because income itself may have been easy to manipulate.
- They then polled people near the cutoff on government support.

**How to do regression discontinuity**

- There is an `rdrobust` function in R that does the following:
    - Optimally selects the bandwidth.
    - Implements local regression with polynomial order of choice and a triangular kernel.
    - Applies heteroskedasticity-robust standard errors by using each observation's nearest neighbors to apply a heteroskedasticity correction.
    - Applies a bias correction to improve the standard error estimate.

**Fuzzy regression discontinuity**

- In a fuzzy regression discontinuity, we need to use IV to scale the treatment effect to the full size.
- For example, if treatment rates jump 15% at the cutoff, we can assume that we're only seeing about 15% of the treatment effect (our desired comparison is 0% treatment to 100% treatment).
- Veteran-mortgage policy example (details not noted here).

**Placebo tests**

- The whole idea of regression discontinuity is that the only thing changing around the cutoff is treatment, so all back doors are closed. How can we test this assumption?
- Run your model on something that regression discontinuity wouldn't affect (e.g. any control variable).
- You can test on a list of placebos and report the failed tests (even if by chance!)

**Density discontinuity test**

- What about manipulation? There could be cases when assignment to either side of the cutoff is not random, even if it appears to be.
- Sometimes the policy is decided in response to knowledge of who will get the treatment at a particular cutoff.
- Other times, people can manipulate their value of the running variable in response to knowledge of the cutoff (hence why income was predicted in the earlier example).
- In all of these cases the answer is to understand how both the running variable and the cutoff are determined - are they subject to manipulation by any means?
- We can perform a test if we suspect indirect control of the running variable:
    - Check the distribution of the running variable around the cutoff. Does it look like there's a dip on one side that should be on the other side?
    - A big discontiniuty in the density distribution of the running variable suggests manipulaion.
- Note that this test does not entirely rule out the possibility of manipulation, it just allows us to understand the plausibility of our assumptions.

**How the pros do it - regression kink**

- You can also use RDD to look at things other than the mean change at the cutoff.
- The most common thing to look at is the change in the slope of the relationship between the treatment and the running variable.
- You should think of a regression discontinuity with time as the running variable as an event study, with additional assumptions to verify.
- RDD can also be used with sliding cutoffs (e.g. increasing unemployment benefits).
- Differences when modeling treatment kinks:
    - Optimal bandwidth selection procedures are different.
    - Estimating a slope requires a lot more observations (around the cutoff) than estimating a jump in mean.

**Cutoffs cut off**

- *Multi-cutoff design* - when the cutoff changes by group, or across regions, or across time.
- Most common approach is to center the data and pretend there's nothing different.
- `rdms` function in `rdumulti` package - supports cutoffs where multiple cutoffs give different levels of treatment
- In geographic regression continuity, there are two running variables (latitude and longitude).
- In these two/multi-running variable RDDs, you have to pick carefully which cutoff you're comparing against - you can compare against multiple types of cutoffs to construct an "effect curve" of some kind that depends on where you cross the cutoff.

**When running variables misbehave**

- Two potential problems - when the running variable is *too granular*, or when some values are suspiciously more common than others (*heaping*).
- The coarser the bins of the running variable are, the less plausible/flexible the assumptions of comparability are.
- *Donut hole regression discontinuity* - drop observations in a narrow bandwidth around the cutoff to clear out "non-random" observations, including heaping as well as manipulated (indirect/direct control) running variables.
- Another approach to solve heaping is to split the data into "heaped" data and "non-heaped" data and run two separate regression discontinuities.

**Dealing with bandwidths**

- *Efficiency-robustness tradeoff* - the wider the bandwidth, the more observations you have to use (lower standard errors), but the less plausible your assumptions of comparability are (and the more bias you introduce).
- What can you do?
    - Pick a range of bandwidths and see how your effect varies.
    - Let the data pick the bandwidth for you: use cross-validation and predict on the last chunk to determine what bandwidth is the best.
    - Use the "optimal bandwidth choice" approach, which also requires a bias correction.
- Picking the right bandwidth is fairly important, but we won't go into much additional detail here.

## Chapter 21 - A Gallery of Rogues - Other Methods

**Synthetic control**

- Similar to differences-in-differences with matching.
- Pre-treatment difference adjustments are not done with regression, but rather by matching.
- The purpose of matching is to eliminate the prior differences, not to account for the propensity of treatment.
- After matching, the treated and control group should have basically no pre-treatment differences.
- Statistical significance is determined by *randomization inference*, i.e. a permutation test.
- Benefits compared to DiD:
    - No need to rely on the parallel trends assumption
    - Makes the process of selecting a control group more disciplined.
    - Not as sensitive to functional form issues because it doesn't rely on regression.

**Matrix completion**

- Derived from machine learning, works with panel data.
- Use observed pre-treatment data to predict unobserved pre-treatment values.
- Worked better than two-way fixed effects on staggered treatment data.
- Is a super general idea and synthetic control and DiD are just special examples of matrix completion.

**Causal discovery**

- *Causal discovery* is the process of using your data to generate causal diagrams.
- SGS algorithm
    - Examine the variables for conditional association to find relationships.
    - If there is a direct arrow between two variables (in either direction), then there should be a non-zero relationship no matter what variable we control for. So we can try that out.
    - If a relationship moves to zero because of a set of controls, then there is no direct relationship between them.
- This is just a concept of how you can use your data to understand possible *equivalence classes* (diagrams that are supported by your data) if you have no idea what your DAG should even look like. If you do have a theoretically understanding, though, that's probably a good place to start rather than using causal discovery.

**Double machine learning**

- Also known as *debiased machine learning*.
- How double machine learning:
    - Predict $Y$ using your set of control variables somehow and get the residuals $Y^R$.
    - Predict $X$ using your control variables somehow and get the residuals $X^R$.
    - Then, regress $Y^R$ on $X^R$ (residuals from the test set) and get your effect.
- Basically, instead of using regression to "remove the variability from the controls" you are using "any other machine learning method".
- Why use machine learning instead of regression?
     - It can be much better at predicting then regression is - regression has more constraints on functional form, for example, while machine learning can be more flexible through nonparametric approaches (and also hedge against overfitting via train-test sample splits.)
     - Machine learning methods work particular well with lots of controls (high-dimensional data) and also when the true model has lots of interaction terms of highly nonlinear functional forms.
     - Conceptually, *if you can predict it with the control variables*, then *it's explainable by the control variables* regardless of whether the prediction is done with regression or something else.

//

**Modeling heterogeneous effects**

- *Hierarchical linear models* are better than interaction terms in regression if your goal is understanding the full extend of variation in an effect across the sample.
- Regression models an outcome model as varying based on the values of the predictors; hierarchical linear models model coefficients as varying based on the values of predictors.
- Machine learning is also a great way to estimate heterogeneous effects because of its ability to handle a high number of interactions.
- Note that these methods are meant to identify the *distribution of the effect*, **after** you have already identified the effect via some more principled approach. They can also be used to identify the distribution of any *non-causal effect*.

**Causal forests**

- It's straightforward to fit a model to predict the outcome for each observation.
- What if we want to estimate *the effect of X on Y* for each observation? That's tougher (why?).
- *Causal forests* modify random forests for heterogenous treatment effect estimation.
    - In a random forest, we choose splits for our data to minimize prediction error.
    - In a causal forest, we choose spltis for our data to maximize the difference in estimated effect.
    - The difference is in the *splitting criterion*.

**Sorted effects**

- You can already identify individual treatment effects instead of universal average by interacting treatment with every other control variable.
- Sorted effects says, instead of just reporting the average treatment effect, report a distribution of all the covariate-specific (or subgroup) treatment effects via this method.
- Why is this worth mentioning?
    - The authors derived a way to compute accurate standard errors.
    - They also introduced methods for comparing who is in different parts of the distribution (specifically, what values and combinations of covariates tend to sit higher or lower in the distribution).
    - Third, it allows you to summarize heterogeneity in a single dimension (the individual treatment effect distribution) instead of trying to understanding it by every combination of variables (high-dimensional explosion).
- Sorted effects table are especially powerful when trying to clearly interpret nonlinear regression outputs.
- Sorted effects table also allows you to audit the predictor values of black-box machine learning models.
    - Shapley values tell you feature importance in isolation.
    - The value sorted effects brings is the idea of ranking observations by their treatment effect, and then profiling those or comparing two groups (top/bottom 10%) - profiling can be on SHAP values or on predictors.

**Structural estimation**

- First layer to the structural approach - think about the underlying model and then figure out how to estimate an effect.
- Structural modeling does not stop at using a DAG to identify control variables and colliders - someone doing structural modeling would also see what kind of statistical model the theory implies - basically, thinking beyond a limited quantity of "regression-like functional forms" and directly defining the statistical equation to fit.
- This is very technical and mathematical so I'm not smart enough to do it! But it is used more heavily in industrial organization and other economics fields.
- The main point is you don't stop at a fuzzy "circles and arrows" understanding of the relationship between variables - you go one step further and codify those variables and their relationships mathematically, even if that form is different from one of the out-of-the-box regression shapes.
- A risk is *misspecification risk* - if your functional form is misdefined.