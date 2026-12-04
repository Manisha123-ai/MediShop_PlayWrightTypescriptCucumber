
import { When, Then, world } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../utils/fixtures';
import { ProductsPage } from '../pages/ProductsPage.spec';
import productData from '../testdata/productData.json';

function getCategory(dataKey: string): string {
  if (dataKey === 'fever') {
    return productData.fever.category;
  }
  if (dataKey === 'coldCough') {
    return productData.coldCough.category;
  }
  if (dataKey === 'painRelief') {
    return productData.painRelief.category;
  }
  if (dataKey === 'allergy') {
    return productData.allergy.category;
  }
  if (dataKey === 'diabetes') {
    return productData.diabetes.category;
  }
  throw new Error('Invalid category: ' + dataKey);
}

function getSortOption(dataKey: string): string {
  if (dataKey === 'priceLowToHigh') {
    return productData.priceLowToHigh.sort;
  }
  if (dataKey === 'priceHighToLow') {
    return productData.priceHighToLow.sort;
  }
  if (dataKey === 'customerRating') {
    return productData.customerRating.sort;
  }
  if (dataKey === 'nameAToZ') {
    return productData.nameAToZ.sort;
  }
  throw new Error('Invalid sorting option: ' + dataKey);
}

When('User clicks on "Shop" in MediShop Home page', async () => {
  const currentWorld = world as CustomWorld;
  const productsPage = new ProductsPage(currentWorld.page);
  await productsPage.clickShop();
  await expect(currentWorld.page).toHaveURL(/products\.html/);
});

When('User selects {string} category in MediShop Products page', async (dataKey: string) => {
  const currentWorld = world as CustomWorld;
  const productsPage = new ProductsPage(currentWorld.page);
  const category = getCategory(dataKey);
  await productsPage.selectCategory(category);
});

Then('Verify {string} products are displayed in MediShop Products page', async (dataKey: string) => {
  const currentWorld = world as CustomWorld;
  const category = getCategory(dataKey);
  const productResults = currentWorld.page.getByText(/Showing.*products/i);

  await expect(productResults).toBeVisible();

  const resultText = await productResults.innerText();
  const productCount = parseInt(resultText.split('of ')[1], 10);

  console.log('Category: ' + category);
  console.log('Total Products: ' + productCount);

  expect(productCount).toBeGreaterThan(0);
});

When('User searches for invalid product in MediShop Products page', async () => {
  const currentWorld = world as CustomWorld;
  const productsPage = new ProductsPage(currentWorld.page);
  await productsPage.searchProduct(productData.invalidProductSearch.search);
});

Then('Verify no matching products are displayed in MediShop Products page', async () => {
  const currentWorld = world as CustomWorld;
  const errorMessage = currentWorld.page.getByText('No products found', { exact: true });
  await expect(errorMessage).toBeVisible();
  console.log('Validation Message: ' + await errorMessage.innerText());
});

When('User selects {string} sorting option in MediShop Products page', async (dataKey: string) => {
  const currentWorld = world as CustomWorld;
  const productsPage = new ProductsPage(currentWorld.page);
  const sortOption = getSortOption(dataKey);
  await productsPage.sortProducts(sortOption);
});

Then('Verify {string} sorting option is selected in MediShop Products page', async (dataKey: string) => {
  const currentWorld = world as CustomWorld;
  const productsPage = new ProductsPage(currentWorld.page);
  const sortOption = getSortOption(dataKey);

  await expect(productsPage.sortDropdown.locator('option:checked')).toHaveText(sortOption);

  await expect(async () => {
    const products = productsPage.productCards;

    await expect(products.nth(1)).toBeVisible();

    const productCount = await products.count();
    expect(productCount).toBeGreaterThan(1);

    console.log('Sorting Option: ' + sortOption);
    console.log('Total Products: ' + productCount);

    for (let i = 0; i < productCount; i++) {
      const name = await products.nth(i).getAttribute('data-name');
      const price = await products.nth(i).getAttribute('data-price');

      console.log(name + ' - $' + price);
    }

    for (let i = 0; i < productCount - 1; i++) {
      if (dataKey === 'priceLowToHigh' || dataKey === 'priceHighToLow') {
        const firstPriceText = await products.nth(i).getAttribute('data-price');
        const nextPriceText = await products.nth(i + 1).getAttribute('data-price');

        if (!firstPriceText || !nextPriceText) {
          throw new Error('Product price is missing');
        }

        const firstPrice = Number(firstPriceText);
        const nextPrice = Number(nextPriceText);

        if (dataKey === 'priceLowToHigh') {
          expect(firstPrice).toBeLessThanOrEqual(nextPrice);
        }
        else if (dataKey === 'priceHighToLow') {
          expect(firstPrice).toBeGreaterThanOrEqual(nextPrice);
        }
      }
      else if (dataKey === 'nameAToZ') {
        const firstName = await products.nth(i).getAttribute('data-name');
        const nextName = await products.nth(i + 1).getAttribute('data-name');

        if (!firstName || !nextName) {
          throw new Error('Product name is missing');
        }

        expect(firstName.localeCompare(nextName)).toBeLessThanOrEqual(0);
      }
    }
  }).toPass({ timeout: 15000 });
});
