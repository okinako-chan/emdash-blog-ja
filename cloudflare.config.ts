import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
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
			DB: bindings.d1({
				name: "my-blog",
			}),
			MEDIA: bindings.r2({
				name: "my-blog-media",
			}),
		},
	},
});
