---
title: "Journal #08"
track: "journal"
description: "Ninaivu is back from the dead as a tiny weekly site, 2027 goals with daily floors, two phone widgets, and a week of Shorts about Tatkal tickets."
date: 2026-12-19T11:00:00+05:30
draft: false
tags: [Journal, NewsLetter]
---


### 🧠 Ninaivu Is Back, and It Looks Nothing Like I Told You

I have a confession to make. In Journal #06 I told you Ninaivu, the interview prep idea, was paused, and I meant it. Then a small group of beginners I help learn AI kept asking me the same two questions, where do I revise what was taught and where do I follow AI news, and I realised the answer was scattered across notes, chat messages, and newsletters nobody had time to read. So I took the name and the spaced repetition idea behind Ninaivu and pointed them at that instead.

The first version went live on 13 December, and it is deliberately small. Every week there is one issue with five AI news stories, and each story links back to the concepts it connects to, so a beginner can see that a headline about context windows is really about something they learned last Wednesday. There is a past issues list, and there is a Revise screen with three counters, Learned, Still to learn and Due now, which is the spaced repetition part doing its job. It is a static site on Vercel with no login and no backend, so a student's progress lives only in their own browser, and in case you are wondering, yes, that was a decision I made on purpose and then reversed within two days.

Here is the thing. Flashcards teach one idea at a time, and beginners get lost not because any single idea is hard but because they cannot see how tokens lead to a context window, which leads to retrieval, which leads to agents. So version 2 is a mind map of the whole course, where you tap a concept and get a two-line definition, the cards to revise, and the past news stories that used it. My first plan was to use Markmap, an open source library that turns a nested list into an interactive map, and then I ended up building it in plain JavaScript and SVG with no library at all, mostly so it loads with the rest of the site and I can test it without fighting a dependency. It reads the same weekly data file as everything else, so the map grows by itself each time I add an issue, and weekly upkeep stays at two to three hours, which is the number I refuse to go past. It is built and waiting for my own review as I write this.

Login and a view of which concepts most people are still struggling with have moved to version 3. I cut them from version 2 on purpose, because my record with "I will just add one more thing" is not good.

### 🎯 2027 Goals, With Floors

I spent a good part of the week turning 2027 into three goals, and the useful trick was giving each one a daily floor, which is the smallest version of the day that still counts. They are Energy, Us, and Build. For Energy the floor is a fifteen minute walk, for Us it is a call home, and for Build it is twenty minutes on something of my own. Twenty minutes sounds laughable until you remember that the whole reason I plan too much is that I only count a day if it was a big day, and a floor lets a bad day still be a kept day.

There is also a printable seven page poster with a hand tracking sheet at the end, because I do not trust a system I cannot hold in my hand.

### 📱 Two Widgets, Built With Claude

I used Claude as a testing ground for phone widgets this week, and I now have two on my iPhone. The first is Day Board, which shows what is left to do today and lets me tick items off right on the widget. The second is a 2027 Tracker that shows how far I am through the quarter against where I should be, with each goal getting a bar and a marker for today's pace. A small script on my Mac reads my notes every morning around 8:30 and feeds both of them, which also means that if my Mac is asleep, the widget happily shows yesterday's plan and says so.

Now the admission, because there is always one. When I looked at my daily plan notes for the last two weeks, fourteen notes in total, not a single numeric field was filled in. I spent the week building a very nice system for measuring things and measured nothing, which is a pattern I would like to stop calling "preparing". The widgets are lovely, and I will judge them again in January based on whether the boxes get filled, not on how they look.

### 🎬 Shorts, Week Two

Same rule as before, a Short every day, and this week's topics ran from latency numbers (the same code running 150 times slower depending on where the data lives) to embeddings, vector search, and the CAP theorem. My favourite to make was about the Tatkal train ticket rush at 10 AM, because every Indian has lived that one, and nothing explains a thundering herd of requests hitting a single server like four hundred people refreshing IRCTC at the same second. I also wrote the scripts for the rest of December in one sitting, so I cannot wriggle out of it on a lazy evening. If you have not seen them yet, they are on [@djsbala](https://www.youtube.com/@djsbala).

### 🏡 Heading Home

Tomorrow morning I fly to Chennai for the holidays, so the next issue will be written with filter coffee within reach and, I hope, a much emptier calendar.

### 🎧 Music to Fuel Your Work

This week's song is Neelothi from the film Sirai, and you can listen to it [here](https://music.youtube.com/watch?v=wxmOt7Xhb6I&si=VyqJlPtLDa_FtPxV&drli=1). It was on repeat while I was fiddling with the widgets and the mind map, so give it a listen if you need something gentle in the background while you build.

Catch you next week!

Cheers!
