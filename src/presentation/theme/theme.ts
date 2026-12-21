import { createTheme } from '@shopify/restyle';

// Values come from _design-export/docs/design/tokens.json (base 414dp, dark only).
const palette = {
  black: '#000000',
  grey900: '#262626',
  grey700: '#4D4D4D',
  grey600: '#525252',
  grey400: '#777777',
  grey200: '#CCCCCC',
  white: '#FFFFFF',
  teal: '#29F4D5',
} as const;

const theme = createTheme({
  colors: {
    background: palette.black,
    surface: palette.grey900,
    surfaceElevated: palette.grey700,
    primary: palette.teal,
    textPrimary: palette.white,
    textOnPrimary: palette.black,
    textOnPrimaryDisabled: palette.grey400,
    inputLine: palette.grey600,
    bulletBorder: palette.grey200,
    // The design uses the primary colour for error messages (not red).
    error: palette.teal,
  },
  spacing: {
    xs: 4,
    s: 8,
    sm: 10,
    m: 12,
    ml: 16,
    l: 20,
    xl: 24,
    xxl: 32,
  },
  borderRadii: {
    none: 0,
    card: 8,
    bullet: 10,
  },
  zIndices: {
    base: 0,
    dropdown: 10,
    overlay: 20,
  },
  // Bottom tab bar sizing. `height` is the Figma footer (414x64). `maxInset`
  // caps the safe-area padding added below it, so a device with a large bottom
  // inset (e.g. the iOS home indicator, ~34pt) clears the indicator without
  // inflating the bar into an oversized empty band.
  tabBar: {
    height: 64,
    maxInset: 20,
  },
  textVariants: {
    defaults: {
      fontFamily: 'Montserrat-Regular',
      color: 'textPrimary',
      fontSize: 16,
      lineHeight: 20,
    },
    greeting: {
      fontFamily: 'Montserrat-Regular',
      fontSize: 24,
      lineHeight: 29,
    },
    greetingStrong: {
      fontFamily: 'Montserrat-Bold',
      fontSize: 24,
      lineHeight: 29,
    },
    screenTitle: {
      fontFamily: 'Montserrat-Bold',
      fontSize: 20,
      lineHeight: 24,
      color: 'primary',
    },
    fieldLabel: {
      fontFamily: 'Montserrat-Regular',
      fontSize: 20,
      lineHeight: 24,
    },
    button: {
      fontFamily: 'Montserrat-Medium',
      fontSize: 20,
      lineHeight: 24,
    },
    fieldValue: {
      fontFamily: 'Montserrat-Regular',
      fontSize: 32,
      lineHeight: 39,
    },
    body: {
      fontFamily: 'Montserrat-Regular',
      fontSize: 16,
      lineHeight: 20,
    },
    bodyMedium: {
      fontFamily: 'Montserrat-Medium',
      fontSize: 16,
      lineHeight: 20,
    },
    bodySemiBold: {
      fontFamily: 'Montserrat-SemiBold',
      fontSize: 16,
      lineHeight: 20,
    },
    bodyBold: {
      fontFamily: 'Montserrat-Bold',
      fontSize: 16,
      lineHeight: 20,
    },
    caption: {
      fontFamily: 'Montserrat-Regular',
      fontSize: 12,
      lineHeight: 15,
    },
    captionMedium: {
      fontFamily: 'Montserrat-Medium',
      fontSize: 12,
      lineHeight: 15,
    },
    tabLabel: {
      fontFamily: 'Montserrat-Bold',
      fontSize: 10,
      lineHeight: 12,
    },
  },
});

export type Theme = typeof theme;

export default theme;
