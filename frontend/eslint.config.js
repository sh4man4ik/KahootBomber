import { defineConfig, globalIgnores } from 'eslint/config';

import globals from 'globals';
import js from '@eslint/js';
import parser from '@typescript-eslint/parser';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tsPlugin from '@typescript-eslint/eslint-plugin';

export default defineConfig([
	globalIgnores(['dist']),

	{
		extends: [js.configs.recommended, reactHooks.configs.flat.recommended, reactRefresh.configs.vite],

		files: ['**/*.{js,jsx,ts,tsx}'],
		languageOptions: {
			parser,
			ecmaVersion: 'latest',
			globals: {
				...globals.browser
			},

			parserOptions: {
				ecmaVersion: 'latest',
				sourceType: 'module',
				ecmaFeatures: { jsx: true }
			}
		},

		plugins: {
			'@typescript-eslint': tsPlugin
		},

		rules: {
			semi: ['error', 'always'],
			'no-unused-vars': 'warn',
			'@typescript-eslint/no-unused-vars': 'warn',
			'no-undef': 'warn',
			'prefer-const': 'off'
		}
	}
]);
