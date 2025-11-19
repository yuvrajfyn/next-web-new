import { TenantColorsType, themeEnum } from "@/services/types";

export const colorManipulation = (tenant: TenantColorsType) => {
  const tenantColor = (theme: themeEnum) => {
    const isLight = theme == themeEnum.light;

    const finalColors = {
      "--primary": tenant[theme].primary,
      "--onPrimary": tenant[theme].onPrimary,
      "--primaryContainer": tenant[theme].primaryContainer,
      "--onPrimaryContainer": tenant[theme].onPrimaryContainer,
      "--secondary": tenant[theme].secondary,
      "--onSecondary": tenant[theme].onSecondary,
      "--secondaryContainer": tenant[theme].secondaryContainer,
      "--onSecondaryContainer": tenant[theme].onSecondaryContainer,
      "--tertiary": tenant[theme].tertiary,
      "--onTertiary": tenant[theme].onTertiary,
      "--tertiaryContainer": tenant[theme].tertiaryContainer,
      "--onTertiaryContainer": tenant[theme].onTertiaryContainer,
      "--error": isLight ? "#ba1a1a" : "#ffb4ab",
      "--onError": isLight ? "#ffffff" : "#690005",
      "--errorContainer": isLight ? "#ffdad6" : "#93000a",
      "--onErrorContainer": isLight ? "#410002" : "#ffb4ab",

      "--background": isLight ? "#f5f5f5" : "#090909",
      "--onBackground": isLight ? "#090909" : "#f5f5f5",

      "--surface": isLight ? "#ffffff" : "#262626",
      "--onSurface": isLight ? "#525252" : "#a3a3a3",

      "--surfaceVariant": isLight ? "#f5f5f5" : "#404040",
      "--onSurfaceVariant": isLight ? "#1c1c1c" : "#f1f1f1",

      "--outline": isLight ? "#707972" : "#8a938c",
      "--outlineVariant": isLight ? "#c0c9c1" : "#404943",

      "--shadow": isLight ? "#000000" : "#000000",
      "--scrim": isLight ? "#000000" : "#000000",

      "--inverseSurface": isLight ? "#2e312f" : "#e1e3df",
      "--inverseOnSurface": isLight ? "#eff1ed" : "#2e312f",
      "--inversePrimary": isLight ? "#67dca5" : "#006c48",

      "--elevation-level0": isLight ? "#eef6ef00" : "#eef6ef00",
      "--elevation-level1": isLight ? "#eef6ef" : "#1d2621",
      "--elevation-level2": isLight ? "#e7f1ea" : "#1f2b25",
      "--elevation-level3": isLight ? "#dfe7e5" : "#223129",
      "--elevation-level4": isLight ? "#dde6e3" : "#22332b",
      "--elevation-level5": isLight ? "#d8e9df" : "#24372e",

      "--surfaceDisabled": isLight ? "#191c1a1f" : "#e1e3df1f",
      "--onSurfaceDisabled": isLight ? "#191c1a61" : "#e1e3df61",

      "--backdrop": isLight ? "#2a322d66" : "#2a322d66",

      "--lightPrimaryContainer": isLight ? "#85f9c025" : "#85f9c025",

      "--primary-text": isLight ? "#171717" : "#f5f5f5",
      "--secondary-text": isLight ? "#737373" : "#a3a3a3",
    };
    return finalColors;
  };

  const lightColors = tenantColor(themeEnum.light);
  const darkColors = tenantColor(themeEnum.dark);

  // Convert object → CSS variables string
  const toCSSVars = (obj: Record<string, string>) =>
    Object.entries(obj)
      .map(([key, value]) => `${key}: ${value};`)
      .join("\n");

  const populatedStyle = `
          :root.light {${toCSSVars(lightColors)}}
          :root.dark {${toCSSVars(darkColors)}}
      `;
  return populatedStyle;
};
