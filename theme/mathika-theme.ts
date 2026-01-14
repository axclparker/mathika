import { config as defaultConfig } from "@gluestack-ui/config";

export const mathikaTheme = {
  ...defaultConfig,

  tokens: {
    ...defaultConfig.tokens,

    colors: {
      ...defaultConfig.tokens.colors,

      // 🎨 Brand Mathika
      brandPrimary: "#7D6EE0",
      brandPrimaryLight: "#6B5BC7",
      brandPrimaryDark: "#5547A3",

      // Text overrides (optional but useful)
      textPrimaryLight: "#1A1A1A",
      textPrimaryDark: "#FFFFFF",
    },

    fonts: {
      ...defaultConfig.tokens.fonts,
      body: "SpaceMono",
      heading: "SpaceMono",
    },
  },
};
