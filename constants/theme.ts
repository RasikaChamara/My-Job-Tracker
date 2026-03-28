/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const brandNavy = "#000033";
const pureWhite = "#ffffff";

export const Colors = {
  light: {
    text: "#11181C",
    background: pureWhite,
    tint: brandNavy,
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: brandNavy,
    // Custom additions for your project
    footer: brandNavy,
    button: brandNavy,
    buttonText: pureWhite,
    loader: brandNavy,
  },
  dark: {
    text: "#ECEDEE",
    background: "#151718",
    tint: pureWhite,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: pureWhite,
    // Custom additions for dark mode
    footer: brandNavy, // Keeping footer navy even in dark mode as requested
    button: pureWhite,
    buttonText: brandNavy,
    loader: pureWhite,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
