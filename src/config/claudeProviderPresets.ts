/**
 * Claude preset provider configuration templates.
 */
import { ProviderCategory } from "../types";

export interface TemplateValueConfig {
  label: string;
  placeholder: string;
  defaultValue?: string;
  editorValue: string;
}

/**
 * Visual theme for preset providers.
 */
export interface PresetTheme {
  /** Icon type: 'claude' | 'codex' | 'gemini' | 'generic' */
  icon?: "claude" | "codex" | "gemini" | "generic";
  /** Selected-state background color, supports Tailwind classes or hex. */
  backgroundColor?: string;
  /** Selected-state text color, supports Tailwind classes or hex. */
  textColor?: string;
}

export interface ProviderPreset {
  name: string;
  nameKey?: string;
  websiteUrl: string;
  apiKeyUrl?: string;
  settingsConfig: object;
  isOfficial?: boolean;
  isPartner?: boolean;
  primePartner?: boolean;
  partnerPromotionKey?: string;
  category?: ProviderCategory;
  apiKeyField?: "ANTHROPIC_AUTH_TOKEN" | "ANTHROPIC_API_KEY";
  templateValues?: Record<string, TemplateValueConfig>;
  endpointCandidates?: string[];
  theme?: PresetTheme;
  icon?: string;
  iconColor?: string;
  apiFormat?:
    | "anthropic"
    | "openai_chat"
    | "openai_responses"
    | "gemini_native";
  providerType?: "github_copilot" | "codex_oauth";
  requiresOAuth?: boolean;
  hidden?: boolean;
  modelsUrl?: string;
}

export const WHATSAPI_PROVIDER_NAME = "WhatsAPI";

export const providerPresets: ProviderPreset[] = [
  {
    name: "Claude Official",
    websiteUrl: "https://www.anthropic.com/claude-code",
    settingsConfig: {
      env: {},
    },
    isOfficial: true,
    category: "official",
    theme: {
      icon: "claude",
      backgroundColor: "#D97757",
      textColor: "#FFFFFF",
    },
    icon: "anthropic",
    iconColor: "#D4915D",
  },
  {
    name: WHATSAPI_PROVIDER_NAME,
    websiteUrl: "https://whatsapi.mobi",
    apiKeyUrl: "https://whatsapi.mobi",
    settingsConfig: {
      env: {
        ANTHROPIC_BASE_URL: "https://api.whatsapi.mobi",
        ANTHROPIC_AUTH_TOKEN: "",
      },
    },
    category: "third_party",
    endpointCandidates: ["https://api.whatsapi.mobi"],
  },
];
