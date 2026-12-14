import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import App from './App';
import store from './App/store';
import { request, postJson, patchJson } from './App/api';
import catalog, { isAccessory } from './Data/Products/catalog';
import { accessoryType } from './Data/Products/accessories';
import { searchProducts } from './Component/Header/HeaderSearch';

test('opens straight on the store, with no login page', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );
  expect(screen.getByText(/the latest phones/i)).toBeInTheDocument();
  expect(screen.queryByText(/welcome back/i)).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: /store admin/i })).toBeInTheDocument();
});

test('in-browser database: filtering, sorting and updates', async () => {
  localStorage.clear();

  await postJson('/orders', { customer: { email: 'a@x.com' }, status: 'placed', createdAt: '2026-01-01' });
  const later = await postJson('/orders', { customer: { email: 'a@x.com' }, status: 'placed', createdAt: '2026-02-01' });
  await postJson('/orders', { customer: { email: 'b@x.com' }, status: 'placed', createdAt: '2026-03-01' });

  const mine = await request('/orders?customer.email=a%40x.com&_sort=createdAt&_order=desc');
  expect(mine.map((o) => o.id)).toEqual([later.id, later.id - 1]);

  const shipped = await patchJson(`/orders/${later.id}`, { status: 'shipped' });
  expect(shipped.status).toBe('shipped');
  expect((await request(`/orders/${later.id}`)).status).toBe('shipped');
});

test('catalogue: every product has its own id, a price and a picture', () => {
  expect(new Set(catalog.map((p) => p.id)).size).toBe(catalog.length);
  catalog.forEach((p) => {
    expect(p.price).toBeGreaterThan(0);
    expect(p.image).toBeTruthy();
  });
  // accessories only come from the companies whose phones we sell, and each photo names its photographer
  const phoneBrands = new Set(catalog.filter((p) => !isAccessory(p)).map((p) => p.brand));
  catalog.filter(isAccessory).forEach((a) => {
    expect(accessoryType(a.kind)).toBeTruthy();
    expect(phoneBrands).toContain(a.brand);
    expect(a.credit.filter(Boolean)).toHaveLength(4);
  });
});

test('search finds accessories by everyday words, and phones by name', () => {
  const kinds = (q) => new Set(searchProducts(q).map((p) => p.kind));
  expect(kinds('charger')).toContain('charging');
  expect(kinds('earphones')).toEqual(new Set(['audio']));
  expect(kinds('power bank')).toEqual(new Set(['power']));
  expect(searchProducts('iphone 17 pro').some((p) => p.series === 'iPhone 17 pro')).toBe(true);
});
