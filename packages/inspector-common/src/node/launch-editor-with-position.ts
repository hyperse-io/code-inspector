import { spawn } from 'node:child_process';
import {
  type EditorLaunchCommand,
  resolveEditorLaunchCommand,
} from '../helpers/helper-editor-command.js';

/**
 * On Windows `spawn`/`execFile` refuse to run `.cmd` / `.bat` shims without a
 * shell (https://nodejs.org/api/child_process.html#spawning-bat-and-cmd-files-on-windows),
 * so the editor command must go through `cmd.exe`. `cmd` treats `&`, `|`, `<`,
 * `>`, `^`, `%` as control characters, so the arguments have to be caret-escaped
 * before they are concatenated into a single command line.
 *
 * This mirrors `launch-editor`'s `construct-windows-launch-command` so the
 * behaviour (and the hardening) stays consistent with the fallback path.
 */
const escapeCmdArgs = (cmdArgs: string): string =>
  cmdArgs.replace(/([&|<>,;=^])/g, '^$1');

const doubleQuoteIfNeeded = (str: string): string => {
  // An already escaped string needs the quotes escaped as well.
  if (str.includes('^')) {
    return `^"${str}^"`;
  }
  if (str.includes(' ')) {
    return `"${str}"`;
  }
  return str;
};

const constructWindowsLaunchCommand = (
  editor: string,
  args: string[]
): string => {
  if (args.some((arg) => /[\r\n]/.test(arg))) {
    throw new Error(
      'Cannot launch an editor with an argument containing a line break'
    );
  }
  // `cmd` expands `%VAR:old=new%` before consuming caret escapes, so `%` cannot
  // be preserved safely and is rejected.
  if (args.some((arg) => arg.includes('%'))) {
    throw new Error('Cannot launch an editor with an argument containing "%"');
  }
  return [editor, ...args.map(escapeCmdArgs)]
    .map(doubleQuoteIfNeeded)
    .join(' ');
};

const reportLaunchError = (command: string, error: unknown): void => {
  const code = (error as NodeJS.ErrnoException | undefined)?.code;
  if (code === 'ENOENT') {
    console.warn(
      `[hps-launch-editor]: '${command}' command does not exist in PATH, the editor could not be opened.`
    );
    return;
  }
  console.warn(
    `[hps-launch-editor]: failed to launch editor '${command}'.`,
    error
  );
};

/**
 * Spawn an editor command in a detached, non-blocking way. Mirrors the behaviour
 * of `launch-editor` so the dev-server request is not blocked by the editor
 * process lifetime.
 *
 * The child process is always given an `error` listener: spawning a binary that
 * is missing from `PATH` emits an `error` event, and an unhandled one would
 * crash the dev server process.
 */
export const spawnEditorCommand = ({
  command,
  args,
}: EditorLaunchCommand): void => {
  try {
    if (process.platform === 'win32') {
      // `launch-editor` runs `.cmd` / `.bat` shims through `cmd.exe`; we do the
      // same by passing the pre-built command line through a shell.
      const launchCommand = constructWindowsLaunchCommand(command, args);
      const child = spawn(launchCommand, [], {
        shell: true,
        detached: true,
        stdio: 'ignore',
        windowsHide: true,
      });
      child.on('error', (error) => reportLaunchError(command, error));
      child.unref();
      return;
    }

    const child = spawn(command, args, {
      detached: true,
      stdio: 'ignore',
    });
    child.on('error', (error) => reportLaunchError(command, error));
    // Detach so the dev-server does not wait for the editor to exit.
    child.unref();
  } catch (error) {
    reportLaunchError(command, error);
  }
};

/**
 * Launch the editor for a resolved `path:line:column` string.
 *
 * Some editors (e.g. `grok-build`) are not part of the hard-coded argument map in
 * `launch-editor`, which means `lineNumber` / `columnNumber` get dropped. For
 * those editors we spawn the command ourselves so the caret lands on the right
 * position.
 *
 * @returns `true` when the editor was launched by this helper.
 */
export const launchEditorWithPosition = (
  editor: string | undefined,
  filePathWithLines: string
): boolean => {
  const launchCommand = resolveEditorLaunchCommand(editor, filePathWithLines);
  if (!launchCommand) {
    return false;
  }
  spawnEditorCommand(launchCommand);
  return true;
};
