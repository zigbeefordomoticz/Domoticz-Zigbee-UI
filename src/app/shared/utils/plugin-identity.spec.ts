import { describe, expect, it } from 'vitest';
import { Plugin } from '@app/shared/models/plugin';
import {
  coordinatorBoard,
  coordinatorChannel,
  coordinatorName,
  pluginIdentity,
  pluginLabel,
  pluginUpdateAvailable,
  storedPlugin
} from './plugin-identity';

const plugin = (fields: Partial<Plugin>) => fields as Plugin;

describe('pluginIdentity', () => {
  it('is a release on a stable branch', () => {
    const id = pluginIdentity(
      plugin({ PluginVersion: '9.1.010', PluginCommit: '0123456789abcdef', PluginCommitBranch: 'stable9' })
    );
    expect(id).toEqual({
      release: true,
      version: '9.1.010',
      gitBranch: 'stable9',
      branch: 'stable9',
      commit: '0123456'
    });
  });

  it('is a release with no git checkout at all', () => {
    expect(pluginIdentity(plugin({ PluginVersion: '9.1.010', PluginBranch: 'stable9' }))).toMatchObject({
      release: true,
      commit: null,
      gitBranch: null,
      branch: 'stable9'
    });
  });

  it('is not a release on another branch, or a detached HEAD', () => {
    expect(pluginIdentity(plugin({ PluginCommit: 'abcdef012345', PluginCommitBranch: 'fix/x' })).release).toBe(false);
    expect(pluginIdentity(plugin({ PluginCommit: 'abcdef012345' })).release).toBe(false);
  });

  it('copes with no plugin answer yet', () => {
    expect(pluginIdentity(undefined as unknown as Plugin)).toEqual({
      release: true,
      version: null,
      gitBranch: null,
      branch: null,
      commit: null
    });
  });
});

describe('pluginLabel', () => {
  it('is the version of a release', () => {
    expect(
      pluginLabel(plugin({ PluginVersion: '9.1.010', PluginCommitBranch: 'stable9', PluginCommit: 'aaaaaaaa' }))
    ).toBe('9.1.010');
  });

  it('is the branch and commit off a release', () => {
    expect(
      pluginLabel(plugin({ PluginVersion: '9.1.010', PluginCommitBranch: 'fix/x', PluginCommit: 'abcdef012345' }))
    ).toBe('fix/x (abcdef0)');
  });

  it('is the commit alone on a detached HEAD', () => {
    expect(pluginLabel(plugin({ PluginCommit: 'abcdef012345' }))).toBe('abcdef0');
  });
});

describe('pluginUpdateAvailable', () => {
  const update = (fields: Partial<Plugin>) => pluginUpdateAvailable(plugin({ PluginUpdate: true, ...fields }));

  it('is true on a stable branch, or with no git checkout', () => {
    expect(update({ PluginCommit: 'abcdef012345', PluginCommitBranch: 'stable9' })).toBe(true);
    expect(update({ PluginBranch: 'stable9' })).toBe(true);
  });

  it('is false on any other branch, or a detached HEAD', () => {
    expect(update({ PluginCommit: 'abcdef012345', PluginCommitBranch: 'integration/release-9.1.013' })).toBe(false);
    expect(update({ PluginCommit: 'abcdef012345', PluginCommitBranch: 'fix/x' })).toBe(false);
    expect(update({ PluginCommit: 'abcdef012345' })).toBe(false);
  });

  it('is false when up to date, not checked yet, or with no plugin answer', () => {
    expect(update({ PluginUpdate: false })).toBe(false);
    expect(update({ PluginUpdate: null })).toBe(false);
    expect(pluginUpdateAvailable(null)).toBe(false);
  });
});

describe('coordinatorChannel', () => {
  it.each([
    [{ Channel: 15 }, 15],
    [{ Channel: '0b' }, 11],
    [{ Channel: '' }, null],
    [{}, null],
    [null, null]
  ])('%j is %j', (coordinator, channel) => {
    expect(coordinatorChannel(coordinator)).toBe(channel);
  });
});

describe('coordinatorBoard and coordinatorName', () => {
  const label = { CoordinatorModel: 'Elelabs, ELR02x' } as Plugin;
  const radio = (manufacturer: string | null, board: string | null) => ({
    'Radio Manufacturer': manufacturer,
    'Radio Board Name': board
  });

  it.each([
    ['the board, and its manufacturer', radio('Elelabs', 'ELR023'), 'ELR023', 'Elelabs ELR023'],
    ['the board alone without a manufacturer', radio(null, 'ELR023'), 'ELR023', 'ELR023'],
    ['the manufacturer only once', radio('Sonoff', 'SONOFF Dongle'), 'SONOFF Dongle', 'SONOFF Dongle'],
    ['the label without a board name', radio('Elelabs', null), 'Elelabs, ELR02x', 'Elelabs, ELR02x'],
    ['the label for a name that is not text', radio('Elelabs', '0xFFFE01'), 'Elelabs, ELR02x', 'Elelabs, ELR02x'],
    ['the label with a plugin that sends no board', { Channel: 15 }, 'Elelabs, ELR02x', 'Elelabs, ELR02x'],
    ['the label before /coordinator has answered', undefined, 'Elelabs, ELR02x', 'Elelabs, ELR02x']
  ])('give %s', (_case, coordinator, board, name) => {
    expect(coordinatorBoard(coordinator, label)).toBe(board);
    expect(coordinatorName(coordinator, label)).toBe(name);
  });

  it('are null when nothing is known', () => {
    expect(coordinatorBoard(null, undefined)).toBeNull();
    expect(coordinatorName(null, undefined)).toBeNull();
  });
});

describe('storedPlugin', () => {
  it('reads the plugin kept in sessionStorage', () => {
    sessionStorage.setItem('plugin', JSON.stringify({ Name: 'Zigbee for Domoticz', PluginVersion: '9.1.011' }));
    expect(storedPlugin()?.PluginVersion).toBe('9.1.011');
    sessionStorage.removeItem('plugin');
  });

  it('is null before /plugin has answered, or when the stored value is unreadable', () => {
    sessionStorage.removeItem('plugin');
    expect(storedPlugin()).toBeNull();
    sessionStorage.setItem('plugin', '{not json');
    expect(storedPlugin()).toBeNull();
    sessionStorage.removeItem('plugin');
  });
});
