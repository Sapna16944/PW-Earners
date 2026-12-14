import React from 'react'
import withAuth from "../utils/withAuth";

 function Dashboard({features}) {
  return (
    <div>Dashboard
      <p>Features : {features}</p>
    </div>
  )
}

export  const AuthDashboard=withAuth(Dashboard);