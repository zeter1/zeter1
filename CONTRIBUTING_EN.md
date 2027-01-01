**[Русский](CONTRIBUTING.md) · English**

[Profile](README_EN.md) · [Applications and guides](USER_GUIDE_EN.md) · [Technical portfolio](REVIEW_GUIDE_EN.md) · [Support](SUPPORT_EN.md) · [Security](SECURITY_EN.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs/contributing-en-dark.svg">
  <img src="assets/docs/contributing-en-light.svg" alt="Contributing" width="640">
</picture>

# Contributing to ZeTer projects

**On this page:** [Choose a contribution path](#choose-a-contribution-path) · [Before coding](#before-coding) · [Make and verify the change](#make-and-verify-the-change)


Choose a contribution route below. For reproducible problems use the [diagnostics reference](docs/DIAGNOSTICS_EN.md); for code review use the [architecture atlas](docs/ARCHITECTURE_ATLAS_EN.md).


## Choose a contribution path

- **Feature idea:** describe the task, workaround and expected result; open an Issue in the relevant project.
- **Testing:** specify version, OS/browser, test data, steps and result. Test pre-releases on copied data.
- **Design and accessibility:** attach a redacted screenshot, explain the friction and suggest a verifiable improvement.
- **Localization and documentation:** identify the page, original wording, correction and language; do not change commands without verification.
- **Code:** follow the procedure below and the project's license terms.

Acceptance depends on relevance, risk, compatibility and checks. AI assistance does not replace diff review, tests, dependency provenance and secret checks.


This page helps prepare a reproducible contribution to a public repository listed on the profile. Each project has its own requirements: read its README, LICENSE (if present), CONTRIBUTING (if present), and open issues first. A pull request is not a promise of acceptance.

## Before coding

1. Search existing issues and PRs. For bugs, provide minimal reproduction steps, expected versus actual behavior, the version/commit, and environment.
2. For behavior-changing features, describe the outcome and acceptance check in an issue first to avoid unnecessary work.
3. Do not publish credentials, personal data, client files, private dumps, or unverified executables. Redact screenshots and logs.

## Make and verify the change

1. Work in a fork or separate branch and keep the patch focused on one problem.
2. Add or update a regression test when fixing a defect. Run the commands listed for that specific project, and clearly identify skipped, unavailable, or failing checks.
3. In your PR, explain **problem → change → how to verify → limitations**, link the issue, and include a redacted screenshot if useful.
4. Never bypass CI to obtain a green badge; a successful run for another commit does not validate yours.

**Start here:** [BizPilot](https://github.com/zeter1/BizPilot) · [ZeTer Photo Editor](https://github.com/zeter1/ZeTer-Photo-Editor) · [ZeTer Screen Recorder](https://github.com/zeter1/zeter-screen-recorder). For using the applications, see the [user guide](USER_GUIDE_EN.md); for reporting a problem, see [support](SUPPORT_EN.md).
