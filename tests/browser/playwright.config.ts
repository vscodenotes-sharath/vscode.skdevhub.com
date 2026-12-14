import {defineConfig,devices} from '@playwright/test';
import {resolve} from 'node:path';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
export default defineConfig({testDir:'./specs',use:{baseURL:`http://127.0.0.1:4173${base}/`,trace:'retain-on-failure'},webServer:{command:'node scripts/serve-static.mjs',cwd: resolve(__dirname,'../..'),url:`http://127.0.0.1:4173${base}/`,reuseExistingServer:!process.env.CI},projects:[{name:'chromium',use:{...devices['Desktop Chrome']}}]});
