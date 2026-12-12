---
'@hyperse/inspector-common': minor
'@hyperse/inspector-middleware': patch
'@hyperse/next-inspector': patch
---

Add `TrustedEditorEnum.GrokBuild` (`grok-build`) support.

`grok-build` is not part of the hard-coded argument map in `launch-editor`, so the
`lineNumber` / `columnNumber` used to be dropped and the file opened without the
caret position.

A new `@hyperse/inspector-common/node` subpath now exposes
`resolveEditorLaunchCommand` / `launchEditorWithPosition`, which resolve the
command for those editors and spawn it with `-r -g <file>:<line>:<column>`:

- The root `@hyperse/inspector-common` entry stays runtime-agnostic (no `node:`
  imports) because it is shared with the browser client bundle.
- Both the Express middleware and the Next.js API handler consume the shared
  `/node` helper, so `@hyperse/next-inspector` no longer depends on
  `@hyperse/inspector-middleware`.
- The spawn helper attaches an `error` listener, so a missing editor binary no
  longer crashes the dev server, and it routes through a shell on Windows so
  `.cmd` shims are launched correctly.
