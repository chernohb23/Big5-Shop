import {test, expect} from './fixtures.ts';

test('Redirect to login from search OOS', async ({page}) => {
    await page.goto('/search?q=pikachu');
    await expect.poll(() => new URL(page.url()).pathname.split(';')[0]).toBe('/login');
});

test('Redirect to login from product OOS', async ({page}) => {
    await page.goto('/product/8');
    await expect.poll(() => new URL(page.url()).pathname.split(';')[0]).toBe('/login');
});

test('Redirect to login from cart OOS', async ({page}) => {
    await page.goto('/cart');
    await expect.poll(() => new URL(page.url()).pathname.split(';')[0]).toBe('/login');
});