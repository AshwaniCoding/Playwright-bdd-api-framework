import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import dotenv from 'dotenv';

dotenv.config();

const testDir = defineBddConfig({
    features: ['src/features/**/*.feature'],
    steps: ['src/steps/*.steps.ts'],
    outputDir: 'src/tests-gen',
    featuresRoot: 'src/features'
})

export default defineConfig({
testDir,
timeout: 30_000,
retries: 1,
// reporter: [ ['list'], ['html', { open: 'never' }] ],
projects: [ { name: 'api', 
    use: {
        baseURL: process.env.BASE_URL
} } ],
});