import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

const booleanSchema = z
  .union([z.boolean(), z.string(), z.undefined()])
  .transform((v) => v === 'true' || v === true)
  .pipe(z.boolean());

// NextAuth
// https://next-auth.js.org/configuration/options
process.env.AUTH_URL = process.env.NEXT_PUBLIC_REOWN_PROJECT_URL;

export const env = createEnv({
  /**
   * Specify your server-side environment variables schema here. This way you can ensure the app
   * isn't built with invalid env vars.
   */
  server: {
    NODE_ENV: z
      .enum(['development', 'test', 'production'])
      .default('development'),
    SOURCE_MAPS_ENABLED: booleanSchema,
    AUTH_SECRET: z.string().min(10),
    AUTH_URL: z.string().min(10),
  },

  /**
   * Specify your client-side environment variables schema here. This way you can ensure the app
   * isn't built with invalid env vars. To expose them to the client, prefix them with
   * `NEXT_PUBLIC_`.
   */
  client: {
    NEXT_PUBLIC_REOWN_PROJECT_ID: z.string().min(20),
    NEXT_PUBLIC_REOWN_PROJECT_URL: z.string().min(20),
    NEXT_PUBLIC_DEPLOYMENT: z
      .enum(['local', 'test', 'sandbox', 'production'])
      .optional()
      .default('local'),
    NEXT_PUBLIC_LOCAL_CHAIN_ENABLED: booleanSchema.optional().default(false),
    NEXT_PUBLIC_STAGENET_CHAIN_ENABLED: booleanSchema.optional().default(false),
    NEXT_PUBLIC_PAGES_DISABLED: z
      .string()
      .optional()
      .transform((v) => {
        if (!v) return [];
        return v.split(',').map((item) => {
          const trimmed = item.trim();
          const [chainKey, pageKey] = trimmed
            .split(':')
            .map((s) => s.trim().toLowerCase());
          return { chainKey, pageKey };
        });
      })
      .default([]),
    NEXT_PUBLIC_DEPLOY_DATE: z.string().optional(),
  },

  /**
   * You can't destruct `process.env` as a regular object in the Next.js edge runtimes (e.g.
   * middlewares) or client-side so we need to destruct manually.
   */
  runtimeEnv: {
    /**
     * Private variables
     */
    NODE_ENV: process.env.NODE_ENV,
    SOURCE_MAPS_ENABLED: process.env.SOURCE_MAPS_ENABLED || false,
    AUTH_SECRET: process.env.AUTH_SECRET,
    AUTH_URL: process.env.AUTH_URL,
    /**
     * Public variables
     */
    NEXT_PUBLIC_REOWN_PROJECT_ID: process.env.NEXT_PUBLIC_REOWN_PROJECT_ID,
    NEXT_PUBLIC_REOWN_PROJECT_URL: process.env.NEXT_PUBLIC_REOWN_PROJECT_URL,
    NEXT_PUBLIC_DEPLOYMENT: process.env.NEXT_PUBLIC_DEPLOYMENT,
    NEXT_PUBLIC_LOCAL_CHAIN_ENABLED:
      process.env.NEXT_PUBLIC_LOCAL_CHAIN_ENABLED,
    NEXT_PUBLIC_STAGENET_CHAIN_ENABLED:
      process.env.NEXT_PUBLIC_STAGENET_CHAIN_ENABLED,
    NEXT_PUBLIC_PAGES_DISABLED: process.env.NEXT_PUBLIC_PAGES_DISABLED,
    NEXT_PUBLIC_DEPLOY_DATE: process.env.NEXT_PUBLIC_DEPLOY_DATE,
  },
  /**
   * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially
   * useful for Docker builds.
   */
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  /**
   * Makes it so that empty strings are treated as undefined. `SOME_VAR: z.string()` and
   * `SOME_VAR=''` will throw an error.
   */
  emptyStringAsUndefined: true,
});
