// ESLint flat config for @elden-core/nx-utils.
//
// Follows the same shape as @org/api in the notifications repo: typescript-eslint
// "recommended" without type-aware rules, so linting needs no full program build.
// Module boundary rules are deliberately absent, since this workspace holds a
// single project and has nothing to constrain.
//
// Formatting is not ESLint's job here. Prettier owns it through `nx format`, and
// the recommended set carries no formatting rules, so the two do not overlap.
import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['dist/**', 'out-tsc/**', 'eslint.config.mjs', 'jest.config.js'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    // The executor and the generators intentionally talk to child_process and
    // the Nx devkit Tree, both of which are typed loosely at the boundary.
    files: ['**/*.ts'],
    rules: {
      // TypeScript already reports unused locals through the typecheck target,
      // so leaving this on would double-report the same finding.
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },
  {
    // Specs mock child_process and the devkit logger, which needs `any` casts
    // and empty mock implementations.
    files: ['**/*.spec.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-empty-function': 'off',
    },
  },
);
