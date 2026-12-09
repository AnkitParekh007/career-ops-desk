---
name: lean-ci
description: Manually invoked ci workflow.
disable-model-invocation: true
---

Find failed jobs for exact PR head with gh. Read bounded failed logs only, diagnose root cause, fix and rerun required checks. Never claim green based on another SHA.
