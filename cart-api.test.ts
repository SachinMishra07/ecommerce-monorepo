import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import app from '../../server/src/app';

describe('Cart API integration', () => {
  let server: http.Server;
  let baseUrl: string;

  before(async () => {
    server = http.createServer(app);
    await new Promise<void>((resolve) => {
      server.listen(0, '127.0.0.1', () => {
        const address = server.address();
        if (typeof address === 'object' && address !== null) {
          baseUrl = `http://127.0.0.1:${address.port}/api`;
        }
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  });

  it('adds an item, updates quantity, and removes it from cart', async () => {
    const cartId = 'integration-test-cart';

    const addRes = await fetch(`${baseUrl}/cart/${cartId}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId: 'prod-1',
        variantId: 'size-m',
        title: 'Minimal Canvas Backpack (Size M)',
        price: 89,
        quantity: 1
      })
    });
    assert.equal(addRes.status, 201);
    const afterAdd = await addRes.json();
    assert.equal(afterAdd.items.length, 1);
    assert.equal(afterAdd.total, 89);

    const itemId = afterAdd.items[0].id;
    const patchRes = await fetch(`${baseUrl}/cart/${cartId}/items/${itemId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity: 2 })
    });
    assert.equal(patchRes.status, 200);
    const afterPatch = await patchRes.json();
    assert.equal(afterPatch.total, 178);

    const deleteRes = await fetch(`${baseUrl}/cart/${cartId}/items/${itemId}`, {
      method: 'DELETE'
    });
    assert.equal(deleteRes.status, 200);
    const afterDelete = await deleteRes.json();
    assert.equal(afterDelete.items.length, 0);
    assert.equal(afterDelete.total, 0);
  });
});
