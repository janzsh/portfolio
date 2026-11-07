import { getCollection, getEntry } from 'astro:content';
import { buildFilterOptions, withImpliedLanguages } from '../domain/project-filters';
import { buildSkillGroups, stackByStatus, type Evidence } from '../domain/skills';
import { sortNewestFirst } from '../domain/timeline';
import { localePath } from '../i18n/paths';
import type { Locale } from '../i18n/locales';

/** Read-only access to localized content. Pages never touch collections directly. */
const inLocale = (locale: Locale) => (entry: { id: string }) => entry.id.startsWith(`${locale}/`);

export async function getProfile(locale: Locale) {
  const entry = await getEntry('profile', locale);
  if (!entry) throw new Error(`Missing profile content for locale "${locale}"`);
  return entry.data;
}

export async function getExperience(locale: Locale) {
  const entries = await getCollection('experience', inLocale(locale));
  return sortNewestFirst(entries.map(({ id, data }) => ({ id: id.split('/')[1], ...data })));
}

export async function getEducation(locale: Locale) {
  const entries = await getCollection('education', inLocale(locale));
  return sortNewestFirst(entries.map(({ id, data }) => ({ id: id.split('/')[1], ...data })));
}

export async function getStack() {
  const entry = await getEntry('stack', 'stack');
  if (!entry) throw new Error('Missing stack content');
  return entry.data;
}

export async function getProjects(locale: Locale) {
  const [entries, stack] = await Promise.all([getCollection('projects', inLocale(locale)), getStack()]);
  return entries
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({ id: entry.id.split('/')[1], ...entry.data, searchSkills: withImpliedLanguages(entry.data.skills, stack), entry }));
}

export async function getProjectFilterOptions(locale: Locale) {
  const [projects, stack] = await Promise.all([getProjects(locale), getStack()]);
  return buildFilterOptions(projects, stack);
}

export async function getSkills(locale: Locale) {
  const [stackEntry, copyEntry, projects, experience] = await Promise.all([
    getEntry('stack', 'stack'),
    getEntry('skills', locale),
    getProjects(locale),
    getExperience(locale),
  ]);
  if (!stackEntry || !copyEntry) throw new Error(`Missing stack or skills copy for locale "${locale}"`);

  const names = new Map<string, Evidence>([
    ...projects.map((p): [string, Evidence] => [`project:${p.id}`, { label: p.name, href: localePath(locale, 'projects') }]),
    ...experience.map((e): [string, Evidence] => [`experience:${e.id}`, { label: e.company, href: localePath(locale, 'experience') }]),
  ]);

  return {
    groups: buildSkillGroups(stackEntry.data, copyEntry.data, (ref) => names.get(ref), locale),
    heading: copyEntry.data.heading,
  };
}

export type ProjectItem = Awaited<ReturnType<typeof getProjects>>[number];

/** What search engines and models read about the person: stack, languages, base, employer and school. */
export async function getPersonFacts(locale: Locale) {
  const [stack, profile, experience, education] = await Promise.all([getStack(), getProfile(locale), getExperience(locale), getEducation(locale)]);
  const current = experience.find((job) => !job.end);
  return {
    knowsAbout: stackByStatus(stack).production,
    knowsLanguage: profile.languages.map((language) => language.name),
    location: profile.location,
    worksFor: current && { name: current.company, url: current.url },
    alumniOf: education.map((school) => school.institution),
  };
}
