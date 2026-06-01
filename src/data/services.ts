export interface Service {
  icon: string;
  title: string;
  description: string;
  tags?: string[];
}

export const services: Service[] = [
  {
    icon: "Target",
    title: "Social Strategy",
    description:
      "Developing comprehensive roadmaps that align your digital presence with core business objectives. We don't just post; we plan with purpose.",
    tags: ["Market Analysis", "Competitor Audit", "KPI Setting"],
  },
  {
    icon: "Camera",
    title: "Content Creation",
    description:
      "Visual storytelling that stops the scroll. High-quality photography, short-form video, and engaging copy.",
  },
  {
    icon: "Users",
    title: "Community Management",
    description:
      "Fostering genuine connections through active engagement, moderation, and proactive brand advocacy.",
  },
  {
    icon: "TrendingUp",
    title: "Analytics & Reporting",
    description:
      "Data-driven insights that go beyond vanity metrics. Monthly deep-dives into performance and growth opportunities.",
  },
];

export interface Expertise {
  title: string;
  description: string;
}

export const expertise: Expertise[] = [
  {
    title: "Strategic Onboarding",
    description:
      "We start with a deep dive into your brand DNA, target audience, and market positioning to ensure every action has a strategic foundation.",
  },
  {
    title: "Agile Content Sprints",
    description:
      "Regular content cycles that allow for real-time adjustments based on platform trends and community sentiment.",
  },
  {
    title: "Growth Optimization",
    description:
      "Continuous testing and refinement of hashtags, posting times, and engagement tactics to maximize organic reach.",
  },
];
