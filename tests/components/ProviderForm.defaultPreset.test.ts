import { describe, expect, it } from "vitest";
import { getDefaultPresetId } from "@/components/providers/forms/ProviderForm";
import { WHATSAPI_PROVIDER_NAME } from "@/config/claudeProviderPresets";
import type { ProviderPreset } from "@/config/claudeProviderPresets";

const entries = [
  {
    id: "claude-0",
    preset: { name: "Claude Official" } as ProviderPreset,
  },
  {
    id: "claude-1",
    preset: { name: WHATSAPI_PROVIDER_NAME } as ProviderPreset,
  },
];

describe("ProviderForm default preset", () => {
  it("defaults Claude and Codex add forms to WhatsAPI", () => {
    expect(getDefaultPresetId("claude", entries)).toBe("claude-1");
    expect(getDefaultPresetId("codex", entries)).toBe("claude-1");
  });

  it("keeps other app forms on custom", () => {
    expect(getDefaultPresetId("gemini", entries)).toBe("custom");
  });
});
