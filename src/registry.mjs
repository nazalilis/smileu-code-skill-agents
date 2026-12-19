/**
 * VIBE Registry: Directory of official AI harnesses, personas, skills, catalogs, and CLI tools.
 * All repositories are configured to fetch the latest commits and releases in real time.
 */
export const VIBE_REGISTRY = {
  harnesses: [
    {
      name: "ruvnet/ruflo",
      repo: "ruvnet/ruflo",
      url: "https://github.com/ruvnet/ruflo",
      description: "Enterprise Multi-Agent Orchestration Platform & Swarm Framework",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
    },
    {
      name: "NousResearch/hermes-agent",
      repo: "NousResearch/hermes-agent",
      url: "https://github.com/NousResearch/hermes-agent",
      description: "Autonomous AI agent framework powered by Nous Hermes models",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
    },
  ],
  personas: [
    {
      name: "msitarzewski/agency-agents",
      repo: "msitarzewski/agency-agents",
      url: "https://github.com/msitarzewski/agency-agents",
      description: "Comprehensive agency AI personas and multidisciplinary specialists",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
    },
  ],
  skills: [
    {
      name: "MengTo/skills",
      repo: "MengTo/skills",
      url: "https://github.com/MengTo/skills",
      description: "UI/UX design systems and modern web development skills",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
    },
    {
      name: "mattpocock/skills",
      repo: "mattpocock/skills",
      url: "https://github.com/mattpocock/skills",
      description: "Advanced TypeScript patterns, testing, and craftsmanship skills",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
    },
    {
      name: "mukul975/anthropic-cybersecurity-skills",
      repo: "mukul975/anthropic-cybersecurity-skills",
      url: "https://github.com/mukul975/anthropic-cybersecurity-skills",
      description: "Anthropic cybersecurity audit, penetration testing, and analysis skills",
      lazyLoadCatalog: true,
      lazyLoadIndexOnly: true,
      catalogSlug: "cybersec",
      gatewayName: "cybersec-gateway",
    },
    {
      name: "blader/humanizer",
      repo: "blader/humanizer",
      url: "https://github.com/blader/humanizer",
      description: "Natural writing, anti-AI tone heuristics, and human copywriting guidelines",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
    },
    {
      name: "Leonxlnx/taste-skill",
      repo: "Leonxlnx/taste-skill",
      url: "https://github.com/Leonxlnx/taste-skill",
      description: "Design taste refinement and aesthetic curation for AI models",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
    },
    {
      name: "pbakaus/impeccable",
      repo: "pbakaus/impeccable",
      url: "https://github.com/pbakaus/impeccable",
      description: "Frontend design craftsmanship, design tokens, and anti-slop rules",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
    },
    {
      name: "emilkowalski/skills",
      repo: "emilkowalski/skills",
      url: "https://github.com/emilkowalski/skills",
      description: "Micro-interactions, animation craft, GSAP timelines, and UI polish",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
    },
    {
      name: "dietrichgebert/ponytail",
      repo: "dietrichgebert/ponytail",
      url: "https://github.com/dietrichgebert/ponytail",
      description: "Minimalist senior developer heuristics, anti-bloat review, and debt auditing",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
      skillPaths: ["skills"],
      sparsePaths: ["skills"],
    },
    {
      name: "cloudflare/security-audit-skill",
      repo: "cloudflare/security-audit-skill",
      url: "https://github.com/cloudflare/security-audit-skill",
      description: "Multi-phase security audit skill with verified, machine-readable findings",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
      skillPaths: ["skills"],
      sparsePaths: ["skills"],
    },
    {
      name: "microsoft/playwright",
      repo: "microsoft/playwright",
      url: "https://github.com/microsoft/playwright",
      description: "Browser automation, component testing, and trace inspection skills for Playwright",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
      skillPaths: ["packages/playwright-core/src/tools/skills"],
      sparsePaths: ["packages/playwright-core/src/tools/skills"],
    },
    {
      name: "lucide-icons/lucide",
      repo: "lucide-icons/lucide",
      url: "https://github.com/lucide-icons/lucide",
      description: "Lucide icon toolkit documentation, categories, and framework usage guides",
      lazyLoadCatalog: true,
      lazyLoadIndexOnly: true,
      catalogSlug: "lucide",
      gatewayName: "lucide-icons--lucide",
      sparsePaths: ["docs/guide", "categories", "README.md", "package.json"],
    },
    {
      name: "motiondivision/motion",
      repo: "motiondivision/motion",
      url: "https://github.com/motiondivision/motion",
      description: "Motion engineering workflows for codebase auditing, planning, and TDD execution",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
      skillPaths: [".agents/skills"],
      sparsePaths: [".agents/skills"],
    },
    {
      name: "saadeghi/daisyui",
      repo: "saadeghi/daisyui",
      url: "https://github.com/saadeghi/daisyui",
      description: "Official daisyUI 5 Tailwind CSS component, theme, and color system skill",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
      skillPaths: ["skills"],
      sparsePaths: ["skills"],
    },
    {
      name: "penpot/penpot",
      repo: "penpot/penpot",
      url: "https://github.com/penpot/penpot",
      description: "Penpot open-source design platform agent workflows, planning, and review skills",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
      skillPaths: [".agents/skills"],
      sparsePaths: [".agents/skills"],
    },
    {
      name: "shadcn-ui/ui",
      repo: "shadcn-ui/ui",
      url: "https://github.com/shadcn-ui/ui",
      description: "Official shadcn/ui component, registry, preset, and migration skills",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
      skillPaths: ["skills"],
      sparsePaths: ["skills"],
    },
    {
      name: "tabler/tabler-icons",
      repo: "tabler/tabler-icons",
      url: "https://github.com/tabler/tabler-icons",
      description: "Tabler Icons framework integration guides, aliases, and 7000+ SVG icon reference",
      lazyLoadCatalog: true,
      lazyLoadIndexOnly: true,
      catalogSlug: "tabler-icons",
      gatewayName: "tabler--tabler-icons",
      sparsePaths: ["docs", "aliases.json", "README.md", "GLOSSARY.md", "package.json"],
    },
    {
      name: "uiverse-io/galaxy",
      repo: "uiverse-io/galaxy",
      url: "https://github.com/uiverse-io/galaxy",
      description: "Open-source UI element catalog (3000+ CSS/Tailwind buttons, cards, forms, loaders)",
      lazyLoadCatalog: true,
      lazyLoadIndexOnly: true,
      catalogSlug: "uiverse-galaxy",
      gatewayName: "uiverse-io--galaxy",
    },
    {
      name: "storybookjs/storybook",
      repo: "storybookjs/storybook",
      url: "https://github.com/storybookjs/storybook",
      description: "Storybook skills for story generation, component docs, UI review, and testing",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
      skillPaths: ["code/lib/claude-plugin/skills"],
      sparsePaths: ["code/lib/claude-plugin/skills"],
    },
    {
      name: "onlook-dev/onlook",
      repo: "onlook-dev/onlook",
      url: "https://github.com/onlook-dev/onlook",
      description: "Onlook AI-first visual code editor architecture, coding conventions, and antipatterns",
      lazyLoadCatalog: true,
      lazyLoadIndexOnly: true,
      catalogSlug: "onlook",
      gatewayName: "onlook-dev--onlook",
      sparsePaths: ["AGENTS.md", "CLAUDE.md", "ANTIPATTERNS.md", "CODING.md", "GLOSSARY.md", "README.md"],
    },
    {
      name: "alchaincyf/huashu-design",
      repo: "alchaincyf/huashu-design",
      url: "https://github.com/alchaincyf/huashu-design",
      description: "HTML-native high-craft design skill with 92 curated styles, slides, and prototypes",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
    },
    {
      name: "nextlevelbuilder/ui-ux-pro-max-skill",
      repo: "nextlevelbuilder/ui-ux-pro-max-skill",
      url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      description: "UI/UX Pro Max design intelligence: brand, design systems, slides, and styling skills",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
      skillPaths: [".claude/skills"],
      sparsePaths: [".claude/skills"],
    },
  ],
  cliTools: [
    {
      name: "Graphify-Labs/graphify",
      repo: "Graphify-Labs/graphify",
      url: "https://github.com/Graphify-Labs/graphify",
      description: "Codebase architecture knowledge graph builder and visualizer",
      lazyLoadCatalog: false,
      lazyLoadIndexOnly: false,
    },
  ],
};

/**
 * Returns a flat array of all 25 registered repositories with category metadata.
 *
 * @returns {Array<object>}
 */
export function getAllRepositories() {
  return Object.entries(VIBE_REGISTRY).flatMap(([category, items]) =>
    items.map((item) => ({ ...item, category }))
  );
}

/**
 * Find repository entry by slug or URL.
 *
 * @param {string} identifier Repo slug (e.g. 'MengTo/skills') or full GitHub URL
 * @returns {object | null}
 */
export function getRepository(identifier) {
  const normalized = identifier
    .replace(/^https?:\/\/github\.com\//, '')
    .replace(/\.git$/, '')
    .replace(/^(gh:|github:)/, '');

  return (
    getAllRepositories().find(
      (item) => item.repo === normalized || item.url === identifier
    ) || null
  );
}

export default VIBE_REGISTRY;
