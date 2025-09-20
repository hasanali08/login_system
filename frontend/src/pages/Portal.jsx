// frontend/src/pages/Portal.jsx
import React, { useEffect, useState } from 'react'
import { me, logout } from '../api'
import { useNavigate } from 'react-router-dom'

export default function Portal(){
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  useEffect(()=> {
    me().then(res => {
      setUser(res.data.user);
      setLoading(false);
    }).catch(()=> {
      setLoading(false);
    })
  }, []);

  const doLogout = async () => {
    await logout();
    setUser(null);
    nav('/login');
  }

  if(loading) return <div className="text-center">Loading...</div>

  if(!user) return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow text-center">
      <h2 className="text-xl font-semibold">You're not logged in</h2>
      <p className="mt-3">Please <a className="text-sky-600" href="/login">login</a> or <a className="text-sky-600" href="/signup">signup</a>.</p>
    </div>
  )

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Welcome, {user.name}</h2>
        <button onClick={doLogout} className="text-sm text-red-600">Logout</button>
      </div>

      <div className="mt-4">
        <p><strong>Email:</strong> {user.email}</p>
        <p className="text-sm text-gray-500 mt-2">Joined: {new Date(user.createdAt).toLocaleString()}</p>
      </div>
    </div>
  )
}
