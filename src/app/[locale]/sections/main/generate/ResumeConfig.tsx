"use client";

import AppTabs from "@/components/common/AppTabs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useAppTranslations } from "@/i18n";
import { AnalyticsEvent, trackEvent } from "@/lib/analytics";
import { RotateCcw } from "lucide-react";
import { type FC } from "react";
import SkillChips from "./components/SkillChips";
import SortableToggleList from "./components/SortableToggleList";
import type { UseResumeConfigReturn } from "./hooks/useResumeConfig";
import type { ResumeConfigState, ResumeSectionId } from "./resumeOptions";

export type ResumeConfigProps = Readonly<
  Pick<
    UseResumeConfigReturn,
    | "config"
    | "setConfig"
    | "resetConfig"
    | "isDefault"
    | "skillCategories"
    | "currentJob"
  >
>;

const ResumeConfig: FC<ResumeConfigProps> = ({
  config,
  setConfig,
  resetConfig,
  isDefault,
  skillCategories,
  currentJob,
}) => {
  const t = useAppTranslations("HomePage");

  const updateConfig = (changes: Partial<ResumeConfigState>) => {
    setConfig({ ...config, ...changes });
    trackEvent(AnalyticsEvent.ResumeConfigChange, {
      section: Object.keys(changes).join(","),
    });
  };

  const handleSkillToggle = (skill: string) => {
    updateConfig({
      hiddenSkills: config.hiddenSkills.includes(skill)
        ? config.hiddenSkills.filter((hidden) => hidden !== skill)
        : [...config.hiddenSkills, skill],
    });
  };

  const findSkillGroup = (id: string) =>
    skillCategories.find((category) => category.id === id);

  const tabs = [
    {
      label: t("generate.builder.sectionsTitle"),
      content: (
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-md border p-2 ps-3">
            <Label htmlFor="show-bio" className="cursor-pointer font-normal">
              {t("generate.sections.bio")}
            </Label>
            <Switch
              id="show-bio"
              checked={config.showBio}
              onCheckedChange={(showBio) => updateConfig({ showBio })}
            />
          </div>
          <SortableToggleList
            items={config.sections}
            getLabel={(id) => t(`generate.sections.${id as ResumeSectionId}`)}
            onChange={(sections) => updateConfig({ sections })}
          />
        </div>
      ),
    },
    {
      label: t("generate.builder.skillsTitle"),
      content: (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">
            {t("generate.builder.skillsHint")}
          </p>
          <SortableToggleList
            items={config.skillGroups}
            getLabel={(id) => findSkillGroup(id)?.category ?? id}
            renderDetails={(id) => (
              <SkillChips
                skills={findSkillGroup(id)?.skills ?? []}
                hiddenSkills={config.hiddenSkills}
                onToggle={handleSkillToggle}
              />
            )}
            onChange={(skillGroups) => updateConfig({ skillGroups })}
          />
        </div>
      ),
    },
    {
      label: t("generate.builder.highlightsTitle", {
        company: currentJob.company,
      }),
      content: (
        <SortableToggleList
          items={config.highlights}
          getLabel={(id) =>
            currentJob.highlights.find((highlight) => highlight.id === id)
              ?.text ?? id
          }
          onChange={(highlights) => updateConfig({ highlights })}
        />
      ),
    },
  ];

  return (
    <Card className="gap-4 p-4 lg:min-h-0 lg:flex-1">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">{t("generate.customize")}</h3>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={isDefault}
            onClick={resetConfig}
            startIcon={<RotateCcw className="size-3.5" />}
          >
            {t("generate.builder.reset")}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          {t("generate.customizeDesc")}
        </p>
      </div>
      <AppTabs
        tabs={tabs}
        containerClassName="lg:min-h-0 lg:flex-1"
        contentContainerClassName="lg:min-h-0 lg:flex-1 lg:overflow-y-auto"
      />
    </Card>
  );
};

export default ResumeConfig;
