import {
  ActionIcon,
  AppShell,
  Badge,
  Button,
  Card,
  Container,
  type CSSVariablesResolver,
  createTheme,
  NavLink,
  Notification,
  rem,
  SegmentedControl,
  Title,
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
  dhGreen: [
    '#f0f7ed', // 0 - lightest
    '#e8f3e0', // 1
    '#e0efd3', // 2
    '#d8ebc6', // 3
    '#d0e7b9', // 4
    '#c8e3ac', // 5
    '#BED5B3', // 6 - primary button color
    '#a8c99a', // 7
    '#92bd81', // 8
    '#7cb168', // 9 - darkest
  ] as const,
  dhLilac: '#C294B0',
  dhSalmon: '#F7A492',
  dhRed: '#D95441', // Fixed the double # typo
  dhBeige: '#E2CDB0',
  dhSoil: '#6E6151',
  dhYellow: '#EEDD8D',
  dhLightGreen: '#BED5B3',
  dhBrown: '#2A1605',
  dhLightBlue: '#9ACCF3',
};

// Dark mode color variants
const darkColors = {
  backgroundColor: '#000000',
  navbarCardBackground: '#5c3c22',
};

const lightColors = {
  backgroundColor: '#fef6ec',
  navbarCardBackground: '#ffffff',
};

export const theme = createTheme({
  primaryColor: 'dhGreen',
  colors: {
    dhBlue: colors.dhBlue,
    dhGreen: colors.dhGreen,
  },

  other: {
    headerHeight: rem(80),
    navWidth: rem(300),
    colors: {
      dhLightBlue: colors.dhLightBlue,
      dhLilac: colors.dhLilac,
      dhSalmon: colors.dhSalmon,
      dhRed: colors.dhRed,
      dhBeige: colors.dhBeige,
      dhSoil: colors.dhSoil,
      dhYellow: colors.dhYellow,
      dhLightGreen: colors.dhLightGreen,
      dhBrown: colors.dhBrown,
    },
  },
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
        // c: 'black',
        fw: 500,
        loaderProps: { type: 'oval' },
        tt: 'uppercase',
      },
    }),
    ActionIcon: ActionIcon.extend({
      defaultProps: {
        radius: 'md',
        loaderProps: { type: 'oval' },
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
    Title: Title.extend({
      defaultProps: {
        fz: { base: 24, sm: 32 },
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
        px: { base: 0, sm: 'md' },
        mt: { base: 16, sm: 12 },
      },
    }),
    Badge: Badge.extend({
      defaultProps: {
        styles: {
          label: {
            whiteSpace: 'normal',
            overflow: 'visible',
            textOverflow: 'clip',
          },
        },
      },
    }),
    SegmentedControl: SegmentedControl.extend({
      defaultProps: {
        size: 'md',
      },
      styles: {
        root: {
          padding: 0,
          border: '1px solid var(--mantine-color-gray-6)!important',
          borderRadius: 4,
        },
        indicator: {
          borderRadius: 0,
        },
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
    '--mantine-color-other-dhLightGreen': theme.other.colors.dhLightGreen,
    '--mantine-color-other-dhBrown': theme.other.colors.dhBrown,
    '--mantine-color-other-dhLightBlue': theme.other.colors.dhLightBlue,
  },
  dark: {
    '--mantine-color-other-background-color': darkColors.backgroundColor,
    '--mantine-color-navbar-card-background': darkColors.navbarCardBackground,
  },
  light: {
    '--mantine-color-other-background-color': lightColors.backgroundColor,
    '--mantine-color-navbar-card-background': lightColors.navbarCardBackground,
  },
});
