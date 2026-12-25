import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  page: async ({ page, request }, use) => {
    const response = await request.post('http://localhost:8080/__test/reset');
    expect(response.ok(), 'test database reset should succeed').toBeTruthy();

    await use(page);
  },
});

export { expect };
