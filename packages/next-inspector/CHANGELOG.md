# @hyperse/next-inspector

## 2.0.5

### Patch Changes

- [`9c95f81`](https://github.com/hyperse-io/code-inspector/commit/9c95f81ac0ccc89ed75a217cea1d91da947b113b) Thanks [@tianyingchun](https://github.com/tianyingchun)! - Add `TrustedEditorEnum.GrokBuild` (`grok-build`) support.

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

- Updated dependencies [[`9c95f81`](https://github.com/hyperse-io/code-inspector/commit/9c95f81ac0ccc89ed75a217cea1d91da947b113b), [`12111d2`](https://github.com/hyperse-io/code-inspector/commit/12111d226b893f54d97039edc287250732aa97cf)]:
  - @hyperse/inspector-common@2.1.0
  - @hyperse/inspector-swc-plugin@2.1.0
  - @hyperse/inspector@2.0.5
  - @hyperse/inspector-component@2.0.5

## 2.0.4

### Patch Changes

- [`e1ad56c`](https://github.com/hyperse-io/code-inspector/commit/e1ad56c8749345ed464e67965fb1d6bef25a5489) Thanks [@tianyingchun](https://github.com/tianyingchun)! - chore: upgrade the toolchain and dependencies for improved compatibility and performance; aligns the Babel 8 migration across the monorepo and fixes the failures it exposed

  - `@hyperse/inspector-babel-plugin`: the plugin now declares its options and state via `declare<PluginState, PluginOptions>`, so `projectCwd` is typed from the plugin options instead of being read off the per-file state (which Babel can never satisfy). The `PluginOptions` type is exported, and the unused `fileNameIdentifier` field was dropped from `PluginState`.
  - `@hyperse/inspector`: model React's `_debugSource` fiber field explicitly, as `@types/react-reconciler@0.34` removed it from the published `Fiber` interface even though React still sets it at runtime.
  - `@hyperse/inspector-component`: formatting-only change to the overlay drop-shadow style.

- Updated dependencies [[`e1ad56c`](https://github.com/hyperse-io/code-inspector/commit/e1ad56c8749345ed464e67965fb1d6bef25a5489)]:
  - @hyperse/inspector-component@2.0.4
  - @hyperse/inspector-swc-plugin@2.0.4
  - @hyperse/inspector-common@2.0.4
  - @hyperse/inspector@2.0.4

## 2.0.3

### Patch Changes

- [#55](https://github.com/hyperse-io/code-inspector/pull/55) [`0732aae`](https://github.com/hyperse-io/code-inspector/commit/0732aaec4f6f91cc12fd4d9f91d7b4356ad0c282) Thanks [@ShunquanWang](https://github.com/ShunquanWang)! - refactor: rename TrustedEditor enum to TrustedEditorEnum and update references throughout the codebase for consistency

- Updated dependencies [[`0732aae`](https://github.com/hyperse-io/code-inspector/commit/0732aaec4f6f91cc12fd4d9f91d7b4356ad0c282)]:
  - @hyperse/inspector-component@2.0.3
  - @hyperse/inspector-swc-plugin@2.0.3
  - @hyperse/inspector-common@2.0.3
  - @hyperse/inspector@2.0.3

## 2.0.2

### Patch Changes

- [#53](https://github.com/hyperse-io/code-inspector/pull/53) [`6b7688e`](https://github.com/hyperse-io/code-inspector/commit/6b7688e4925c993b5f92e991e3eeef357ec4464a) Thanks [@ShunquanWang](https://github.com/ShunquanWang)! - chore: update package versions and configurations for improved compatibility and performance; includes dependency upgrades and adjustments to TypeScript configurations

- Updated dependencies [[`6b7688e`](https://github.com/hyperse-io/code-inspector/commit/6b7688e4925c993b5f92e991e3eeef357ec4464a)]:
  - @hyperse/inspector-component@2.0.2
  - @hyperse/inspector-swc-plugin@2.0.2
  - @hyperse/inspector-common@2.0.2
  - @hyperse/inspector@2.0.2

## 2.0.1

### Patch Changes

- [#51](https://github.com/hyperse-io/code-inspector/pull/51) [`e0bc78d`](https://github.com/hyperse-io/code-inspector/commit/e0bc78d6118e4696e801dd852aed3b9336bf1958) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update dependencies across the project for improved compatibility and performance;

- Updated dependencies [[`e0bc78d`](https://github.com/hyperse-io/code-inspector/commit/e0bc78d6118e4696e801dd852aed3b9336bf1958)]:
  - @hyperse/inspector-component@2.0.1
  - @hyperse/inspector-swc-plugin@2.0.1
  - @hyperse/inspector-common@2.0.1
  - @hyperse/inspector@2.0.1

## 2.0.0

### Major Changes

- [#49](https://github.com/hyperse-io/code-inspector/pull/49) [`77dfa1b`](https://github.com/hyperse-io/code-inspector/commit/77dfa1ba3425d030236d0f28124a317d56dc3bc7) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: publish v2.0.0
  chore: update dependencies across the project for improved compatibility and performance;

### Patch Changes

- Updated dependencies [[`77dfa1b`](https://github.com/hyperse-io/code-inspector/commit/77dfa1ba3425d030236d0f28124a317d56dc3bc7)]:
  - @hyperse/inspector-component@2.0.0
  - @hyperse/inspector-swc-plugin@2.0.0
  - @hyperse/inspector-common@2.0.0
  - @hyperse/inspector@2.0.0

## 1.1.10

### Patch Changes

- [#42](https://github.com/hyperse-io/code-inspector/pull/42) [`1bf7053`](https://github.com/hyperse-io/code-inspector/commit/1bf7053c8a6ef853a87ec27fd83d39bbb87ba890) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - ### Fixed
  - `@hyperse/inspector-swc-plugin`: Improve transform stability and fix location shifts caused by JSX prop order; align behavior with the Babel plugin.

  ### Changed
  - `@hyperse/next-inspector`: Refine API route creation and configuration pass-through; tweak `vitest` settings for more stable tests.
  - `@hyperse/inspector-babel-plugin`: Align shared constants and type references; minor performance and bundle size improvements.
  - `@hyperse/inspector-middleware`: Strengthen request parsing and error handling; better edge-case coverage.
  - `@hyperse/inspector-component`: Improve component prop types and interaction details for better usability.
  - `@hyperse/inspector-common`: Add missing types and constant exports; unify internal dependency versions.
  - `@hyperse/inspector`: Sync dependencies and internal exports; fine-tune client initialization.

  ### Documentation
  - Update package READMEs to reflect latest usage and configuration guidance.

- Updated dependencies [[`1bf7053`](https://github.com/hyperse-io/code-inspector/commit/1bf7053c8a6ef853a87ec27fd83d39bbb87ba890)]:
  - @hyperse/inspector-component@1.1.9
  - @hyperse/inspector-swc-plugin@1.1.10
  - @hyperse/inspector-common@1.1.5
  - @hyperse/inspector@1.1.14

## 1.1.9

### Patch Changes

- Updated dependencies [[`14f4eaf`](https://github.com/hyperse-io/code-inspector/commit/14f4eafac735ff180fab431f81b52e72cba2b814), [`68bf503`](https://github.com/hyperse-io/code-inspector/commit/68bf5037db8b6447ff68a6413e0ecb31bbea8d3f)]:
  - @hyperse/inspector-swc-plugin@1.1.9
  - @hyperse/inspector-component@1.1.8
  - @hyperse/inspector-common@1.1.4
  - @hyperse/inspector@1.1.13

## 1.1.8

### Patch Changes

- Updated dependencies [[`a1347b4`](https://github.com/hyperse-io/code-inspector/commit/a1347b4862c47a2ee3aed53e72f83865424e8bf6)]:
  - @hyperse/inspector-swc-plugin@1.1.8

## 1.1.7

### Patch Changes

- Updated dependencies [[`28788a3`](https://github.com/hyperse-io/code-inspector/commit/28788a3403355e7d726e4aa451cf40c0c11c97ff)]:
  - @hyperse/inspector-component@1.1.7
  - @hyperse/inspector@1.1.12

## 1.1.6

### Patch Changes

- Updated dependencies [[`b87143e`](https://github.com/hyperse-io/code-inspector/commit/b87143e6435a63fa7f9a294cbfdb9f503d069bc4)]:
  - @hyperse/inspector-component@1.1.6
  - @hyperse/inspector@1.1.11

## 1.1.5

### Patch Changes

- Updated dependencies [[`bd06de1`](https://github.com/hyperse-io/code-inspector/commit/bd06de1871003623e887d5493c2805972a0e30ea)]:
  - @hyperse/inspector-component@1.1.5
  - @hyperse/inspector@1.1.10

## 1.1.4

### Patch Changes

- Updated dependencies [[`08cea71`](https://github.com/hyperse-io/code-inspector/commit/08cea7138e45708ba2c41499542749003b336fa7)]:
  - @hyperse/inspector-component@1.1.4
  - @hyperse/inspector@1.1.9

## 1.1.3

### Patch Changes

- [#28](https://github.com/hyperse-io/code-inspector/pull/28) [`677f427`](https://github.com/hyperse-io/code-inspector/commit/677f427e99cd7eff979e6384289e43b4a989a916) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - 1、fix: fix basePath when using next.config.mjs

- Updated dependencies [[`677f427`](https://github.com/hyperse-io/code-inspector/commit/677f427e99cd7eff979e6384289e43b4a989a916)]:
  - @hyperse/inspector-component@1.1.3
  - @hyperse/inspector@1.1.8

## 1.1.2

### Patch Changes

- [#26](https://github.com/hyperse-io/code-inspector/pull/26) [`96bb683`](https://github.com/hyperse-io/code-inspector/commit/96bb683c0566fcda4ccfa6a6efe0e1bb6dd040b1) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - 1. perf: improve the performance of the inspector 2. chore: update example-nextjs 3. chore: remove unnecessary dependencies

- [#23](https://github.com/hyperse-io/code-inspector/pull/23) [`928c0a6`](https://github.com/hyperse-io/code-inspector/commit/928c0a6a997729c3fd1de0a8411fc4244eff5ccc) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - ### Features
  - Added new component library for better UI integration
  - Added Next.js support for seamless integration with Next.js applications
  - Added React 19 compatibility

  ### Improvements
  - Optimized code structure for better maintainability and performance

- Updated dependencies [[`96bb683`](https://github.com/hyperse-io/code-inspector/commit/96bb683c0566fcda4ccfa6a6efe0e1bb6dd040b1), [`928c0a6`](https://github.com/hyperse-io/code-inspector/commit/928c0a6a997729c3fd1de0a8411fc4244eff5ccc)]:
  - @hyperse/inspector-component@1.1.2
  - @hyperse/inspector@1.1.7
