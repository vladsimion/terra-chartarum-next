import { expect, test } from '@playwright/test';

/*
 * Spec 013 US2-1 (ADR 0032, ADR 0025 §5): once v1.1 is published, the version readers cited keeps its
 * own page. /essays/dacia-lapidarium/v1/ prints the v1 body, says it is superseded and links to the
 * current version, with scripts off, as the whole essay works without them. It is red on the
 * revision branch until `essay:revision --publish` folds v1.1 and records v1's commit.
 */
const V1 = '/essays/dacia-lapidarium/v1/';

test('keeps v1 at its own address, marked superseded and linked to the current version @nojs', async ({ page }) => {
  const response = await page.goto(V1);
  expect(response?.status()).toBe(200);
  const banner = page.getByTestId('superseded-banner');
  await expect(banner).toContainText('You are reading version v1, which has been superseded.');
  const current = banner.getByRole('link', { name: /Read the current version/ });
  await expect(current).toHaveAttribute('href', '/essays/dacia-lapidarium/');
  await expect(current).toContainText('v1.1');
  await expect(page.locator('h3#stratum-ptolemy')).toBeVisible();
});
