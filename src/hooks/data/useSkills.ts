import { SkillCategory } from "@/types/common";
import { TechEnum } from "@/types/enums";

const useSkills = () => {
  const skillCategories: SkillCategory[] = [
    {
      id: "frontend",
      category: "Frontend & Mobile",
      skills: [
        TechEnum.React,
        TechEnum.NextJS,
        TechEnum.Typescript,
        TechEnum.JavaScript,
        TechEnum.Vue,
        TechEnum.Nuxt,
        TechEnum.ReactNative,
        TechEnum.Flutter,
      ],
    },
    {
      id: "backend",
      category: "Backend & Data",
      skills: [
        TechEnum.DotNet,
        TechEnum.NodeJS,
        TechEnum.NestJS,
        TechEnum.Python,
        TechEnum.SQLServer,
        TechEnum.TSQL,
        TechEnum.MongoDB,
      ],
    },
    {
      id: "integration",
      category: "Integration & APIs",
      skills: [
        TechEnum.RestApis,
        TechEnum.JSON,
        TechEnum.FHIR,
        TechEnum.OAuth,
        TechEnum.OpenApi,
        TechEnum.ApiTesting,
        TechEnum.WebSockets,
      ],
    },
    {
      id: "delivery",
      category: "Delivery & Support",
      skills: [
        "Requirements Analysis",
        "Technical Design",
        "Integration Testing",
        "Production Support",
        TechEnum.PowerAutomate,
        TechEnum.CI_CD,
        TechEnum.Git,
      ],
    },
    {
      id: "domains",
      category: "Business Domains",
      skills: [
        "Health Insurance",
        "Purchasing & Payments",
        "Financial Reporting",
        "ERP",
        "E-Commerce & Logistics",
      ],
    },
  ];

  return {
    skillCategories,
  };
};

export default useSkills;

export type UseSkillsReturn = ReturnType<typeof useSkills>;
