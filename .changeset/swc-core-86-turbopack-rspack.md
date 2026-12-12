---
'@hyperse/inspector-swc-plugin': minor
---

Align the Wasm plugin with the latest rspack and Next.js/Turbopack hosts.

`swc_core` moves from `82.1.1` to `86.0.2`, raising the plugin's
`swc_plugin_runner` ABI from `34.0.0` to `36.0.0` and `swc_plugin_proxy` from
`30.0.0` to `32.0.0`. Both versions sit in the same upstream compatibility range
(`swc_core` `82.0.0`..`87.28`), so hosts that already worked keep working; this
is a dependency/ABI refresh, not a breaking change.

Verified against the latest release of each host:

- rspack `2.3.7` (host `swc_core` 85.2.1) - build succeeds
- `@swc/core` `1.16.30` (host `swc_plugin_runner` 36.0.0) - unit tests pass
- Next.js `16.5.1` Turbopack (`swc_plugin_runner` 35.0.0) - build succeeds
- Next.js `16.4.1` Turbopack (`swc_plugin_runner` 34.0.0) - build succeeds

A `.cargo/config.toml` now enables `swc_ast_unknown` for `wasm32`, the flag SWC
requires for its forward-compatible Wasm plugin ABI (cbor serialization plus
extensible AST enums). Enabling it makes the AST enums non-exhaustive, so the
`JSXElementName` match gained a `_ =>` arm and the plugin now degrades gracefully
instead of panicking when a newer host introduces an AST variant it does not
recognise.

The Rust toolchain is now pinned in `rust-toolchain.toml` (`1.100.1` plus the
`wasm32-wasip1` target and the `rustfmt`/`clippy` components), so the published
`.wasm` is reproducible instead of depending on whatever `stable` happens to be
on the day. The workspace moves to `edition = "2024"` and the stale
`rust-version = "1.70"` floor is corrected to `1.88`, the MSRV the resolved
dependency tree actually requires (`sha2` 0.11.3).
