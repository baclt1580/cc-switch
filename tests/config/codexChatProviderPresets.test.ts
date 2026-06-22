import { describe, expect, it } from "vitest";
import {
  codexProviderPresets,
  generateThirdPartyAuth,
} from "@/config/codexProviderPresets";
import { WHATSAPI_PROVIDER_NAME } from "@/config/claudeProviderPresets";
import {
  extractCodexBaseUrl,
  extractCodexModelName,
  extractCodexWireApi,
} from "@/utils/providerConfigUtils";

describe("Codex provider presets", () => {
  it("only exposes the official preset and WhatsAPI", () => {
    expect(codexProviderPresets.map((preset) => preset.name)).toEqual([
      "OpenAI Official",
      WHATSAPI_PROVIDER_NAME,
    ]);
  });

  it("configures WhatsAPI with the OpenAI-compatible v1 endpoint", () => {
    const preset = codexProviderPresets.find(
      (item) => item.name === WHATSAPI_PROVIDER_NAME,
    );

    expect(preset).toBeDefined();
    expect(preset?.websiteUrl).toBe("https://whatsapi.mobi");
    expect(preset?.apiKeyUrl).toBe("https://whatsapi.mobi");
    expect(preset?.category).toBe("third_party");
    expect(preset?.endpointCandidates).toEqual([
      "https://api.whatsapi.mobi/v1",
    ]);
    expect(preset?.auth).toEqual(generateThirdPartyAuth(""));
    expect(extractCodexBaseUrl(preset?.config)).toBe(
      "https://api.whatsapi.mobi/v1",
    );
    expect(extractCodexWireApi(preset?.config)).toBe("responses");
    expect(extractCodexModelName(preset?.config)).toBe("gpt-5.5");
  });
});
