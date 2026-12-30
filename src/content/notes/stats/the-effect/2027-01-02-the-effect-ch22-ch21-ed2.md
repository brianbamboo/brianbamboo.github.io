---
title: "The Effect - Notes from Chapter 22 and Chapter 21 from the 2nd edition"
date: 2027-01-02T12:00:00
description: "Notes from reading The Effect chapter 22 and chapter 21 from the 2nd edition."
tags: ["reading", "notes"]
draft: true
---

## Chapter 22 - Under the Rug

**Statistical model uncertainty**

- How to deal with statistical model uncertainty in a principled way?
    - Assume you have a set of variables $W$ that you aren't sure you need to include as controls in your model.
    - Estimate every possible model including a combination of those variables (or a principled subset).
    - Show the distribution of all the possible effect estimates which tells us how much model specification uncertainty is related to the particular predictor combination.
    - If it's narrow, then it tells us $W$ doesn't matter much; if it's wide, then our model is sensitive to additional controls.
- *Bayesian model averaging* - not just report the simple distribution, but also weight various models by how likely they are to be true (e.g. how well each model explains the data is its weight).

**Measurement and validity**

- You should always consider how the data was generated and whether there could be measurement errors or other issues with data validity / quality. 
- Was the sample random? Are there survey / sample weights?

**Construct validity**

- *What does our data actually measure?* Let's say we are trying to measure trust. We can get this in a survey number, but *does it actualy measure trust*? 
    - Are people able to self-report *trust*?
    - Do people use the same scales for trust?
    - How do people define trust? Is that the same definition that you intend?
- *Conjunction fallacy*
     - Is it more likely that Linda is a bank-teller and a feminist, or just a bank teller?
     - After a story that suggests Linda is a feminist, respondents are more likely to select the first choice.
     - This changes if the question is worded to emphasize the "probability" interpretation of "more likely" as opposed to the "conversational" interpretation.
     - So, survey wording matters.
- One way that psychometrics tackles construct validity is by taking multiple measures of the same concept and then combining them with factor analysis or structural equation modeling.

**The observer effect**

- In social science, scientific subjects know they're the scientific subjects.
- This could cause them to alter their behavior.

**Processing data**

- Even with *good* data collection, there are choices to be made in data processing and cleaning.
- Which observations are mistakes? Which observations are irrelevant? What observations should be dropped?
- How should the free responses be transformed for use in a model?
- What variables should be transformed or binned vs. not?
- Reasonable people will process data in different ways.
- Data cleaning is a *human process*, subject to error and choices like any other human process.
- *Multiverse analysis* - run model through different cleaning processes to see how the results differ.

**Missing data and data imputation**

- How should we handle missing data?
    - *Listwise deletion* - just delete observations with missing data.
        - Think about how this might change your population based on the type of missingness.
        - For NIU, likely fine. For MCAR, it reduces sample size but could also be fine.
        - For MAR and MNAR - could meaningfully change the study population - worth noting.
- Reasons for data to be missing:
    - *Not in universe* - the variable doesn't apply to the observation (this is expected).
        - Example: maiden name variable missing because user is not married.
    - *MCAR* - missing value is entirely unrelated to the values of any variable.
        - Example: survey randomly drops name variable across all regions (server issue).
    - *MAR* - missing value is random, conditional on the values of any other variable.
        - Example: survey randomly drops name variable in a particular region (regional ISP issue).
    - *MNAR* - missing value is related to the variable itself.
        - Example: survey silently drops name variable when it has invalid characters.
- *Missing data imputation* is a whole field in itself - popular ways:
    - Mean imputation - simple but usually too naïve - should be applied case-by-case
    - Single imputation:
        - Predict the variable that has missing values with other variables in the data.
        - Fill in missing data with predicted values.
        - Use any type of prediction model to do so.
    - Multiple imputation:
        - Resample regression coefficients and predicted variable values.
        - Predict the variable a bunch of times under the perturbed/redrawn models and create a separate imputed dataset for each.
        - Estimate the model a bunch of times and combine the results at the end using Rubin's rules.
    - Missing imputation is usually designed to work with MAR or MCAR data. It *can* be done with MNAR, but we should model it based on what we expect the missing data mechanism to be - the whole point of MNAR is that we don't expect the available data to resemble the missing data by default.

**Estimating a model with missing data**

- Alternatives to imputation: 
    1. Just create a value for the missing data (easiest with categorical data) but can introduce bias.
    2. *Full information maximum likelihood* - pick the model (parameter values) most suggested by your observed data.
    3. *E-M algorithms* - Converge to a model by running an iterative two step process:
        - Expectation step - given an initial set of parameters for a fixed model, compute the expected log likelihood.
            - Intuitively, what is the expected log likelihood?
                - A sum of all possible cases for the missing data weighted by the conditional probability of each case occurring.
                - Basically, after the E step, we have a set of values we can use as our "full data" to perform the maximization step, even if some of the expected values are "nonsensical" to impute. 
                - This is why we draw a distinction between "taking the expectation" and "imputing data", though you can roughly think about it as a iterative process of "imputing" improved values each round. For the final imputation, though, you would take the most likely "sensible" value (particularly important with binary variables, etc.)
        - Maximization step - given the expected log likelihood, find the most likely model (update the parameters to maximize the likelihood).
- Just like imputation, these methods are mainly designed to work with MAR or MCAR data; usage with MNAR still requires care and thought about the mechanism behind the nonrandom missingness.
        

**SUTVA**

- One unit's potential outcome depends only on its own treatment - not on other units' treatments or hidden versions of that treatment.
- There are two main concerns:
    - Consistency: a given treatment level means the same thing with respect to potential outcomes - no unmodeled variations that lead to different outcomes.
    - Spillover/interference: one unit's assignment affects another unit's outcome.

**Nonexistent moments**

- There exist pathological distributions where the mean and variance do not exist, mainly fat-tailed distributions - commonly showing up in *power law distributions*.
- These are problematic because 1. a lot of statistical methods rely on *defined moments* and 2. fat-tailed distributions are noisier.
- Logarithms are the typical way of "normalizing" fat-tail skew, but they also only go so far.
- Another way to handle is *quantile regession* that tries to predict a percentile instead of a mean; this is more robust to fat-tailed distributions.
- If we have an idea of *which* power law distribution we are working with (there are many - Pareto, Lomax, Cauchy, Student-t, log-normal), we can use maximum likelihood to help us estimate the model.

**The treatment mystery**

- In observational studies, if we have two comparable groups, then why do these units have differences in treatment at all?
- *Twin studies* - common to understand differences between two individuals that share a lot of the same characteristics - but if they have different levels of education, are they that identical after all? Are they that comparable?
- Is the treatment difference *really just random* or is there something else we didn't account for?
- This is a particular issue to think about in observational (non-RCT) studies.

## Chapter 21 - Partial Identification