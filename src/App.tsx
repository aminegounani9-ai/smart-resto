import { useState } from "react";

type Lang = "fr" | "ar" | "en";
const translations = {
  fr: { eyebrow:"ESPACE DE GESTION", title:"Pilotez votre établissement, simplement.", subtitle:"Le tableau de bord de votre restaurant et café, au même endroit.", overview:"Vue d'ensemble", today:"Aujourd'hui", setup:"Votre espace est prêt à être configuré", setupText:"Connectez votre compte et créez votre premier établissement pour commencer. Aucune donnée de démonstration n'est affichée.", create:"Configurer mon établissement", modules:"Votre espace de travail", pos:"Point de vente", posText:"Ventes et encaissements", menu:"Menu digital", menuText:"Carte et QR code", stock:"Stocks", stockText:"Produits et inventaire", team:"Équipe", teamText:"Accès et rôles", finance:"Finances", financeText:"Suivi des recettes", kitchen:"Cuisine", kitchenText:"Suivi des commandes", pending:"À configurer", footer:"Une plateforme pour les restaurants et les cafés." },
  ar: { eyebrow:"مساحة التسيير", title:"سيّر مطعمك بكل سهولة.", subtitle:"لوحة تحكم المطعم والمقهى في مكان واحد.", overview:"نظرة عامة", today:"اليوم", setup:"مساحتك جاهزة للإعداد", setupText:"اربط حسابك وأنشئ مؤسستك الأولى للانطلاق. لا نعرض أي بيانات تجريبية.", create:"إعداد المؤسسة", modules:"مساحة العمل", pos:"نقطة البيع", posText:"المبيعات والتحصيل", menu:"القائمة الرقمية", menuText:"القائمة ورمز QR", stock:"المخزون", stockText:"المنتجات والجرد", team:"الفريق", teamText:"الصلاحيات والأدوار", finance:"المالية", financeText:"متابعة المداخيل", kitchen:"المطبخ", kitchenText:"متابعة الطلبات", pending:"بانتظار الإعداد", footer:"منصة للمطاعم والمقاهي." },
  en: { eyebrow:"MANAGEMENT SPACE", title:"Run your venue, simply.", subtitle:"Your restaurant and café operations in one place.", overview:"Overview", today:"Today", setup:"Your workspace is ready to set up", setupText:"Connect your account and create your first venue to get started. No demo data is displayed.", create:"Set up my venue", modules:"Your workspace", pos:"Point of sale", posText:"Sales and payments", menu:"Digital menu", menuText:"Menu and QR code", stock:"Inventory", stockText:"Products and stock", team:"Team", teamText:"Access and roles", finance:"Finance", financeText:"Revenue tracking", kitchen:"Kitchen", kitchenText:"Order tracking", pending:"Needs setup", footer:"One platform for restaurants and cafés." }
} as const;
const modules = [
  {key:"pos",icon:"▣"},{key:"menu",icon:"⌗"},{key:"stock",icon:"▤"},
  {key:"team",icon:"♙"},{key:"finance",icon:"◫"},{key:"kitchen",icon:"♨"}
] as const;

export default function App() {
  const [lang,setLang] = useState<Lang>("fr");
  const t = translations[lang];
  return <main className="shell" dir={lang === "ar" ? "rtl" : "ltr"}>
    <aside className="sidebar">
      <a className="brand" href="/"><span className="brand-mark">S</span><span>smart<span className="brand-light">resto</span></span></a>
      <div className="side-label">{t.eyebrow}</div>
      <a className="nav-link active" href="#overview"><span>⌂</span>{t.overview}</a>
      <div className="sidebar-bottom"><i/>SmartResto <small>· v0.1</small></div>
    </aside>
    <section className="main-area">
      <header className="topbar"><div className="breadcrumb">SmartResto <span>/</span> {t.overview}</div>
        <div className="top-actions"><div className="language-switch">{(["fr","ar","en"] as const).map(x=><button key={x} className={lang===x?"language selected":"language"} onClick={()=>setLang(x)} aria-pressed={lang===x}>{x.toUpperCase()}</button>)}</div><div className="avatar">A</div></div>
      </header>
      <div className="content" id="overview">
        <div className="page-heading"><div><div className="eyebrow">{t.eyebrow}</div><h1>{t.title}</h1><p>{t.subtitle}</p></div><div className="date-chip">▦ &nbsp;{t.today}</div></div>
        <section className="setup-card"><div className="setup-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="visual-center">S</div><b>✳</b></div>
          <div className="setup-copy"><div className="setup-tag"><i/> {t.pending}</div><h2>{t.setup}</h2><p>{t.setupText}</p><button className="primary-button" onClick={()=>window.location.hash="setup"}>{t.create} <span>↗</span></button></div><div className="card-index">01</div>
        </section>
        <div className="section-heading"><div><div className="eyebrow">SMARTRESTO</div><h2>{t.modules}</h2></div><span className="module-count">06</span></div>
        <section className="module-grid">{modules.map((m,i)=><article className="module-card" key={m.key}><div className="module-top"><span className="module-icon">{m.icon}</span><span className="module-arrow">↗</span></div><div><h3>{t[m.key]}</h3><p>{t[(m.key+"Text") as keyof typeof t]}</p></div><div className="module-footer"><i/>{t.pending}<span className="module-number">0{i+1}</span></div></article>)}</section>
        <footer>{t.footer}<span>SMARTRESTO © 2026</span></footer>
      </div>
    </section>
  </main>;
}
