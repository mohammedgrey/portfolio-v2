import { z } from "zod";

const orderedToggleSchema = z.object({ id: z.string(), enabled: z.boolean() });

const resumeConfigSchema = z.object({
  showBio: z.boolean(),
  sections: z.array(orderedToggleSchema),
  skillGroups: z.array(orderedToggleSchema),
  hiddenSkills: z.array(z.string()),
  highlights: z.array(orderedToggleSchema),
});

/** An item the visitor can include or leave out; its place in the list is its place in the resume. */
export type OrderedToggle = z.infer<typeof orderedToggleSchema>;
export type ResumeConfigState = z.infer<typeof resumeConfigSchema>;

export const RESUME_SECTION_IDS = [
  "skills",
  "experience",
  "education",
  "interests",
] as const;

export type ResumeSectionId = (typeof RESUME_SECTION_IDS)[number];

export const buildToggles = (ids: readonly string[]): OrderedToggle[] =>
  ids.map((id) => ({ id, enabled: true }));

/** Keeps the saved order and choices, drops ids that no longer exist and appends new ones. */
const mergeToggles = (
  saved: OrderedToggle[],
  defaults: OrderedToggle[],
): OrderedToggle[] => {
  const knownIds = new Set(defaults.map((item) => item.id));
  const merged = new Map<string, OrderedToggle>();

  saved.forEach((item) => {
    if (knownIds.has(item.id)) merged.set(item.id, item);
  });
  defaults.forEach((item) => {
    if (!merged.has(item.id)) merged.set(item.id, item);
  });

  return [...merged.values()];
};

/** Reads a saved config, falling back to the defaults when it is missing or no longer valid. */
export const parseResumeConfig = (
  value: string,
  defaults: ResumeConfigState,
): ResumeConfigState => {
  try {
    const saved = resumeConfigSchema.parse(JSON.parse(value));

    return {
      showBio: saved.showBio,
      hiddenSkills: saved.hiddenSkills,
      sections: mergeToggles(saved.sections, defaults.sections),
      skillGroups: mergeToggles(saved.skillGroups, defaults.skillGroups),
      highlights: mergeToggles(saved.highlights, defaults.highlights),
    };
  } catch {
    return defaults;
  }
};

/** Returns the enabled items in the chosen order. */
export const pickEnabled = <T extends { id: string }>(
  items: T[],
  toggles: OrderedToggle[],
): T[] =>
  toggles.flatMap((toggle) => {
    const item = items.find(({ id }) => id === toggle.id);
    return toggle.enabled && item ? [item] : [];
  });
