**[Русский](SECURITY.md) · English**

[Profile](README_EN.md) · [Applications and guides](USER_GUIDE_EN.md) · [Technical portfolio](REVIEW_GUIDE_EN.md) · [Support](SUPPORT_EN.md) · [Security](SECURITY_EN.md) · [History](CHANGELOG.md)

# ZeTer security and privacy

## Practical security

- Download via official Releases and [catalog links](USER_GUIDE_EN.md). Do not disable SmartScreen, antivirus or other protections to run unverified builds.
- Check version, provenance and any published SHA-256. Missing signatures or checksums do not establish safety.
- Back up before updating or clearing browser storage.

## Where data is processed

**Photo Editor:** ordinary editing in the browser; save projects separately.

**BizPilot / ZeTer OS:** local state; browser and desktop storage differ. Use export and backups.

**Video Translator:** local transcription; users transfer exported text to their chosen external AI. Check confidentiality, service terms and permission to transfer. Do not include secrets in tasks.

**VoiceFlow / Voice:** local recognition or speech synthesis in applicable modes; model downloads may require internet.

**Downloader / Vacancy Parser:** access remote sources; do not share cookies, private URLs or credentials. Games may load libraries over the network.

**Screen Recorder / Media Converter / Video Editor:** protect input/output media and logs. **BSOD Investigator:** dumps may contain sensitive information. **Windows PC Locker:** locking does not replace account security.

This is an overview of documented scenarios, not an independent audit. Consult the specific version's README for precise conditions.


This is a general reporting route for projects listed on the `zeter1` profile. A repository-specific `SECURITY.md`, if present, takes precedence. This document does not imply that every project has the same maintenance status or that distributed binaries are code-signed.

## Report privately

If an issue might expose data, trigger unintended code execution, bypass a security boundary, or destroy user files, **do not post exploit steps, credentials, dumps, tokens, or personal information in a public issue**.

Email [zeter11@gmail.com](mailto:zeter11@gmail.com) with subject “Security: project name” and include:

1. Repository, version, release or commit, and affected operating system/browser.
2. The suspected impact and minimal, safe reproduction steps on **your own test data**.
3. Observed versus expected behavior, plus what you have and have not verified.
4. If needed, a redacted log excerpt or screenshot free of secrets.

Do not send live passwords, API keys, customer data, or other people's files. Do not probe systems you do not own or have authorization to test. Agree on a secure transfer method before sending any sensitive artifact.

## Follow-up

The maintainer may ask for more details, evaluate impact, and prepare a fix with a regression test. **There is no guaranteed response time, bug bounty, or SLA.** Please avoid disclosing weaponizable details publicly until disclosure has been coordinated.

For ordinary bugs, feature suggestions, or installation issues, use [support](SUPPORT_EN.md). For contributions, see [contributing](CONTRIBUTING_EN.md).
