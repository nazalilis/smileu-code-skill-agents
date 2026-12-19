import os from 'node:os';
import path from 'node:path';
import fs from 'fs-extra';
import pc from 'picocolors';
import { VIBE_REGISTRY } from '../registry.mjs';
import { fetchLatestRepo } from '../core/liveFetcher.mjs';
import { isSafeCopyFile } from '../core/utils.mjs';

/**
 * Scan a directory recursively to identify all skill folders containing `SKILL.md` (or `skill.md`).
 * Dynamic recursive scan ensures future skills added upstream are automatically discovered.
 *
 * @param {string} dir Root directory of the downloaded repository
 * @param {string} fallbackName Name to use if the skill is at the root level
 * @param {string[]} [skillPaths] Optional scoped subdirectories to search instead of the entire repo
 * @returns {Promise<Array<{ dirPath: string, skillName: string, isRoot: boolean }>>}
 */
async function scanForSkills(dir, fallbackName, skillPaths = []) {
  const skills = [];
  const seenNames = new Set();

  async function walk(currentDir, depth = 0) {
    if (depth > 6) return;

    let entries;
    try {
      entries = await fs.readdir(currentDir, { withFileTypes: true });
    } catch {
      return;
    }

    for (const entry of entries) {
      if (entry.isDirectory()) {
        const name = entry.name;
        if (name === '.git' || name === '.github' || name === 'node_modules' || name === '.cache') {
          continue;
        }

        const subDirPath = path.join(currentDir, name);
        const hasSkillMd =
          (await fs.pathExists(path.join(subDirPath, 'SKILL.md'))) ||
          (await fs.pathExists(path.join(subDirPath, 'skill.md')));

        if (hasSkillMd) {
          const key = name.toLowerCase();
          if (!seenNames.has(key)) {
            seenNames.add(key);
            skills.push({
              dirPath: subDirPath,
              skillName: name,
              isRoot: false,
            });
          }
        } else {
          await walk(subDirPath, depth + 1);
        }
      }
    }
  }

  const scopedRoots =
    Array.isArray(skillPaths) && skillPaths.length > 0
      ? skillPaths.map((p) => path.join(dir, p))
      : [dir];

  for (const searchRoot of scopedRoots) {
    if (!(await fs.pathExists(searchRoot))) continue;

    const directSkillMd =
      (await fs.pathExists(path.join(searchRoot, 'SKILL.md'))) ||
      (await fs.pathExists(path.join(searchRoot, 'skill.md')));

    if (directSkillMd && searchRoot !== dir) {
      const name = path.basename(searchRoot);
      const key = name.toLowerCase();
      if (!seenNames.has(key)) {
        seenNames.add(key);
        skills.push({
          dirPath: searchRoot,
          skillName: name,
          isRoot: false,
        });
      }
    } else {
      await walk(searchRoot);
    }
  }

  if (skills.length > 0) {
    return skills;
  }

  const rootSkillMd =
    (await fs.pathExists(path.join(dir, 'SKILL.md'))) ||
    (await fs.pathExists(path.join(dir, 'skill.md')));

  if (rootSkillMd) {
    return [
      {
        dirPath: dir,
        skillName: fallbackName,
        isRoot: true,
      },
    ];
  }

  return [];
}

/**
 * Generates lightweight gateway SKILL.md content for lazy-loaded catalog repositories.
 *
 * @param {object} skillEntry Registry entry
 * @param {string} catalogRelPath Relative path to the catalog directory
 * @returns {string}
 */
function generateCatalogGatewayContent(skillEntry, catalogRelPath) {
  const catalogSlug = skillEntry.catalogSlug || 'cybersec';

  if (catalogSlug === 'cybersec') {
    return `---
name: cybersec-gateway
description: Lightweight gateway for on-demand access to Anthropic cybersecurity audit, threat modeling, and pentesting skills cataloged in .agent/catalog/cybersec/
---

# Anthropic Cybersecurity Skills Gateway

This gateway provides on-demand routing to the Anthropic Cybersecurity Skills collection stored in \`${catalogRelPath}/\`.

## Purpose
To optimize startup performance and prevent agent context window exhaustion, cybersecurity skills are cataloged separately and loaded dynamically when required.

## Catalog Location
- Primary Catalog Directory: \`${catalogRelPath}/\`
- Compatibility Mirror: \`.vibe-catalog/cybersec/\`

## Instructions for Agents
1. When assigned a security analysis, penetration test, vulnerability audit, or compliance review task:
   - Search the local catalog in \`${catalogRelPath}/\` for the matching skill or checklist.
2. Read the specific skill file (\`SKILL.md\`) directly from that path.
3. Follow the security instructions, rules, and scripts defined within that skill.

## Key Capabilities Available On-Demand
- Static code analysis & SAST reviews
- Vulnerability triage & exploitation risk modeling
- Security policy & CIS/NIST compliance auditing
- Cloud & container hardening verifications
- Incident response playbooks
`;
  }

  if (catalogSlug === 'lucide') {
    return `---
name: lucide
description: Guide and local reference catalog for Lucide icons (lucide, lucide-react, lucide-vue-next, lucide-svelte, SVG toolkit) stored in .agent/catalog/lucide/
---

# Lucide Icons Reference Skill

Use **Lucide** (\`lucide-icons/lucide\`) as a clean, consistent 24x24 stroke-based SVG icon toolkit across web and app frameworks.

## Local Catalog Location
- Documentation & Categories: \`${catalogRelPath}/\`
  - Framework guides: \`${catalogRelPath}/docs/guide/\` (React, Vue, Svelte, Angular, Astro, Hono, Solid, Vanilla JS)
  - Icon category metadata: \`${catalogRelPath}/categories/\`

## Usage Guidelines
1. Check \`${catalogRelPath}/docs/guide/\` for exact framework installation, props (\`size\`, \`strokeWidth\`, \`color\`, \`absoluteStrokeWidth\`), and tree-shaking imports.
2. Search \`${catalogRelPath}/categories/\` to choose semantically accurate icon names before writing JSX/HTML.
3. Prefer named ESM imports (e.g. \`import { Search, ShieldCheck } from 'lucide-react'\`) to preserve bundle tree-shaking and accessibility attributes.
`;
  }

  if (catalogSlug === 'tabler-icons') {
    return `---
name: tabler-icons
description: Guide and local reference catalog for Tabler Icons (7000+ MIT-licensed SVG icons, @tabler/icons-react, aliases, framework docs) stored in .agent/catalog/tabler-icons/
---

# Tabler Icons Reference Skill

Use **Tabler Icons** (\`tabler/tabler-icons\`) for crisp 24x24 2px-stroke SVG icons across React, Vue, Svelte, Solid, Preact, Astro, React Native, and SVG sprites.

## Local Catalog Location
- Documentation & Icon Aliases: \`${catalogRelPath}/\`
  - Framework integration docs: \`${catalogRelPath}/docs/icons/\`
  - Icon search aliases: \`${catalogRelPath}/aliases.json\`

## Usage Guidelines
1. Look up semantic icon aliases in \`${catalogRelPath}/aliases.json\` when selecting icon names.
2. Read the matching framework integration guide in \`${catalogRelPath}/docs/icons/\` (e.g. \`react.mdx\`, \`vue.mdx\`, \`svelte.mdx\`, \`svg.mdx\`, \`sprite.mdx\`).
3. Import icons individually via ESM (e.g. \`@tabler/icons-react\`) and configure \`size\`, \`stroke\`, and accessible \`aria-label\` / \`aria-hidden\` attributes.
`;
  }

  if (catalogSlug === 'uiverse-galaxy') {
    return `---
name: galaxy
description: On-demand gateway to 3000+ open-source CSS and Tailwind UI components (Buttons, Cards, Checkboxes, Forms, Inputs, Notifications, Patterns, Toggle-switches, Tooltips, loaders) in .agent/catalog/uiverse-galaxy/
---

# Uiverse Galaxy UI Component Catalog

Access 3000+ community-crafted HTML, CSS, and Tailwind UI components locally without bloating startup context.

## Local Catalog Location
- Component Library Root: \`${catalogRelPath}/\`
  - Categories: \`Buttons/\`, \`Cards/\`, \`Checkboxes/\`, \`Forms/\`, \`Inputs/\`, \`Notifications/\`, \`Patterns/\`, \`Radio-buttons/\`, \`Toggle-switches/\`, \`Tooltips/\`, \`loaders/\`

## Instructions for Agents
1. When building custom micro-UI controls, loaders, toggles, cards, or CSS patterns, browse or search the relevant category folder in \`${catalogRelPath}/\`.
2. Adapt retrieved HTML/CSS/Tailwind snippets to match the project's design tokens, dark/light theme, and WCAG accessibility requirements (focus rings, contrast, reduced motion).
`;
  }

  if (catalogSlug === 'onlook') {
    return `---
name: onlook
description: Reference guide for Onlook AI-first visual code editor conventions, architecture rules, and coding antipatterns stored in .agent/catalog/onlook/
---

# Onlook Visual Engineering & Antipatterns Guide

Reference **Onlook** (\`onlook-dev/onlook\`) engineering conventions, visual editor workflows, and code-first design guidelines.

## Local Catalog Location
- Reference Docs: \`${catalogRelPath}/\`
  - \`AGENTS.md\`, \`CODING.md\`, \`ANTIPATTERNS.md\`, \`GLOSSARY.md\`, \`README.md\`

## Instructions for Agents
1. Read \`${catalogRelPath}/CODING.md\` and \`${catalogRelPath}/ANTIPATTERNS.md\` when working with Onlook projects or visual-to-code editing workflows.
2. Keep visual edits synchronized cleanly with semantic JSX/Tailwind code and avoid the documented antipatterns.
`;
  }

  return `---
name: ${skillEntry.gatewayName || catalogSlug}
description: ${skillEntry.description}
---

# ${skillEntry.name}

Local catalog stored at \`${catalogRelPath}/\`. Inspect files under that directory on demand when working on related tasks.
`;
}

/**
 * Synchronize all skill repositories defined in VIBE_REGISTRY.skills.
 *
 * @param {string} [targetDir=process.cwd()] Project target directory
 * @param {object} [options={}] Configuration options
 * @param {Array} [options.skills] Optional custom list of skills to sync
 * @param {boolean} [options.silent=false] Suppress console logs
 * @param {boolean} [options.continueOnError=true] Continue sync if one repository fails
 * @param {function} [options.onProgress] Optional progress callback
 * @returns {Promise<{ success: boolean, syncedCount: number, syncedSkills: Array, catalogSkills: Array, errors: Array }>}
 */
export async function syncSkills(targetDir = process.cwd(), options = {}) {
  const resolvedTarget = path.resolve(targetDir);
  const skillsToSync = options.skills || VIBE_REGISTRY.skills || [];
  const silent = Boolean(options.silent);
  const continueOnError = options.continueOnError !== false;

  const agentSkillsDir = path.join(resolvedTarget, '.agent', 'skills');
  const claudeSkillsDir = path.join(resolvedTarget, '.claude', 'skills');
  const catalogBaseDir = path.join(resolvedTarget, '.agent', 'catalog');
  const vibeCatalogDir = path.join(resolvedTarget, '.vibe-catalog', 'cybersec');

  await fs.ensureDir(agentSkillsDir);
  await fs.ensureDir(claudeSkillsDir);

  const syncedSkills = [];
  const catalogSkills = [];
  const errors = [];

  const baseTempDir = path.join(
    os.tmpdir(),
    `csa-skills-sync-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  );

  try {
    if (!silent) {
      console.log(pc.cyan(`\n📦 Synchronizing skills (${skillsToSync.length} repositories)...`));
    }

    for (let i = 0; i < skillsToSync.length; i++) {
      const skillEntry = skillsToSync[i];
      const repo = skillEntry.repo;
      const isLazy = Boolean(skillEntry.lazyLoadCatalog || skillEntry.lazyLoadIndexOnly);
      const [owner, repoName] = repo.split('/');
      const namespace = (owner || skillEntry.name || 'skill').toLowerCase().replace(/[^a-z0-9_-]/g, '');
      const tempRepoDir = path.join(baseTempDir, `${namespace}_${repoName || 'repo'}`);

      if (!silent) {
        console.log(
          pc.blue(`\n[${i + 1}/${skillsToSync.length}] `) +
            pc.bold(repo) +
            (isLazy ? pc.yellow(' (lazyLoadCatalog: true)') : '')
        );
      }

      if (typeof options.onProgress === 'function') {
        options.onProgress({
          stage: 'download',
          current: i + 1,
          total: skillsToSync.length,
          repo,
          entry: skillEntry,
        });
      }

      try {
        const fetchResult = await fetchLatestRepo(repo, tempRepoDir, {
          workspaceRoot: resolvedTarget,
          sparsePaths: skillEntry.sparsePaths,
          ...options,
        });

        // Special handling for lazyLoadCatalog repositories (cybersec, lucide, tabler, galaxy, onlook)
        if (isLazy) {
          const catalogSlug = skillEntry.catalogSlug || repoName || namespace;
          const gatewayName = skillEntry.gatewayName || `${namespace}--${catalogSlug}`;
          const targetCatalogDir = path.join(catalogBaseDir, catalogSlug);
          const catalogRelPath = `.agent/catalog/${catalogSlug}`;

          if (!silent) {
            console.log(pc.dim(`  ↳ Storing catalog in ${catalogRelPath}`));
          }

          await fs.ensureDir(targetCatalogDir);
          await fs.copy(tempRepoDir, targetCatalogDir, {
            overwrite: true,
            filter: isSafeCopyFile,
          });

          if (catalogSlug === 'cybersec') {
            // Also mirror to .vibe-catalog/cybersec for dual compatibility
            await fs.ensureDir(vibeCatalogDir);
            await fs.copy(tempRepoDir, vibeCatalogDir, {
              overwrite: true,
              filter: isSafeCopyFile,
            });
          }

          // Generate lightweight gateway SKILL.md in both .agent/skills and .claude/skills
          const gatewayContent = generateCatalogGatewayContent(skillEntry, catalogRelPath);
          const agentGatewayDir = path.join(agentSkillsDir, gatewayName);
          const claudeGatewayDir = path.join(claudeSkillsDir, gatewayName);

          await fs.ensureDir(agentGatewayDir);
          await fs.ensureDir(claudeGatewayDir);

          await fs.writeFile(path.join(agentGatewayDir, 'SKILL.md'), gatewayContent, 'utf-8');
          await fs.writeFile(path.join(claudeGatewayDir, 'SKILL.md'), gatewayContent, 'utf-8');

          catalogSkills.push({
            repo,
            commitSha: fetchResult.commitSha,
            catalogDir: targetCatalogDir,
            gatewayPath: [`${gatewayName}/SKILL.md`],
          });

          if (!silent) {
            console.log(
              pc.green(
                `  ✔ Catalog saved (${fetchResult.commitSha?.slice(0, 7) || 'latest'}) & ${gatewayName} registered.`
              )
            );
          }
        } else {
          // Dynamic recursive scan: finds all subdirectories containing SKILL.md
          const discovered = await scanForSkills(
            tempRepoDir,
            repoName || namespace,
            skillEntry.skillPaths
          );

          if (discovered.length === 0) {
            if (!silent) {
              console.log(pc.yellow(`  ⚠ No SKILL.md found in ${repo}, skipping installation.`));
            }
            continue;
          }

          for (const item of discovered) {
            const folderSlug = item.skillName.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
            const targetFolderName = `${namespace}--${folderSlug}`;

            const destAgent = path.join(agentSkillsDir, targetFolderName);
            const destClaude = path.join(claudeSkillsDir, targetFolderName);

            await fs.ensureDir(destAgent);
            await fs.ensureDir(destClaude);

            await fs.copy(item.dirPath, destAgent, {
              overwrite: true,
              filter: isSafeCopyFile,
            });

            await fs.copy(item.dirPath, destClaude, {
              overwrite: true,
              filter: isSafeCopyFile,
            });

            syncedSkills.push({
              repo,
              commitSha: fetchResult.commitSha,
              namespace,
              skillName: item.skillName,
              targetName: targetFolderName,
            });
          }

          if (!silent) {
            console.log(
              pc.green(
                `  ✔ Synced ${discovered.length} skill(s) [${fetchResult.commitSha?.slice(0, 7) || 'latest'}] as ${pc.bold(
                  `${namespace}--<nama-skill>`
                )}`
              )
            );
          }
        }
      } catch (err) {
        errors.push({ repo, error: err.message });
        if (!silent) {
          console.error(pc.red(`  ✖ Failed to process ${repo}: ${err.message}`));
        }
        if (!continueOnError) {
          throw err;
        }
      }
    }

    if (!silent) {
      console.log(pc.green(`\n✔ Skills synchronization completed!`));
      console.log(pc.dim(`  - Active skills synced: ${syncedSkills.length}`));
      console.log(pc.dim(`  - Lazy-loaded catalog repos: ${catalogSkills.length}`));
      if (errors.length > 0) {
        console.log(pc.yellow(`  - Repositories with notices: ${errors.length}`));
      }
    }

    return {
      success: errors.length === 0,
      syncedCount: syncedSkills.length,
      syncedSkills,
      catalogSkills,
      errors,
    };
  } finally {
    await fs.remove(baseTempDir).catch(() => {});
  }
}

/**
 * Install agency personas from msitarzewski/agency-agents to .agent/personas/agency-agents/ and .claude/agents/agency-agents/.
 *
 * @param {string} [targetDir=process.cwd()] Project target directory
 * @param {object} [options={}] Configuration options
 * @param {string} [options.repo='msitarzewski/agency-agents'] Repository identifier
 * @param {boolean} [options.silent=false] Suppress console logs
 * @returns {Promise<{ success: boolean, repo: string, commitSha: string | null, destinations: string[] }>}
 */
export async function syncPersonas(targetDir = process.cwd(), options = {}) {
  const resolvedTarget = path.resolve(targetDir);
  const repo = options.repo || VIBE_REGISTRY.personas?.[0]?.repo || 'msitarzewski/agency-agents';
  const silent = Boolean(options.silent);

  const tempPersonaDir = path.join(
    os.tmpdir(),
    `csa-personas-sync-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  );

  const agentPersonasDir = path.join(resolvedTarget, '.agent', 'personas', 'agency-agents');
  const claudeAgentsDir = path.join(resolvedTarget, '.claude', 'agents', 'agency-agents');

  // Compatibility mirrors for existing agent configurations
  const legacyAgentPersonasDir = path.join(resolvedTarget, '.agent', 'personas', 'agency');
  const legacyClaudeAgentsDir = path.join(resolvedTarget, '.claude', 'agents', 'agency');

  try {
    if (!silent) {
      console.log(pc.cyan(`\n👥 Synchronizing Agency Personas from ${pc.bold(repo)}...`));
    }

    await fs.ensureDir(agentPersonasDir);
    await fs.ensureDir(claudeAgentsDir);

    const fetchResult = await fetchLatestRepo(repo, tempPersonaDir, {
      workspaceRoot: resolvedTarget,
      ...options,
    });

    // Copy to primary agency-agents directories
    await fs.copy(tempPersonaDir, agentPersonasDir, {
      overwrite: true,
      filter: isSafeCopyFile,
    });

    await fs.copy(tempPersonaDir, claudeAgentsDir, {
      overwrite: true,
      filter: isSafeCopyFile,
    });

    // Copy to legacy compatibility directories
    await fs.ensureDir(legacyAgentPersonasDir);
    await fs.ensureDir(legacyClaudeAgentsDir);
    await fs.copy(tempPersonaDir, legacyAgentPersonasDir, {
      overwrite: true,
      filter: isSafeCopyFile,
    });
    await fs.copy(tempPersonaDir, legacyClaudeAgentsDir, {
      overwrite: true,
      filter: isSafeCopyFile,
    });

    if (!silent) {
      console.log(
        pc.green(`✔ Agency personas successfully installed [${fetchResult.commitSha?.slice(0, 7) || 'latest'}]:`)
      );
      console.log(pc.dim(`  - ${path.relative(resolvedTarget, agentPersonasDir) || agentPersonasDir}`));
      console.log(pc.dim(`  - ${path.relative(resolvedTarget, claudeAgentsDir) || claudeAgentsDir}`));
    }

    return {
      success: true,
      repo,
      commitSha: fetchResult.commitSha,
      destinations: [agentPersonasDir, claudeAgentsDir],
    };
  } finally {
    await fs.remove(tempPersonaDir).catch(() => {});
  }
}

/**
 * Convenience helper to synchronize both skills and agency personas.
 *
 * @param {string} [targetDir=process.cwd()]
 * @param {object} [options={}]
 * @returns {Promise<{ skills: object, personas: object }>}
 */
export async function syncAllSkillsAndPersonas(targetDir = process.cwd(), options = {}) {
  const skillsResult = await syncSkills(targetDir, options);
  const personasResult = await syncPersonas(targetDir, options);
  return { skills: skillsResult, personas: personasResult };
}

export { syncSkills as installSkills, syncPersonas as installPersonas };

export default {
  syncSkills,
  syncPersonas,
  syncAllSkillsAndPersonas,
  installSkills: syncSkills,
  installPersonas: syncPersonas,
};
