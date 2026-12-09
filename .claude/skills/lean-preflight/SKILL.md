---
name: lean-preflight
description: Manually invoked preflight workflow.
disable-model-invocation: true
---

Run `python3 .claude/lean-pack/preflight.py` from the project root. Read existing checkpoint. Verify relevant remote PR/CI with gh if needed. Report only actionable changes and blockers. Never print credentials.
