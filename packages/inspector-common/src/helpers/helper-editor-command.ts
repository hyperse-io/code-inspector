import { type TrustedEditor, TrustedEditorEnum } from '../types/type-editor.js';

/**
 * The launch command required to open a file at a specific position.
 */
export interface EditorLaunchCommand {
  /** The executable to spawn. */
  command: string;
  /** The arguments passed to the executable. */
  args: string[];
}

/**
 * `launch-editor` resolves the CLI arguments from a hard-coded editor map in
 * `get-args.js`. Editors that are not in that map fall through to the default
 * branch which drops `lineNumber` / `columnNumber`, so the file opens but the
 * caret stays at the top.
 *
 * For those editors we resolve the command ourselves here. This module must stay
 * runtime-agnostic (no `node:` imports) because it is shared with the browser
 * client bundle.
 *
 * @param editor the editor id that should be launched.
 * @param filePathWithLines resolved file path as `path:line:column`.
 * @returns the launch command, or `undefined` when `launch-editor` can handle it.
 */
export const resolveEditorLaunchCommand = (
  editor: TrustedEditor | string | undefined,
  filePathWithLines: string
): EditorLaunchCommand | undefined => {
  switch (editor) {
    // Grok Build ships a Cursor-compatible CLI which supports
    // `-r --reuse-window` and `-g --goto <file>:<line>:<character>`.
    case TrustedEditorEnum.GrokBuild:
      return {
        command: TrustedEditorEnum.GrokBuild,
        args: ['-r', '-g', filePathWithLines],
      };
    default:
      return undefined;
  }
};
