import { type CSSVariablesResolver, createTheme } from '@mantine/core';

export const theme = createTheme({});

// biome-ignore lint/correctness/noUnusedFunctionParameters: just disable for now
export const resolver: CSSVariablesResolver = (theme) => ({
  variables: {},
  dark: {},
  light: {},
});
