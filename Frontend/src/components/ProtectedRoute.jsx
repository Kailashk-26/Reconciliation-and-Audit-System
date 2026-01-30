import React from 'react'
import {Navigate, Outlet} from 'react-router-dom'

const ProtectedRoute = ({roles}) => {
  const token=localStorage.getItem('token')
  const user=JSON.parse(localStorage.getItem('user')|| "{}")
  if (!token || !user.role) {
    return <Navigate to="/" />;
  }

  if (roles && !roles.includes(user.role)){
    return <Navigate to="/dashboard"/>
  }
  return <Outlet/>
}

export default ProtectedRoute