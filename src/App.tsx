import { useEffect, useState } from 'react';
import { supabase } from './lib/supabaseClient';
import type { Session } from '@supabase/supabase-js';

import RequestForm from './components/RequestForm';
import Login from './pages/Login';
import AdminPage from './pages/AdminPage';

type View = 'public' | 'admin';

export default function App() {
  const [view, setView] = useState<View>('public');
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      const { data } = await supabase.auth.getSession();
      if (mounted) setSession(data.session ?? null);
    };
    init();

    const { data: authSub } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => {
      mounted = false;
      authSub.subscription.unsubscribe();
    };
  }, []);

  return (
    <div className="min-h-screen">
      {/* Barre de navigation */}
      <nav className="flex items-center justify-between p-4 border-b bg-yellow-200">
        <h1 className="text-lg font-bold">Paradise Voyage</h1>
        <div className="flex gap-2">
          <button
            className={`px-3 py-1 rounded ${view === 'public' ? 'bg-black text-white' : 'bg-gray-200'}`}
            onClick={() => setView('public')}
          >
            Accueil
          </button>
          {/*<button
            className={`px-3 py-1 rounded ${view === 'admin' ? 'bg-black text-white' : 'bg-gray-200'}`}
            onClick={() => setView('admin')}
          >
            Admin
          </button>*/}
        </div>
      </nav>

      {/* Contenu principal */}
      <main className="p-6">
        {view === 'public' && (
          <div className="max-w-2xl mx-auto">
            <RequestForm />
          </div>
        )}

        {view === 'admin' && (session ? <AdminPage /> : <Login onLogin={() => setView('admin')} />
         /*<div className="max-w-5xl mx-auto">
            {session ? (
              <AdminPage />
            ) : (
              <Login onLogin={() => setView('admin')} />
            )}
          </div>*/
        )}
      </main>
    </div>
  );
}
