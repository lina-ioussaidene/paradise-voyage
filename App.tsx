import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import Login from './src/pages/Login';
import AdminPage from './src/pages/AdminPage';
import { supabase } from './src/lib/supabaseClient';
import type { Session } from '@supabase/supabase-js';

type View = 'public' | 'admin';

const App: React.FC = () => {
  const [view, setView] = useState<View>('public');
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getSession();
      setSession(data.session ?? null);
    };
    init();

    const { data: authSub } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => {
      authSub.subscription.unsubscribe();
    };
  }, []);

  if (view === 'admin') {
    // 👉 Vue admin isolée : pas de Header ni Footer
    return (
      <main className="flex-grow">
        {session ? (
          <AdminPage />
        ) : (
          <Login onLogin={() => setView('admin')} />
        )}
      </main>
    );
  }

  // 👉 Vue publique avec navigation + footer
  return (
    <div className="flex flex-col min-h-screen">
      <Header onAdminClick={() => setView("admin")} />
      <main className="flex-grow">
        <Hero />
        <Services />
        <WhyUs />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;
