import React, { useState, FormEvent } from 'react';
import { supabase } from '../lib/supabaseClient';

type LoginProps = {
  onLogin: () => void;
};

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert("❌ Connexion échouée : " + error.message);
    } else {
      // ✅ Supabase crée la session automatiquement
      // App.tsx détecte la session via onAuthStateChange
      onLogin();
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <form 
        onSubmit={handleLogin} 
        className="space-y-4 max-w-sm w-full p-6 border rounded-lg shadow-md bg-white"
      >
        <h2 className="text-2xl font-bold text-center">Connexion Admin</h2>

        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Email"
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Mot de passe"
          className="border p-2 w-full rounded"
          required
        />

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors"
        >
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </div>
  );
}
