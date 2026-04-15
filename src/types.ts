export interface Voivodeship {
  id: string;
  name: string;
}

export interface District {
  id: string;
  parent_id: string;
  name: string;
}

export interface Municipality {
  id: string;
  parent_id: string;
  name: string;
}

export interface SearchResult {
  type: "gmina" | "powiat";
  name: string;
  district: string;
  voivodeship: string;
}

export interface SearchParams {
  query: string;
  limit?: number;
}

export interface PluginConfig {
  defaultLimit: number;
}
