import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalogProduct } from './ebay-catalog.js';
const sample = () => ({ ItemID: '407074146329', Title: 'Part', Storefront: {}, SellingStatus: { CurrentPrice: { '#text': '80', '@_currencyID': 'USD' } } });

test('Genesis follows the eBay store category rather than title keywords', () => {
  const item = sample();
  item.Title = 'Generic OEM component';
  item.Storefront.StoreCategoryID = '49658650018';
  assert.equal(catalogProduct(item).brand, 'Genesis');
  item.Title = 'Genesis component';
  item.Storefront.StoreCategoryID = '1';
  assert.equal(catalogProduct(item).brand, 'Other');
});
