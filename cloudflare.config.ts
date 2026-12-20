import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig(({ mode }) => ({
	worker: {
		name: "my-blog",
		compatibilityDate: "2026-02-24",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "./src/worker.ts",
		// General maintenance cron trigger
		triggers: [
			triggers.scheduled({
				schedule: "* * * * *",
			}),
		],
		env: {
			// astro dev reads only declared names from .env. Declaring it for production would block
			// deploys until the secret is set on the Worker
			...(mode === "development" && { EMDASH_ENCRYPTION_KEY: bindings.secret() }),
			DB: bindings.d1({
				name: "my-blog",
			}),
			MEDIA: bindings.r2({
				name: "my-blog-media",
			}),
		},
	},
}));
