import type { PluginConfig } from "./types.js";

const DEFAULT_CONFIG: PluginConfig = {
  defaultLimit: 20,
};

export function resolvePluginConfig(value: unknown): PluginConfig {
  if (!value || typeof value !== "object") {
    return DEFAULT_CONFIG;
  }

  const candidate = value as Partial<Record<keyof PluginConfig, unknown>>;
  const defaultLimit =
    typeof candidate.defaultLimit === "number" && candidate.defaultLimit > 0
      ? candidate.defaultLimit
      : DEFAULT_CONFIG.defaultLimit;

  return { defaultLimit };
}
