---
title: "Built"
date: 2026-05-01T00:00:00+05:30
draft: false
type: "page"
disqus: false
aliases: ["/tools/"]
description: "Small tools I built for my own use, with honest status on each one. All of them are free and most of them are open source."
---

Each of these scratches one specific itch, and more often than not the itch turned up while I was
teaching something. None of it is a product. The status on each one is honest, so if something is
parked, it says parked.

---

### [Codeshare](https://code.dhirajbalakrishnan.dev) <span class="status live">live</span>

**Sharing code during a class, without the formatting falling apart.**

I kept asking people to paste code into the chat window, and it kept arriving mangled. Indentation
gone, quotes turned into smart quotes, and the whole thing impossible to actually run. Codeshare is a
shared paste buffer for a classroom, so I can push code out to the room, people can push code back at
me, and it survives the trip in one piece.

→ [code.dhirajbalakrishnan.dev](https://code.dhirajbalakrishnan.dev) ·
[source](https://github.com/djsbalakrishnan/codeshare)

---

### [Pomodoro](https://pomodoro.dhirajbalakrishnan.dev) <span class="status live">live</span>

**A timer that does exactly one thing.**

Twenty-five minutes of work, five minutes off, repeat. Here is the thing about most Pomodoro apps,
though. They grow task lists, statistics and streaks until the app itself becomes the distraction it
was supposed to prevent. This one has a countdown and a hard stop, and that is all.

I built it because I lose track of time in deep work and surface three hours later having forgotten
to eat. A visible countdown fixes that far more reliably than simply intending to be careful.

→ [pomodoro.dhirajbalakrishnan.dev](https://pomodoro.dhirajbalakrishnan.dev) ·
[source](https://github.com/djsbalakrishnan/pomodoro)

---

### [Memento Mori](/memento-mori/) <span class="status live">live</span>

**Your life, drawn out as four thousand weeks.**

Assume you get eighty years. That works out to 4,160 weeks, and all of them fit on a single screen.
Fill in the ones you have already spent and the shape of the thing changes completely, because the
remainder stops being an abstraction.

I came to this through the Stoics and *Meditations*. It is not about fear. It is a reality check I
open when I am about to spend a Saturday on something I will not remember in a month. The same grid
runs at the top of this site's home page. You can also enter your date of birth on it and count your
own years.

→ [dhirajbalakrishnan.dev/memento-mori](/memento-mori/)

---

### Second Brain Agent <span class="status paused">paused</span>

**An agent that reads my own notes, on my own hardware.**

My notes live in a plain-text vault that, until recently, existed only on one laptop. This project
moves them onto the machine in the corner of the flat and puts an open-source agent in front of them,
reachable from a chat client, running on its own API keys with a hard prepaid ceiling.

Reading was the easy half. Writing is where it gets interesting, because an agent that can edit years
of notes needs an undo that is mechanical rather than hopeful, so every change goes through version
control and nothing is allowed to be destructive. The toolset is deliberately minimal too. If the
agent can read files *and* browse the web, then a poisoned page becomes a perfectly good way to walk
off with your API keys.

It is on hold for now until I have the time to pick it up.

---

### Ninaivu <span class="status building">building</span>

**A tiny weekly AI site for a small group of beginners.** *Ninaivu* is Tamil for memory.

It started as spaced repetition for technical interviews, on the bet that the schedule is the
commodity and the **curated sequence** is the actual product. I parked that, and then the name came
back for something smaller. Every week there are five AI news stories, each tied to a concept, plus a
Revise screen that shows what is learned, what is still to learn and what is due now.

Version one went live on 13 December as a plain static site with no login. A mind map of the
concepts followed. Login and a class view come later. Upkeep is capped at two to three hours a week, so
it stays a side project.

---

### [IPL Analytics](/projects/ipl-analytics/) <span class="status archived">archived</span>

**Ball-by-ball IPL data pushed through a Spark pipeline.**

I built this mostly to find out where a pipeline breaks when the data is a good deal messier than the
tutorial promised. It broke in several places, which was rather the point.

---

If you want to see what all of this actually runs on, have a look at
[my desk and the rack](/setup/).
