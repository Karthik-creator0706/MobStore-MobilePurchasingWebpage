import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import App from './App';
import store from './App/store';
import { request, postJson, patchJson } from './App/api';

test('shows the login page with demo buttons when logged out', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );
  expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /customer/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /admin/i })).toBeInTheDocument();
});

test('in-browser database: demo accounts, filtering, sorting and updates', async () => {
  localStorage.clear();

  const [admin] = await request('/users?email=admin%40mobstore.com');
  expect(admin.role).toBe('admin');

  await postJson('/orders', { customer: { email: 'a@x.com' }, status: 'placed', createdAt: '2026-01-01' });
  const later = await postJson('/orders', { customer: { email: 'a@x.com' }, status: 'placed', createdAt: '2026-02-01' });
  await postJson('/orders', { customer: { email: 'b@x.com' }, status: 'placed', createdAt: '2026-03-01' });

  const mine = await request('/orders?customer.email=a%40x.com&_sort=createdAt&_order=desc');
  expect(mine.map((o) => o.id)).toEqual([later.id, later.id - 1]);

  const shipped = await patchJson(`/orders/${later.id}`, { status: 'shipped' });
  expect(shipped.status).toBe('shipped');
  expect((await request(`/orders/${later.id}`)).status).toBe('shipped');
});
