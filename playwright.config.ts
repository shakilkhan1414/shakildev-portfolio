import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 45_000,
  // One at a time: headless WebKit on Windows stalls its rendering under parallel load, which makes results flaky.
  workers: 1,
  use: { baseURL: 'http://127.0.0.1:4322' },
  projects: [
    {
      name: 'edge',
      use: { channel: 'msedge', launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] } },
    },
    // Safari's engine with an iPhone profile: catches iOS-only layout and rendering breakage.
    { name: 'webkit-iphone', use: { ...devices['iPhone 13'] } },
  ],
  webServer: {
    command: 'npx vite preview --host 127.0.0.1 --port 4322 --strictPort',
    url: 'http://127.0.0.1:4322',
    reuseExistingServer: false,
    timeout: 60_000,
  },
})
