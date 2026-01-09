import { defineNitroConfig } from 'nitro/config';

export default defineNitroConfig({
	preset: 'cloudflare_module',

	compatibilityDate: '2026-01-01',

	cloudflare: {
		deployConfig: true,
		nodeCompat: true,
	},
});
