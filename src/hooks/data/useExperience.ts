import { ExperienceItem } from "@/types/common";
import { TechEnum, WorkTypeEnum } from "@/types/enums";

// Months are zero-based: new Date(2025, 2) is March 2025.
const useExperience = () => {
  const experienceItems: ExperienceItem[] = [
    {
      id: "lean",
      company: "Lean",
      position: "Senior Software Engineer | Squad Lead",
      location: "Riyadh, Saudi Arabia",
      workType: WorkTypeEnum.OnSite,
      startDate: new Date(2025, 2),
      endDate: null,
      highlights: [
        {
          id: "squad",
          text: "Lead a squad of 6+ engineers across 8+ healthcare products on Seha, the national health platform, from requirements to production.",
        },
        {
          id: "frontend",
          text: "Build the frontend of the squad's products with React and TypeScript, including eligibility, provider onboarding and referrals.",
        },
        {
          id: "integrations",
          text: "Lead design decisions for the squad's integrations with national health insurance systems.",
        },
        {
          id: "backend",
          text: "Build backend services in .NET and SQL Server, including approval workflows, scheduled jobs and 150+ automated tests.",
        },
        {
          id: "support",
          text: "Support live products, including financial reporting, by investigating production issues and safely correcting data.",
        },
        {
          id: "ai-workflow",
          text: "Created the AI development workflow followed by the 17-person development team (5 squads), and maintain its shared library of 25 reusable AI skills for planning, testing, code review and deployment.",
        },
        {
          id: "workspace",
          text: "Built the development team's central Notion workspace for projects, sprints, vacations and onboarding, with automatic Microsoft Teams reminders, cutting onboarding time from about a day to under an hour.",
        },
        {
          id: "login-tool",
          text: "Built an internal login tool that cut manual test setup time by 70% for the development and QA teams.",
        },
      ],
      technologies: [
        { label: "React", value: TechEnum.React },
        { label: "TypeScript", value: TechEnum.Typescript },
        { label: ".NET", value: TechEnum.DotNet },
        { label: "SQL Server", value: TechEnum.SQLServer },
        { label: "REST APIs", value: TechEnum.RestApis },
        { label: "FHIR", value: TechEnum.FHIR },
        { label: "Postman", value: TechEnum.Postman },
        { label: "Power Automate", value: TechEnum.PowerAutomate },
      ],
    },
    {
      id: "tetco",
      company: "TETCO",
      position: "Senior Software Engineer",
      location: "Riyadh, Saudi Arabia",
      workType: WorkTypeEnum.Remote,
      startDate: new Date(2024, 2),
      endDate: new Date(2025, 1),
      highlights: [
        {
          id: "masroof",
          text: "Built and maintained Masroof, a Ministry of Education-backed school purchasing and payments platform serving 250,000+ students and 1,350+ schools across Saudi Arabia, with a React Native mobile app and a React admin dashboard.",
        },
        {
          id: "digitization",
          text: "Helped digitize the end-to-end purchase and payment process between schools, suppliers and parents, reducing paper-based cash transactions.",
        },
        {
          id: "code-reviews",
          text: "Performed code reviews to uphold code quality, consistency, and engineering standards across the codebase.",
        },
      ],
      technologies: [
        { label: "React", value: TechEnum.React },
        { label: "React Native", value: TechEnum.ReactNative },
        { label: "TypeScript", value: TechEnum.Typescript },
      ],
    },
    {
      id: "ogoul-technology",
      company: "Ogoul Technology",
      position: "Software Engineer",
      location: "Doha, Qatar",
      workType: WorkTypeEnum.RemoteContract,
      startDate: new Date(2023, 9),
      endDate: new Date(2024, 1),
      highlights: [
        {
          id: "chat-app",
          text: "Developed the KalamTime chat application with React Native, focusing on reliable messaging flows and mobile performance.",
        },
        {
          id: "real-time",
          text: "Built real-time messaging with WebSockets and added location, camera, and contacts syncing features.",
        },
      ],
      technologies: [
        { label: "MongoDB", value: TechEnum.MongoDB },
        { label: "Express", value: TechEnum.Express },
        { label: "React Native", value: TechEnum.ReactNative },
        { label: "Node.js", value: TechEnum.NodeJS },
        { label: "TypeScript", value: TechEnum.Typescript },
      ],
    },
    {
      id: "zeidex",
      company: "Zeidex",
      position: "Software Engineer",
      location: "Cairo, Egypt",
      workType: WorkTypeEnum.Remote,
      startDate: new Date(2022, 9),
      endDate: new Date(2023, 9),
      highlights: [
        {
          id: "erp",
          text: "Built a flexible interface for an ERP product that shows each role its own screens, cutting the time needed to add new features.",
        },
        {
          id: "products",
          text: "Shipped web and mobile features for hotel booking, virtual office and food delivery products with React and React Native.",
        },
      ],
      technologies: [
        { label: "Node.js", value: TechEnum.NodeJS },
        { label: "MongoDB", value: TechEnum.MongoDB },
        { label: "Next.js", value: TechEnum.NextJS },
        { label: "React Native", value: TechEnum.ReactNative },
        { label: "TypeScript", value: TechEnum.Typescript },
      ],
    },
    {
      id: "gebhaly",
      company: "Gebhaly",
      position: "Software Engineer",
      location: "Cairo, Egypt",
      workType: WorkTypeEnum.OnSite,
      startDate: new Date(2021, 6),
      endDate: new Date(2022, 8),
      highlights: [
        {
          id: "epx",
          text: "Took full ownership of EPX, an international shipping web app in React and Next.js, including its workflows and tracking screens.",
        },
        {
          id: "e-commerce",
          text: "Contributed to the Gebhaly e-commerce web app and owned its Chrome extension.",
        },
      ],
      technologies: [
        { label: "React", value: TechEnum.React },
        { label: "Next.js", value: TechEnum.NextJS },
        { label: "NestJS", value: TechEnum.NestJS },
        { label: "TypeScript", value: TechEnum.Typescript },
      ],
    },
    {
      id: "datatec",
      company: "Datatec",
      position: "Software Engineer Intern",
      location: "Cairo, Egypt",
      workType: WorkTypeEnum.Remote,
      startDate: new Date(2020, 8),
      endDate: new Date(2020, 9),
      highlights: [
        {
          id: "internship",
          text: "Supported the EGY Schools system using Flutter, React, and Node.js during a software engineering internship.",
        },
      ],
      technologies: [
        { label: "Flutter", value: TechEnum.Flutter },
        { label: "React", value: TechEnum.React },
        { label: "Node.js", value: TechEnum.NodeJS },
      ],
    },
  ];

  return {
    experienceItems,
  };
};

export default useExperience;

export type UseExperienceReturn = ReturnType<typeof useExperience>;
