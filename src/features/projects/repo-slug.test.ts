import { describe, expect, it } from 'vitest';
import { repoSlug } from './repo-slug';

describe('repoSlug', () => {
  it('keeps owner and name, as typed after `gh repo clone`', () => {
    expect(repoSlug('https://github.com/cd-janz/FlowMind')).toBe('cd-janz/FlowMind');
  });

  it('ignores a trailing slash', () => {
    expect(repoSlug('https://github.com/janzsh/portfolio/')).toBe('janzsh/portfolio');
  });

  it('returns nothing for a project without a public repository', () => {
    expect(repoSlug(undefined)).toBeUndefined();
  });
});
