---
description: CLI preferences for running commands
---

# CLI Preferences

**Always use CMD or Git Bash syntax**, NOT PowerShell.

## CLI Guidelines:
- Use `&&` to chain commands
- Use standard Unix-style command syntax where possible
- Avoid PowerShell-specific operators like `;` as statement separator
- Use `cmd /c` prefix if needed to ensure CMD execution

## Display Preferences:
- User prefers to see Model name, Context Window size, and token utilization displayed in the UI
- Note: This info is available in system metadata but cannot be embedded in the IDE UI directly by the assistant
