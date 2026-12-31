import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "./lib/supabase";

type StoreRow = { id: string; name: string; business_type: string; created_at: string };
type StoreForm = { name: string; businessType: "restaurant" | "cafe" | "both"; branch: string; email: string; address: string; phone: string };
const empty: StoreForm = { name: "", businessType: "both", branch: "", email: "", address: "", phone: "" };

export function PlatformAdmin() {
  const [stores, setStores] = useState<StoreRow[]>([]);
  const [form, setForm] = useState<StoreForm>(empty);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("stores")
      .select("id,name,business_type,created_at")
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else setStores(data || []);
    setLoading(false);
  };

  useEffect(() => { void load(); }, []);

  const update = (key: keyof StoreForm, value: string) => setForm(current => ({ ...current, [key]: value } as StoreForm));

  const createStore = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true); setError(""); setNotice("");
    try {
      const { data, error } = await supabase.rpc("platform_create_store_for_existing_user", {
        p_store_name: form.name.trim(),
        p_business_type: form.businessType,
        p_branch_name: form.branch.trim(),
        p_admin_email: form.email.trim().toLowerCase(),
        p_address: form.address.trim() || null,
        p_phone: form.phone.trim() || null
      });
      if (error) throw error;
      const result = Array.isArray(data) ? data[0] : data;
      setNotice(result?.membership_status === "active"
        ? "Organisation créée et propriétaire associé. Le compte existe et son e-mail est confirmé."
        : "Organisation créée. Le propriétaire est associé en attente de confirmation de son e-mail.");
      setForm(empty);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Une erreur est survenue.");
    } finally { setBusy(false); }
  };

  return <main className="platform-admin">
    <header className="platform-admin-header">
      <div className="platform-admin-brand"><span className="brand-symbol">S</span><div><b>SmartResto</b><small>PLATFORM CONTROL CENTER</small></div></div>
      <div className="platform-admin-identity"><span className="admin-live-dot" /> SUPER ADMIN · OWNER <button onClick={() => supabase.auth.signOut()}>Déconnexion</button></div>
    </header>
    <section className="platform-admin-content">
      <div className="platform-admin-intro"><div className="overline">SMARTRESTO / PLATFORM</div><h1>Administration de la plateforme</h1><p>Créez les espaces clients et attribuez le rôle propriétaire à leur administrateur.</p></div>
      <div className="platform-admin-stats"><article><span>Organisations</span><b>{stores.length}</b><small>Espaces clients enregistrés</small></article><article><span>Compte plateforme</span><b>OWNER</b><small>Accès super administrateur</small></article><article><span>Région</span><b>EU</b><small>Hébergement Europe</small></article></div>
      <div className="platform-admin-grid">
        <section className="platform-admin-card"><div className="platform-card-heading"><div><div className="overline">NOUVEAU CLIENT</div><h2>Créer une organisation</h2></div><span>＋</span></div>
          <p className="platform-card-help">L'administrateur doit déjà avoir un compte SmartResto. L'invitation e-mail automatique sera ajoutée dans une prochaine étape.</p>
          <form className="platform-admin-form" onSubmit={createStore}>
            <label>Nom de l'organisation<input required minLength={2} maxLength={120} value={form.name} onChange={e => update("name", e.target.value)} placeholder="Ex. Groupe El Bahia" /></label>
            <label>Type d'activité<select value={form.businessType} onChange={e => update("businessType", e.target.value)}><option value="both">Restaurant & Café</option><option value="restaurant">Restaurant</option><option value="cafe">Cafétéria / Café</option></select></label>
            <label>Premier établissement<input required minLength={2} maxLength={120} value={form.branch} onChange={e => update("branch", e.target.value)} placeholder="Nom du restaurant ou café" /></label>
            <label>E-mail du propriétaire<input required type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="admin@restaurant.dz" /></label>
            <div className="platform-admin-two"><label>Adresse (facultatif)<input value={form.address} onChange={e => update("address", e.target.value)} placeholder="Adresse" /></label><label>Téléphone (facultatif)<input value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="+213" /></label></div>
            {error && <div className="form-error">{error}</div>}{notice && <div className="form-notice">{notice}</div>}
            <button className="solid-button full" disabled={busy}>{busy ? "Création…" : "Créer l'organisation"} <span>↗</span></button>
          </form>
        </section>
        <section className="platform-admin-card"><div className="platform-card-heading"><div><div className="overline">GESTION CLIENTS</div><h2>Organisations récentes</h2></div><button className="platform-refresh" onClick={() => void load()}>↻ Actualiser</button></div>
          {loading ? <p className="platform-empty">Chargement des organisations…</p> : stores.length === 0 ? <p className="platform-empty">Aucune organisation créée pour le moment.</p> : <div className="platform-store-list">{stores.map(store => <article key={store.id}><span className="platform-store-icon">{store.business_type === "cafe" ? "☕" : "▦"}</span><div><b>{store.name}</b><small>{store.business_type === "both" ? "Restaurant & Café" : store.business_type === "cafe" ? "Cafétéria / Café" : "Restaurant"}</small></div><time>{new Date(store.created_at).toLocaleDateString("fr-FR")}</time></article>)}</div>}
        </section>
      </div>
      <footer className="platform-admin-footer">SMARTRESTO © 2026 · Console propriétaire sécurisée</footer>
    </section>
  </main>;
}
