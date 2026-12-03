import Image from "next/image";

const textClass =
  "text-base font-normal text-neutral-800 md:text-sm dark:text-neutral-200";

const imageClass =
  "h-20 w-full rounded-lg object-contain shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] md:h-44 lg:h-60";

const Bullets = ({ items }: { items: React.ReactNode[] }) => (
  <ul className={`list-disc pl-0 md:pl-5 ${textClass}`} aria-label="Job description">
    {items.map((item, i) => (
      <li key={i} className="mt-1">
        {item}
      </li>
    ))}
  </ul>
);

const Tags = ({ items }: { items: string[] }) => (
  <ul className="mt-2 flex flex-wrap pl-0 md:pl-5" aria-label="Technologies used">
    {items.map((item) => (
      <li key={item} className="mr-1.5 mt-2">
        <div className="flex items-center rounded-full bg-purple-400/10 px-3 py-1 text-xs font-medium leading-5 text-purple-300">
          {item}
        </div>
      </li>
    ))}
  </ul>
);

export const workExperienceData = [
  {
    title: "Jun 2026 - Present",
    content: (
      <div className="mb-8">
        <p className="font-semibold text-xl">
          Senior Full Stack Developer • Appnovation
        </p>
        <p className={`mb-4 ${textClass}`}>
          Website revamp for a major Hong Kong financial institution: a
          high-traffic, multilingual corporate site.
        </p>
        <Bullets
          items={[
            "Delivered 10+ CMS page templates and modules on Next.js and headless Strapi, from Figma to release, and improved the editing experience for the client's content team.",
            "Found why teams kept rebuilding existing components (a gallery generator hid them), fixed it and wrote the adoption plan, with design tokens enforced by lint rules.",
            "Led the Node.js runtime upgrade across frontend, CMS, Docker and Kubernetes config, and fixed pen-test, SonarQube, Black Duck and WCAG findings.",
            "Built agentic Claude Code + MCP workflows that automate QA content seeding, Jira syncing and PR docs for the team, reviewing every diff and passing tests before merge.",
            "Triaged 50+ client UAT issues into a prioritised backlog, agreeing scope with the client.",
          ]}
        />
        <Tags
          items={[
            "Next.js",
            "React",
            "TypeScript",
            "Strapi",
            "Node.js",
            "PostgreSQL",
            "MUI",
            "Docker",
            "Kubernetes",
            "Playwright",
            "SonarQube",
            "WCAG",
            "Claude Code",
            "MCP",
          ]}
        />
      </div>
    ),
  },
  {
    title: "Feb 2021 - Jun 2026",
    content: (
      <div>
        <p className="font-semibold text-xl">Software Engineer • Bukku</p>
        <div className="mb-8">
          <Bullets
            items={[
              "Built Stripe subscription billing and checkout for a multi-company accounting SaaS used by businesses and accounting firms, plus role-based permissions.",
              "Shipped Audit Trail for tracking changes to financial records and the MyInvois e-invoicing integration for Malaysian tax compliance.",
              "Shaped specs with the founders and PM: Figma flows and prototypes, edge cases and business rules, and leaner first versions when scope grew.",
              "Migrated Reports, Sales and Contacts from legacy React to Next.js with Redux Toolkit, and built Bukku Store and recurring-transaction scheduling.",
              <>
                Turned feedback from customer success into fixes and features;
                published{" "}
                <a
                  href="https://www.npmjs.com/package/@bukku/antd-inline-edit"
                  className="underline"
                >
                  antd-inline-edit
                </a>
                , an open-source React library on npm.
              </>,
            ]}
          />
          <Tags
            items={[
              "React",
              "Next.js",
              "TypeScript",
              "Redux Toolkit",
              "Redux-Saga",
              "Ant Design",
              "Stripe",
              "Laravel",
              "MySQL",
              "Jest",
              "React Testing Library",
              "Figma",
            ]}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Image
            src="/images/bukku-store.png"
            alt="Bukku Store"
            width={500}
            height={500}
            sizes="(min-width: 768px) 30vw, 45vw"
            className={imageClass}
          />
          <Image
            src="/images/pricing-plans.png"
            alt="Bukku pricing plans"
            width={500}
            height={500}
            sizes="(min-width: 768px) 30vw, 45vw"
            className={imageClass}
          />
        </div>
      </div>
    ),
  },
  {
    title: "2019 - 2020",
    content: (
      <div>
        <div className="font-semibold text-xl">IT Intern • Jabil</div>
        <div className="mb-8">
          <Bullets
            items={[
              "Contributed to NFC e-Paper Proof-of-Concept project to solve warehousing challenges.",
              "Performed dataset annotation and tagging for the 20bn-jester dataset for machine learning training.",
              "Performed troubleshooting and debugging on NVIDIA Jetson Nano.",
            ]}
          />
        </div>
      </div>
    ),
  },
];
