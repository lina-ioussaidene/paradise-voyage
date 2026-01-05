import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

type RequestRow = {
  id: number;
  nom?: string | null;
  prenom?: string | null;
  email?: string | null;
  // Téléphone: on couvre plusieurs variantes possibles de nom de colonne
   phone?: string | null;
  
  // Service: idem pour variantes
  service?: string | null;
  message?: string | null;
  status?: string | null;
  created_at?: string | null;
  actions: string | null;
};

const AdminPage: React.FC = () => {
  const [requests, setRequests] = useState<RequestRow[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const itemsPerPage = 10;

  // Helpers pour robustesse d’affichage
  const getPhone = (row: RequestRow) =>
    row.phone ?? row.phone ?? row.phone ?? "";
  const getService = (row: RequestRow) =>
    row.service ?? row.service ?? row.service ?? "";
  const getStatus = (row: RequestRow) => row.status ?? "en attente";
  const getDate = (row: RequestRow) =>
    row.created_at ? new Date(row.created_at).toLocaleString() : "";

  useEffect(() => {
    const fetchRequests = async () => {
      setLoading(true);
      setErrorMsg(null);
      // On sélectionne toutes les colonnes pour couvrir les variantes
      const { data, error } = await supabase.from("requests").select("*").order("created_at", { ascending: false });
      if (error) {
        setErrorMsg(error.message);
      } else {
        setRequests((data || []) as RequestRow[]);
      }
      setLoading(false);
    };
    fetchRequests();
  }, []);

  // Compteurs
  const total = requests.length;
  const pending = requests.filter((r) => getStatus(r) === "en attente").length;
  const done = requests.filter((r) => getStatus(r) === "terminé").length;

  // Pagination
  const start = (page - 1) * itemsPerPage;
  const end = page * itemsPerPage;
  const paginatedRequests = requests.slice(start, end);
  const canPrev = page > 1;
  const canNext = end < requests.length;

  // Déconnexion
  const handleLogout = async () => {
    await supabase.auth.signOut();
    // Redirection légère (adapter si vous avez un router)
    window.location.href = "/";
  };

  // Mise à jour du statut
  const updateStatus = async (id: number, newStatus: string) => {
    const { error } = await supabase.from("requests").update({ status: newStatus }).eq("id", id);
    if (error) {
      setErrorMsg(error.message);
      return;
    }
    setRequests((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status: newStatus } : row))
    );
  };

  // Supprimer
  const deleteRequest = async (id: number) => {
    const { error } = await supabase.from("requests").delete().eq("id", id);
    if (error) {
      setErrorMsg(error.message);
      return;
    }
    setRequests((prev) => prev.filter((row) => row.id !== id));
  };

  return (
    <div className="p-6">
      {/* Header + Déconnexion */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Tableau Admin</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
        >
          Déconnexion
        </button>
      </div>

      {/* Messages système */}
      {loading && <div className="mb-4">Chargement des données…</div>}
      {errorMsg && (
        <div className="mb-4 text-red-600">
          Erreur: {errorMsg}
        </div>
      )}

      {/* Compteurs */}
      <div className="flex gap-6 mb-4">
        <span><strong>Total:</strong> {total}</span>
        <span className="text-yellow-600"><strong>En attente:</strong> {pending}</span>
        <span className="text-green-600 font-bold"><strong>Terminées:</strong> {done}</span>
      </div>

      {/* Tableau complet */}
      <div className="w-full overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="border px-4 py-2">Nom</th>
              <th className="border px-4 py-2">Prénom</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Téléphone</th>
              <th className="border px-4 py-2">Service</th>
              <th className="border px-4 py-2">Message</th>
              <th className="border px-4 py-2">Statut</th>
              <th className="border px-4 py-2">Date</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRequests.map((req) => {
              const status = getStatus(req);
              const isDone = status === "terminé";
              return (
                <tr key={req.id}>
                  <td className="border px-4 py-2">{req.nom ?? ""}</td>
                  <td className="border px-4 py-2">{req.prenom ?? ""}</td>
                  <td className="border px-4 py-2">{req.email ?? ""}</td>
                  <td className="border px-4 py-2">{getPhone(req)}</td>
                  <td className="border px-4 py-2">{getService(req)}</td>
                  <td className="border px-4 py-2">{req.message ?? ""}</td>
                  <td className="border px-4 py-2">
                    <select
                      value={status}
                      onChange={(e) => updateStatus(req.id, e.target.value)}
                      className={`border rounded px-2 py-1 ${
                        isDone
                          ? "bg-green-100 text-green-700 font-bold"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      <option value="en attente">En attente</option>
                      <option value="terminé">Terminé</option>
                    </select>
                  </td>
                  <td className="border px-4 py-2">{getDate(req)}</td>
                  <td className="border px-4 py-2">
                    <button
                      onClick={() => deleteRequest(req.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              );
            })}
            {paginatedRequests.length === 0 && !loading && (
              <tr>
                <td className="border px-4 py-3 text-center" colSpan={9}>
                  Aucune demande à afficher.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination en bas */}
      <div className="flex gap-4 mt-4 justify-center">
        <button
          disabled={!canPrev}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Précédent
        </button>
        <span className="px-2 py-1">
          Page {page} / {Math.max(1, Math.ceil(requests.length / itemsPerPage))}
        </span>
        <button
          disabled={!canNext}
          onClick={() => setPage((p) => p + 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Suivant
        </button>
      </div>
    </div>
  );
};

export default AdminPage;
