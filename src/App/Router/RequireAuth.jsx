import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Wraps protected routes: not logged in → send to /Login and remember where they wanted to go
function RequireAuth() {
  const currentUser = useSelector(state => state.auth.currentUser)
  const location = useLocation()

  if (!currentUser) {
    return <Navigate to="/Login" replace state={{ from: location.pathname }} />
  }
  return <Outlet />
}

export default RequireAuth;
