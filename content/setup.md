---
title: "Setup"
date: 2022-08-14T10:42:16+05:30
lastmod: 2026-12-02T00:00:00+05:30
draft: false
type: "page"
disqus: false
description: "The desk I work at, and the machine in the corner that does the work when I am not at it."
---

Two halves to this page. There is the desk I actually sit at, and then there is the box that keeps
working when I am not sitting at it.

## The rack

![The ThinkCentre, running silently in the corner](/images/HeroShot.jpg)

This is a **Lenovo ThinkCentre M700 Tiny**, bought refurbished. It is an ex office desktop that costs
less than a decent mechanical keyboard, draws almost no power and makes no noise at all. I wanted a
playground for automation and data engineering without the meter running on a cloud bill, and I
wanted to learn the parts of infrastructure that you only ever meet when you own the machine
yourself.

Everything below was measured on the box, not estimated.

| | |
|---|---|
| **CPU** | Intel Core i5-6500T, 4 cores and 4 threads |
| **Memory** | 7.6 GiB |
| **Disk** | 80 GB free out of 114 GB |
| **OS** | Ubuntu 24.04.3 LTS |
| **Runtime** | Docker, four stacks, managed through Portainer |

### What runs on it

- **Nginx Proxy Manager** routes everything and handles the certificates.
- **n8n** takes care of automation workflows and anything that needs to happen on a schedule.
- **Postgres** is the database sitting under most of it.
- **Jupyter** is where the actual data work happens.
- **AdGuard** is DNS for the whole flat, which is a useful daily reminder that if I break this box,
  nobody in the house can load a web page.
- **Portainer** handles container management, because reading `docker ps` on a phone is miserable.

### How it is reached

Nothing here is published to the open internet. Incoming traffic is denied by default, and the
machine is only reachable across a private mesh network, which conveniently also solves the problem
of a home connection sitting behind carrier grade NAT. If you want the full build story, including
the commands, it is all in
[Building a private data centre for ₹10k](/posts/building_a_private_data_center_for_10k/).

## The desk

![Desk Setup](/images/DeskSetup.jpg)

It is not glamorous, but it is functional, and honestly that is the only test it has to pass.

- **Laptop**: a 14 inch MacBook Pro (M1 Pro). This is the personal machine, and work lives on a
  separate one.
- **Monitor**: a BenQ GW2780, 27 inch, picked up in a sale.
- **Keyboard**: a Logitech K380. Three device switching is the entire reason I bought it. Personal
  laptop, work laptop, tablet, one key each.
- **Mouse**: a Logitech M337, which gets the job done.
- **Chair**: a Featherlite Astro ergonomic, and easily the best purchase on this list. I sit in front
  of a computer for ten hours a day, and a plastic chair was simply not survivable.
- **Desk**: a wide second hand table off Facebook Marketplace.
- **Tablet**: an 11 inch iPad Pro, used almost entirely for handwritten notes.
- **Audio**: AirPods Pro 2 for calls, and KZ ZSN Pro wired when I actually want to hear something.
- **Speaker**: an Echo Plus I won at a hackathon, now serving faithfully as a kitchen timer.
- **Notebook**: paper. My daily to dos and hourly tracking live on paper, and only the weekly roll up
  makes it into anything digital. I have tried all the alternatives, and this is the one that
  survives.
