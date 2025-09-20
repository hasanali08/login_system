// frontend/src/pages/Signup.jsx
import React, { useState, useEffect } from 'react'
import { signup, me } from '../api'
import { useNavigate } from 'react-router-dom'

export default function Signup(){
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [err, setErr] = useState('');
  const [success, setSuccess] = useState('');
  const [loggedIn, setLoggedIn] = useState(null); // null=loading, true/false after check
  const nav = useNavigate();

  useEffect(()=> {
    me().then(()=> setLoggedIn(true)).catch(()=> setLoggedIn(false));
  }, []);

  const change = e => setForm({...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr(''); setSuccess('');
    try {
      await signup(form);
      setSuccess('Verification email sent. Please check your inbox.');
    } catch (err) {
      setErr(err.response?.data?.message || 'Signup failed');
    }
  }

  if (loggedIn === null) return <div className="text-center">Loading...</div>;
  if (loggedIn) {
    return (
      <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow text-center">
        <h2 className="text-xl font-semibold">Already logged in</h2>
        <p className="mt-3">Please <span className="text-sky-600">logout</span> first to create a new account.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4">Create account</h2>
      {err && <div className="text-red-600 mb-3">{err}</div>}
      {success && <div className="text-green-600 mb-3">{success}</div>}
      <form onSubmit={submit} className="space-y-4">
        <input required name="name" value={form.name} onChange={change} placeholder="Full name" className="w-full p-3 border rounded" />
        <input required name="email" value={form.email} onChange={change} placeholder="Email" className="w-full p-3 border rounded" />
        <input required name="password" value={form.password} onChange={change} placeholder="Password" type="password" className="w-full p-3 border rounded" />
        <button className="w-full py-3 bg-sky-600 text-white rounded">Sign up</button>
      </form>
    </div>
  )
}
