"use client";
// Site-chrome translations (header, search, footer). Page bodies stay in English.
import { useEffect, useState } from "react";

export const LANGS = [
  ["en", "English", "EN"],
  ["es", "Español", "ES"],
  ["fr", "Français", "FR"],
  ["de", "Deutsch", "DE"],
  ["pt", "Português", "PT"],
  ["it", "Italiano", "IT"],
  ["zh", "简体中文", "ZH"],
  ["tr", "Türkçe", "TR"],
];

const T = {
  en: {
    features: "Features", docs: "Docs", roadmap: "Roadmap", about: "About", download: "Download",
    search: "Search", searchPlaceholder: "Search the site and docs", noResults: "No results for", searchLoading: "Loading search…",
    searchError: "Search is unavailable here. It is built when the site is built.", toNavigate: "to navigate", toOpen: "to open", toClose: "to close",
    language: "Language", light: "Light theme", dark: "Dark theme", github: "career-ops desk on GitHub",
    openMenu: "Open menu", closeMenu: "Close menu", englishOnly: "Page content is in English.",
    tagline: "A desktop home for career-ops. Click through setup, sign in, and get to work without opening a terminal.",
    product: "Product", project: "Project", changelog: "Roadmap & changelog", quickStart: "Quick start", troubleshooting: "Troubleshooting",
    architecture: "Architecture", source: "Source on GitHub", privacy: "Privacy", backToTop: "Back to top ↑",
  },
  es: {
    features: "Funciones", docs: "Documentación", roadmap: "Hoja de ruta", about: "Acerca de", download: "Descargar",
    search: "Buscar", searchPlaceholder: "Buscar en el sitio y la documentación", noResults: "Sin resultados para", searchLoading: "Cargando búsqueda…",
    searchError: "La búsqueda no está disponible aquí. Se genera al compilar el sitio.", toNavigate: "para moverte", toOpen: "para abrir", toClose: "para cerrar",
    language: "Idioma", light: "Tema claro", dark: "Tema oscuro", github: "career-ops desk en GitHub",
    openMenu: "Abrir menú", closeMenu: "Cerrar menú", englishOnly: "El contenido de las páginas está en inglés.",
    tagline: "Un hogar de escritorio para career-ops. Configura, inicia sesión y ponte a trabajar sin abrir una terminal.",
    product: "Producto", project: "Proyecto", changelog: "Hoja de ruta y cambios", quickStart: "Inicio rápido", troubleshooting: "Solución de problemas",
    architecture: "Arquitectura", source: "Código en GitHub", privacy: "Privacidad", backToTop: "Volver arriba ↑",
  },
  fr: {
    features: "Fonctionnalités", docs: "Docs", roadmap: "Feuille de route", about: "À propos", download: "Télécharger",
    search: "Rechercher", searchPlaceholder: "Rechercher dans le site et la doc", noResults: "Aucun résultat pour", searchLoading: "Chargement de la recherche…",
    searchError: "La recherche n'est pas disponible ici. Elle est générée lors de la compilation du site.", toNavigate: "pour naviguer", toOpen: "pour ouvrir", toClose: "pour fermer",
    language: "Langue", light: "Thème clair", dark: "Thème sombre", github: "career-ops desk sur GitHub",
    openMenu: "Ouvrir le menu", closeMenu: "Fermer le menu", englishOnly: "Le contenu des pages est en anglais.",
    tagline: "Un foyer de bureau pour career-ops. Installez, connectez-vous et travaillez sans ouvrir de terminal.",
    product: "Produit", project: "Projet", changelog: "Feuille de route et nouveautés", quickStart: "Démarrage rapide", troubleshooting: "Dépannage",
    architecture: "Architecture", source: "Code sur GitHub", privacy: "Confidentialité", backToTop: "Haut de page ↑",
  },
  de: {
    features: "Funktionen", docs: "Doku", roadmap: "Roadmap", about: "Über", download: "Download",
    search: "Suchen", searchPlaceholder: "Website und Doku durchsuchen", noResults: "Keine Ergebnisse für", searchLoading: "Suche wird geladen…",
    searchError: "Die Suche ist hier nicht verfügbar. Sie wird beim Build der Website erzeugt.", toNavigate: "zum Navigieren", toOpen: "zum Öffnen", toClose: "zum Schließen",
    language: "Sprache", light: "Helles Design", dark: "Dunkles Design", github: "career-ops desk auf GitHub",
    openMenu: "Menü öffnen", closeMenu: "Menü schließen", englishOnly: "Die Seiteninhalte sind auf Englisch.",
    tagline: "Ein Desktop-Zuhause für career-ops. Einrichten, anmelden und loslegen, ohne ein Terminal zu öffnen.",
    product: "Produkt", project: "Projekt", changelog: "Roadmap & Änderungen", quickStart: "Schnellstart", troubleshooting: "Fehlerbehebung",
    architecture: "Architektur", source: "Quellcode auf GitHub", privacy: "Datenschutz", backToTop: "Nach oben ↑",
  },
  pt: {
    features: "Recursos", docs: "Documentação", roadmap: "Roteiro", about: "Sobre", download: "Baixar",
    search: "Pesquisar", searchPlaceholder: "Pesquisar no site e na documentação", noResults: "Nenhum resultado para", searchLoading: "Carregando pesquisa…",
    searchError: "A pesquisa não está disponível aqui. Ela é gerada ao compilar o site.", toNavigate: "para navegar", toOpen: "para abrir", toClose: "para fechar",
    language: "Idioma", light: "Tema claro", dark: "Tema escuro", github: "career-ops desk no GitHub",
    openMenu: "Abrir menu", closeMenu: "Fechar menu", englishOnly: "O conteúdo das páginas está em inglês.",
    tagline: "Um lar no desktop para o career-ops. Configure, entre e comece a trabalhar sem abrir um terminal.",
    product: "Produto", project: "Projeto", changelog: "Roteiro e novidades", quickStart: "Início rápido", troubleshooting: "Solução de problemas",
    architecture: "Arquitetura", source: "Código no GitHub", privacy: "Privacidade", backToTop: "Voltar ao topo ↑",
  },
  it: {
    features: "Funzionalità", docs: "Documentazione", roadmap: "Roadmap", about: "Info", download: "Scarica",
    search: "Cerca", searchPlaceholder: "Cerca nel sito e nella documentazione", noResults: "Nessun risultato per", searchLoading: "Caricamento ricerca…",
    searchError: "La ricerca non è disponibile qui. Viene generata durante la build del sito.", toNavigate: "per spostarti", toOpen: "per aprire", toClose: "per chiudere",
    language: "Lingua", light: "Tema chiaro", dark: "Tema scuro", github: "career-ops desk su GitHub",
    openMenu: "Apri menu", closeMenu: "Chiudi menu", englishOnly: "Il contenuto delle pagine è in inglese.",
    tagline: "Una casa desktop per career-ops. Configura, accedi e lavora senza aprire un terminale.",
    product: "Prodotto", project: "Progetto", changelog: "Roadmap e novità", quickStart: "Avvio rapido", troubleshooting: "Risoluzione dei problemi",
    architecture: "Architettura", source: "Codice su GitHub", privacy: "Privacy", backToTop: "Torna su ↑",
  },
  zh: {
    features: "功能", docs: "文档", roadmap: "路线图", about: "关于", download: "下载",
    search: "搜索", searchPlaceholder: "搜索网站和文档", noResults: "没有找到结果：", searchLoading: "正在加载搜索…",
    searchError: "此处无法使用搜索。搜索索引在构建网站时生成。", toNavigate: "移动", toOpen: "打开", toClose: "关闭",
    language: "语言", light: "浅色主题", dark: "深色主题", github: "GitHub 上的 career-ops desk",
    openMenu: "打开菜单", closeMenu: "关闭菜单", englishOnly: "页面内容为英文。",
    tagline: "career-ops 的桌面应用。点击完成设置、登录，无需打开终端即可开始工作。",
    product: "产品", project: "项目", changelog: "路线图和更新日志", quickStart: "快速开始", troubleshooting: "故障排除",
    architecture: "架构", source: "GitHub 源代码", privacy: "隐私", backToTop: "返回顶部 ↑",
  },
  tr: {
    features: "Özellikler", docs: "Belgeler", roadmap: "Yol haritası", about: "Hakkında", download: "İndir",
    search: "Ara", searchPlaceholder: "Sitede ve belgelerde ara", noResults: "Sonuç bulunamadı:", searchLoading: "Arama yükleniyor…",
    searchError: "Arama burada kullanılamıyor. Site derlenirken oluşturulur.", toNavigate: "gezinmek için", toOpen: "açmak için", toClose: "kapatmak için",
    language: "Dil", light: "Açık tema", dark: "Koyu tema", github: "GitHub'da career-ops desk",
    openMenu: "Menüyü aç", closeMenu: "Menüyü kapat", englishOnly: "Sayfa içeriği İngilizcedir.",
    tagline: "career-ops için bir masaüstü uygulaması. Kurun, giriş yapın ve terminal açmadan çalışmaya başlayın.",
    product: "Ürün", project: "Proje", changelog: "Yol haritası ve değişiklikler", quickStart: "Hızlı başlangıç", troubleshooting: "Sorun giderme",
    architecture: "Mimari", source: "GitHub'da kaynak kodu", privacy: "Gizlilik", backToTop: "Başa dön ↑",
  },
};

const KEY = "cod-lang";
const EVT = "cod-lang";

export function setLang(code) {
  try { localStorage.setItem(KEY, code); } catch {}
  document.documentElement.lang = code === "zh" ? "zh-Hans" : code;
  dispatchEvent(new CustomEvent(EVT, { detail: code }));
}

// Returns [lang, t]. Renders English on the server and first paint, then switches.
export function useLang() {
  const [lang, set] = useState("en");
  useEffect(() => {
    let saved = "en";
    try { saved = localStorage.getItem(KEY) || "en"; } catch {}
    if (T[saved]) set(saved);
    const on = (e) => set(T[e.detail] ? e.detail : "en");
    addEventListener(EVT, on);
    return () => removeEventListener(EVT, on);
  }, []);
  return [lang, (k) => T[lang][k] ?? T.en[k]];
}
