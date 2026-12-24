---
title: "Why I turned my roster PDF into a calendar file"
description: "Every month the roster arrives as a PDF. RosterX is the small tool I built so it lands in my calendar instead."
category: "Projects"
date: "2026-12-24"
tags: ["rosterx", "aviation", "side project", "calendar"]
---

## A document that no calendar can read

If you fly for an airline, your month arrives as a PDF. The crew planning system produces it, and it lists every duty: check-in times, flight numbers, routes, days off, standby.

It is a perfectly good document for reading. It is useless for everything else. My calendar can't open it, and the people who want to know when I'm home can't make much of a page full of airport codes.

So for a long time the routine was the same as for most crew members. The roster comes out, you sit down, and you type your month into your phone one flight at a time. Then the roster changes and you do part of it again.

## What RosterX does

[RosterX](/projects/rosterx) is the tool I built to stop doing that. You drop the roster PDF onto a web page and get back an .ics file, the format every calendar app understands. Import it into Apple Calendar, Google Calendar or Outlook and the month is there.

Most of the work went into the details that only matter once you use it every month:

- **Check-in events.** Some people want the report time as its own entry, others only want the flights.
- **Alerts.** A reminder before a duty is useful. Twenty of them on a busy week are not, so it is a setting.
- **Merged flights.** Four sectors in a day can show up as four entries or as one block for the whole duty.

None of this is hard computer science. It is a parser, a few options and a file download. What makes it worth having is that it does one job and gets out of the way.

## One airline's PDF is not another's

The first version only had to read my own roster. Then other airlines came into the picture, and I learned that two airlines using the same planning system can still produce rosters that look quite different.

Today RosterX reads Luxair and LOT rosters, and airBaltic, GOL and Portugália are in beta. Each one has its own settings, because an option that makes sense for one layout doesn't always exist in another.

## What I took from it

Two things stuck with me.

The first is that the best side projects start with something you do by hand every month and quietly resent. You already know the problem better than any customer interview could tell you.

The second is that small tools deserve to be finished. RosterX could have stayed a script on my laptop. Putting a proper page in front of it, handling the odd roster that breaks the parser, and keeping it running is most of the work, and it is the part that makes it useful to someone other than me.

If you fly and still type your roster in by hand, [give it a try](https://icalweb.heinesch.com/).
