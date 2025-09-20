// frontend/src/pages/Login.jsx
import React, { useState, useEffect } from 'react'
import { login, me } from '../api'
import { useNavigate, useSearchParams } from 'react-router-dom'

export default function Login(){
  const [form, setForm] = useState({ email:'', password:'' });
  const [remember, setRemember] = useState(false);
  const [err, setErr] = useState('');
  const [loggedIn, setLoggedIn] = useState(null);
  const [verifiedMsg, setVerifiedMsg] = useState('');
  const nav = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(()=> {
    if (searchParams.get('verified')) setVerifiedMsg('Email verified! You can log in now.');
    me().then(()=> setLoggedIn(true)).catch(()=> setLoggedIn(false));
  }, []);

  const change = e => setForm({...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      await login({ ...form, rememberMe: remember });
      // we rely on cookie auth — just navigate to portal
      nav('/portal');
    } catch (err) {
      setErr(err.response?.data?.message || 'Login failed');
    }
  }

  if (loggedIn === null) return <div className="text-center">Loading...</div>;
  if (loggedIn) {
    return (
      <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow text-center">
        <h2 className="text-xl font-semibold">Already logged in</h2>
        <p className="mt-3">Please <span className="text-sky-600">logout</span> first to login with another account.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>
      {verifiedMsg && <div className="text-green-600 mb-3">{verifiedMsg}</div>}
      {err && <div className="text-red-600 mb-3">{err}</div>}
      <form onSubmit={submit} className="space-y-4">
        <input required name="email" value={form.email} onChange={change} placeholder="Email" className="w-full p-3 border rounded" />
        <input required name="password" value={form.password} onChange={change} placeholder="Password" type="password" className="w-full p-3 border rounded" />
        <label className="flex items-center space-x-2">
          <input type="checkbox" checked={remember} onChange={() => setRemember(r => !r)} />
          <span className="text-sm">Remember me</span>
        </label>
        <button className="w-full py-3 bg-sky-600 text-white rounded">Login</button>
      </form>

      <div className="mt-4 text-right">
        <a href="/forgot" className="text-sky-600 text-sm">Forgot password?</a>
      </div>
    </div>
  )
}
