// Host half of the standalone reader + Obsidian vaults bundle.
// Reuses the upstream host implementations so the reader routes/tools and
// Obsidian tools/vault routes keep the same behavior as their source packages.

import * as readerHost from 'dsh-document-reader';
import * as obsidianHost from 'dsh-obsidian';

export const inject = [...new Set([...readerHost.inject, ...obsidianHost.inject])];
export const Config = obsidianHost.Config;

export async function apply(ctx, source) {
  readerHost.apply(ctx);
  await obsidianHost.apply(ctx, source);
}
