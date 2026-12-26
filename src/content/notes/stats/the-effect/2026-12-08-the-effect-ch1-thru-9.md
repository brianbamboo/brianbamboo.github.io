---
title: "The Effect - Notes from Chapters 1 through 9"
date: 2026-12-08T12:00:00
description: "Notes from reading The Effect chapters 1 through 9."
tags: ["reading", "notes"]
draft: false
---

### Chapter 1 - Designing Research

### Chapter 2 - Research Questions

### Chapter 3 - Describing Variables

### Chapter 4 - Describing Relationships

### Chapter 5 - Identification

Key questions:

- *Looking for variation* - How can we find the variation we need and focus on just that?
- *Identification* - How can we use the data generating process to be sure that the variation we are digging out is the right variation?
    - Eliminate variation from potential confounders; often requires theory and *reasonably justifiable* assumptions about the data-generating process. You won't get anywhere without making some assumptions.

Summary of the identification process:

1. Propose a theory for the data-generating process.
2. Based off of the data-generating process, identify potential confounders.
3. Find ways to eliminate variation from those potential confounders to isolate the variation we are interested in.

Example: *Alcohol and mortality*

- Research question: Is alcohol consumption related to increased mortality?
- Data-generating process:
    - Consider five things that lead us to observe someone drinking:
        - Proximity to a bar
        - Level of income
        - Level of education
        - Parents drank growing up
        - Age
    - Consider five things that lead us to observe someone dying:
        - Age
        - Level of physical activity
        - Smoker vs. non-smoker
        - Level of income
        - Family health history
- What are reasons we might see alcohol and mortality related other than alcohol being the cause of mortality?
    - Smokers are more likely to drink, and also have a higher mortality rate.
    - Individuals wih lower level of physical activity are more likel yto drink and also have a higher mortality rate.
    - Same for: family history of drinking, lower level of income, propensity to take risks.
- Certain research questions may not be fully identifiable *because there are too many potential confounders we can think of!*
- **Challenges in (social science) research are not primarily technical** - progress comes from detailed institutional knowledge and a careful and thorough understanding of the data-generating processes that lead to what we observe.
- *It is okay and desirable* to investigate hard problems such as the effect of alcohol on mortality. But preparing for any results to be *questionable* or *exploratory* in the face of the immense number of potential confounders (that can not reasonably be exhaustively closed off) is also to be expected, and just **intellectual humility**.

In summary, when tackling a research question:

- Gather as much context as possible to allow us a thorough understanding of the DGP.
- Acknowledge assumptions or any gaps in knowledge - think about how these might lead our analysis astray.
- Pose reasonable assumptions for gaps in understanding of the DGP and also think about how these assumptions might change our conclusions.
- Perfection is not the goal, but transparency about assumptions and gaps is.

### Chapter 6 - Causal Diagrams

**What is a causal diagram?** A causal diagram is a graphical representation of a data-generating process.

**Cause.** If $X$ causes $Y$, then by intervening to change $X$, the distribution of $Y$ changes as a result.

**Unobserved/unmeasured variable**. A variable that is relevant to the data generating process, but that the researcher either doesn't have access to or could never have access to.

**Latent variable**. An unobserved or unmeasurable variable, often representing a general concept.

We need to make hard decisions and be willing to take a stand on what variables we can omit from a causal diagram and what we can't. Assumptions that are necessary to identify your answer are called *identifying assumptions*. This can be scary, because making your assumptions explicit opens them up to critique. But that critique makes your work stronger.

**Moderating variables**. The value of a third-valuable $Z$ impacts the relationship between $X$ and $Y$. Typically is represented through some interaction between $Z$ and $X$.

### Chapter 7 - Drawing Causal Diagrams

`dagitty` is a browser-based environment for drawing causal diagrams.

Given that we need to limit the amount of variables in our causal diagram (feasibility), how can we tell if we are leaving out anything *important*? It comes down to *how strong* we think the causal links out of that variable are, to either the treatment or the outcome.

You can simplify complex causal diagrams for a variety of reasons:

- Unimportance (to the treatment, outcome, or research question)
- Redundancy (combine redundant variables)
- Mediators (simplify intermediate variables on causal paths)
- Irrelevance (to the research question)

Note that if a variable is critical to the research question, we should keep it in the causal diagram, even if it *could* be simplified.

A causal diagram cannot contain any cycles - it must be a directed acyclic graph. **Why?** Because then a variable can cause itself, and then things becomes unidentifiable.

Our goal is not "right", our goal is "plausible" with transparent assumptions.

The benefit of a causal diagram is it produces **testable implications**. For example, it tells us which relationships *we believe* should be zero or near-zero, and if our data says otherwise, it could mean something about our causal diagram/model is misspecified.

### Chapter 8 - Causal Paths and Closing Back Doors

*Causal path* - the set of arrows and nodes you pass when going from one variable to another on a causal diagram.

After identifying all the paths on your causal diagram, you should be able to categorize them as *Good Paths* and *Bad Paths*.

- Good Paths - the reasons why the treatment and outcome variables are related that you think should "count" for your research question
- Bad Paths - the reasons/paths that shouldn't count; the alternate explanations

Usually, paths where arrows face away from treatment are good paths or "front door paths", and paths where at least one arrow faces toward treatment are "back door paths". However, this depends on the scope of your research question. There are cases in which limiting the scope of your research question means that certain "front door paths" are "bad" or "indirect" effects.

Treatment -> Outcome represents a direct effect.
Treatment -> $Z$ -> Outcome represents an indirect effect.

**How do we close a back door path**? We eliminate variation in at least one of the variables on that path.

*If we can control for at least one variable on all of the Bad Paths* (closing them off), then we have made our research question identifiable.

*Colliders* - a collider is a variable in a causal path that has two set of arrows pointing at it. It's a feature of a particular path, not a particular variable. 

- Paths with colliders on them are automatically closed.
- When you control for a collider, the closed path opens up, unless you control for *another* variable on the path with the controlled collider.

You can also use causal diagrams to run **placebo tests** to understand if your model is correctly specified. This can be done with any two variables on your diagram. You can see what relationships your causal diagram implies should be zero, and then check if that correlation is zero or near-zero in your data.

The seriousness of a placebo test failure is related to the relevance to your research question as well as the magnitude of the failure - if the relationship is strong but is supposed to be zero, this is a bigger problem than a near-zero but non-zero relationship.

### Chapter 9 - Finding Front Doors

It is **really hard** to close All the Back Doors. An alternate approach is to not worry about identifying and closing **all** the back doors, but just focus on **isolating the front doors**.

*How?* The idea is that we can partition the variation in Treatment. The cleanest application of this approach is the **randomized controlled experiment**. These work because they create a form of variation in treatment that *has no back doors*. By definition, randomization creates a treatment assignment (variation) that is unrelated to any other variable.

Side-note: Are randomized controlled experiments reliable? Could knowing you are a part of an experiment change your behavior? It's an interesting thought experiment.

Side-note #2: Like all experiments, the experiment population must be representative of the broader population in order to generalize. Depending on your research question, this may be a strong assumption.

**Natural experiment** - a real-world setting in which some type of randomization has been done for us. Examples: charter school lotteries; lottery winners - randomization exists; it just might not be defined by the researcher.

*How do we determine if randomization exists*?

We need to find a *source of exogeneous variation*. **Exogeneous** means that there is no other variable in our data generating process that is generating it. In an RCT, Treatment is *by definition* an exogeneous variable. However, exogeneous doesn't need to be *actually* random, it just needs to be *as good as* when it comes to our research question and our data-generating process.

4 real differences between RCTs and natural experiments:

- Backdoors can exist. They just need to be controlled for. 
- People don't technically take part in an "experiment" - this data is just interpreted as if it were run as an experiment later.
- Related to the above, we have no control over the population that participates in the natural experiment - and cannot automatically generalize for the non-participating population (without making some assumptions).
- Natural experiments will never be "true" randomization - you will still need to state your assumptions and think about plausibility.

*What is the front door method*? If we can identify a mediator $M$ that lies on the causal path between Treatment and Outcome and only drives Outcome through Treatment, then we can estimate the effect of Treatment on $M$ and $M$ on outcome, controlling for treatment, in order to get the effecft of Treatment on Outcome without needing to close all the backdoor paths. However, using the front door method relies on the assumption that $M$ exists and fulfills the above criterion, which is apparently rare in practice.