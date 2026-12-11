// ESLint flat config for @elden-core/nx-utils.
//
// Follows the same shape as @org/api in the notifications repo: typescript-eslint
// "recommended" without type-aware rules, so linting needs no full program build.
// Module boundary rules are deliberately absent, since this workspace holds a
// single project and has nothing to constrain.
//
// Formatting is not ESLint's job here. Prettier owns it through `nx format`, and
// the recommended set carries no formatting rules, so the two do not overlap.
//
// One rule is turned off, and only because TypeScript already owns it. Nothing
// else is relaxed: the three specs pass the recommended set as it stands, so
// pre-disabling anything would only guarantee nobody is told when that changes.
import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    // jest.config.js is CommonJS, and the recommended set applies browser-ish
    // globals to .js, so `module.exports` trips no-undef. Nothing else in the
    // package needs excluding: build output goes to the workspace root
    // dist/packages/nx-utils, which `eslint .` never walks into from here.
    ignores: ['jest.config.js'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    rules: {
      // TypeScript owns the unused-symbol family through the typecheck target:
      // noUnusedLocals covers locals and imports, noUnusedParameters covers
      // parameters. Both are set in tsconfig.json, so leaving this rule on
      // would double-report every finding.
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },
);
