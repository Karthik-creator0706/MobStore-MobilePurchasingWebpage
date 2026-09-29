import React from 'react'
import { Link, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Wraps admin-only routes (used inside RequireAuth, so a user is always logged in here).
// Note: everything runs in the browser, so this is a UI check, not real access control.
function RequireAdmin() {
  const role = useSelector(state => state.auth.currentUser?.role)

  if (role !== 'admin') {
    return (
      <div style={{ maxWidth: 560, margin: '80px auto', padding: '0 16px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 28 }}>Admins only</h1>
        <p style={{ margin: '8px 0 20px', opacity: 0.75 }}>
          This page is for store admins. If you are one, log out and log in again with your admin account.
        </p>
        <Link to="/">Back to the store</Link>
      </div>
    )
  }
  return <Outlet />
}

export default RequireAdmin;
