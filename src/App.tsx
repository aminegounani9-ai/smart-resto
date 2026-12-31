import { useMemo, useState } from "react";
import { AuthGate } from "./AuthGate";

type Lang = "fr" | "ar" | "en";
type Page = "overview" | "network" | "pos" | "orders" | "reservations" | "menu" | "products" | "inventory" | "purchases" | "suppliers" | "finance" | "reports" | "team" | "settings";
const copy = {
  fr: {
    workspace:"ESPACE DE TRAVAIL", overview:"Vue d'ensemble", network:"Réseau multi-sites", operations:"OPÉRATIONS", sales:"Point de vente", orders:"Commandes", reservations:"Réservations", catalog:"CATALOGUE", menu:"Menu digital", products:"Produits", inventory:"Stocks & inventaire", purchases:"Achats", suppliers:"Fournisseurs", management:"GESTION", finance:"Finances", reports:"Rapports", team:"Équipe", settings:"Paramètres", search:"Rechercher…", today:"Aujourd'hui", welcome:"Bonjour et bienvenue", subtitle:"Voici votre espace de pilotage. Configurez votre établissement pour commencer.", setup:"Configurez votre établissement", setupText:"Quelques informations suffisent pour mettre en place votre espace de travail, vos équipes et vos opérations.", start:"Commencer la configuration", quick:"Accès rapide", activity:"Activité récente", noActivity:"Votre activité apparaîtra ici dès vos premières opérations.", noData:"Aucune donnée pour le moment", emptyText:"Les informations de ce module apparaîtront ici après la configuration de votre établissement.", configure:"Configurer le module", noVenue:"Aucun établissement configuré", noVenueText:"Créez votre établissement pour activer les outils SmartResto.", status:"Configuration requise", allModules:"Tous les modules", online:"Espace de travail", help:"Centre d'aide", profile:"Mon compte", modules:"Modules", new:"Nouveau", filters:"Filtres", export:"Exporter", period:"Période", revenue:"Chiffre d'affaires", tickets:"Tickets", average:"Panier moyen", tables:"Tables occupées", connected:"Prêt à configurer", footer:"La gestion de votre établissement, en toute simplicité.", brand:"La plateforme de gestion des restaurants & cafés", launch:"Votre activité, mieux organisée.", launchText:"Ventes, cuisine, stocks, équipe et finances : tout votre établissement dans un seul espace.", feature1:"Ventes & caisse", feature2:"Cuisine & commandes", feature3:"Stocks & achats", feature4:"Équipe & finances", language:"Langue", appearance:"Apparence", security:"Sécurité", account:"Compte & établissement", coming:"Préparation de votre espace", comingText:"Ce module est prêt à être relié à vos données. Configurez d'abord votre établissement pour l'utiliser.", open:"Ouvrir le module"
  },
  ar: {
    workspace:"مساحة العمل", overview:"نظرة عامة", network:"إدارة الفروع والمؤسسات", operations:"العمليات", sales:"نقطة البيع", orders:"الطلبات", reservations:"الحجوزات", catalog:"الكتالوج", menu:"القائمة الرقمية", products:"المنتجات", inventory:"المخزون والجرد", purchases:"المشتريات", suppliers:"الموردون", management:"الإدارة", finance:"المالية", reports:"التقارير", team:"الفريق", settings:"الإعدادات", search:"بحث…", today:"اليوم", welcome:"مرحباً بك", subtitle:"هذه مساحة تسيير مؤسستك. ابدأ بإعداد مطعمك أو مقهاك.", setup:"إعداد مؤسستك", setupText:"أدخل بعض المعلومات لإعداد مساحة العمل والفريق والعمليات.", start:"ابدأ الإعداد", quick:"وصول سريع", activity:"النشاط الأخير", noActivity:"سيظهر نشاطك هنا بعد أولى العمليات.", noData:"لا توجد بيانات حالياً", emptyText:"ستظهر معلومات هذا القسم بعد إعداد مؤسستك.", configure:"إعداد القسم", noVenue:"لم يتم إعداد أي مؤسسة", noVenueText:"أنشئ مؤسستك لتفعيل أدوات SmartResto.", status:"يتطلب الإعداد", allModules:"كل الوحدات", new:"جديد", filters:"تصفية", export:"تصدير", period:"الفترة", revenue:"رقم الأعمال", tickets:"الفواتير", average:"متوسط الفاتورة", tables:"الطاولات المشغولة", connected:"جاهز للإعداد", footer:"تسيير مؤسستك بكل سهولة.", brand:"منصة تسيير المطاعم والمقاهي", launch:"نشاطك، بتنظيم أفضل.", launchText:"المبيعات والمطبخ والمخزون والفريق والمالية في مساحة واحدة.", feature1:"المبيعات والصندوق", feature2:"المطبخ والطلبات", feature3:"المخزون والمشتريات", feature4:"الفريق والمالية", online:"مساحة العمل", language:"اللغة", appearance:"المظهر", security:"الأمان", account:"الحساب والمؤسسة", coming:"مساحة العمل قيد التحضير", comingText:"هذا القسم جاهز للربط ببياناتك. قم بإعداد مؤسستك أولاً.", open:"فتح القسم"
  },
  en: {
    workspace:"WORKSPACE", overview:"Overview", network:"Multi-site network", operations:"OPERATIONS", sales:"Point of sale", orders:"Orders", reservations:"Reservations", catalog:"CATALOG", menu:"Digital menu", products:"Products", inventory:"Inventory", purchases:"Purchases", suppliers:"Suppliers", management:"MANAGEMENT", finance:"Finance", reports:"Reports", team:"Team", settings:"Settings", search:"Search…", today:"Today", welcome:"Welcome back", subtitle:"Your operations workspace. Set up your venue to get started.", setup:"Set up your venue", setupText:"A few details are all it takes to configure your workspace, team and operations.", start:"Start setup", quick:"Quick access", activity:"Recent activity", noActivity:"Your activity will appear here after your first operations.", noData:"Nothing here yet", emptyText:"Information from this module will appear here once your venue is configured.", configure:"Configure module", noVenue:"No venue configured", noVenueText:"Create your venue to activate SmartResto tools.", status:"Setup required", allModules:"All modules", new:"New", filters:"Filters", export:"Export", period:"Period", revenue:"Revenue", tickets:"Tickets", average:"Average order", tables:"Occupied tables", connected:"Ready to configure", footer:"Your venue, running smoothly.", brand:"The restaurant & café management platform", launch:"Your business, better organized.", launchText:"Sales, kitchen, inventory, team and finance — all in one workspace.", feature1:"Sales & checkout", feature2:"Kitchen & orders", feature3:"Inventory & purchasing", feature4:"Team & finance", online:"Workspace", language:"Language", appearance:"Appearance", security:"Security", account:"Account & venue", coming:"Your workspace is being prepared", comingText:"This module is ready to connect to your data. Set up your venue first.", open:"Open module"
  }
} as const;

const navGroups = [
  {label:"operations", items:[["overview","overview","⌂"],["pos","sales","▣"],["orders","orders","≋"],["reservations","reservations","▦"]]},
  {label:"catalog", items:[["menu","menu","▤"],["products","products","◇"],["inventory","inventory","▥"],["purchases","purchases","⇅"],["suppliers","suppliers","♧"]]},
  {label:"management", items:[["network","network","⌘"],["finance","finance","◫"],["reports","reports","▥"],["team","team","♙"],["settings","settings","⚙"]]}
] as const;
const pageMeta: Record<Page,{eyebrow:string;description:string;icon:string}> = {
  overview:{eyebrow:"SMARTRESTO / WORKSPACE",description:"Votre activité en un seul regard.",icon:"⌂"},
  network:{eyebrow:"ORGANISATION / MULTI-SITES",description:"Pilotez plusieurs restaurants, cafés et succursales depuis un seul compte.",icon:"⌘"},
  pos:{eyebrow:"VENTES / CAISSE",description:"Encaissez rapidement et gardez le contrôle de vos ventes.",icon:"▣"},
  orders:{eyebrow:"OPÉRATIONS / COMMANDES",description:"Suivez les commandes de la salle, à emporter et en livraison.",icon:"≋"},
  reservations:{eyebrow:"OPÉRATIONS / RÉSERVATIONS",description:"Organisez les réservations et le plan de salle.",icon:"▦"},
  menu:{eyebrow:"CATALOGUE / MENU DIGITAL",description:"Publiez votre carte et partagez-la avec un QR code.",icon:"▤"},
  products:{eyebrow:"CATALOGUE / PRODUITS",description:"Centralisez vos articles, recettes et catégories.",icon:"◇"},
  inventory:{eyebrow:"CATALOGUE / STOCKS",description:"Suivez les quantités, mouvements et alertes de stock.",icon:"▥"},
  purchases:{eyebrow:"APPROVISIONNEMENT / ACHATS",description:"Préparez et suivez vos commandes fournisseurs.",icon:"⇅"},
  suppliers:{eyebrow:"APPROVISIONNEMENT / FOURNISSEURS",description:"Centralisez les contacts et conditions fournisseurs.",icon:"♧"},
  finance:{eyebrow:"PILOTAGE / FINANCES",description:"Suivez les encaissements, dépenses et performances.",icon:"◫"},
  reports:{eyebrow:"PILOTAGE / RAPPORTS",description:"Analysez les performances de votre établissement.",icon:"▥"},
  team:{eyebrow:"ÉQUIPE / ACCÈS",description:"Gérez les collaborateurs, rôles et accès.",icon:"♙"},
  settings:{eyebrow:"ESPACE / PARAMÈTRES",description:"Personnalisez votre établissement et votre espace de travail.",icon:"⚙"}
};
const moduleFeatures: Record<Exclude<Page,"overview">,string[]> = {
  network:["Organisation multi-établissements","Branches & points de vente","Accès et rôles par succursale"],
  pos:["Caisse tactile","Paiements & clôture","Tickets & remboursements"],
  orders:["Commandes sur place","À emporter & livraison","Suivi des statuts"],
  reservations:["Calendrier des réservations","Plan de salle","Gestion des clients"],
  menu:["Catégories & articles","QR code partageable","Disponibilité des produits"],
  products:["Fiches produits","Catégories & variantes","Prix de vente"],
  inventory:["Niveaux de stock","Mouvements & ajustements","Seuils d'alerte"],
  purchases:["Bons de commande","Réceptions","Historique des achats"],
  suppliers:["Fiches fournisseurs","Coordonnées & contacts","Historique des achats"],
  finance:["Recettes & dépenses","Modes de paiement","Clôtures de caisse"],
  reports:["Ventes par période","Produits populaires","Exports & synthèses"],
  team:["Invitations collaborateurs","Rôles & permissions","Accès par établissement"],
  settings:["Informations établissement","Branches & horaires","Préférences & sécurité"]
};

function Workspace() {
  const [lang,setLang] = useState<Lang>("fr");
  const [page,setPage] = useState<Page>("overview");
  const [search,setSearch] = useState("");
  const [showSetup,setShowSetup] = useState(false);
  const t = copy[lang] as typeof copy.fr;
  const rtl = lang === "ar";
  const activeLabel = useMemo(()=> {
    for (const group of navGroups) for (const item of group.items) if (item[0]===page) return t[item[1] as keyof typeof t];
    return t.overview;
  },[page,t]);
  const go = (target:Page) => {setPage(target);setShowSetup(false);};
  const quickLabels: Record<string, keyof typeof copy.fr> = {pos:"sales",orders:"orders",inventory:"inventory",finance:"finance"};
  return <main className="app-shell" dir={rtl?"rtl":"ltr"}>
    <aside className="sidebar">
      <button className="brand" onClick={()=>go("overview")} aria-label="SmartResto home"><span className="brand-symbol">S</span><span className="brand-name">smart<span>resto</span><small>BUSINESS SUITE</small></span></button>
      <div className="workspace-pill"><span className="workspace-avatar">SR</span><span><b>{lang==="ar"?"مساحة المؤسسة":lang==="en"?"Organization workspace":"Espace organisation"}</b><small>{lang==="ar"?"متعدد الفروع":lang==="en"?"Multi-venue management":"Gestion multi-sites"}</small></span><span className="chevron">⌄</span></div>
      <div className="nav-scroll">{navGroups.map(group=><div className="nav-group" key={group.label}><div className="nav-caption">{t[group.label as keyof typeof t]}</div>{group.items.map(([key,label,icon])=><button key={key} className={"nav-item "+(page===key?"active":"")} onClick={()=>go(key as Page)}><span className="nav-icon">{icon}</span><span>{t[label as keyof typeof t]}</span>{key==="orders"&&<i className="nav-dot"/>}</button>)}</div>)}</div>
      <div className="sidebar-bottom"><div className="help-card"><span className="help-icon">✳</span><b>{t.help}</b><small>SmartResto support</small><span className="help-arrow">↗</span></div><div className="sidebar-user"><span className="user-avatar">A</span><span><b>Admin</b><small>{t.profile}</small></span><span className="more">···</span></div></div>
    </aside>
    <section className="main-panel">
      <header className="topbar"><div className="mobile-brand"><span className="brand-symbol">S</span><b>smartresto</b></div><div className="crumbs"><span>SmartResto</span><i>/</i><b>{activeLabel}</b></div><div className="topbar-actions"><label className="search-box"><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.search}/><kbd>⌘ K</kbd></label><button className="icon-button" aria-label="Notifications">♧<i/></button><div className="top-divider"/><div className="lang-select">{(["fr","ar","en"] as Lang[]).map(x=><button key={x} onClick={()=>setLang(x)} className={lang===x?"chosen":""}>{x.toUpperCase()}</button>)}</div><button className="profile-button"><span className="user-avatar">A</span><span>Admin</span><b>⌄</b></button></div></header>
      <div className="page-content">
        {page==="overview" ? <><div className="welcome-row"><div><div className="overline">{pageMeta.overview.eyebrow}</div><h1>{t.welcome} <span>✳</span></h1><p>{t.subtitle}</p></div><div className="date-control"><span>▦</span>{t.today}<b>⌄</b></div></div>
          <section className="hero-card"><div className="hero-copy"><div className="hero-kicker"><span/> SMARTRESTO WORKSPACE</div><h2>{t.launch}</h2><p>{t.launchText}</p><button className="hero-button" onClick={()=>setShowSetup(true)}>{t.start}<span>↗</span></button><div className="hero-footnote"><span>✓</span> {t.noVenue}</div></div><div className="hero-art" aria-hidden="true"><div className="art-ring ring-a"/><div className="art-ring ring-b"/><div className="art-ring ring-c"/><div className="art-tile tile-back">✦</div><div className="art-tile tile-front">S</div><div className="art-spark spark-a">✳</div><div className="art-spark spark-b">✧</div></div><div className="hero-index">01 / 04</div></section>
          <div className="section-title"><div><div className="overline">{t.workspace}</div><h2>{t.quick}</h2></div><button className="text-action" onClick={()=>go("settings")}>{t.allModules}<span>↗</span></button></div>
          <div className="quick-grid">{(["pos","orders","inventory","finance"] as Page[]).map((key,i)=><button className="quick-card" key={key} onClick={()=>go(key)}><span className={"quick-icon q"+i}>{pageMeta[key].icon}</span><span className="quick-copy"><b>{t[quickLabels[key]]}</b><small>{[t.feature1,t.feature2,t.feature3,t.feature4][i]}</small></span><span className="quick-arrow">↗</span></button>)}</div>
          <div className="lower-grid"><section className="panel-card activity-card"><div className="panel-heading"><div><h3>{t.activity}</h3><p>{t.today}</p></div><button className="more-button">···</button></div><div className="empty-activity"><div className="empty-icon">⌁</div><b>{t.noActivity}</b><span>{t.noData}</span></div></section><section className="panel-card status-card"><div className="panel-heading"><div><h3>{t.status}</h3><p>SmartResto setup</p></div><span className="status-mark">!</span></div><div className="status-line"><span className="status-bullet"/> {t.noVenue}</div><p className="status-description">{t.noVenueText}</p><button className="outline-button" onClick={()=>setShowSetup(true)}>{t.configure}<span>↗</span></button></section></div>
        </> : <><div className="module-heading"><div><div className="overline">{pageMeta[page].eyebrow}</div><h1><span className="heading-icon">{pageMeta[page].icon}</span>{activeLabel}</h1><p>{pageMeta[page].description}</p></div><div className="module-actions"><button className="outline-button">{t.filters}<span>⌄</span></button><button className="solid-button" onClick={()=>setShowSetup(true)}>＋ {t.new}</button></div></div>
          <div className="module-banner"><div className="banner-symbol">{pageMeta[page].icon}</div><div><b>{t.coming}</b><p>{t.comingText}</p></div><span className="banner-state">{t.status}</span></div>
          <div className="section-title module-section-title"><div><div className="overline">{t.workspace}</div><h2>{activeLabel}</h2></div><button className="text-action" onClick={()=>go("overview")}>← {t.overview}</button></div>
          <div className="feature-grid">{moduleFeatures[page].map((feature,i)=><div className="feature-card" key={feature}><span className="feature-check">{String(i+1).padStart(2,"0")}</span><b>{feature}</b><span className="feature-arrow">↗</span></div>)}</div>
          <div className="empty-module"><div className="empty-illustration"><span>{pageMeta[page].icon}</span><i/><i/></div><h3>{t.noData}</h3><p>{t.emptyText}</p><button className="solid-button" onClick={()=>setShowSetup(true)}>{t.configure}<span>↗</span></button></div>
        </>}
        <footer className="app-footer"><span>{t.footer}</span><span>SMARTRESTO © 2026 <i/> v0.2</span></footer>
      </div>
    </section>
    {showSetup&&<div className="modal-backdrop" role="presentation" onClick={()=>setShowSetup(false)}><section className="setup-modal" role="dialog" aria-modal="true" aria-labelledby="setup-title" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowSetup(false)} aria-label="Close">×</button><div className="modal-mark">S</div><div className="overline">SMARTRESTO / ONBOARDING</div><h2 id="setup-title">{t.setup}</h2><p>{t.setupText}</p><div className="setup-steps"><span className="step-active">01 <b>{t.account}</b></span><span>02 <b>{t.team}</b></span><span>03 <b>{t.open}</b></span></div><div className="modal-note">La création de l'établissement sera activée après la connexion sécurisée à votre compte Supabase. Aucun enregistrement fictif ne sera créé.</div><button className="solid-button full" onClick={()=>{setShowSetup(false);go("settings")}}>{t.open} <span>↗</span></button></section></div>}
  </main>;
}
export default function App(){ return <AuthGate><Workspace /></AuthGate>; }
