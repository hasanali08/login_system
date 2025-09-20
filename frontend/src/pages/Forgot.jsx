// frontend/src/pages/Forgot.jsx
import React, { useState } from 'react';
import { forgot } from '../api';

export default function Forgot(){
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setMsg(''); setErr('');
    try {
      const res = await forgot(email);
      setMsg(res.data.message || 'Reset link sent');
    } catch (e) {
      setErr(e.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4">Forgot Password</h2>
      {msg && <div className="text-green-600 mb-3">{msg}</div>}
      {err && <div className="text-red-600 mb-3">{err}</div>}
      <form onSubmit={submit}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your account email" className="w-full p-3 border rounded mb-3" />
        <button className="w-full py-3 bg-sky-600 text-white rounded">Send reset link</button>
      </form>
    </div>
  );
}
