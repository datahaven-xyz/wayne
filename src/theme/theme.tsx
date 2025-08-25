import {
  AppShell,
  Button,
  Card,
  Container,
  type CSSVariablesResolver,
  createTheme,
  NavLink,
  Notification,
  rem,
} from '@mantine/core';
import classes from '../styles/theme.module.css';

declare module '@mantine/core' {
  export interface MantineThemeOther {
    colors: {
      dhLilac: string;
      dhSalmon: string;
      dhRed: string;
      dhBeige: string;
      dhSoil: string;
      dhYellow: string;
      dhGreen: string;
      dhLightGreen: string;
      dhBrown: string;
      dhLightBlue: string;
      backgroundColor: string;
      navbarBackground: string;
    };
  }
}

const colors = {
  dhBlue: [
    '#e3f1fc', // 0 - lightest
    '#cbe4fa', // 1
    '#b3d7f7', // 2
    '#a3cdf5', // 3
    '#99c8f4', // 4
    '#7bb6e0', // 5
    '#9accf3', // 6 - primary button color
    '#5c9fcc', // 7
    '#3d89b9', // 8
    '#206fa1', // 9 - darkest
  ] as const,
  dhLilac: '#C294B0',
  dhSalmon: '#F7A492',
  dhRed: '#D95441', // Fixed the double # typo
  dhBeige: '#E2CDB0',
  dhSoil: '#6E6151',
  dhYellow: '#EEDD8D',
  dhGreen: '#485249',
  dhLightGreen: '#BED5B3',
  dhBrown: '#2A1605',
  dhLightBlue: '#9ACCF3',
  // backgroundColor: '#fef6ec',
  // navbarBackground: '#ffffff',
};

// Dark mode color variants
const darkColors = {
  backgroundColor: '#000000',
  navbarCardBackground: '#5c3c22',
  navbarText: '#ffffff',
};

const lightColors = {
  backgroundColor: '#fef6ec',
  navbarCardBackground: '#ffffff',
  navbarText: '#ffffff',
};

export const theme = createTheme({
  colors: {
    dhBlue: colors.dhBlue,
  },
  other: {
    headerHeight: rem(80),
    navWidth: rem(230),
    colors: {
      dhLightBlue: colors.dhLightBlue,
      dhLilac: colors.dhLilac,
      dhSalmon: colors.dhSalmon,
      dhRed: colors.dhRed,
      dhBeige: colors.dhBeige,
      dhSoil: colors.dhSoil,
      dhYellow: colors.dhYellow,
      dhGreen: colors.dhGreen,
      dhLightGreen: colors.dhLightGreen,
      dhBrown: colors.dhBrown,
      // backgroundColor: colors.backgroundColor,
      // navbarBackground: colors.navbarBackground,
    },
  },
  primaryColor: 'dhBlue',
  components: {
    AppShell: AppShell.extend({
      defaultProps: {
        padding: 'md',
        withBorder: false,
        header: { height: 60 },
      },
      styles: {
        navbar: {
          backgroundColor: 'var(--mantine-color-other-background-color)',
        },
        header: {
          backgroundColor: 'var(--mantine-color-other-background-color)',
        },
      },
    }),
    Button: Button.extend({
      defaultProps: {
        radius: 'md',
        size: 'md',
        c: 'black',
        fw: 500,
        loaderProps: { type: 'oval' },
        tt: 'uppercase',
      },
    }),
    Notification: Notification.extend({
      classNames: {
        root: classes.notification,
      },
    }),
    NavLink: NavLink.extend({
      classNames: {
        root: classes.navLink,
      },
    }),
    Card: Card.extend({
      defaultProps: {
        radius: 'lg',
      },
    }),
    Container: Container.extend({
      defaultProps: {
        size: 'lg',
      },
    }),
  },
});

export const resolver: CSSVariablesResolver = (theme) => ({
  variables: {
    '--nav-width': theme.other.navWidth,
    '--header-height': theme.other.headerHeight,
    // other colors
    '--mantine-color-other-dhLilac': theme.other.colors.dhLilac,
    '--mantine-color-other-dhSalmon': theme.other.colors.dhSalmon,
    '--mantine-color-other-dhRed': theme.other.colors.dhRed,
    '--mantine-color-other-dhBeige': theme.other.colors.dhBeige,
    '--mantine-color-other-dhSoil': theme.other.colors.dhSoil,
    '--mantine-color-other-dhYellow': theme.other.colors.dhYellow,
    '--mantine-color-other-dhGreen': theme.other.colors.dhGreen,
    '--mantine-color-other-dhLightGreen': theme.other.colors.dhLightGreen,
    '--mantine-color-other-dhBrown': theme.other.colors.dhBrown,
    '--mantine-color-other-dhLightBlue': theme.other.colors.dhLightBlue,
    '--mantine-color-other-background-color':
      theme.other.colors.backgroundColor,
    // '--navbar-card-background':
    //   theme.other.colors.navbarBackground,
    '--mantine-color-gray-1': theme.colors.gray[1],
    '--mantine-color-black': theme.black,
    '--mantine-color-white': theme.white,
  },
  dark: {
    '--mantine-color-other-background-color': darkColors.backgroundColor,
    '--navbar-card-background': darkColors.navbarCardBackground,
    '--nl-color': darkColors.navbarText,
    '--mantine-color-gray-1': theme.colors.gray[9],
    '--mantine-color-black': theme.black,
    '--mantine-color-white': theme.white,
  },
  light: {
    '--mantine-color-other-background-color': lightColors.backgroundColor,
    '--navbar-card-background': lightColors.navbarCardBackground,
    '--mantine-color-gray-1': theme.colors.gray[1],
    '--mantine-color-black': theme.black,
    '--mantine-color-white': theme.white,
  },
});
