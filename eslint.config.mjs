// Root ESLint flat config, covering the workspace-level .mjs scripts that sit
// outside any Nx project.
//
// Why this exists: `@nx/eslint/plugin` only infers a lint target for projects
// that carry their own flat config, and the only project here is
// packages/nx-utils. That left the monitor-ci scripts under .agents/, .github/
// and .opencode/ unlinted while the CI step was named "Lint", so the step
// implied a coverage it did not have.
//
// These scripts are worth checking because they run: ci-poll-decide.mjs carries
// a shebang, parses argv and drives a decision tree during CI.
//
// Caveat to know before touching this: `nx configure-ai-agents` generates and
// overwrites those trees, so their content belongs to Nx rather than to us. If
// a future regeneration ships something this config rejects, the fix is not to
// hand-patch a generated file, which the next regeneration would undo. Either
// relax the rule here or add the directory to `ignores` and say why.
import js from '@eslint/js';

export default [
  {
    ignores: [
      '**/dist/**',
      '**/node_modules/**',
      '**/.nx/**',
      '**/coverage/**',
      // Owned by its own config, which the package's lint target uses.
      'packages/**',
    ],
  },
  js.configs.recommended,
  {
    files: ['**/*.mjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        console: 'readonly',
        fetch: 'readonly',
        process: 'readonly',
        setTimeout: 'readonly',
        URL: 'readonly',
      },
    },
  },
];
