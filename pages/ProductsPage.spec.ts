
import { Page, Locator, expect } from '@playwright/test';
export class ProductsPage {
  readonly page: Page;
  readonly shopLink: Locator;
  readonly searchInput: Locator;
  readonly sortDropdown: Locator;
  readonly productCards: Locator;
  readonly productGrid: Locator;
  constructor(page: Page) {
    this.page = page;
    this.shopLink = page.getByRole('link', { name: 'Shop', exact: true });
    this.searchInput = page.getByPlaceholder('Search medicines, formulas');
    this.sortDropdown = page.locator('#sort_select');
    this.productCards = page.locator('#product_grid .product-card:visible');
    this.productGrid = page.locator('#product_grid');
  }

  async clickShop() {
    await this.shopLink.click();
  }

  async selectCategory(category: string) {
    await this.page.getByRole('button', { name: category, exact: true }).click();
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
  }

async sortProducts(sortOption: string) {
  await expect(this.productCards.first()).toBeVisible();
  await expect(this.sortDropdown).toBeEnabled();
  await this.sortDropdown.selectOption({ label: sortOption });
  await expect(this.sortDropdown.locator('option:checked')).toHaveText(sortOption);

  console.log('Selected sorting option: ' + await this.sortDropdown.locator('option:checked').innerText());
}

}