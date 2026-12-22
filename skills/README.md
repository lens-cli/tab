# Lens Tab agent skill

`tab/SKILL.md` is a harness-neutral instruction file for agents that can run local shell commands. It covers the current Lens Tab surface and explains when to inspect, wait, act, isolate work, use headless mode, and verify results.

Copy it into the skill directory used by your agent, or point that agent at the file directly:

```bash
cp -r skills/tab ~/.claude/skills/
```

The published `@lens-cli/tab` package includes this directory, so installed users can read the skill from the package without cloning the repository.
