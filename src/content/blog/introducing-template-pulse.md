---
title: 'Introducing Template Pulse for Backstage'
description: 'A Backstage plugin that shows which templates people use, how often runs fail, and how long they take.'
publishDate: 2026-12-04
draft: false
cover: ./introducing-template-pulse/template-health.png
coverAlt: 'Template Pulse dashboard with sample data showing usage, success rates, and run times by template.'
walkthroughVideo: https://alibayramli.github.io/template-pulse-demo/template-pulse-demo.mp4
tags:
  - Platform Engineering
  - Backstage
  - Developer Experience
---

Once a template goes live, how do you know if people still use it and whether it runs reliably?

I built Template Pulse to answer those questions using the run history you already have in Backstage. The dashboard shows how often templates run, how often they succeed, and how long successful runs take. You can narrow the view by date, template, team, or user.

## What you can do with it

- **Trace repeat failures.** Open failed runs in Scaffolder to see if they stopped at the same step.
- **Spot slow runs.** Compare the average with the time 95% of successful runs finish within.
- **Check who still uses a template.** Filter by team and see when it last ran.

View your own runs or browse across teams with permission. Copy a link to share your filters.

## Try it

The live demo uses sample data and opens without signing in.

[Try the live demo](https://alibayramli.github.io/template-pulse-demo/) · [Install Template Pulse](https://github.com/alibayramli/template-pulse#add-to-backstage)
