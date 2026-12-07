(function(){const modules={},cache={}; const vendor={"react":(window.React),"react-dom/client":(window.ReactDOM),"framer-motion":(window.Motion||window.FramerMotion),"lucide-react":(window.LucideReact||window.lucideReact)};
modules["./App"]=function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = App;
const react_1 = __importStar(require("react"));
const lucide_react_1 = require("lucide-react");
const framer_motion_1 = require("framer-motion");
const Visuals_1 = require("./Visuals");
const lang_1 = require("./lang");
const Dashboard_1 = __importDefault(require("./Dashboard"));
const Sections_1 = require("./Sections");
const config_1 = require("./config");
const ids = ['home', 'features', 'how', 'faq', 'support'];
function App() { const [lang, setLang] = (0, react_1.useState)((0, config_1.read)('lang') === 'en' ? 'en' : 'ru'); (0, react_1.useEffect)(() => { document.documentElement.lang = lang; (0, config_1.remember)('lang', lang); document.title = lang === 'ru' ? 'BoosterL — оптимизация Windows 10 и 11' : 'BoosterL — Windows 10 and 11 optimization'; }, [lang]); return react_1.default.createElement(lang_1.Language.Provider, { value: lang },
    react_1.default.createElement(framer_motion_1.MotionConfig, { reducedMotion: "user" },
        react_1.default.createElement(Site, { lang: lang, setLang: setLang }))); }
function Site({ lang, setLang }) {
    const t = (0, lang_1.useText)(), reduce = (0, framer_motion_1.useReducedMotion)();
    const [menu, setMenu] = (0, react_1.useState)(false), [language, setLanguage] = (0, react_1.useState)(false), [active, setActive] = (0, react_1.useState)('home'), [modal, setModal] = (0, react_1.useState)(null), [snow, setSnow] = (0, react_1.useState)(() => (0, config_1.read)('snow') !== null ? (0, config_1.read)('snow') === 'on' : !matchMedia('(prefers-reduced-motion: reduce)').matches);
    const dialog = (0, react_1.useRef)(null), header = (0, react_1.useRef)(null), hero = (0, react_1.useRef)(null);
    const names = [t('Главная', 'Home'), t('Возможности', 'Features'), t('Как это работает', 'How it works'), 'FAQ', t('Поддержка', 'Support')];
    const closeMenus = () => { setMenu(false); setLanguage(false); };
    const download = () => { closeMenus(); setModal('download'); };
    const discord = () => { closeMenus(); if (config_1.discordUrl)
        window.open(config_1.discordUrl, '_blank', 'noopener,noreferrer');
    else
        setModal('discord'); };
    (0, react_1.useEffect)(() => { if (modal) {
        dialog.current?.showModal();
        document.body.style.overflow = 'hidden';
    }
    else {
        dialog.current?.close();
        document.body.style.overflow = '';
    } return () => { document.body.style.overflow = ''; }; }, [modal]);
    (0, react_1.useEffect)(() => { const key = (e) => { if (e.key === 'Escape')
        closeMenus(); }; const outside = (e) => { if (!header.current?.contains(e.target))
        closeMenus(); }; window.addEventListener('keydown', key); window.addEventListener('pointerdown', outside); return () => { window.removeEventListener('keydown', key); window.removeEventListener('pointerdown', outside); }; }, []);
    (0, react_1.useEffect)(() => { let raf = 0; const sections = ids.map(id => document.getElementById(id)).filter(Boolean); const update = () => { raf = 0; const found = sections.filter(s => s.getBoundingClientRect().top < innerHeight * .38).sort((a, b) => a.offsetTop - b.offsetTop).pop(); if (found)
        setActive(found.id); if (!reduce && hero.current && scrollY < 1000)
        hero.current.style.setProperty('--shift', Math.min(scrollY * .12, 72) + 'px'); }; const scroll = () => { if (!raf)
        raf = requestAnimationFrame(update); }; update(); addEventListener('scroll', scroll, { passive: true }); return () => { cancelAnimationFrame(raf); removeEventListener('scroll', scroll); }; }, [reduce]);
    (0, react_1.useEffect)(() => { if (reduce)
        return; const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) {
        e.target.classList.add('entered');
        io.unobserve(e.target);
    } }), { threshold: .04 }); document.querySelectorAll('main .section:not(.features),.community').forEach(el => { el.classList.add('reveal'); io.observe(el); }); return () => { io.disconnect(); document.querySelectorAll('.reveal').forEach(el => el.classList.remove('reveal')); }; }, [reduce]);
    const links = ids.map((id, i) => react_1.default.createElement("a", { href: '#' + id, key: id, onClick: closeMenus, "aria-current": active === id ? 'location' : undefined }, names[i]));
    const dialogs = { download: [t('Загрузка скоро станет доступна', 'Download coming soon'), t('Установщик BoosterL готовится к публикации. Версия, размер файла и дата обновления появятся в разделе загрузки.', 'The BoosterL installer is being prepared. The version, file size and release date will appear in Downloads.')], discord: [t('Приглашение в Discord готовится', 'Discord invitation coming soon'), t('Официальная ссылка появится здесь, когда откроется сообщество BoosterL. А пока ответы о проекте собраны в FAQ.', 'The official invitation will appear here when the BoosterL community opens. Visit the FAQ for answers about the project.')], contact: [t('Контакты BoosterL', 'Contact BoosterL'), config_1.config.SUPPORT_EMAIL || t('Адрес поддержки пока не опубликован. Информацию о загрузке, совместимости и деморежиме можно найти в FAQ.', 'The support address has yet to be published. Find download, compatibility and preview information in the FAQ.')], privacy: [t('Политика конфиденциальности', 'Privacy policy'), t('Сайт хранит выбранный язык и состояние снега в локальном хранилище браузера. Их можно удалить в настройках браузера. Интерактивный макет использует демонстрационные значения CPU и RAM. Он не получает доступ к файлам, параметрам Windows или показателям вашего устройства. При переходе в Discord действуют правила этой платформы.', 'Your language and snow preferences are stored locally in your browser. You can remove them in your browser settings. The preview uses sample CPU and RAM readings and has no access to your files or Windows settings. Discord’s privacy rules apply when you visit Discord.')], terms: [t('Пользовательское соглашение', 'Terms of use'), t('Сайт знакомит с проектом BoosterL. Действия в интерактивной панели изменяют только состояние демонстрации до перезагрузки страницы. Иллюстративные графики не являются результатами тестов. Перед установкой настольного приложения ознакомьтесь с требованиями и условиями его выпуска.', 'This site introduces BoosterL. Preview controls change only the demonstration until the page reloads. Sample charts are illustrative. Review the release requirements and license terms before installing the desktop application.')] };
    return react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement("a", { className: "skip", href: "#content" }, t('К содержимому', 'Skip to content')),
        react_1.default.createElement(Visuals_1.Snow, { enabled: snow }),
        react_1.default.createElement("header", { className: "header", ref: header },
            react_1.default.createElement(Visuals_1.Garland, null),
            react_1.default.createElement("div", { className: "nav-container" },
                react_1.default.createElement("a", { className: "brand-link", href: "#home", "aria-label": "BoosterL", onClick: closeMenus },
                    react_1.default.createElement(Visuals_1.Brand, { hat: true })),
                react_1.default.createElement("nav", { className: "main-nav", "aria-label": t('Основная навигация', 'Main navigation') }, links),
                react_1.default.createElement("div", { className: "header-actions" },
                    react_1.default.createElement("div", { className: "language" },
                        react_1.default.createElement("button", { className: "locale", "aria-expanded": language, "aria-label": t('Выбрать язык', 'Choose language'), onClick: () => { setLanguage(!language); setMenu(false); } },
                            react_1.default.createElement(lucide_react_1.Globe2, null),
                            lang.toUpperCase(),
                            react_1.default.createElement(lucide_react_1.ChevronDown, null)),
                        language && react_1.default.createElement("div", { className: "lang-list" }, ['ru', 'en'].map(l => react_1.default.createElement("button", { key: l, lang: l, onClick: () => { setLang(l); closeMenus(); } },
                            l === 'ru' ? 'Русский' : 'English',
                            l === lang && react_1.default.createElement(lucide_react_1.Check, null))))),
                    react_1.default.createElement("button", { className: "discord-nav", "aria-label": "Discord", title: "Discord", onClick: discord },
                        react_1.default.createElement(Visuals_1.DiscordIcon, null)),
                    react_1.default.createElement("a", { className: "nav-download", href: "#download", onClick: closeMenus },
                        react_1.default.createElement(lucide_react_1.Download, null),
                        t('Скачать', 'Download')),
                    react_1.default.createElement("button", { className: "hamburger", "aria-controls": "mobile-menu", "aria-expanded": menu, "aria-label": t('Меню', 'Menu'), onClick: () => { setMenu(!menu); setLanguage(false); } }, menu ? react_1.default.createElement(lucide_react_1.X, null) : react_1.default.createElement(lucide_react_1.Menu, null)))),
            menu && react_1.default.createElement("nav", { id: "mobile-menu", className: "mobile-nav" },
                links,
                react_1.default.createElement("button", { onClick: discord },
                    react_1.default.createElement(Visuals_1.DiscordIcon, null),
                    " Discord"))),
        react_1.default.createElement("main", { id: "content" },
            react_1.default.createElement("section", { id: "home", ref: hero, className: "hero" },
                react_1.default.createElement("div", { className: "landscape" }),
                react_1.default.createElement("div", { className: "hero-shade" }),
                react_1.default.createElement("div", { className: "hero-grid container" },
                    react_1.default.createElement(framer_motion_1.motion.div, { className: "hero-copy", initial: reduce ? false : { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: .45 } },
                        react_1.default.createElement("div", { className: "season" },
                            react_1.default.createElement(lucide_react_1.Snowflake, null),
                            react_1.default.createElement("span", null, t('Новогоднее обновление BoosterL', 'BoosterL New Year update')),
                            react_1.default.createElement("b", null, "2027")),
                        react_1.default.createElement("h1", null,
                            t('Раскрой весь', 'Unlock the full'),
                            react_1.default.createElement("br", null),
                            t('потенциал', 'potential of'),
                            react_1.default.createElement("br", null),
                            react_1.default.createElement("em", null, t('своего ПК.', 'your PC.'))),
                        react_1.default.createElement("p", { className: "intro" }, t('BoosterL — современный инструмент для оптимизации Windows, повышения стабильности системы и снижения лишней фоновой нагрузки.', 'BoosterL is a modern tool for optimizing Windows, improving system stability and reducing unnecessary background activity.')),
                        react_1.default.createElement("div", { className: "hero-buttons" },
                            react_1.default.createElement(Sections_1.DownloadButton, { action: download }, t('Установить BoosterL', 'Install BoosterL')),
                            react_1.default.createElement("a", { className: "btn secondary", href: "#features" },
                                t('Узнать больше', 'Learn more'),
                                react_1.default.createElement(lucide_react_1.ChevronDown, null))),
                        react_1.default.createElement("div", { className: "hero-specs" },
                            react_1.default.createElement("span", null,
                                react_1.default.createElement(Visuals_1.Windows, null),
                                " Windows 10 / 11"),
                            react_1.default.createElement("i", null),
                            react_1.default.createElement("span", null, "64-bit"),
                            react_1.default.createElement("i", null),
                            react_1.default.createElement("span", { title: t('Версия приложения', 'App version') }, config_1.config.VERSION ? 'v' + config_1.config.VERSION : t('Версия —', 'Version —')),
                            react_1.default.createElement("i", null),
                            react_1.default.createElement("span", { title: t('Размер установщика', 'Installer size') }, config_1.config.FILE_SIZE || t('Размер —', 'Size —')))),
                    react_1.default.createElement(Dashboard_1.default, null)),
                react_1.default.createElement("div", { className: "hero-bottom container" },
                    react_1.default.createElement("a", { className: "scroll-cue", href: "#features" },
                        react_1.default.createElement("span", { className: "mouse-icon" }),
                        t('Листайте ниже', 'Scroll down')),
                    react_1.default.createElement("button", { "aria-pressed": snow, className: "snow-toggle", onClick: () => { setSnow(!snow); (0, config_1.remember)('snow', snow ? 'off' : 'on'); } },
                        react_1.default.createElement(lucide_react_1.Snowflake, null),
                        t('Снег', 'Snow'),
                        react_1.default.createElement("span", { className: 'switch ' + (snow ? 'on' : '') },
                            react_1.default.createElement("i", null))))),
            react_1.default.createElement(Sections_1.Features, null),
            react_1.default.createElement(Sections_1.Performance, null),
            react_1.default.createElement(Sections_1.Steps, null),
            react_1.default.createElement(Sections_1.Release, { download: download }),
            react_1.default.createElement(Sections_1.Support, { discord: discord }),
            react_1.default.createElement(Sections_1.Faq, null)),
        react_1.default.createElement("footer", null,
            react_1.default.createElement("div", { className: "footer-grid container" },
                react_1.default.createElement("div", null,
                    react_1.default.createElement("a", { href: "#home", "aria-label": "BoosterL" },
                        react_1.default.createElement(Visuals_1.Brand, null)),
                    react_1.default.createElement("p", null, t('Оптимизация Windows для вашего ПК.', 'Windows optimization for your PC.'))),
                react_1.default.createElement("div", null,
                    react_1.default.createElement("h3", null, t('Навигация', 'Navigation')),
                    react_1.default.createElement("a", { href: "#features" }, names[1]),
                    react_1.default.createElement("a", { href: "#how" }, names[2]),
                    react_1.default.createElement("a", { href: "#download" }, t('Скачать', 'Download'))),
                react_1.default.createElement("div", null,
                    react_1.default.createElement("h3", null, t('Связь', 'Connect')),
                    react_1.default.createElement("button", { onClick: discord }, "Discord"),
                    react_1.default.createElement("button", { onClick: () => setModal('contact') }, t('Контакты', 'Contacts')),
                    react_1.default.createElement("a", { href: "#faq" }, "FAQ")),
                react_1.default.createElement("div", null,
                    react_1.default.createElement("h3", null, t('Документы', 'Documents')),
                    react_1.default.createElement("button", { onClick: () => setModal('privacy') }, dialogs.privacy[0]),
                    react_1.default.createElement("button", { onClick: () => setModal('terms') }, dialogs.terms[0]))),
            react_1.default.createElement("div", { className: "foot-base container" },
                react_1.default.createElement("span", null, "\u00A9 2026\u20132027 BoosterL."),
                react_1.default.createElement("a", { href: "#home" },
                    react_1.default.createElement(lucide_react_1.ArrowUp, null),
                    t('Наверх', 'Back to top')))),
        react_1.default.createElement("dialog", { ref: dialog, onCancel: () => setModal(null), onClose: () => setModal(null), onClick: e => { if (e.target === dialog.current)
                setModal(null); }, "aria-labelledby": "modal-heading" },
            react_1.default.createElement("div", { className: "dialog-content" },
                react_1.default.createElement("button", { className: "dialog-close", "aria-label": t('Закрыть', 'Close'), onClick: () => setModal(null) },
                    react_1.default.createElement(lucide_react_1.X, null)),
                react_1.default.createElement("span", { className: "dialog-icon" }, modal === 'download' ? react_1.default.createElement(lucide_react_1.Download, null) : modal === 'discord' ? react_1.default.createElement(Visuals_1.DiscordIcon, null) : react_1.default.createElement(lucide_react_1.FileText, null)),
                react_1.default.createElement("h2", { id: "modal-heading" }, modal && dialogs[modal][0]),
                react_1.default.createElement("p", null, modal === 'contact' && config_1.config.SUPPORT_EMAIL ? react_1.default.createElement("a", { href: 'mailto:' + config_1.config.SUPPORT_EMAIL }, config_1.config.SUPPORT_EMAIL) : modal && dialogs[modal][1]),
                (modal === 'discord' || modal === 'contact') && react_1.default.createElement("a", { className: "btn secondary", href: "#faq", onClick: () => setModal(null) }, "FAQ"),
                react_1.default.createElement("button", { className: "btn primary", autoFocus: true, onClick: () => setModal(null) }, t('Понятно', 'Got it')))));
}

};
modules["./config"]=function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.discordUrl = exports.downloadUrl = exports.config = void 0;
exports.publicUrl = publicUrl;
exports.remember = remember;
exports.read = read;
exports.config = window.BOOSTERL_CONFIG;
function publicUrl(raw) {
    if (!raw.trim())
        return null;
    try {
        const url = new URL(raw, location.href);
        return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
    }
    catch {
        return null;
    }
}
exports.downloadUrl = publicUrl(exports.config.DOWNLOAD_URL);
exports.discordUrl = publicUrl(exports.config.DISCORD_URL);
function remember(key, val) { try {
    localStorage.setItem('boosterl.' + key, val);
}
catch { } }
function read(key) { try {
    return localStorage.getItem('boosterl.' + key);
}
catch {
    return null;
} }

};
modules["./Dashboard"]=function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Dashboard;
const react_1 = __importStar(require("react"));
const lucide_react_1 = require("lucide-react");
const Visuals_1 = require("./Visuals");
const lang_1 = require("./lang");
const tabs = [lucide_react_1.LayoutDashboard, lucide_react_1.Zap, lucide_react_1.Gamepad2, lucide_react_1.SlidersHorizontal, lucide_react_1.Trash2, lucide_react_1.RotateCcw];
function Dashboard() {
    const t = (0, lang_1.useText)();
    const [page, setPage] = (0, react_1.useState)(0), [stage, setStage] = (0, react_1.useState)(0), [opts, setOpts] = (0, react_1.useState)([true, false, true, false]), [notice, setNotice] = (0, react_1.useState)(false);
    const timer = (0, react_1.useRef)();
    (0, react_1.useEffect)(() => () => clearTimeout(timer.current), []);
    const labels = [t('Обзор', 'Overview'), t('Оптимизация Windows', 'Windows optimization'), t('Игровой режим', 'Gaming mode'), t('Настройки системы', 'System settings'), t('Временные файлы', 'Temporary files'), t('Восстановление', 'Restore settings')];
    const options = [t('Фоновая активность', 'Background activity'), t('Игровой профиль', 'Gaming profile'), t('Системные эффекты', 'System effects'), t('Кэш приложений', 'Application cache')];
    const setOption = (i) => { setOpts(v => v.map((x, j) => i === j ? !x : x)); setStage(0); setNotice(false); };
    const start = () => { clearTimeout(timer.current); setStage(1); timer.current = setTimeout(() => { setStage(2); setNotice(false); }, 1100); };
    function reset() { clearTimeout(timer.current); setStage(0); setOpts([true, false, true, false]); setNotice(true); }
    const Switch = ({ i }) => react_1.default.createElement("button", { type: "button", className: 'switch ' + (opts[i] ? 'on' : ''), role: "switch", "aria-label": options[i], "aria-checked": opts[i], onClick: () => setOption(i) },
        react_1.default.createElement("i", null));
    return react_1.default.createElement("div", { className: "demo-wrap" },
        react_1.default.createElement("div", { className: "demo-aura" }),
        react_1.default.createElement("div", { className: "app-window" },
            react_1.default.createElement("div", { className: "appbar" },
                react_1.default.createElement(Visuals_1.Brand, null),
                react_1.default.createElement("span", { className: "demo-stamp" }, t('ДЕМО', 'DEMO')),
                react_1.default.createElement("div", { className: "window-tools", "aria-hidden": "true" },
                    react_1.default.createElement(lucide_react_1.Minus, null),
                    react_1.default.createElement(lucide_react_1.Square, null),
                    react_1.default.createElement(lucide_react_1.X, null))),
            react_1.default.createElement("div", { className: "app-shell" },
                react_1.default.createElement("nav", { className: "rail", "aria-label": t('Меню демонстрации', 'Demo navigation') },
                    tabs.map((Icon, i) => react_1.default.createElement("button", { type: "button", key: i, title: labels[i], "aria-label": labels[i], "aria-pressed": i === page, className: page === i ? 'selected' : '', onClick: () => { setPage(i); setNotice(false); } },
                        react_1.default.createElement(Icon, null))),
                    react_1.default.createElement("span", { className: "rail-bottom" },
                        react_1.default.createElement(lucide_react_1.Activity, null))),
                react_1.default.createElement("div", { className: "app-main" },
                    react_1.default.createElement("div", { className: "panel-title" },
                        react_1.default.createElement("span", null, page === 0 ? t('Панель управления', 'Control center') : labels[page]),
                        react_1.default.createElement("span", { className: "online" },
                            react_1.default.createElement("i", null),
                            t('Онлайн', 'Online'))),
                    page === 0 ? react_1.default.createElement(react_1.default.Fragment, null,
                        react_1.default.createElement("div", { className: "metrics" }, [false, true].map((p) => react_1.default.createElement("div", { key: String(p), className: 'metric ' + (p ? 'ram' : 'cpu') },
                            react_1.default.createElement("label", null,
                                p ? react_1.default.createElement(lucide_react_1.MemoryStick, null) : react_1.default.createElement(lucide_react_1.Cpu, null),
                                p ? 'RAM' : 'CPU'),
                            react_1.default.createElement("b", null,
                                p ? '46' : '24',
                                react_1.default.createElement("small", null, "%")),
                            react_1.default.createElement(Visuals_1.Chart, { id: p ? 'ramFill' : 'cpuFill', purple: p })))),
                        react_1.default.createElement("div", { className: "system-card" },
                            react_1.default.createElement(Visuals_1.Gauge, { done: stage === 2 }),
                            react_1.default.createElement("div", null,
                                react_1.default.createElement("h4", null, t('Состояние системы', 'System health')),
                                react_1.default.createElement("p", null, stage === 2 ? t('Демопрофиль применён', 'Demo profile applied') : t('Готова к оптимизации', 'Ready for optimization')),
                                react_1.default.createElement("button", { className: "app-action", onClick: start, disabled: stage === 1 },
                                    stage === 2 ? react_1.default.createElement(lucide_react_1.Check, null) : react_1.default.createElement(lucide_react_1.Zap, null),
                                    stage === 0 ? t('Начать оптимизацию', 'Start optimization') : stage === 1 ? t('Применяем…', 'Applying…') : t('Повторить демо', 'Replay demo')))),
                        react_1.default.createElement("div", { className: "game-row" },
                            react_1.default.createElement(lucide_react_1.Gamepad2, null),
                            labels[2],
                            react_1.default.createElement(Switch, { i: 1 }))) : react_1.default.createElement("div", { className: "tab-content", key: page },
                        react_1.default.createElement("span", { className: "tab-symbol" }, react_1.default.createElement(tabs[page])),
                        react_1.default.createElement("p", null, ['', t('Выберите модули для демонстрационного профиля.', 'Choose modules for the demo profile.'), t('Создайте отдельный профиль для игровой сессии.', 'Set up a profile for your next gaming session.'), t('Переключите оформление и фоновую активность макета.', 'Adjust preview effects and background activity.'), t('Выберите категорию для демонстрации очистки.', 'Select a sample category to preview cleanup.'), t('Сбросьте параметры демо до первоначального состояния.', 'Reset the preview to its original state.')][page]),
                        (page === 1 ? [0, 2] : page === 2 ? [1] : page === 3 ? [2, 0] : page === 4 ? [3] : []).map(i => react_1.default.createElement("div", { key: i, className: "option" },
                            react_1.default.createElement("span", null, options[i]),
                            react_1.default.createElement(Switch, { i: i }))),
                        page === 5 ? react_1.default.createElement("button", { className: "app-action", onClick: reset },
                            react_1.default.createElement(lucide_react_1.RotateCcw, null),
                            t('Восстановить профиль', 'Restore profile')) : react_1.default.createElement("button", { className: "app-action", disabled: stage === 1, onClick: start },
                            react_1.default.createElement(lucide_react_1.Check, null),
                            stage === 1 ? t('Применяем…', 'Applying…') : t('Применить в демо', 'Apply in demo')),
                        react_1.default.createElement("small", { role: "status" }, notice ? t('Исходные настройки восстановлены', 'Default settings restored') : stage === 2 ? t('Демопрофиль применён', 'Demo profile applied') : '')))),
            react_1.default.createElement("div", { className: "app-foot" },
                react_1.default.createElement("span", null,
                    react_1.default.createElement("i", null),
                    t('Демонстрационный режим', 'Demonstration mode')),
                react_1.default.createElement("span", null, "Windows 11 \u00B7 x64"))),
        react_1.default.createElement("div", { className: "demo-caption" },
            react_1.default.createElement("span", null),
            t('Интерактивная демонстрация', 'Interactive preview')));
}

};
modules["./lang"]=function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.faqs = exports.feat = exports.useText = exports.Language = void 0;
const react_1 = require("react");
exports.Language = (0, react_1.createContext)('ru');
const useText = () => { const l = (0, react_1.useContext)(exports.Language); return (ru, en) => l === 'ru' ? ru : en; };
exports.useText = useText;
exports.feat = [
    ['Повышение производительности', 'Performance tuning', 'Профили для повседневных задач и требовательных приложений.', 'Profiles for daily work and demanding applications.'],
    ['Снижение фоновой нагрузки', 'Background activity', 'Выбирайте, какие фоновые задачи действительно нужны.', 'Choose which background tasks you want to keep.'],
    ['Оптимизация Windows', 'Windows optimization', 'Соберите параметры Windows в один понятный профиль.', 'Bring Windows preferences together in one clear profile.'],
    ['Игровой режим', 'Gaming mode', 'Сосредоточьтесь на игре с отдельным профилем настроек.', 'Set aside a dedicated profile for your gaming sessions.'],
    ['Системные настройки', 'System settings', 'Изучайте назначение параметров перед их применением.', 'Understand each setting before applying it.'],
    ['Очистка временных файлов', 'Temporary file cleanup', 'Просмотрите категории временных данных перед очисткой.', 'Review temporary data categories before cleanup.'],
    ['Восстановление изменений', 'Restore your settings', 'Верните исходные параметры из сохранённого профиля.', 'Return to the original settings in a saved profile.'],
    ['Удобный интерфейс', 'A clear interface', 'Нагрузка, профили и инструменты в одной панели.', 'Monitor activity and explore your tools in one place.']
];
exports.faqs = [
    ['Что такое BoosterL?', 'What is BoosterL?', 'BoosterL — самостоятельный проект для настройки Windows. На сайте можно изучить интерактивный макет и попробовать сценарии оптимизации.', 'BoosterL is an independent Windows tuning project. Explore the interactive preview and try the optimization workflow.'],
    ['Как установить программу?', 'How do I install it?', 'Когда установщик доступен, нажмите «Установить BoosterL», сохраните файл и откройте его самостоятельно. Сведения о выпуске находятся в блоке загрузки.', 'When the installer is available, choose Install BoosterL, save the file, then open it yourself. Release details appear in the download section.'],
    ['Может ли BoosterL повысить FPS?', 'Can BoosterL increase FPS?', 'Результат зависит от игры, оборудования и текущей нагрузки. Проверенных замеров BoosterL пока нет. Графики демонстрируют интерфейс и не предсказывают прирост FPS.', 'Results depend on the game, hardware and workload. The preview charts illustrate the interface and do not predict FPS gains.'],
    ['Какие версии Windows поддерживаются?', 'Which Windows versions are supported?', 'Целевая платформа BoosterL — 64-разрядные Windows 10 и 11. Требования конкретного выпуска указаны рядом с кнопкой загрузки.', 'BoosterL targets 64-bit Windows 10 and 11. Check the download section for the current release requirements.'],
    ['Можно ли отменить изменения?', 'Can I undo changes?', 'В демо кнопка «Восстановление» возвращает настройки макета к исходным. Компьютер при этом не меняется. Перечень обратимых действий программы будет опубликован вместе с релизом.', 'Restore resets the preview controls. Your computer stays untouched. The release will document which actions the actual application can reverse.'],
    ['Бесплатная ли программа?', 'Is BoosterL free?', 'Интерактивная демонстрация бесплатна. Условия распространения настольной версии будут опубликованы вместе с установщиком.', 'The interactive preview is free. Distribution terms for the desktop app will be published with its installer.'],
    ['Как связаться с поддержкой?', 'How can I contact support?', 'Актуальные каналы связи указаны в разделе «Поддержка». Там же появится приглашение в официальное сообщество BoosterL.', 'Visit Support for available contact channels and the official BoosterL community invitation.']
];

};
modules["./main"]=function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const client_1 = require("react-dom/client");
const App_1 = __importDefault(require("./App"));
(0, client_1.createRoot)(document.getElementById('root')).render(react_1.default.createElement(App_1.default, null));

};
modules["./Sections"]=function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.DownloadButton = DownloadButton;
exports.Eyebrow = Eyebrow;
exports.Features = Features;
exports.Performance = Performance;
exports.Steps = Steps;
exports.Release = Release;
exports.Support = Support;
exports.Faq = Faq;
const react_1 = __importStar(require("react"));
const lucide_react_1 = require("lucide-react");
const framer_motion_1 = require("framer-motion");
const Visuals_1 = require("./Visuals");
const lang_1 = require("./lang");
const config_1 = require("./config");
const featureIcons = [lucide_react_1.Gauge, lucide_react_1.Layers3, lucide_react_1.Grid2X2, lucide_react_1.Gamepad2, lucide_react_1.SlidersHorizontal, lucide_react_1.Trash2, lucide_react_1.RotateCcw, lucide_react_1.LayoutDashboard];
const order = [0, 3, 2, 1, 4, 5, 6, 7];
const art = { 0: 'perf', 3: 'gaming', 2: 'windows' };
function DownloadButton({ action, children }) { return config_1.downloadUrl ? react_1.default.createElement("a", { className: "btn primary", href: config_1.downloadUrl, download: true },
    react_1.default.createElement(lucide_react_1.Download, null),
    children) : react_1.default.createElement("button", { className: "btn primary", onClick: action },
    react_1.default.createElement(lucide_react_1.Download, null),
    children); }
function Eyebrow({ children }) { return react_1.default.createElement("div", { className: "eyebrow" },
    react_1.default.createElement("span", null),
    children); }
function Features() { const t = (0, lang_1.useText)(), [all, setAll] = (0, react_1.useState)(false); const reduce = (0, framer_motion_1.useReducedMotion)(); return react_1.default.createElement("section", { id: "features", className: "section features container" },
    react_1.default.createElement("div", { className: "section-head" },
        react_1.default.createElement("div", null,
            react_1.default.createElement(Eyebrow, null, t('ВОЗМОЖНОСТИ', 'FEATURES')),
            react_1.default.createElement("h2", null,
                t('Возможности', 'Explore'),
                " ",
                react_1.default.createElement("em", null, "BoosterL"))),
        react_1.default.createElement("button", { className: "tiny-btn", "aria-expanded": all, "aria-controls": "features-grid", onClick: () => setAll(!all) },
            react_1.default.createElement(lucide_react_1.Grid2X2, null),
            all ? t('Свернуть', 'Show less') : t('Все возможности', 'All features'),
            all ? react_1.default.createElement(lucide_react_1.ChevronUp, null) : react_1.default.createElement(lucide_react_1.ChevronDown, null))),
    react_1.default.createElement("div", { className: "bento", id: "features-grid" }, (all ? order : order.slice(0, 3)).map((n, i) => { const F = featureIcons[n]; const f = lang_1.feat[n]; return react_1.default.createElement(framer_motion_1.motion.article, { key: n, className: 'feature f' + n, initial: false, whileHover: reduce ? {} : { y: -4 }, onPointerMove: e => { const box = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', e.clientX - box.left + 'px'); e.currentTarget.style.setProperty('--my', e.clientY - box.top + 'px'); } },
        art[n] && react_1.default.createElement("div", { className: "feature-art" },
            react_1.default.createElement("img", { src: './art/' + art[n] + '.webp', loading: "lazy", alt: "" })),
        react_1.default.createElement("div", { className: "feature-body" },
            react_1.default.createElement("span", { className: "feature-icon" },
                react_1.default.createElement(F, null)),
            react_1.default.createElement("h3", null, t(f[0], f[1])),
            react_1.default.createElement("p", null, t(f[2], f[3])))); }))); }
function Count({ value }) { const ref = (0, react_1.useRef)(null), reduce = (0, framer_motion_1.useReducedMotion)(); const [shown, setShown] = (0, react_1.useState)(0); (0, react_1.useEffect)(() => { if (value === null || !ref.current)
    return; let raf = 0; const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) {
    io.disconnect();
    const start = performance.now();
    const tick = (now) => { const k = reduce ? 1 : Math.min(1, (now - start) / 650); setShown(Math.round(value * (1 - (1 - k) ** 3))); if (k < 1)
        raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
} }); io.observe(ref.current); return () => { io.disconnect(); cancelAnimationFrame(raf); }; }, [value, reduce]); return react_1.default.createElement("span", { ref: ref }, value === null ? '—' : shown.toLocaleString(document.documentElement.lang)); }
function Performance() { const t = (0, lang_1.useText)(), [ram, setRam] = (0, react_1.useState)(false); const b = config_1.config.BENCHMARK; return react_1.default.createElement("section", { className: "section container", id: "performance" },
    react_1.default.createElement(Eyebrow, null, t('МОНИТОРИНГ', 'MONITORING')),
    react_1.default.createElement("h2", null,
        t('Производительность', 'Performance'),
        " ",
        react_1.default.createElement("em", null, t('в цифрах', 'in numbers'))),
    react_1.default.createElement("div", { className: "perf-grid" },
        react_1.default.createElement("div", { className: "public-stats" },
            [['users', lucide_react_1.Users, t('Пользователи', 'Users')], ['computers', lucide_react_1.Monitor, t('Оптимизированные ПК', 'Optimized PCs')], ['downloads', lucide_react_1.Download, t('Загрузки приложения', 'App downloads')]].map(([key, I, label]) => { const Icon = I; return react_1.default.createElement("div", { className: "stat", key: String(key) },
                react_1.default.createElement(Icon, null),
                react_1.default.createElement("div", null,
                    react_1.default.createElement("strong", null,
                        react_1.default.createElement(Count, { value: config_1.config.STATS[key] })),
                    react_1.default.createElement("span", null, String(label)))); }),
            react_1.default.createElement("p", null, t('Счётчики появятся после публикации подтверждённых данных.', 'Counters appear as verified totals become available.'))),
        react_1.default.createElement("div", { className: "plot-card" },
            react_1.default.createElement("div", { className: "plot-head" },
                react_1.default.createElement("div", null,
                    react_1.default.createElement("span", { className: "kicker" }, b ? t('РЕЗУЛЬТАТ ТЕСТА', 'BENCHMARK') : t('ДЕМОГРАФИК', 'SAMPLE DATA')),
                    react_1.default.createElement("h3", null, b ? b.title : t('Нагрузка системы', 'System load'))),
                !b && react_1.default.createElement("div", { className: "seg" }, ['CPU', 'RAM'].map((m, i) => react_1.default.createElement("button", { key: m, "aria-pressed": ram === !!i, onClick: () => setRam(!!i) }, m)))),
            b ? react_1.default.createElement("div", { className: "benchmark" },
                react_1.default.createElement("p", null, b.details),
                react_1.default.createElement("p", null,
                    t('До', 'Before'),
                    " ",
                    react_1.default.createElement("b", null,
                        b.before,
                        " ",
                        b.unit),
                    " \u00B7 ",
                    t('После', 'After'),
                    " ",
                    react_1.default.createElement("b", null,
                        b.after,
                        " ",
                        b.unit)),
                (0, config_1.publicUrl)(b.source) && react_1.default.createElement("a", { href: (0, config_1.publicUrl)(b.source) }, t('Методика тестирования', 'Test methodology'))) : react_1.default.createElement(react_1.default.Fragment, null,
                react_1.default.createElement("div", { className: "plot" },
                    react_1.default.createElement("div", { className: "axis" },
                        react_1.default.createElement("span", null, "100%"),
                        react_1.default.createElement("span", null, "50%"),
                        react_1.default.createElement("span", null, "0%")),
                    react_1.default.createElement(Visuals_1.Chart, { large: true, purple: ram, id: "mainPlot" })),
                react_1.default.createElement("div", { className: "x-axis" },
                    react_1.default.createElement("span", null, "00:00"),
                    react_1.default.createElement("span", null, "00:30"),
                    react_1.default.createElement("span", null, "01:00")),
                react_1.default.createElement("p", null, t('Пример визуализации. Результаты замеров BoosterL пока не опубликованы.', 'Sample visualization. BoosterL benchmark results have yet to be published.')))))); }
function Steps() { const t = (0, lang_1.useText)(); return react_1.default.createElement("section", { id: "how", className: "section container" },
    react_1.default.createElement(Eyebrow, null, t('НАЧАЛО РАБОТЫ', 'GETTING STARTED')),
    react_1.default.createElement("h2", null, t('Как это работает', 'How it works')),
    react_1.default.createElement("div", { className: "steps" }, [[t('Установите BoosterL', 'Install BoosterL'), t('После выхода релиза скачайте установщик для вашей версии Windows.', 'Once released, download the installer for your version of Windows.')], [t('Выберите подходящие настройки', 'Choose your settings'), t('Изучите описание параметров и соберите профиль под свои задачи.', 'Read the options and build a profile around your workload.')], [t('Примените изменения', 'Apply your changes'), t('Оцените результат на привычных задачах в одинаковых условиях.', 'Compare the same workload under the same conditions.')]].map(([title, desc], i) => react_1.default.createElement("article", { key: i },
        react_1.default.createElement("div", { className: "step-num" },
            "0",
            i + 1),
        react_1.default.createElement("h3", null, title),
        react_1.default.createElement("p", null, desc))))); }
function Release({ download }) { const t = (0, lang_1.useText)(); return react_1.default.createElement("section", { className: "section container", id: "download" },
    react_1.default.createElement("div", { className: "release" },
        react_1.default.createElement("div", { className: "season" },
            react_1.default.createElement(lucide_react_1.Snowflake, null),
            t('Новогоднее обновление 2027', 'New Year update 2027')),
        react_1.default.createElement("h2", null, t('Новый год. Новый уровень производительности.', 'New year. A new level of performance.')),
        react_1.default.createElement("p", null, t('Начните 2027 год с обновлённой системой вместе с BoosterL.', 'Start 2027 with a refreshed system and BoosterL.')),
        react_1.default.createElement(DownloadButton, { action: download }, t('Установить BoosterL бесплатно', 'Install BoosterL for free')),
        react_1.default.createElement("dl", { className: "release-specs" }, [[t('Требования', 'Requirements'), config_1.config.REQUIREMENTS], [t('Версия', 'Version'), config_1.config.VERSION], [t('Размер файла', 'File size'), config_1.config.FILE_SIZE], [t('Дата обновления', 'Updated'), config_1.config.UPDATED]].map(([k, v]) => react_1.default.createElement("div", { key: k },
            react_1.default.createElement("dt", null, k),
            react_1.default.createElement("dd", null, v || t('После релиза', 'At release'))))))); }
function Support({ discord }) { const t = (0, lang_1.useText)(); return react_1.default.createElement("section", { className: "container", id: "support" },
    react_1.default.createElement("div", { className: "community" },
        react_1.default.createElement("div", { className: "discord-glyph" },
            react_1.default.createElement(Visuals_1.DiscordIcon, null)),
        react_1.default.createElement("div", null,
            react_1.default.createElement(Eyebrow, null, t('СООБЩЕСТВО', 'COMMUNITY')),
            react_1.default.createElement("h2", null, t('BoosterL в Discord', 'BoosterL on Discord')),
            react_1.default.createElement("p", null, t('Обсуждайте настройки Windows, задавайте вопросы и следите за обновлениями проекта.', 'Discuss Windows settings, ask questions and keep up with project releases.'))),
        react_1.default.createElement("button", { className: "btn discord-button", onClick: discord }, t('Присоединиться к Discord', 'Join Discord')))); }
function Faq() { const t = (0, lang_1.useText)(), [open, setOpen] = (0, react_1.useState)(null); return react_1.default.createElement("section", { className: "section faq container", id: "faq" },
    react_1.default.createElement("div", null,
        react_1.default.createElement(Eyebrow, null, "FAQ"),
        react_1.default.createElement("h2", null, t('Частые вопросы', 'Frequently asked questions'))),
    react_1.default.createElement("div", { className: "faq-list" }, lang_1.faqs.map((f, i) => react_1.default.createElement("div", { key: i, className: 'faq-item ' + (open === i ? 'open' : '') },
        react_1.default.createElement("h3", null,
            react_1.default.createElement("button", { "aria-expanded": open === i, "aria-controls": 'answer-' + i, onClick: () => setOpen(i === open ? null : i) },
                t(f[0], f[1]),
                open === i ? react_1.default.createElement(lucide_react_1.Minus, null) : react_1.default.createElement(lucide_react_1.Plus, null))),
        react_1.default.createElement("div", { className: "answer", id: 'answer-' + i, "aria-hidden": open !== i },
            react_1.default.createElement("div", null,
                react_1.default.createElement("p", null, t(f[2], f[3])))))))); }

};
modules["./Visuals"]=function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Mark = Mark;
exports.Brand = Brand;
exports.DiscordIcon = DiscordIcon;
exports.Windows = Windows;
exports.Garland = Garland;
exports.Snow = Snow;
exports.Chart = Chart;
exports.Gauge = Gauge;
const react_1 = __importStar(require("react"));
const framer_motion_1 = require("framer-motion");
function Mark({ hat = false }) { return react_1.default.createElement("span", { className: "mark" },
    react_1.default.createElement("svg", { viewBox: "0 0 46 46", "aria-hidden": "true" },
        react_1.default.createElement("path", { fill: "currentColor", d: "M12 2h24l7 7-5 12-10 3 8 3-5 15H0l12-28h11l-7 17h8l2-6h-8l3-8h8l3-7H9z" }),
        react_1.default.createElement("path", { fill: "#66dbff", d: "M0 13h11L7 22H0z" })),
    hat && react_1.default.createElement("svg", { className: "hat", viewBox: "0 0 40 30", "aria-hidden": "true" },
        react_1.default.createElement("path", { d: "M4 23Q12-2 23 3q5 1 11 13l-6-3-7 11", fill: "#d84862" }),
        react_1.default.createElement("path", { d: "M11 18Q21-1 26 6q-8-3-11 13", fill: "#f9738d" }),
        react_1.default.createElement("path", { d: "m3 20 22-4q4 1 3 6L5 27q-4 0-2-7", fill: "#effaff" }),
        react_1.default.createElement("circle", { cx: "33", cy: "17", r: "4", fill: "#effaff" }))); }
function Brand({ hat = false }) { return react_1.default.createElement("span", { className: "brand" },
    react_1.default.createElement(Mark, { hat: hat }),
    "Booster",
    react_1.default.createElement("span", { className: "brand-l" }, "L")); }
function DiscordIcon() { return react_1.default.createElement("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "21", height: "21" },
    react_1.default.createElement("path", { d: "M19.7 5.2a17 17 0 0 0-4.1-1.3l-.5 1a15 15 0 0 0-6.2 0l-.5-1a17 17 0 0 0-4.1 1.3C1.7 9.1 1 12.8 1.4 16.4a17 17 0 0 0 5 2.6l1-1.6-1.5-.8.4-.3a13.6 13.6 0 0 0 11.4 0l.4.3-1.5.8 1 1.6a17 17 0 0 0 5-2.6c.4-3.8-.6-7.5-2.9-11.2ZM8.6 14.6c-1 0-1.7-.9-1.7-2s.7-2 1.7-2 1.8.9 1.7 2c0 1.1-.7 2-1.7 2Zm6.8 0c-1 0-1.7-.9-1.7-2s.7-2 1.7-2 1.8.9 1.7 2c0 1.1-.7 2-1.7 2Z" })); }
function Windows() { return react_1.default.createElement("svg", { "aria-hidden": "true", viewBox: "0 0 20 20", fill: "currentColor", width: "14", height: "14" },
    react_1.default.createElement("path", { d: "M1 3.8 8.5 2.7v6.6H1zm8.8-1.3L19 1.2v8.1H9.8zM1 10.5h7.5v6.7L1 16.1zm8.8 0H19v8.2l-9.2-1.3z" })); }
function Garland() { return react_1.default.createElement("div", { className: "garland", "aria-hidden": "true" }, Array.from({ length: 22 }, (_, i) => react_1.default.createElement("i", { key: i, style: { '--light': ['#6bcfff', '#cac1ff', '#92eaff', '#ffd49d'][i % 4], animationDelay: (-i * .42) + 's', top: (1 + 3 * Math.sin(i * .9)) + 'px' } }))); }
function Snow({ enabled }) {
    const ref = (0, react_1.useRef)(null);
    const reduced = (0, framer_motion_1.useReducedMotion)();
    (0, react_1.useEffect)(() => {
        const cv = ref.current;
        if (!cv || !enabled)
            return;
        const ctx = cv.getContext('2d');
        if (!ctx)
            return;
        let w = 0, h = 0, frame = 0, last = 0, target = 0, drift = 0;
        let flakes = [];
        function size() { w = innerWidth; h = innerHeight; const dpr = Math.min(devicePixelRatio, 1.5); cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); flakes = Array.from({ length: Math.min(85, Math.round(w * h / 15000)) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: .5 + Math.random() * 1.5, z: .15 + Math.random(), phase: Math.random() * 6.28 })); }
        function paint(now) { const dt = Math.min(.06, (now - last) / 1000); if (now - last >= 33 || reduced) {
            last = now;
            ctx.clearRect(0, 0, w, h);
            drift += (target - drift) * .045;
            for (const f of flakes) {
                if (!reduced) {
                    f.y += dt * (8 + f.z * 22);
                    f.x += dt * (Math.sin(now * .00032 + f.phase) * 5 + 3);
                    if (f.y > h + 3) {
                        f.y = -3;
                        f.x = Math.random() * w;
                    }
                }
                ctx.beginPath();
                ctx.fillStyle = 'rgba(215,237,255,' + (.18 + f.z * .48) + ')';
                ctx.arc((f.x + drift * f.z + w) % w, f.y, f.r, 0, Math.PI * 2);
                ctx.fill();
            }
        } if (!reduced && !document.hidden)
            frame = requestAnimationFrame(paint); }
        const mouse = (e) => { target = (e.clientX / w - .5) * 17; };
        const start = () => { cancelAnimationFrame(frame); last = 0; if (!document.hidden)
            paint(performance.now()); };
        const resize = () => { size(); start(); };
        resize();
        window.addEventListener('resize', resize);
        window.addEventListener('pointermove', mouse, { passive: true });
        document.addEventListener('visibilitychange', start);
        return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', mouse); document.removeEventListener('visibilitychange', start); ctx.clearRect(0, 0, w, h); };
    }, [enabled, reduced]);
    return react_1.default.createElement("canvas", { className: "snow", "aria-hidden": "true", ref: ref });
}
const curve = [45, 47, 38, 43, 42, 37, 35, 47, 44, 37, 39, 29, 30, 22, 28, 21, 32, 31, 37, 35, 25, 30, 20, 21, 13, 16, 5, 9, 13, 8, 18, 14, 21, 17, 13, 18, 9, 11, 7, 10, 5, 11];
function Chart({ purple = false, id, large = false }) { const color = purple ? '#ab87ff' : '#54d4ff'; const points = curve.map((v, i) => [i * 240 / (curve.length - 1), purple ? 48 - v * .44 + Math.sin(i * .72) * 5 : v * .76 + 6]); const d = points.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join(' '); return react_1.default.createElement("svg", { className: 'chart ' + (large ? 'large-chart' : ''), role: "img", "aria-label": (purple ? 'RAM' : 'CPU') + ' · demo', viewBox: "0 0 240 60", preserveAspectRatio: "none" },
    react_1.default.createElement("defs", null,
        react_1.default.createElement("linearGradient", { id: id, x1: "0", y1: "0", x2: "0", y2: "1" },
            react_1.default.createElement("stop", { stopColor: color, stopOpacity: ".4" }),
            react_1.default.createElement("stop", { offset: "1", stopColor: color, stopOpacity: "0" }))),
    [12, 30, 48].map(y => react_1.default.createElement("path", { key: y, d: 'M0 ' + y + 'h240', stroke: "#a8c9f3", strokeOpacity: ".09", strokeDasharray: "2 4" })),
    react_1.default.createElement("path", { d: d + ' L240 60H0Z', fill: 'url(#' + id + ')' }),
    react_1.default.createElement("path", { d: d, fill: "none", stroke: color, strokeWidth: "1.7", strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" })); }
function Gauge({ done = false }) { return react_1.default.createElement("div", { className: "gauge" },
    react_1.default.createElement("svg", { viewBox: "0 0 90 90", "aria-hidden": "true" },
        react_1.default.createElement("circle", { cx: "45", cy: "45", r: "36", fill: "none", stroke: "#1b314f", strokeWidth: "6" }),
        react_1.default.createElement("circle", { cx: "45", cy: "45", r: "36", fill: "none", stroke: done ? '#71efc8' : '#59caff', strokeWidth: "6", strokeLinecap: "round", strokeDasharray: (done ? 220 : 179) + ' 226', transform: "rotate(-90 45 45)" })),
    react_1.default.createElement("strong", null,
        done ? '98' : '82',
        react_1.default.createElement("small", null, "%"))); }

};
function load(k){if(k in vendor)return vendor[k];if(cache[k])return cache[k].exports;const m=cache[k]={exports:{}};modules[k](load,m,m.exports);return m.exports}load("./main");})();