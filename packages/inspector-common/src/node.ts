/**
 * Node-only entry point (`@hyperse/inspector-common/node`).
 *
 * Everything exported here may import `node:*` builtins, so it must never be
 * pulled into the browser client bundle. The root entry (`@hyperse/inspector-common`)
 * stays runtime-agnostic for that reason.
 */
export * from './node/launch-editor-with-position.js';
