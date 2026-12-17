// ESLint flat config: Next.js rules (Core Web Vitals, React, hooks, a11y basics)
// plus the TypeScript rules, as set up by create-next-app for Next 16.
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
   ...nextVitals,
   ...nextTs,
   // Build output and generated files are not linted
   globalIgnores(['.next/**', 'out/**', 'next-env.d.ts', 'docs/audits/**']),
]);
