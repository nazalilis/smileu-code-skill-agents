# 🤖 Code Skill Agents (`code-skill-agents`)

> **One-command CLI installer and live synchronizer for 25 official AI agent harnesses, personas, engineering skills, UI/design catalogs, and verification workflows.**

[![Release](https://img.shields.io/badge/release-v2.0.0-blue.svg)](https://github.com/nazalilis/smileu-code-skill-agents/releases/tag/v2.0.0)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## ⚡ Quick Start

Install or update the complete multi-agent engineering stack directly into your project workspace:

```bash
# 1. Recommended: Install directly from GitHub (always fetches the latest release)
npx github:nazalilis/smileu-code-skill-agents --yes

# 2. Or target a specific tagged release:
npx github:nazalilis/smileu-code-skill-agents#v2.0.0 --yes

# 3. Or lightweight mode (skills, personas, catalogs & rules only — no external CLI tools):
npx github:nazalilis/smileu-code-skill-agents --yes --skills-only
```

### Prerequisites
- **Node.js `>= 18.0.0`**
- **Git** (recommended for fast `git ls-remote` commit detection and `git sparse-checkout` on monorepos; automatically falls back to tarball download if unavailable)
- **Optional (`Graphify`)**: `uv` or `pipx` / `pip` if you want Graphify's codebase knowledge graph CLI installed automatically during full-stack setup

---

## 🕹️ CLI Commands & Workflows

Run interactively or pass flags for automated setup:

```bash
# Interactive mode (choose Full Stack, Skills Only, or Custom modules)
npx github:nazalilis/smileu-code-skill-agents

# Install full stack non-interactively in current directory
npx github:nazalilis/smileu-code-skill-agents init --yes

# Install into a specific project folder
npx github:nazalilis/smileu-code-skill-agents init ./my-project --yes

# Install only skills, personas, catalogs, and orchestration rules (skip CLI tools)
npx github:nazalilis/smileu-code-skill-agents init --yes --skills-only

# Re-fetch the latest commits from all 25 upstream GitHub repos & update lockfile
npx github:nazalilis/smileu-code-skill-agents update --yes

# Verify installed components, orchestration contracts, and recorded commit SHAs
npx github:nazalilis/smileu-code-skill-agents doctor
# Alias:
npx github:nazalilis/smileu-code-skill-agents status
```

> If you installed `code-skill-agents` globally (`npm i -g github:nazalilis/smileu-code-skill-agents`), you can run `code-skill-agents` directly instead of `npx ...`.

---

## 🧩 The 25 Official Repositories

`code-skill-agents` queries GitHub in real time (`git ls-remote HEAD`) and fetches the latest commits on every run, recording exact commit SHAs in `.agent/code-skill-agents-lock.json`.

- **Smart Sparse-Checkout**: Large monorepos (`playwright`, `daisyui`, `shadcn-ui/ui`, `storybook`, `motion`, `penpot`, `ponytail`, `ui-ux-pro-max-skill`, `cloudflare/security-audit-skill`) download only their skill/catalog folders instead of full repository histories.
- **Lazy-Loaded Catalogs**: Large UI, icon, and security collections (`cybersec`, `lucide`, `tabler-icons`, `uiverse-galaxy`, `onlook`) are stored in `.agent/catalog/` with lightweight gateway `SKILL.md` routers so agents never waste startup context.

| Category     | Repository                                                                                              | Integration Path                                                                 | Purpose                                                                           |
| :----------- | :------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------- |
| **Harness**  | [`ruvnet/ruflo`](https://github.com/ruvnet/ruflo)                                                       | `.mcp.json`                                                                      | Multi-agent swarm orchestration & MCP tools                                       |
| **Harness**  | [`NousResearch/hermes-agent`](https://github.com/NousResearch/hermes-agent)                             | `.agent/hermes-agent.json`                                                       | Autonomous Hermes model container/python bridge                                   |
| **Personas** | [`msitarzewski/agency-agents`](https://github.com/msitarzewski/agency-agents)                           | `.agent/personas/agency-agents/`<br/>`.claude/agents/agency-agents/`             | 90+ specialized multidisciplinary AI personas                                     |
| **Skills**   | [`MengTo/skills`](https://github.com/MengTo/skills)                                                     | `.agent/skills/mengto--*`                                                        | UI/UX layout systems & modern web components                                      |
| **Skills**   | [`emilkowalski/skills`](https://github.com/emilkowalski/skills)                                         | `.agent/skills/emilkowalski--*`                                                  | Micro-interactions, GSAP timelines & animation polish                             |
| **Skills**   | [`Leonxlnx/taste-skill`](https://github.com/Leonxlnx/taste-skill)                                       | `.agent/skills/leonxlnx--*`                                                      | Aesthetic curation & typographic harmony                                          |
| **Skills**   | [`pbakaus/impeccable`](https://github.com/pbakaus/impeccable)                                           | `.agent/skills/pbakaus--*`                                                       | Frontend design craftsmanship & anti-slop rules                                   |
| **Skills**   | [`mattpocock/skills`](https://github.com/mattpocock/skills)                                             | `.agent/skills/mattpocock--*`                                                    | TypeScript patterns, TDD discipline & type safety                                 |
| **Skills**   | [`blader/humanizer`](https://github.com/blader/humanizer)                                               | `.agent/skills/blader--*`                                                        | Anti-AI copywriting, tone heuristics & clear prose                                |
| **Skills**   | [`dietrichgebert/ponytail`](https://github.com/dietrichgebert/ponytail)                                 | `.agent/skills/dietrichgebert--*`                                                | Minimalist senior developer heuristics, anti-bloat review & debt auditing         |
| **Skills**   | [`cloudflare/security-audit-skill`](https://github.com/cloudflare/security-audit-skill)                 | `.agent/skills/cloudflare--security-audit`                                       | Multi-phase security audit with verified findings                                 |
| **Skills**   | [`microsoft/playwright`](https://github.com/microsoft/playwright)                                       | `.agent/skills/microsoft--playwright-*`                                          | Browser automation, component testing & trace inspection skills                   |
| **Skills**   | [`motiondivision/motion`](https://github.com/motiondivision/motion)                                     | `.agent/skills/motiondivision--*`                                                | Codebase auditing, planning & TDD execution workflows                             |
| **Skills**   | [`saadeghi/daisyui`](https://github.com/saadeghi/daisyui)                                               | `.agent/skills/saadeghi--daisyui`                                                | Official daisyUI 5 Tailwind CSS components, themes & color system                 |
| **Skills**   | [`penpot/penpot`](https://github.com/penpot/penpot)                                                     | `.agent/skills/penpot--*`                                                        | Penpot open-source design platform agent workflows & review skills                |
| **Skills**   | [`shadcn-ui/ui`](https://github.com/shadcn-ui/ui)                                                       | `.agent/skills/shadcn-ui--*`                                                     | Official shadcn/ui component, registry, preset & migration skills                 |
| **Skills**   | [`storybookjs/storybook`](https://github.com/storybookjs/storybook)                                     | `.agent/skills/storybookjs--*`                                                   | Storybook story authoring, component docs, UI review & story testing              |
| **Skills**   | [`alchaincyf/huashu-design`](https://github.com/alchaincyf/huashu-design)                               | `.agent/skills/alchaincyf--huashu-design`                                        | HTML-native high-craft design skill with 92 styles, slides & prototypes           |
| **Skills**   | [`nextlevelbuilder/ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)       | `.agent/skills/nextlevelbuilder--*`                                              | UI/UX Pro Max design intelligence: brand, design systems, slides & styling        |
| **Catalog**  | [`mukul975/anthropic-cybersecurity-skills`](https://github.com/mukul975/anthropic-cybersecurity-skills) | `.agent/catalog/cybersec/`<br/>`.agent/skills/cybersec-gateway/`                 | Lazy-loaded cybersecurity audit & threat models                                   |
| **Catalog**  | [`lucide-icons/lucide`](https://github.com/lucide-icons/lucide)                                         | `.agent/catalog/lucide/`<br/>`.agent/skills/lucide-icons--lucide/`               | Lucide icon toolkit categories & framework integration guides                     |
| **Catalog**  | [`tabler/tabler-icons`](https://github.com/tabler/tabler-icons)                                         | `.agent/catalog/tabler-icons/`<br/>`.agent/skills/tabler--tabler-icons/`         | Tabler Icons framework docs, aliases & 7000+ SVG icon reference                   |
| **Catalog**  | [`uiverse-io/galaxy`](https://github.com/uiverse-io/galaxy)                                             | `.agent/catalog/uiverse-galaxy/`<br/>`.agent/skills/uiverse-io--galaxy/`         | 3000+ open-source CSS/Tailwind UI components (buttons, cards, forms, loaders)     |
| **Catalog**  | [`onlook-dev/onlook`](https://github.com/onlook-dev/onlook)                                             | `.agent/catalog/onlook/`<br/>`.agent/skills/onlook-dev--onlook/`                 | Onlook AI-first visual code editor conventions & antipatterns                     |
| **CLI Tool** | [`Graphify-Labs/graphify`](https://github.com/Graphify-Labs/graphify)                                   | `graphify-out/`                                                                  | Codebase architecture knowledge graph builder                                     |

> **Note on v2.0.0:** `usestrix/strix` and `projectdiscovery/nuclei` were removed to eliminate manual user-side scanner/API configuration. Defensive security auditing is now handled zero-config via **`cloudflare/security-audit-skill`** and **`anthropic-cybersecurity-skills`** (`cybersec-gateway`), paired with **`microsoft/playwright`** and **`storybookjs/storybook`** for E2E and UI verification.

---

## 🏗️ Workspace Layout

After running `code-skill-agents`, your workspace is automatically configured for **Google Antigravity**, **Claude Code**, **Codex**, and **Cursor**:

```text
my-project/
├── .agent/
│   ├── rules/
│   │   └── code-skill-agents.md         # Antigravity active rule contract
│   ├── skills/                          # Antigravity active skill directory
│   │   ├── mengto--*
│   │   ├── emilkowalski--*
│   │   ├── leonxlnx--*
│   │   ├── pbakaus--*
│   │   ├── mattpocock--*
│   │   ├── blader--*
│   │   ├── dietrichgebert--*
│   │   ├── cloudflare--security-audit
│   │   ├── microsoft--playwright-*
│   │   ├── motiondivision--*
│   │   ├── saadeghi--daisyui
│   │   ├── penpot--*
│   │   ├── shadcn-ui--*
│   │   ├── storybookjs--*
│   │   ├── alchaincyf--huashu-design
│   │   ├── nextlevelbuilder--*
│   │   ├── lucide-icons--lucide/        # Gateway for Lucide docs & categories
│   │   ├── tabler--tabler-icons/        # Gateway for Tabler docs & aliases
│   │   ├── uiverse-io--galaxy/          # Gateway for Uiverse Galaxy components
│   │   ├── onlook-dev--onlook/          # Gateway for Onlook coding guides
│   │   └── cybersec-gateway/            # Gateway for Anthropic Cybersecurity catalog
│   ├── personas/agency-agents/          # 90+ specialist personas
│   ├── catalog/                         # Lazy-loaded reference catalogs
│   │   ├── cybersec/
│   │   ├── lucide/
│   │   ├── tabler-icons/
│   │   ├── uiverse-galaxy/
│   │   └── onlook/
│   ├── hermes-agent.json                # Hermes agent integration config
│   └── code-skill-agents-lock.json      # Exact Git commit SHA lockfile
├── .claude/
│   ├── skills/                          # Claude Code / Ruflo skill mirror
│   └── agents/agency-agents/            # Claude Code persona mirror
├── AGENTS.md                            # Universal orchestration guide (with commit lock table)
├── CLAUDE.md                            # Claude Code & Ruflo swarm configuration
└── .mcp.json                            # Ruflo MCP Server configuration
```

---

## 🎯 Orchestration Guidelines

Agents operating in this workspace follow a 5-pillar engineering standard defined in `.agent/rules/code-skill-agents.md`, `AGENTS.md`, and `CLAUDE.md`:

1. **Architecture, Minimalism, PRD & TDD First**: Map the codebase with **Graphify** (`graphify-out/`), author specs via `mattpocock--to-spec`, practice outside-in TDD (`mattpocock--tdd`), and keep diffs minimal with **Ponytail** (`dietrichgebert--ponytail*`).
2. **Specialist Persona Delegation**: Adopt domain-matched personas from **Agency Agents** (`.agent/personas/agency-agents/`) for architecture, frontend, security, and review tasks.
3. **Frontend & Design System Synergy (Anti-Slop)**: Combine **Impeccable**, **Taste**, **MengTo**, **Emil Kowalski**, **UI/UX Pro Max**, **Huashu Design**, **shadcn/ui**, **daisyUI**, **Motion**, **Storybook**, **Penpot**, **Onlook**, **Lucide**, **Tabler Icons**, and **Uiverse Galaxy**.
4. **Human Tone**: Filter user-facing copy, labels, and documentation through **Humanizer** (`blader--humanizer`).
5. **Defensive Security & QA Gate**: Audit code and diffs with **Cloudflare Security Audit** (`cloudflare--security-audit`), check threat models via `cybersec-gateway`, and validate browser/component behavior with **Playwright** (`microsoft--playwright-cli`) and **Storybook** (`storybookjs--test-stories`).

---

## 🔒 Lockfile (`.agent/code-skill-agents-lock.json`)

Every installation or update records the resolved upstream commit SHA and sync method:

```json
{
  "version": "1.0.0",
  "updatedAt": "2026-12-18T14:30:00.000Z",
  "packages": {
    "MengTo/skills": {
      "commit": "398cd41c86ba42fbb30e944ae507f463648f08b7",
      "installedAt": "2026-12-18T14:29:10.000Z",
      "url": "https://github.com/MengTo/skills",
      "method": "git-clone"
    },
    "cloudflare/security-audit-skill": {
      "commit": "ff8913c2...",
      "installedAt": "2026-12-18T14:29:22.000Z",
      "url": "https://github.com/cloudflare/security-audit-skill",
      "method": "git-sparse"
    }
  }
}
```

The resolved commits are also automatically rendered into the **Installed Ecosystem & Commit Lock** table inside `AGENTS.md`.

---

## 🛠️ Options & Flags Reference

| Option             | Shorthand   | Description                                                                   |
| :----------------- | :---------- | :---------------------------------------------------------------------------- |
| `init`             | _(default)_ | Install all 25 agents, skills, catalogs, and tools into the workspace         |
| `update`           | —           | Force re-fetch latest commits & releases from GitHub and update the lockfile  |
| `status`, `doctor` | —           | Check installation health, contracts, and commit SHAs of all 25 components    |
| `--yes`            | `-y`        | Run without interactive prompts (ideal for scripts & CI/CD)                   |
| `--skills-only`    | —           | Install only skills, personas, catalogs, and rules (skips external CLI tools) |
| `--help`           | `-h`        | Display CLI help menu                                                         |
| `--version`        | `-v`        | Display installed version                                                     |

---

## 📄 License

MIT © [Nazalilis](https://github.com/nazalilis)
