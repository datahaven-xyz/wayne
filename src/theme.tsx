import { Button, type CSSVariablesResolver, createTheme } from '@mantine/core';

declare module '@mantine/core' {
  export interface MantineThemeOther {
    colors: {
      lilac: string;
      salmon: string;
      red: string;
      beige: string;
      soil: string;
      yellow: string;
      green: string;
      lightGreen: string;
      brown: string;
      lightBlue: string;
    };
  }
}

const colors = {
  dhBlue: [
    '#e5f7ff',
    '#d2eafd',
    '#9accf3',
    '#77b9ed',
    '#51a4e7',
    '#3897e4',
    '#2890e4',
    '#187dcb',
    '#046fb7',
    '#0060a2',
  ] as const,
  lilac: '#C294B0',
  salmon: '#F7A492',
  red: '##D95441',
  beige: '#E2CDB0',
  soil: '#6E6151',
  yellow: '#EEDD8D',
  green: '#485249',
  lightGreen: '#BED5B3',
  brown: '#2A1605',
  lightBlue: '#9ACCF3',
};

export const theme = createTheme({
  colors: {
    dhBlue: colors.dhBlue,
  },
  other: {
    colors: {
      lightBlue: colors.lightBlue,
      lilac: colors.lilac,
      salmon: colors.salmon,
      red: colors.red,
      beige: colors.beige,
      soil: colors.soil,
      yellow: colors.yellow,
      green: colors.green,
      lightGreen: colors.lightGreen,
      brown: colors.brown,
    },
  },
  primaryColor: 'dhBlue',
  primaryShade: { light: 2, dark: 4 },
  components: {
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
  },
});

export const resolver: CSSVariablesResolver = (theme) => ({
  variables: {
    '--mantine-color-other-lilac': theme.other.colors.lilac,
    '--mantine-color-other-salmon': theme.other.colors.salmon,
    '--mantine-color-other-red': theme.other.colors.red,
    '--mantine-color-other-beige': theme.other.colors.beige,
    '--mantine-color-other-soil': theme.other.colors.soil,
    '--mantine-color-other-yellow': theme.other.colors.yellow,
    '--mantine-color-other-green': theme.other.colors.green,
    '--mantine-color-other-lightGreen': theme.other.colors.lightGreen,
    '--mantine-color-other-brown': theme.other.colors.brown,
    '--mantine-color-other-lightBlue': theme.other.colors.lightBlue,
  },
  dark: {},
  light: {},
});
