/** Repository URL -> "owner/name", as typed after `gh repo clone`. */
export const repoSlug = (repo: string | undefined): string | undefined => {
  if (!repo) return undefined;
  return new URL(repo).pathname.replace(/^\/|\/$/g, '');
};
