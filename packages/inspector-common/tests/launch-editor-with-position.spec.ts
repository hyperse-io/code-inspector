import { describe, expect, it, vi } from 'vitest';
import { TrustedEditorEnum } from '../src/types/type-editor.js';

const { spawnMock } = vi.hoisted(() => ({
  spawnMock: vi.fn(),
}));

vi.mock('node:child_process', () => ({
  spawn: spawnMock,
}));

const { launchEditorWithPosition } =
  await import('../src/node/launch-editor-with-position.js');

const createChild = () => ({ on: vi.fn(), unref: vi.fn() });

describe('launchEditorWithPosition', () => {
  it('spawns grok-build with -r -g and the full position on non-windows', () => {
    const child = createChild();
    spawnMock.mockReturnValueOnce(child);

    const launched = launchEditorWithPosition(
      TrustedEditorEnum.GrokBuild,
      '/project/src/app.tsx:12:5'
    );

    expect(launched).toBe(true);
    expect(spawnMock).toHaveBeenCalledWith(
      'grok-build',
      ['-r', '-g', '/project/src/app.tsx:12:5'],
      { detached: true, stdio: 'ignore' }
    );
    // The child must have an `error` listener, otherwise a missing binary
    // crashes the dev server.
    expect(child.on).toHaveBeenCalledWith('error', expect.any(Function));
    expect(child.unref).toHaveBeenCalled();
  });

  it('registers an error listener so a missing binary does not crash', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const child = createChild();
    spawnMock.mockReturnValueOnce(child);

    launchEditorWithPosition(
      TrustedEditorEnum.GrokBuild,
      '/project/src/app.tsx:12:5'
    );

    const [, onError] = child.on.mock.calls[0];
    expect(() => onError({ code: 'ENOENT' })).not.toThrow();
    expect(() => onError(new Error('boom'))).not.toThrow();
    warn.mockRestore();
  });

  it('goes through a shell on windows', () => {
    const platform = vi
      .spyOn(process, 'platform', 'get')
      .mockReturnValue('win32');
    const child = createChild();
    spawnMock.mockReturnValueOnce(child);

    const launched = launchEditorWithPosition(
      TrustedEditorEnum.GrokBuild,
      'C:\\project\\src\\app.tsx:12:5'
    );

    expect(launched).toBe(true);
    expect(spawnMock).toHaveBeenCalledWith(
      'grok-build -r -g C:\\project\\src\\app.tsx:12:5',
      [],
      { shell: true, detached: true, stdio: 'ignore', windowsHide: true }
    );
    expect(child.unref).toHaveBeenCalled();

    platform.mockRestore();
  });

  it('does not spawn for editors handled by launch-editor', () => {
    const launched = launchEditorWithPosition(
      TrustedEditorEnum.Cursor,
      '/project/src/app.tsx:12:5'
    );

    expect(launched).toBe(false);
    expect(spawnMock).not.toHaveBeenCalled();
  });

  it('does not spawn when no editor is provided', () => {
    expect(launchEditorWithPosition(undefined, '/project/src/app.tsx')).toBe(
      false
    );
    expect(spawnMock).not.toHaveBeenCalled();
  });
});
