---
title: "Journey to Understand a New Codebase"
date: "2026-11-07"
readTime: "3 min"
tags: ["clean-code", "learning", "programming", "backend-development", "web-development"]
---

Let me set the context first.

Recently, I picked up more responsibility and said I would develop one feature end to end.

Meaning backend, frontend, algorithm, and everything.

The ultimate goal was to develop one feature and deliver it across the whole platform.

That also meant I had to understand the backend and worker codebase as well.

So I thought, why not share this journey with you guys as well and give you some pointers on the approach I use to understand a new codebase?

First, red alert notice — I know the codebase looks scary, but trust me, you will be fine.

So now let’s begin.

## Point 1 → Travel from outside to inside

What does that mean?

Start by tracking from the most outer part and make your path inward.

Let’s take an example.

You want to trace how one feature works.

Start by hitting the endpoint.

See what response body it is sending and search for those words in the whole codebase.

Then see if that is a side component or the main component and keep following back.

This way, you are not just rambling around the codebase.

You are following a flow.

A definite path that you know exists.

## Point 2 → Global search is your best friend

Use it to understand the flow.

One of the examples is exactly what we did in Point 1.

Search for the endpoint, response, function, variable, or component and keep following where it takes you.

Don’t try to understand the whole codebase at once.

Just follow the path you are currently interested in.

## Point 3 → Confirm before coding anything

Let’s say using Point 1, you found a few files and you understood the flow.

Now copy and paste that into Claude or whatever you prefer and just confirm whether the flow you understood is actually correct.

Only ask for a yes or no.

That’s the key point.

If it says yes, fine.

You got the main idea and you can work and see what you want to do next.

In the other case, if it says no, then rather than asking AI to explain everything, go back and see what you got wrong.

Did you miss something?

Did you misunderstand something?

And the reason for that is simple.

This is a new codebase, so you have to struggle for a while to understand the flow, naming conventions, and patterns and build a mental model.

Over time, this becomes natural.

Then you start knowing what flow goes where and you can work around it.

## Point 4 → Start tiny

The idea is simple.

Start with something very tiny.

Fix something that is almost invisible to notice.

Why?

Because it gives you a confidence boost.

You get to understand the whole flow of committing and deploying that fix, testing it, and then checking it on the frontend as well.

One more thing that will also help you is checking the scripts.

Make sure everything is actually working fine.

Just running everything locally doesn’t prove much.

You have to make sure all the scripts that are needed and the required environment variables are also working fine.

Doing this makes the ball rolling.

## One more thing

Remember, this codebase is the work of a year or years.

Even six months is a lot of time for a codebase to grow when people are actively coding on it.

So take it slow.

Don’t be shy about asking for help either.

If you have genuinely tried, or even if it’s your first time doing a walkthrough, asking for help is a good idea.

It saves a lot of time when you’re trying to understand everything.

It also helps you understand the patterns and coding standards of the codebase.

And if you start doing all of this after your first walkthrough, you are not at zero anymore.

It’s like reading a gist or a summary.

You already have an idea of what is happening, so you can develop a lot faster.

This is what I use.

If you have any other ideas or a better way to do this, do let me know.

Blue signing off.
