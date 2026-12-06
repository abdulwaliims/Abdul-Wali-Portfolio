---
name: Vite browser-target compatibility
description: Why standalone and workspace builds can differ with the requested Vite toolchain.
---

Do not infer that a successful standalone npm build guarantees a successful managed workspace build. The workspace can override transitive compiler versions independently of the app's manifest.

**Why:** With the portfolio's requested stack, a standalone install built correctly while the workspace compiler rejected Vite's default destructuring-lowering request in both dependency prebundling and production compilation. This was a toolchain compatibility difference, not invalid application code.

**How to apply:** When changing Vite or workspace compiler overrides, check managed development startup and the workspace production build as well as standalone portability. Preserve the intentional browser syntax-support declaration unless the upgraded toolchain makes it unnecessary.
