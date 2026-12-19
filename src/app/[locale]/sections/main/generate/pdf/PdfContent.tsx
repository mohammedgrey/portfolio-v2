/* eslint-disable jsx-a11y/alt-text */
import { personalInfo } from "@/data/personalInfo";
import { socials } from "@/data/socials";
import useEducation from "@/hooks/data/useEducation";
import useExperience from "@/hooks/data/useExperience";
import useInterests from "@/hooks/data/useInterests";
import useSkills from "@/hooks/data/useSkills";
import { Image, Link, Page, Text, View } from "@react-pdf/renderer";
import { Fragment, type FC, type ReactNode } from "react";
import {
  pickEnabled,
  RESUME_SECTION_IDS,
  type ResumeConfigState,
  type ResumeSectionId,
} from "../resumeOptions";
import PdfEducationItem from "./components/PdfEducationItem";
import PdfExperienceItem from "./components/PdfExperienceItem";
import PdfHeader from "./components/PdfHeader";
import PdfInterestItem from "./components/PdfInterestItem";
import PdfSection from "./components/PdfSection";
import PdfSkillGroup from "./components/PdfSkillGroup";
import usePdfStyles from "./hooks/usePdfStyles";

interface PdfContentProps {
  config: ResumeConfigState;
}

const PdfContent: FC<PdfContentProps> = ({ config }) => {
  const styleUtils = usePdfStyles();
  const { styles } = styleUtils;

  // Get data from hooks
  const { experienceItems } = useExperience();
  const { skillCategories } = useSkills();
  const { educationItems } = useEducation();
  const { interestItems, languages } = useInterests();
  const languagesText = languages
    .map((lang) => `${lang.language} (${lang.proficiency})`)
    .join("  •  ");
  const socialIconMap: Record<string, string> = {
    github: "/assets/icons/icons8/github-icon.png",
    linkedin: "/assets/icons/icons8/linkedin-icon.png",
    whatsapp: "/assets/icons/icons8/whatsapp-icon.png",
  };
  const githubLink =
    socials.find((social) => social.title.toLowerCase().includes("github"))
      ?.link || "https://github.com/mohammedgrey";
  const linkedinLink =
    socials.find((social) => social.title.toLowerCase().includes("linkedin"))
      ?.link || "https://www.linkedin.com/in/mohammedddawoodd";
  const whatsappLink =
    socials.find((social) => social.title.toLowerCase().includes("whats"))
      ?.link || "https://wa.me/966536209769";
  const footerSocials = [
    { key: "github", link: githubLink },
    { key: "linkedin", link: linkedinLink },
    { key: "whatsapp", link: whatsappLink },
  ];

  const visibleSkills = pickEnabled(skillCategories, config.skillGroups)
    .map((category) => ({
      ...category,
      skills: category.skills.filter(
        (skill) => !config.hiddenSkills.includes(skill),
      ),
    }))
    .filter((category) => category.skills.length > 0);

  const [currentJob, ...previousJobs] = experienceItems;
  const visibleExperience = [
    {
      ...currentJob,
      highlights: pickEnabled(currentJob.highlights, config.highlights),
    },
    ...previousJobs,
  ];

  const sections: Record<ResumeSectionId, ReactNode> = {
    skills: visibleSkills.length > 0 && (
      <PdfSection
        title="SKILLS"
        styleUtils={styleUtils}
        iconSrc="/assets/icons/icons8/section-skills-icon.png"
      >
        {visibleSkills.map((category) => (
          <PdfSkillGroup
            key={category.id}
            category={category}
            styleUtils={styleUtils}
          />
        ))}
      </PdfSection>
    ),
    experience: (
      <PdfSection
        title="EXPERIENCE"
        styleUtils={styleUtils}
        iconSrc="/assets/icons/icons8/section-experience-icon.png"
        itemGap={8}
      >
        {visibleExperience.map((experience) => (
          <PdfExperienceItem
            key={experience.id}
            experience={experience}
            styleUtils={styleUtils}
          />
        ))}
      </PdfSection>
    ),
    education: (
      <PdfSection
        title="EDUCATION"
        styleUtils={styleUtils}
        iconSrc="/assets/icons/icons8/section-education-icon.png"
      >
        {educationItems.map((education) => (
          <PdfEducationItem
            key={education.id}
            education={education}
            styleUtils={styleUtils}
          />
        ))}
      </PdfSection>
    ),
    interests: (
      <PdfSection
        title="INTERESTS & ACTIVITIES"
        styleUtils={styleUtils}
        iconSrc="/assets/icons/icons8/section-interests-icon.png"
      >
        {interestItems.map((interest) => (
          <PdfInterestItem
            key={interest.id}
            interest={interest}
            styleUtils={styleUtils}
          />
        ))}
      </PdfSection>
    ),
  };

  const visibleSections = pickEnabled(
    RESUME_SECTION_IDS.map((id) => ({ id })),
    config.sections,
  ).map(({ id }) => id);

  return (
    <Page size="A4" style={styles.page}>
      {/* Header with profile and contact info */}
      <View style={{ ...styles.column, gap: 2 }}>
        <PdfHeader styleUtils={styleUtils} />
        {config.showBio && (
          <Text
            style={{
              ...styles.text,
              fontSize: styleUtils.fontSizes.small,
              lineHeight: 1.4,
            }}
          >
            {personalInfo.bio}
          </Text>
        )}
      </View>

      {visibleSections.map((sectionId) => (
        <Fragment key={sectionId}>{sections[sectionId]}</Fragment>
      ))}

      {/* Footer Languages */}
      {(languages.length > 0 || socials.length > 0) && (
        <View
          style={{
            ...styles.footer,
            left: 24,
            right: 24,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              flexGrow: 1,
              flexShrink: 1,
              maxWidth: "78%",
              marginRight: 10,
            }}
          >
            {languages.length > 0 && (
              <>
                <Image
                  src="/assets/icons/icons8/globe-icon.png"
                  style={{
                    width: 10,
                    height: 10,
                    objectFit: "contain",
                    marginRight: 5,
                  }}
                />
                <Text
                  style={{
                    ...styles.text,
                    fontSize: styleUtils.fontSizes.small,
                    fontWeight: styleUtils.fontWeights.semiBold,
                    color: styleUtils.colors.text.title,
                    marginRight: 4,
                  }}
                >
                  Languages:
                </Text>
                <Text
                  style={{
                    ...styles.text,
                    fontSize: styleUtils.fontSizes.small,
                    fontWeight: styleUtils.fontWeights.medium,
                    color: styleUtils.colors.text.body,
                    flexShrink: 1,
                    lineHeight: 1.2,
                  }}
                >
                  {languagesText}
                </Text>
              </>
            )}
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "flex-end",
              flexShrink: 0,
              width: 84,
            }}
          >
            {footerSocials.map((social) => (
              <View
                key={social.key}
                style={{
                  width: 24,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Link src={social.link}>
                  <Image
                    src={socialIconMap[social.key]}
                    style={{
                      width: social.key === "whatsapp" ? 17 : 16,
                      height: social.key === "whatsapp" ? 17 : 16,
                      objectFit: "contain",
                    }}
                  />
                </Link>
              </View>
            ))}
          </View>
        </View>
      )}
    </Page>
  );
};

export default PdfContent;
