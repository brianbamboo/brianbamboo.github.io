---
title: "Restarting my personal webpage"
date: 2026-12-03
description: "A quick post about how this new webpage is set up."
tags: ["meta"]
draft: false
---

## Motivation 
So this is my first post after the obligatory 'Hello World' post. I haven't updated this personal webpage in a while (Github says the last time was 2021!). 

I was laid off recently from my job as an Analytics Engineer at Netflix, and after spending a bit of time feeling listless about getting back into the workforce, I decided to take an intentional sabbatical or rather, break from work, at least for six months, to pursue some personal goals and interests of mine. Through that, I'm hoping to renew my sense of excitement and purpose about what I want to do for work and why.

As part of this sabbatical, I thought it would be worth restarting my personal webpage, for a few reasons, both personal and practical:

- First, it allows me to share my work in the open - summarizing what I've been doing and what I've learned through my time off.
- Second, it allows me to synthesize my learnings - how can I not only summarize my key takeaways but transform what I've learned into broader concepts and "truths" to carry forward with me into what I do, both in work and in life?
- Third, it allows me to reflect personally and share the emotional journey as well - navigating life post-layoff hasn't been easy, and a lot of that is emotional - while I do have an actual private blog for some of my personal thoughts, I'll also use this space to share some personal reflections on not just what I'm doing and learning through this layoff, but how that process is going - what are the thoughts that go through my head, what are the emotions that I feel, what are the mental challenges that I face?

I'll probably be taking some time to reflect on some of those topics in a separate blog post, but this first one is more about the technical aspects of this blog, specifically how it's set up. 

In this age of AI, part of the reason that restarting this blog was so easy was because I did it with the help of Gemini. 

With that being said, I have no idea what Gemini did, really - so I'd like to take some time to describe how this blog is set up so I understand how exactly each file that Gemini had me put together works together and so I can be more aware of how changes to the blog in the future should be done. I think a workflow like this of letting AI handle the implementation but making sure that one takes the time to build understanding will become more commonplace in the future, so this is me taking time to practice it now.


## How this blog is set up

I started off my prompting Gemini like so:

```
i want to create a github-based website that is also formulated like a blog. i will type my blogposts in VSCode instead of via a CMS interface, which is OK. but can you suggest a simple website structure?
```

It spit out a bunch of technical information that I didn't take the time to read (lol), and I followed it up with:

```
can you walk me through creating this structure step by step
```

after which it walked me step by step through the setup.

### Node and `npm`

I recently upgraded from an Intel-based Mac to Apple Silicon, so I first had to reinstall `node` via `brew install node`. This command installs both `node` and `npm`.

A recap of what both of these are:
- `node.js` is the engine that executes JS code on my computer - it runs build scripts, a local preview server, and enables automation and compiling. Basically, you can think of it as the way that the files in my repo are converted into a format compatible with a web browser.
    - Note: For static sites like my blog, Node is only run at **build-time**, so the live website doesn't actually carry anything from Node - it only uses the compiled artifacts.
    - For dynamic / full-stack apps, Node can also run at request-time, but my blog doesn't need this.
- `npm` stands for **N**ode **P**ackage **M**anager, and it allows me to download pre-built packages into my project (defined in `package.json`). and execute project shortcut commands (like `npm run dev` or `npm run build` via the "scripts" section in `package.json`, which automatically uses tools from my local `node_modules/` folder). For a blog, this could include things such as CSS frameworks, syntax highlighters, or RSS feed and sitemap generators. You can think of `npm` as `uv` (package/project management) for a JS project.
    - The main caveat is that `uv` also handles Python version management, which `npm` doesn't handle - there is a separate tool `nvm` for that, which I am not using in my project.


Even though we break them down separately to clarify what each does, in practice they act as a bundle - `npm` comes installed with Node automatically and runs on top of it, so you use them together as a single toolkit.


### Astro

After re-installing Node and `npm`, I then created a new Astro project using `npm create astro@latest .` - technically, because this repo wasn't, I initialized the scaffolding in a separate folder and then brought it over to the first folder.

Gemini then provided me a shell script to build out a repo skeleton, which I'll copy here:
```
my-blog/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated build & GitHub Pages deployment
├── public/
│   ├── favicon.ico
│   └── images/                 # Shared images (or co-located per post)
├── src/
│   ├── components/
│   │   ├── Header.astro        # Site title, nav links, theme toggle
│   │   ├── Footer.astro        # Copyright, RSS link, social links
│   │   └── PostCard.astro      # Preview card used on home/archive lists
│   ├── content/
│   │   └── posts/              # Where you write posts in VS Code
│   │       ├── 2026-12-03-hello-world.md
│   ├── layouts/
│   │   ├── BaseLayout.astro    # HTML shell, CSS, meta tags, SEO
│   │   └── PostLayout.astro    # Title, date, tags, reading time, prose styling
│   ├── pages/
│   │   ├── index.astro         # Home page (intro + recent posts)
│   │   ├── posts/
│   │   │   ├── index.astro     # Full blog archive / post index
│   │   │   └── [slug].astro    # Dynamic route rendering each post
│   │   ├── tags/
│   │   │   └── [tag].astro     # Optional filtered view by topic/tag
│   │   └── about.md            # Static "About" page
│   └── styles/
│       └── global.css          # Typography, layout width, dark/light tokens
├── astro.config.mjs            # Site URL, Markdown plugins, integrations
├── package.json
└── README.md
```

###
