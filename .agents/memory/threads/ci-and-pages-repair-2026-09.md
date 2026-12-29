# CI and GitHub Pages repair, September 2026

The September 4 repair uncovered two failures in sequence. The October documentation review confirmed where the tests and deployment checks belong.

1. Both workflows stopped at `npm ci`. [PR 12](https://github.com/OKHP3/abrahamic-reference-engine/pull/12) restored missing optional and bundled dependency entries in the lockfile. When this happens, compare the lockfile change with the manifest and check a clean installation before investigating the build.
2. The next deployment exposed a route announcement bug. GitHub Pages redirected `/origin` to `/origin/`. The archive rendered, but the live region announced "Page changed." [PR 13](https://github.com/OKHP3/abrahamic-reference-engine/pull/13) normalized trailing slashes before choosing the announcement. The expected message for either form is "Origin Archive page."

[CI](https://github.com/OKHP3/abrahamic-reference-engine/actions/runs/33938579547) and [Pages](https://github.com/OKHP3/abrahamic-reference-engine/actions/runs/33938579540) passed on September 5 UTC after the second repair. These results apply to that revision.

## Rechecking a release

Use the [Pages smoke test guide](../pages-production-smoke.md) to distinguish an asset-path failure from a valid fallback response. Verify the heading and the announcement on direct navigation and after a reload. The [command list](../../../AGENTS.md#section-7a-commands-and-validation) separates local builds, hosted checks, and live provider tests.
