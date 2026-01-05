import React, { useState, ChangeEvent, FormEvent } from 'react';
import { supabase } from '../lib/supabaseClient';

type FormData = {
  nom: string;
  prenom: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

export default function RequestForm() {
  const [formData, setFormData] = useState<FormData>({
    nom: '',
    prenom: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from('requests').insert([formData]);

    if (error) {
      alert("❌ Erreur lors de l'envoi");
      console.error(error);
    } else {
      setSubmitted(true);
      setFormData({ nom: '', prenom: '', email: '', phone: '', service: '', message: '' });
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
      <h2 className="text-xl font-bold">Demande de devis — Paradise Voyage</h2>
      <input name="nom" value={formData.nom} onChange={handleChange} placeholder="Nom" className="border p-2 w-full" />
      <input name="prenom" value={formData.prenom} onChange={handleChange} placeholder="Prénom" className="border p-2 w-full" />
      <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="border p-2 w-full" />
      <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Téléphone" className="border p-2 w-full" />
      <input name="service" value={formData.service} onChange={handleChange} placeholder="Service souhaité" className="border p-2 w-full" />
      <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message" className="border p-2 w-full" rows={4} />
      <button type="submit" disabled={loading} className="bg-black text-white px-4 py-2 rounded">
        {loading ? 'Envoi...' : 'Envoyer'}
      </button>
      {submitted && <p className="text-green-600">✅ Demande envoyée avec succès</p>}
    </form>
  );
}
