---
description: Always run git pull before starting any task in this repository
alwaysApply: true
---

# Git Pull Before Work

At the start of every task—before editing files, creating files, or running builds—run `git pull` to sync with the remote branch and prevent conflicts.

If `git pull` fails due to local uncommitted changes or a merge conflict, run `git status` and inform the user before making further changes.
