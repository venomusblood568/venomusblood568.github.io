---
title: "Go all in"
date: "2026-11-08"
readTime: "4 min"
tags: ["programming", "learning", "clean-code", "web-development", "backend-development"]
---

Let me set the context.

As I said recently, I lost my mind and decided, why not develop one feature end to end myself?

And this should work across all platforms. That’s the main goal.

Now I started with understanding the backend codebase.

And that’s fine for people who want to fix a few bugs here and there.

But for people like me, who will be coding, designing, and contributing heavily, the normal tricks won’t work because most of the work is on us.

So I thought, why not share my approach?

## Point 0 → Always remember: First make it exist, then make it pretty.

I have seen developers obsessing over the flow, diagram, UI, architecture, requirements, and everything else before actually writing the necessary code.

So let’s take one simple example: a video-to-audio converter.

First, make a clean and simple V1.

When I say clean V1, I mean write down the end goal and strip away all the fun ideas you have.

Maybe you want to add a configuration section.

Maybe you want to give instructions.

Maybe you want to support ten different video formats.

Strip all of that down.

Write it somewhere:

Video → Audio

That’s it.

Your simple V1 is:

Upload MP4 → Convert to MP3

Nothing else.

You don’t give settings for which video format they want to support.

You don’t give them options for the output frequency.

You don’t add five other things you thought would be cool.

Very, very bare bone.

I write this using pen and paper in my diary. That works for me.

You can use whatever works for you, but I think thinking on paper helps a lot.

Also, designing this clear V1 exposes your flow.

Maybe you missed something.

Maybe the loop is broken.

Maybe something doesn’t make sense.

You can notice all of this here and fix it at a very early stage.

## Point 1 → Break it into tiny tasks

Now you have the V1 plan laid out in front of you.

Next, we make chunks out of it.

And those tasks should be so small that you look at them and think:

“Yeah, I can get this done in two minutes.”

Taking the same example again, you can start with setting up the files or installing the packages you need.

For this example, we know we will need FFmpeg.

So your todos could be:

- Install and set up FFmpeg
- Read a file from a folder and take it as input
- Build the main algorithm
- Give an MP3 output

The main algorithm can obviously be broken down further according to your needs.

And now you have your V1.

Congratulations.

Rather than spending hours designing and overthinking everything, you have something that actually works.

Let’s move to the next point.

## Point 2 → Study what already exists

Now we will study the flow of what already exists.

Let’s say there is a similar feature already in the codebase.

If yes, great.

The same packages might already be used.

The patterns might already exist.

Look at how that feature is structured.

Look at the function naming conventions.

Look at the architecture.

Look at how data moves from one place to another.

Basically, understand the pattern that already exists.

And this is more of a tip than a point.

Try to understand why this pattern exists and why they chose this instead of another pattern.

That will help you in the longer run.

If you learn enough patterns of architecture and system design, slowly you start building your own personal understanding of:

“What kind of patterns exist, and why would I choose one over another?”

This is how you learn to design systems.

You can’t just mug up the terms.

I mean, you can.

But honestly, that’s of no use if you don’t understand why you are using them.

And one more thing you can do:

If you see an existing pattern and you have an idea about how it can be improved, suggest it and adapt it where it makes sense.

That’s the only way you can improve the quality of the codebase and make the path slightly easier for the future developer.

And while doing all of this, you are bound to break things.

That’s totally fine.

Actually, that’s one of the things that makes this whole developer life fun.

You break something.

You figure out why it broke.

You fix it.

And somehow, you understand the codebase a little deeper than you did before.

That’s the whole point.

Go all in.

Break things.

Understand them.

Build again.

Blue signing off.
