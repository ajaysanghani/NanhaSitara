# Working on NanhaSitara (local + cloud)

This project is edited from two places: your laptop (local) and GitHub's cloud environment. This file keeps the two from colliding.

## Branches

- `main` is the stable branch. It should always run. Changes reach it through a merge, not direct commits.
- Every piece of work gets its own short-lived branch, named after the task, e.g. `feature/programmes-page` or `fix/mobile-nav`.
- Do not leave work-in-progress branches open for weeks. Merge or delete them.

Avoid permanent `local` and `cloud` branches. They would diverge from each other and from `main`, which recreates the conflict problem. Record *where* work happened in the commit message or PR, not in the branch name.

## Start of every session (either place)

```bash
git switch main
git pull --ff-only
git switch -c feature/your-task     # or: git switch feature/your-task if it exists
```

## End of every session

```bash
git add -A
git commit -m "Short description of what changed"
git push -u origin feature/your-task
```

Push before you switch machines. Unpushed commits are the most common source of conflicts.

## Moving between local and cloud on the same task

1. Finish the session and push the branch.
2. In the other place: `git fetch`, then `git switch feature/your-task`, then `git pull --ff-only`.

Only one place should be editing a branch at a time.

## When to merge to main

Merge when the task is finished and works. Open a pull request from the feature branch into `main` on GitHub, review the diff, and merge.

- Merge small and often. A few small merges are easier than one big one.
- Do not merge half-done work just to sync places. Use the branch for that: push it, switch places, keep going.

## Syncing

"Syncing" means pushing your branch and pulling it in the other place. It does not involve `main`. Keep `main` in sync by merging PRs, then pulling `main` before starting new work.

## If you get a conflict

Git stops and marks the conflicting lines. In VS Code, use the "Accept Current / Incoming / Both" links, keep the correct version, then:

```bash
git add <file>
git commit
```

Ask for help if you are not sure which version is right.

## Settings

This repo sets `pull.ff = only`, so `git pull` never creates a surprise merge commit. If a pull is refused, your branch and the remote have diverged. Stop and check with `git status` and `git log --oneline --graph --all`.
