import {
  definePluginEntry,
  type OpenClawPluginApi,
} from "openclaw/plugin-sdk/plugin-entry";
import { resolvePluginConfig } from "./config.js";
import { search, listVoivodeships } from "./search.js";
import { formatResultsAsText, formatVoivodeshipsAsText } from "./format.js";
import type { SearchParams } from "./types.js";

const searchParameters = {
  type: "object",
  additionalProperties: false,
  properties: {
    query: {
      type: "string",
      description: "Nazwa gminy lub powiatu do wyszukania (minimum 2 znaki).",
    },
    limit: {
      type: "number",
      description: "Maksymalna liczba wyników (domyślnie 20).",
    },
  },
  required: ["query"],
} as const;

const listVoivodeshipsParameters = {
  type: "object",
  additionalProperties: false,
  properties: {},
  required: [],
} as const;

export default definePluginEntry({
  id: "wyszukiwarka-gmin",
  name: "Wyszukiwarka Gmin i Powiatów",
  description:
    "Search Polish municipalities (gminy) and districts (powiaty) by name. Tools and /gmina command for OpenClaw.",
  register(api: OpenClawPluginApi) {
    const config = resolvePluginConfig(api.pluginConfig);

    api.registerTool({
      name: "search_municipality",
      label: "Wyszukiwarka gmin i powiatów",
      description:
        "Wyszukuje gminy i powiaty w Polsce po nazwie. Zwraca nazwę, powiat i województwo.",
      parameters: searchParameters,
      async execute(_toolCallId: string, params: SearchParams) {
        const limit = params.limit ?? config.defaultLimit;
        const results = search(params.query, limit);
        return {
          content: [
            {
              type: "text" as const,
              text: formatResultsAsText(params.query, results),
            },
          ],
          details: results,
        };
      },
    });

    api.registerTool({
      name: "list_voivodeships",
      label: "Lista województw",
      description:
        "Zwraca listę wszystkich 16 województw w Polsce z ich kodami.",
      parameters: listVoivodeshipsParameters,
      async execute() {
        const voivodeships = listVoivodeships();
        return {
          content: [
            {
              type: "text" as const,
              text: formatVoivodeshipsAsText(voivodeships),
            },
          ],
          details: voivodeships,
        };
      },
    });

    api.registerCommand({
      name: "gmina",
      description: "Wyszukaj gminę lub powiat w Polsce po nazwie.",
      acceptsArgs: true,
      handler: (ctx: { args?: string }) => {
        const query = ctx.args?.trim() ?? "";

        if (!query) {
          const voivodeships = listVoivodeships();
          return { text: formatVoivodeshipsAsText(voivodeships) };
        }

        if (query === "województwa" || query === "woj") {
          const voivodeships = listVoivodeships();
          return { text: formatVoivodeshipsAsText(voivodeships) };
        }

        const results = search(query, config.defaultLimit);
        return { text: formatResultsAsText(query, results) };
      },
    });

    api.logger.info?.(
      "[wyszukiwarka-gmin] Registered search_municipality, list_voivodeships tools and /gmina command",
    );
  },
});
