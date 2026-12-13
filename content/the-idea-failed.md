---
title: "The idea failed"
date: "2026-11-06"
readTime: "2 min"
tags: ["developer", "programming", "startup-lessons", "web-development", "learning"]
---

In one of my earlier blogs, I shared one problem, and that was → in the result section, we want to show operations and the ability to transfer the result into another operation so we can minimize user friction and they can perform operations as easily as possible.

After that, we had two options.

Either we dump all the operations, which is the dumb way, where the user has to think about what they want to do next.

The second option, which I suggested, was: rather than dumping everything, why not keep track of all the operations performed on that asset and filter them out? Whatever is left can then be performed.

Now, at first glance, this looks fine.

But if you think deeply, which I do, and when you actually have to develop it, this approach looks broken.

Not in some easy way, but in a completely broken way.

The flow just doesn’t make sense.

I think it will be easier for me if I explain it like this.

Let’s assume you have an asset A and you performed Operation A on it.

When the operation is done, you get Asset B.

Now you perform Operation B on Asset B, but that produces Asset C. Asset C won’t have any idea about what the original asset was, or that Operation A was already performed.

Which totally makes the whole recommendation system dumb.

Now I have to think again and come up with some other way to make this recommendation system work.

My reason for posting about this is simple.

I could have just kept the previous two blog posts and everything would have been fine.

But I write because I want to share and also document things for myself.

And when I am doing it for myself, I don’t want to keep only the good parts, where I look perfect and never make a wrong move.

Real development looks very different.

You break something.

Then you think.

Then you break it again.

Then you think again.

And this loop can go on forever.

I think that’s the part that makes you a developer.

It’s not just keeping a log of everything you made right.

It’s also documenting the things you got wrong, the things that broke, and the things you still haven’t figured out.

So go and break stuff.

That’s the only way you will get better and learn to think on your own.

Blue signing off.
