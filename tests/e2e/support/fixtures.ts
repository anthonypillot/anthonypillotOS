import { test as base, type Page } from "@playwright/test";

type Fixtures = {
  diagnostics: string[];
};

export function capturePageDiagnostics(page: Page, logs: string[]): void {
  page.on("console", message => {
    if (message.type() === "error" || message.type() === "warning") {
      logs.push(`[${message.type()}] ${page.url()}: ${message.text()}`);
    }
  });
  page.on("pageerror", error => logs.push(`[pageerror] ${page.url()}: ${error.stack ?? error.message}`));
  page.on("requestfailed", request => logs.push(`[requestfailed] ${request.url()}: ${request.failure()?.errorText}`));
}

export const test = base.extend<Fixtures>({
  // Automatic diagnostics must be available before conditional skips without launching a browser.
  diagnostics: [async ({ browserName }, use, testInfo) => {
    const logs = [`Browser: ${browserName}`];
    await use(logs);
    if (testInfo.status !== testInfo.expectedStatus) {
      await testInfo.attach("browser-diagnostics", {
        body: logs.join("\n"),
        contentType: "text/plain",
      });
    }
  }, { auto: true }],
  context: async ({ context, diagnostics }, use) => {
    context.on("page", page => capturePageDiagnostics(page, diagnostics));
    await use(context);
  },
});

export { expect } from "@playwright/test";
