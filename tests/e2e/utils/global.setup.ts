import { config } from '@dotenvx/dotenvx';

// ts-unused-exports:disable-next-line
export default function globalSetup(): void {
  config({ path: '.env' });
}
