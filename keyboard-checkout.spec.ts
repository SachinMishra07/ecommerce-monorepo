import { test, expect } from '@playwright/test';

test.describe('Keyboard-only storefront navigation and cart drawer', () => {
  test('navigates to product, selects variant, and adds to cart via keyboard', async ({ page }) => {
    await page.goto('http://localhost:3000/');

    const firstProductLink = page.getByRole('link', { name: /view product/i }).first();
    await firstProductLink.focus();
    await expect(firstProductLink).toBeFocused();
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL(/\/products\//);

    const variantButton = page.getByRole('button', { name: /size m/i });
    await variantButton.focus();
    await expect(variantButton).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(variantButton).toHaveAttribute('aria-pressed', 'true');

    const addToCartButton = page.getByRole('button', { name: /add to cart/i });
    await addToCartButton.focus();
    await page.keyboard.press('Enter');

    const cartDrawer = page.getByRole('dialog', { name: /shopping cart/i });
    await expect(cartDrawer).toBeVisible();
  });

  test('closes cart drawer with Escape and restores focus to trigger', async ({ page }) => {
    await page.goto('http://localhost:3000/');

    const cartTrigger = page.getByRole('button', { name: /open cart/i });
    await cartTrigger.focus();
    await page.keyboard.press('Enter');

    const cartDrawer = page.getByRole('dialog', { name: /shopping cart/i });
    await expect(cartDrawer).toBeVisible();

    const closeButton = cartDrawer.getByRole('button', { name: /close cart/i });
    await expect(closeButton).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(cartDrawer).toBeHidden();
    await expect(cartTrigger).toBeFocused();
  });
});
