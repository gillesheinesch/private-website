---
title: "What flying taught me about shipping software"
description: "Checklists, cross-checks and briefings look like bureaucracy until you see what they prevent. Most of them translate straight into how I build software."
category: "Engineering"
date: "2026-12-24"
tags: ["aviation", "software", "checklists", "engineering"]
---

## Two jobs, one habit

I fly for an airline and I build software. People often assume the two have nothing in common, and in the day to day they don't. One happens in a flight deck with a colleague next to me. The other happens at a desk, usually alone.

But aviation has spent decades working out how ordinary people can do complicated things without making the same mistake twice. Very little of that is about flying skill. Most of it is about habits, and those habits carry over.

## Checklists are for the things you know

A checklist does not teach you how to fly. It is there for the steps you have done a thousand times, because those are exactly the ones you skip when you are tired or interrupted.

Releasing software is the same. I know how to ship a new version. That is the reason I don't do it from memory. On my projects the steps run by themselves on every change: check the dependencies for known problems, lint, type check, run the tests, build. If one of them fails, nothing goes out. It is a checklist that can't be rushed.

## Cross-check, then act

In a flight deck, one pilot does something and the other confirms it. Nobody takes that as an insult. Two people catching each other's slips is simply how the system is built.

For code, that is a review before anything merges, and a pause before anything reaches production. My deployments wait for an approval even when I am the one approving. The pause alone is worth it. Reading a change again an hour later, I regularly find something I missed while writing it.

## Brief before, debrief after

Before a flight we talk through what we expect and what we will do if it goes differently. After it, we talk about what actually happened.

The software version is small and unglamorous. Before starting, write down what the change is supposed to do. After it ships, look at whether it did. When something breaks, the useful question is the one aviation asks: what in the setup made this mistake easy to make? Blaming the person, even when the person is me, fixes nothing for the next time.

## Keep it boring

The biggest lesson is the least exciting one. A good flight is uneventful. Nobody on board should have a story to tell afterwards.

I want the same from the tools I build for pilots and crews. They should open, do their job and stay out of the way. That rules out a lot of clever ideas, and it is usually right to rule them out.

Software can afford to be far more relaxed than aviation, and it should be. A bug in a calendar export is an annoyance and nothing more. But the cheap habits, a checklist that runs itself, a second look, an honest debrief, cost almost nothing and pay for themselves quickly.
