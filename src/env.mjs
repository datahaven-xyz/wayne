import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

const booleanSchema = z
  .union([z.boolean(), z.string(), z.undefined()])
  .transform((v) => v === 'true' || v === true)
  .pipe(z.boolean());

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
    NEXT_PUBLIC_GOOGLE_ANALYTICS_ID: z.string().min(12).optional(),
    NEXT_PUBLIC_MAINTENANCE_MODE: z
      .string()
      .optional()
      .transform((v) => {
        if (!v) return [];
        return v.split(',').map((item) => item.trim().toLowerCase());
      })
      .default([]),
    NEXT_PUBLIC_UPLOAD_LIMIT_MB: z
      .string()
      .optional()
      .default('5')
      .transform((value) => {
        const parsed = Number(value);
        if (Number.isNaN(parsed)) {
          throw new Error('NEXT_PUBLIC_UPLOAD_LIMIT_MB must be a number');
        }
        return parsed;
      })
      .pipe(z.number().min(1).max(2048)),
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
    NEXT_PUBLIC_GOOGLE_ANALYTICS_ID:
      process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID,
    NEXT_PUBLIC_MAINTENANCE_MODE: process.env.NEXT_PUBLIC_MAINTENANCE_MODE,
    NEXT_PUBLIC_UPLOAD_LIMIT_MB: process.env.NEXT_PUBLIC_UPLOAD_LIMIT_MB,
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
