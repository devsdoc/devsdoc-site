// Content for the capability (service detail) pages. One template renders all four.

export interface Capability {
  slug: string;
  name: string;
  seo: { title: string; description: string; keywords: string };
  eyebrow: string;
  title: string;
  accent: string;
  lead: string;
  offerings: { title: string; text: string }[];
  stack: string[];
  related: string[]; // homepage service ids (see services in company.ts)
}

export const capabilities: Record<string, Capability> = {
  'web-application': {
    slug: 'web-application',
    name: 'Web Application Development',
    seo: {
      title: 'Custom Web Application Development | React & Node.js - DevsDoc',
      description:
        'Custom web applications built with React, Next.js, Node.js and Python. SaaS products, portals and internal tools for UK & US businesses. Fixed scope, weekly demos.',
      keywords:
        'web application development, custom web apps, React development, Next.js development, Node.js development, SaaS development, full-stack web development',
    },
    eyebrow: 'Web applications',
    title: 'Web apps that are fast, secure',
    accent: 'and built to grow.',
    lead: 'SaaS products, customer portals and internal tools, built with modern frameworks and handed over so your team can keep shipping after we leave.',
    offerings: [
      { title: 'Frontend development', text: 'Responsive, accessible interfaces in React, Next.js, Vue or Angular, designed to convert and easy to extend.' },
      { title: 'Backend & APIs', text: 'Robust APIs and services in Node.js and Python, with clean data models, authentication and integrations.' },
      { title: 'Full-stack product builds', text: 'One team owns the whole stack, from database to deployment, so nothing falls between the cracks.' },
      { title: 'Progressive Web Apps', text: 'App-like experiences that install from the browser, work offline and run on every device.' },
    ],
    stack: ['React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Redis'],
    related: ['mvp', 'team'],
  },
  'mobile-application': {
    slug: 'mobile-application',
    name: 'Mobile App Development',
    seo: {
      title: 'Mobile App Development | iOS & Android Apps - DevsDoc',
      description:
        'iOS and Android app development, native or cross-platform with React Native and Flutter. From first release to ongoing app-store updates. Fixed scope, weekly demos.',
      keywords:
        'mobile app development, iOS development, Android development, React Native, Flutter development, cross-platform apps, app development UK',
    },
    eyebrow: 'Mobile apps',
    title: 'Mobile apps people',
    accent: 'actually keep using.',
    lead: 'Native and cross-platform apps for iOS and Android, from the first release to app-store updates years later.',
    offerings: [
      { title: 'iOS development', text: "Native Swift apps that feel at home on iPhone and iPad and follow Apple's design guidelines." },
      { title: 'Android development', text: 'Native Kotlin apps that run smoothly across the wide range of Android devices and versions.' },
      { title: 'Cross-platform apps', text: 'One codebase for iOS and Android with React Native or Flutter, so you launch on both for less.' },
      { title: 'Maintenance & support', text: 'OS updates, store releases, crash monitoring and new features after launch.' },
    ],
    stack: ['Swift', 'Kotlin', 'React Native', 'Flutter', 'TypeScript', 'Node.js', 'PostgreSQL'],
    related: ['mvp', 'team'],
  },
  'data-engineering': {
    slug: 'data-engineering',
    name: 'Data Engineering & AI',
    seo: {
      title: 'Data Engineering & AI Development | LLM, RAG & Pipelines - DevsDoc',
      description:
        'Data pipelines, warehouses and analytics, plus practical AI: LLM assistants, RAG search and workflow automation built on your own data. UK & US clients.',
      keywords:
        'data engineering, AI development, LLM integration, RAG development, AI agents, data pipelines, ETL development, data warehouse design, real-time analytics',
    },
    eyebrow: 'Data & AI',
    title: 'Turn your data into',
    accent: 'decisions and AI features.',
    lead: 'Pipelines, warehouses and analytics you can trust, plus practical AI: assistants, search and automation built on your own data.',
    offerings: [
      { title: 'AI & LLM features', text: 'Assistants, search over your documents (RAG) and agents that automate real workflows, with guardrails and cost control.' },
      { title: 'Data pipelines', text: 'Reliable ETL/ELT pipelines that move and clean data from every source your business runs on.' },
      { title: 'Data warehouse design', text: 'A single, well-modelled source of truth with data quality and governance built in.' },
      { title: 'Real-time analytics', text: 'Streams and dashboards that show what is happening now, so decisions do not wait for month-end.' },
    ],
    stack: ['Python', 'SQL', 'PostgreSQL', 'MongoDB', 'ETL / ELT', 'LLM APIs', 'RAG', 'Vector search'],
    related: ['ai', 'mvp'],
  },
  'cloud-devops': {
    slug: 'cloud-devops',
    name: 'Cloud & DevOps',
    seo: {
      title: 'Cloud & DevOps Services | AWS, Azure, CI/CD - DevsDoc',
      description:
        'Cloud migration, CI/CD pipelines, Docker, Kubernetes and infrastructure as code on AWS, Azure and Google Cloud. Releases that are routine, not risky.',
      keywords:
        'cloud services, DevOps, AWS, Azure, GCP, cloud migration, CI/CD pipelines, Docker, Kubernetes, Terraform, infrastructure as code',
    },
    eyebrow: 'Cloud & DevOps',
    title: 'Infrastructure that',
    accent: 'ships safely and scales.',
    lead: 'Cloud migration, CI/CD and infrastructure as code on AWS, Azure or Google Cloud, so releases become routine instead of risky.',
    offerings: [
      { title: 'Cloud migration', text: 'Move to AWS, Azure or Google Cloud with a staged plan built to keep downtime to a minimum.' },
      { title: 'CI/CD pipelines', text: 'Automated testing and deployment with GitHub Actions, GitLab CI, Jenkins or Azure DevOps.' },
      { title: 'Containers & orchestration', text: 'Docker and Kubernetes setups that run the same way on every environment and scale on demand.' },
      { title: 'Infrastructure as code', text: 'Terraform, Ansible or CloudFormation, so every environment is versioned, reviewable and repeatable.' },
    ],
    stack: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'GitLab CI'],
    related: ['rescue', 'team'],
  },
};
