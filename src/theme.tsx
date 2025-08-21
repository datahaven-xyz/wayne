import {
  AppShell,
  Button,
  Card,
  Container,
  type CSSVariablesResolver,
  createTheme,
  NavLink,
  Notification,
} from '@mantine/core';
import classes from './styles/theme.module.css';

export enum ThemeKey {
  AUTO = 'auto',
  LIGHT = 'light',
  DARK = 'dark',
}

export const defaultTheme = ThemeKey.LIGHT;

export const localStorageThemeKey = '@wayne/color-scheme';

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
  backgroundColor: '#fef6ec',
  navbarBackground: '#f5f0e8', // Light beige for navbar
};

// Dark mode color variants
const darkColors = {
  dhLilac: '#A67B8F',
  dhSalmon: '#D48A7A',
  dhRed: '#B84734',
  dhBeige: '#B8A88C',
  dhSoil: '#8B7A65',
  dhYellow: '#C4B070',
  dhGreen: '#5A6B5A',
  dhLightGreen: '#9BB88A',
  dhBrown: '#1A0F03',
  dhLightBlue: '#7AA3C3',
  backgroundColor: '#000000',
  navbarBackground: '#5c3c22',
};

export const theme = createTheme({
  colors: {
    dhBlue: colors.dhBlue,
  },
  other: {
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
      backgroundColor: colors.backgroundColor,
      navbarBackground: colors.navbarBackground,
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
    '--mantine-color-other-navbar-background':
      theme.other.colors.navbarBackground,
  },
  dark: {
    '--mantine-color-other-dhLilac': darkColors.dhLilac,
    '--mantine-color-other-dhSalmon': darkColors.dhSalmon,
    '--mantine-color-other-dhRed': darkColors.dhRed,
    '--mantine-color-other-dhBeige': darkColors.dhBeige,
    '--mantine-color-other-dhSoil': darkColors.dhSoil,
    '--mantine-color-other-dhYellow': darkColors.dhYellow,
    '--mantine-color-other-dhGreen': darkColors.dhGreen,
    '--mantine-color-other-dhLightGreen': darkColors.dhLightGreen,
    '--mantine-color-other-dhBrown': darkColors.dhBrown,
    '--mantine-color-other-dhLightBlue': darkColors.dhLightBlue,
    '--mantine-color-other-background-color': darkColors.backgroundColor,
    '--mantine-color-other-navbar-background': darkColors.navbarBackground,
  },
  light: {
    '--mantine-color-other-dhLilac': colors.dhLilac,
    '--mantine-color-other-dhSalmon': colors.dhSalmon,
    '--mantine-color-other-dhRed': colors.dhRed,
    '--mantine-color-other-dhBeige': colors.dhBeige,
    '--mantine-color-other-dhSoil': colors.dhSoil,
    '--mantine-color-other-dhYellow': colors.dhYellow,
    '--mantine-color-other-dhGreen': colors.dhGreen,
    '--mantine-color-other-dhLightGreen': colors.dhLightGreen,
    '--mantine-color-other-dhBrown': colors.dhBrown,
    '--mantine-color-other-dhLightBlue': colors.dhLightBlue,
    '--mantine-color-other-background-color': colors.backgroundColor,
    '--mantine-color-other-navbar-background': colors.navbarBackground,
  },
});
