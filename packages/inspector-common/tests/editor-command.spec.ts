import { describe, expect, it } from 'vitest';
import { resolveEditorLaunchCommand } from '../src/helpers/helper-editor-command.js';
import { TrustedEditorEnum } from '../src/types/type-editor.js';

describe('resolveEditorLaunchCommand', () => {
  it('resolves grok-build with goto args', () => {
    expect(
      resolveEditorLaunchCommand(
        TrustedEditorEnum.GrokBuild,
        '/project/src/app.tsx:12:5'
      )
    ).toEqual({
      command: 'grok-build',
      args: ['-r', '-g', '/project/src/app.tsx:12:5'],
    });
  });

  it('returns undefined for editors supported by launch-editor', () => {
    expect(
      resolveEditorLaunchCommand(
        TrustedEditorEnum.VSCode,
        '/project/src/app.tsx:12:5'
      )
    ).toBeUndefined();
  });

  it('returns undefined for unknown or missing editors', () => {
    expect(
      resolveEditorLaunchCommand('unknown-editor', '/project/src/app.tsx')
    ).toBeUndefined();
    expect(
      resolveEditorLaunchCommand(undefined, '/project/src/app.tsx')
    ).toBeUndefined();
  });
});
