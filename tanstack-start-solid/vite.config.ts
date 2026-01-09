import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/solid-start/plugin/vite';
import { nitro } from 'nitro/vite';
import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
import tsConfigPaths from 'vite-tsconfig-paths';

export default defineConfig(() => ({
	plugins: [
		// this is the plugin that enables path aliases
		tsConfigPaths({
			projects: ['./tsconfig.json'],
		}),

		tanstackStart(),
		solid({ ssr: true }),

		tailwindcss(),

		nitro(),
	],
}));
