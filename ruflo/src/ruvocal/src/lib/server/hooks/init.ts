import { config, ready } from "$lib/server/config";
import { logger } from "$lib/server/logger";
import { initExitHandler } from "$lib/server/exitHandler";
import { checkAndRunMigrations } from "$lib/migrations/migrations";
import { refreshConversationStats } from "$lib/jobs/refresh-conversation-stats";
import { loadMcpServersOnStartup } from "$lib/server/mcp/registry";
import { AbortedGenerations } from "$lib/server/abortedGenerations";
import { adminTokenManager } from "$lib/server/adminToken";
import { MetricsServer } from "$lib/server/metrics";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

function loadFallbackEnvFromRepoRoot() {
	const isMissingOrPlaceholder = (value: string | undefined) => {
		const normalized = (value ?? "").trim();
		return (
			!normalized ||
			normalized.startsWith("#") ||
			normalized.toLowerCase().includes("your provider api key")
		);
	};

	const needsOpenAIKey = isMissingOrPlaceholder(process.env.OPENAI_API_KEY);
	const needsBaseUrl = !process.env.OPENAI_BASE_URL;
	if (!needsOpenAIKey && !needsBaseUrl) return;

	const here = dirname(fileURLToPath(import.meta.url));
	const repoEnvPath = resolve(here, "../../../../../../.env");

	if (!existsSync(repoEnvPath)) return;

	const envLines = readFileSync(repoEnvPath, "utf8").split(/\r?\n/);
	for (const rawLine of envLines) {
		const line = rawLine.trim();
		if (!line || line.startsWith("#")) continue;

		const eq = line.indexOf("=");
		if (eq <= 0) continue;

		const key = line.slice(0, eq).trim();
		const value = line.slice(eq + 1).trim();

		if (key === "OPENAI_API_KEY" && isMissingOrPlaceholder(process.env.OPENAI_API_KEY) && value) {
			process.env.OPENAI_API_KEY = value;
		}

		if (key === "OPENAI_BASE_URL" && !process.env.OPENAI_BASE_URL && value) {
			process.env.OPENAI_BASE_URL = value;
		}
	}
}

export async function initServer(): Promise<void> {
	loadFallbackEnvFromRepoRoot();

	// Wait for config to be fully loaded
	await ready;

	// Ensure legacy env expected by some libs: map OPENAI_API_KEY -> HF_TOKEN if absent
	const canonicalToken = config.OPENAI_API_KEY || config.HF_TOKEN;
	if (canonicalToken) {
		process.env.HF_TOKEN ??= canonicalToken;
	}

	// Warn if legacy-only var is used
	if (!config.OPENAI_API_KEY && config.HF_TOKEN) {
		logger.warn(
			"HF_TOKEN is deprecated in favor of OPENAI_API_KEY. Please migrate to OPENAI_API_KEY."
		);
	}

	logger.info("Starting server...");
	initExitHandler();

	if (config.METRICS_ENABLED === "true") {
		MetricsServer.getInstance();
	}

	checkAndRunMigrations();
	refreshConversationStats();

	// Load MCP servers at startup
	loadMcpServersOnStartup();

	// Init AbortedGenerations refresh process
	AbortedGenerations.getInstance();

	adminTokenManager.displayToken();

	if (config.EXPOSE_API) {
		logger.warn(
			"The EXPOSE_API flag has been deprecated. The API is now required for chat-ui to work."
		);
	}
}
