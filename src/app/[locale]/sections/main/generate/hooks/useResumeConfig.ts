import useExperience from "@/hooks/data/useExperience";
import useSkills from "@/hooks/data/useSkills";
import { useMemo } from "react";
import { useDebounceValue, useLocalStorage } from "usehooks-ts";
import {
  buildToggles,
  parseResumeConfig,
  RESUME_SECTION_IDS,
  ResumeConfigState,
} from "../resumeOptions";

const STORAGE_KEY = "resume-config";
const PREVIEW_DELAY_MS = 400;

const useResumeConfig = () => {
  const { skillCategories } = useSkills();
  const { experienceItems } = useExperience();

  // The most recent job is the one whose highlights can be picked and reordered.
  const currentJob = experienceItems[0];

  const defaultConfig: ResumeConfigState = {
    showBio: true,
    sections: buildToggles(RESUME_SECTION_IDS),
    skillGroups: buildToggles(skillCategories.map(({ id }) => id)),
    hiddenSkills: [],
    highlights: buildToggles(currentJob.highlights.map(({ id }) => id)),
  };

  const [config, setConfig, resetConfig] = useLocalStorage<ResumeConfigState>(
    STORAGE_KEY,
    defaultConfig,
    {
      initializeWithValue: false,
      deserializer: (value) => parseResumeConfig(value, defaultConfig),
    },
  );

  // The PDF is rebuilt on every change, so wait until the visitor pauses.
  const serializedConfig = JSON.stringify(config);
  const [serializedPdfConfig] = useDebounceValue(
    serializedConfig,
    PREVIEW_DELAY_MS,
  );
  const pdfConfig = useMemo<ResumeConfigState>(
    () => JSON.parse(serializedPdfConfig),
    [serializedPdfConfig],
  );

  return {
    config,
    setConfig,
    resetConfig,
    pdfConfig,
    isPdfOutdated: serializedConfig !== serializedPdfConfig,
    isDefault: serializedConfig === JSON.stringify(defaultConfig),
    skillCategories,
    currentJob,
  };
};

export default useResumeConfig;

export type UseResumeConfigReturn = ReturnType<typeof useResumeConfig>;
