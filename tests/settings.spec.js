import { test, expect } from '@playwright/test';
import { preview } from 'vite';

test('settings switches expose their visible labels and hints offline', async ({ page }) => {
  const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
  try {
    await page.goto(server.resolvedUrls.local[0] + 'app');
    await page.getByRole('main').getByRole('button', { name: 'Settings', exact: true }).click();
    await page.context().setOffline(true);
    for (const label of ['Sound effects', 'Light theme', 'Path mode']) {
      const toggle = page.getByRole('switch', { name: label, exact: true });
      await expect(toggle).toHaveAccessibleDescription(/.+/);
      const checked = await toggle.isChecked();
      await toggle.press('Space');
      await expect(toggle).toBeChecked({ checked: !checked });
    }
  } finally {
    await server.close();
  }
});
