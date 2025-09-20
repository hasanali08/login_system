// frontend/src/pages/ResetPassword.jsx
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { reset } from '../api';

export default function ResetPassword(){
  const { token } = useParams();
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setMsg(''); setErr('');
    try {
      await reset(token, password);
      setMsg('Password updated. Redirecting to login...');
      setTimeout(()=> nav('/login'), 1500);
    } catch (e) {
      setErr(e.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4">Reset password</h2>
      {msg && <div className="text-green-600 mb-3">{msg}</div>}
      {err && <div className="text-red-600 mb-3">{err}</div>}
      <form onSubmit={submit}>
        <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="New password" type="password" className="w-full p-3 border rounded mb-3" />
        <button className="w-full py-3 bg-sky-600 text-white rounded">Set new password</button>
      </form>
    </div>
  );
}
