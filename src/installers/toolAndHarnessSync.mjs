import path from 'node:path';
import fs from 'fs-extra';
import { execa } from 'execa';
import pc from 'picocolors';
import { isCommandInPath, createLogger } from '../core/utils.mjs';
import { getLatestCommitSha, recordLockEntry } from '../core/liveFetcher.mjs';

/**
 * Installs or updates the 3 core tools and harnesses to their absolute latest versions:
 * 1. ruvnet/ruflo: npx -y ruflo@latest init & .mcp.json ruflo@latest configuration
 * 2. Graphify-Labs/graphify: uv tool install --upgrade "graphifyy[leiden]" -> pipx install --force graphifyy -> graphify install
 * 3. NousResearch/hermes-agent: live commit check & .agent/hermes-agent.json bridge configuration
 *
 * @param {string} [workspaceRoot=process.cwd()]
 * @param {object} [logger=console]
 * @returns {Promise<{ success: boolean, results: object }>}
 */
export async function syncToolsAndHarnesses(workspaceRoot = process.cwd(), logger = console) {
  const root = path.resolve(workspaceRoot);
  const log = createLogger(logger);

  const results = {
    ruflo: { initialized: false, method: null },
    graphify: { installed: false, method: null },
    hermes: { configured: false, configPath: null },
  };

  log.info(pc.bold(pc.cyan('\n🔧 Synchronizing CLI Tools & Harnesses to Latest Versions...')));

  // =========================================================================
  // 1. ruvnet/ruflo
  // =========================================================================
  try {
    log.info(pc.cyan('\n[1/3] Updating Ruflo harness (ruvnet/ruflo)...'));
    let rufloSuccess = false;

    try {
      log.info(pc.dim('  ↳ Running: npx -y ruflo@latest init...'));
      await execa('npx', ['-y', 'ruflo@latest', 'init'], {
        cwd: root,
        stdio: 'ignore',
        timeout: 15000,
      });
      rufloSuccess = true;
      results.ruflo.initialized = true;
      results.ruflo.method = 'cli-init';
      log.success(pc.green('  ✔ Ruflo harness initialized via CLI.'));
    } catch (cliErr) {
      log.warn(pc.yellow(`  ⚠ Ruflo CLI init notice (${cliErr.message}). Ensuring .mcp.json uses ruflo@latest...`));
    }

    // Always ensure .mcp.json has ruflo@latest
    const mcpPath = path.join(root, '.mcp.json');
    let mcpConfig = {};

    if (await fs.pathExists(mcpPath)) {
      try {
        mcpConfig = await fs.readJson(mcpPath);
      } catch {
        mcpConfig = {};
      }
    }

    mcpConfig.mcpServers = mcpConfig.mcpServers || {};
    mcpConfig.mcpServers.ruflo = {
      command: 'npx',
      args: ['-y', 'ruflo@latest'],
    };

    await fs.writeJson(mcpPath, mcpConfig, { spaces: 2 });
    results.ruflo.initialized = true;
    if (!rufloSuccess) results.ruflo.method = 'mcp-json';
    log.success(pc.green(`  ✔ Ruflo MCP configuration updated in ${path.relative(root, mcpPath) || '.mcp.json'}`));

    await recordLockEntry(root, 'ruvnet/ruflo', 'latest', {
      method: results.ruflo.method,
      component: 'harness',
    }).catch(() => {});
  } catch (err) {
    results.ruflo.error = err.message;
    log.warn(pc.yellow(`  ⚠ Ruflo setup notice: ${err.message}`));
  }

  // =========================================================================
  // 2. Graphify-Labs/graphify
  // =========================================================================
  try {
    log.info(pc.cyan('\n[2/3] Installing/Upgrading Graphify (Graphify-Labs/graphify)...'));
    let graphifyReady = false;

    const hasUv = await isCommandInPath('uv');
    const hasPipx = await isCommandInPath('pipx');
    const hasPip = await isCommandInPath('pip');

    // Attempt 1: uv tool install --upgrade
    if (hasUv) {
      try {
        log.info(pc.dim('  ↳ Running: uv tool install --upgrade "graphifyy[leiden]"...'));
        await execa('uv', ['tool', 'install', '--upgrade', 'graphifyy[leiden]'], {
          stdio: 'ignore',
          timeout: 45000,
        });
        graphifyReady = true;
        results.graphify.method = 'uv tool install --upgrade';
      } catch {}
    }

    // Attempt 2: pipx install --force graphifyy
    if (!graphifyReady && hasPipx) {
      try {
        log.info(pc.dim('  ↳ Fallback: running pipx install --force graphifyy...'));
        await execa('pipx', ['install', '--force', 'graphifyy'], {
          stdio: 'ignore',
          timeout: 45000,
        });
        graphifyReady = true;
        results.graphify.method = 'pipx install --force';
      } catch {}
    }

    // Attempt 3: pip install --upgrade graphifyy
    if (!graphifyReady && hasPip) {
      try {
        log.info(pc.dim('  ↳ Fallback: running pip install --upgrade graphifyy...'));
        await execa('pip', ['install', '--upgrade', 'graphifyy'], {
          stdio: 'ignore',
          timeout: 45000,
        });
        graphifyReady = true;
        results.graphify.method = 'pip install --upgrade';
      } catch {}
    }

    // If still not ready, check if graphify binary is already in PATH
    if (!graphifyReady) {
      graphifyReady = await isCommandInPath('graphify');
      if (graphifyReady) {
        results.graphify.method = 'existing-in-path';
      } else {
        log.warn(
          pc.yellow(
            '  ⚠ Python / uv / pipx not detected or installation skipped. You can install Graphify later with: uv tool install "graphifyy[leiden]"'
          )
        );
      }
    }

    if (graphifyReady) {
      try {
        log.info(pc.dim('  ↳ Running: graphify install in workspace...'));
        await execa('graphify', ['install'], {
          cwd: root,
          stdio: 'ignore',
          timeout: 30000,
        });
        results.graphify.installed = true;
        log.success(pc.green(`  ✔ Graphify installed and initialized (${results.graphify.method}).`));
      } catch (err) {
        results.graphify.installed = true;
        log.warn(pc.yellow(`  ⚠ graphify install command note: ${err.message}`));
      }

      await recordLockEntry(root, 'Graphify-Labs/graphify', 'latest', {
        method: results.graphify.method,
        component: 'cliTool',
      }).catch(() => {});
    }
  } catch (err) {
    results.graphify.error = err.message;
    log.warn(pc.yellow(`  ⚠ Graphify setup notice: ${err.message}`));
  }

  // =========================================================================
  // 3. NousResearch/hermes-agent
  // =========================================================================
  try {
    log.info(pc.cyan('\n[3/3] Configuring Hermes Agent integration (NousResearch/hermes-agent)...'));

    const agentDir = path.join(root, '.agent');
    await fs.ensureDir(agentDir);

    const latestCommit = await getLatestCommitSha('NousResearch/hermes-agent').catch(() => null);

    const hermesConfig = {
      name: 'hermes-agent',
      repository: 'NousResearch/hermes-agent',
      url: 'https://github.com/NousResearch/hermes-agent',
      latestCommit: latestCommit || 'latest',
      mode: 'bridge',
      updatedAt: new Date().toISOString(),
      docker: {
        image: 'nousresearch/hermes-agent:latest',
        containerName: 'hermes-agent-bridge',
        ports: ['8000:8000'],
        volumes: [
          '.:/workspace',
          '.agent:/workspace/.agent',
          '.claude:/workspace/.claude',
        ],
        environment: {
          HERMES_ENV: 'production',
          WORKSPACE_ROOT: '/workspace',
          SKILLS_PATH: '/workspace/.agent/skills',
          PERSONAS_PATH: '/workspace/.agent/personas/agency-agents',
          CATALOG_PATH: '/workspace/.agent/catalog/cybersec',
        },
      },
      python: {
        package: 'hermes-agent',
        entrypoint: 'hermes_agent.main:app',
        host: '127.0.0.1',
        port: 8000,
      },
      bridge: {
        protocol: 'http',
        endpoint: 'http://127.0.0.1:8000',
        skillsDirectory: '.agent/skills',
        personasDirectory: '.agent/personas/agency-agents',
        catalogDirectory: '.agent/catalog/cybersec',
      },
    };

    const hermesAgentPath = path.join(agentDir, 'hermes-agent.json');
    const hermesConfigPath = path.join(agentDir, 'hermes-config.json');

    await fs.writeJson(hermesAgentPath, hermesConfig, { spaces: 2 });
    await fs.writeJson(hermesConfigPath, hermesConfig, { spaces: 2 });

    results.hermes.configured = true;
    results.hermes.configPath = hermesAgentPath;

    log.success(
      pc.green(
        `  ✔ Hermes Agent integration configured [${latestCommit?.slice(0, 7) || 'latest'}] at ${path.relative(root, hermesAgentPath)}`
      )
    );

    await recordLockEntry(root, 'NousResearch/hermes-agent', latestCommit || 'latest', {
      configPath: path.relative(root, hermesAgentPath),
      component: 'harness',
    }).catch(() => {});
  } catch (err) {
    results.hermes.error = err.message;
    log.warn(pc.yellow(`  ⚠ Hermes Agent configuration notice: ${err.message}`));
  }

  const allCompleted =
    results.ruflo.initialized &&
    results.graphify.installed &&
    results.hermes.configured;

  return {
    success: allCompleted,
    results,
  };
}

export { syncToolsAndHarnesses as installCliAndHarnesses };

export default {
  syncToolsAndHarnesses,
  installCliAndHarnesses: syncToolsAndHarnesses,
};
