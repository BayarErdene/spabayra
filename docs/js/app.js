import { mountNavbar } from "./components/navbar.js";
import { initRouter } from "./router.js";
import { routes } from "./routes.js";
import { getCurrentLanguage } from "./i18n/i18n.js";

document.documentElement.lang = getCurrentLanguage();

const navbarRoot = document.getElementById("navbar");
mountNavbar(navbarRoot);

initRouter(routes);
