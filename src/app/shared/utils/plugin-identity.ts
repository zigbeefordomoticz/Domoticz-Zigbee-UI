import { Plugin } from '@app/shared/models/plugin';

// As git abbreviates a commit, and the plugin logs it (Modules/pluginHelpers.py)
export const SHORT_COMMIT_LENGTH = 7;

export interface PluginIdentity {
  release: boolean;
  version: string | null;
  gitBranch: string | null;
  branch: string | null;
  commit: string | null;
}

/**
 * The plugin information the app keeps in sessionStorage ('plugin', written when /plugin answers),
 * or null when there is none yet or it cannot be read.
 */
export function storedPlugin(): Plugin | null {
  try {
    return JSON.parse(sessionStorage.getItem('plugin') ?? 'null');
  } catch {
    return null;
  }
}

/**
 * A release runs from a stable* branch (or from no git checkout at all): its version says it all.
 * Any other branch, or a detached HEAD, is known by its commit: the VERSION file there is the one
 * the branch started from, and would mislead.
 */
export function pluginIdentity(plugin: Plugin | null | undefined): PluginIdentity {
  const commit = plugin?.PluginCommit?.slice(0, SHORT_COMMIT_LENGTH) || null;
  const gitBranch = plugin?.PluginCommitBranch || null;
  return {
    release: !commit || (gitBranch ?? '').startsWith('stable'),
    version: plugin?.PluginVersion || null,
    gitBranch,
    branch: gitBranch || plugin?.PluginBranch || null,
    commit
  };
}

/** The plugin on one line (footer, About): the version of a release, else the branch and its commit. */
export function pluginLabel(plugin: Plugin): string {
  const id = pluginIdentity(plugin);
  return id.release ? id.version || '' : id.gitBranch ? id.gitBranch + ' (' + id.commit + ')' : id.commit || '';
}

/**
 * A newer release to move to. Only a release is compared with it: on any other branch PluginUpdate compares
 * the VERSION file the branch started from, which is not what runs.
 */
export function pluginUpdateAvailable(plugin: Plugin | null | undefined): boolean {
  return !!plugin?.PluginUpdate && pluginIdentity(plugin).release;
}

// The plugin sends the channel as a number; only its placeholder without a coordinator sends hex ("0b")
export function coordinatorChannel(coordinator: any): number | null {
  const value = coordinator?.Channel;
  const channel = typeof value === 'number' ? value : parseInt(value, 16);
  return isNaN(channel) ? null : channel;
}
