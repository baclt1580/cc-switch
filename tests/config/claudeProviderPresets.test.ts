import { describe, expect, it } from "vitest";
import {
  providerPresets,
  WHATSAPI_PROVIDER_NAME,
} from "@/config/claudeProviderPresets";

describe("Claude provider presets", () => {
  it("only exposes the official preset and WhatsAPI", () => {
    expect(providerPresets.map((preset) => preset.name)).toEqual([
      "Claude Official",
      WHATSAPI_PROVIDER_NAME,
    ]);
  });

  it("configures WhatsAPI with the Claude base endpoint without /v1", () => {
    const preset = providerPresets.find(
      (item) => item.name === WHATSAPI_PROVIDER_NAME,
    );

    expect(preset).toBeDefined();
    expect(preset?.websiteUrl).toBe("https://whatsapi.mobi");
    expect(preset?.apiKeyUrl).toBe("https://whatsapi.mobi");
    expect(preset?.category).toBe("third_party");
    expect(preset?.endpointCandidates).toEqual(["https://api.whatsapi.mobi"]);

    const env = (preset?.settingsConfig as { env: Record<string, string> }).env;
    expect(env.ANTHROPIC_BASE_URL).toBe("https://api.whatsapi.mobi");
    expect(env.ANTHROPIC_AUTH_TOKEN).toBe("");
  });
});
