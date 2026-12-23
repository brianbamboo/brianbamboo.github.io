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

## Chapter 21 - A Gallery of Rogues - Other Methods