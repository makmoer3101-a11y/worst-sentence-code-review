# The Worst Sentence in a Code Review

One line, written as the sentence itself. It is the kind of thing a reviewer
says when they have already decided the bug is a feature now, and they say it
without noticing how bad that sounds.

> Please stop fixing the bug, the help article about it already has 214 views.

The line works because the bug is no longer a bug in the reviewer's head. It
has a help article, it has readers, and fixing it would be the disruption.
That is the moment a code review stops being about the code.

`main.ts` writes the line to `/output/entry.txt`. It runs on Node 22 with no
network and no input, and it prints the same line every time. The line is 76
characters, inside the 280 character cap.

This is an entry for the make.fun bounty of the same name.
