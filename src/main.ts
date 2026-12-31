import "./style.css";

import { toastSpace } from "./components/toastSpace";
import { header } from "./components/header";
import { navButton } from "./components/navButton";
import { CAPTURE_ROUTE, type Route, isRoute, NAV_ROUTES } from "./data/routes";
import { reviewScreen } from "./screens/review/reviewScreen";
import { captureScreen } from "./screens/capture/captureScreen";
import { deskScreen } from "./screens/desk/deskScreen";
import { navContainer } from "./components/navContainer";
import "@fontsource-variable/source-sans-3";
import { archiveScreen } from "./screens/archive/archiveScreen";
import { errorScreen } from "./screens/errorScreen";
import { toErrorMessage } from "./lib/toErrorMessage";
import { uiTexts } from "./data/uiTexts";

const body = document.body;
body.className = `
    flex
    flex-col
    items-center
    px-6
    min-h-screen
    bg-radial
    from-mist-100
    to-mist-300
    text-black
`;

const shell = document.createElement("div");
shell.className = "w-full md:max-w-xl lg:max-w-3xl flex flex-col gap-4";

const navGroup = navContainer();
const main = document.createElement("main");
const appHeader = header(refreshScreen);

const navs = NAV_ROUTES.map((r) => {
    const nav = navButton();
    nav.href = r.hash;
    nav.textContent = uiTexts.nav[r.textKey];
    return nav;
});

const screens: Record<Route, () => HTMLElement> = {
    "#/capture": captureScreen,
    "#/archive": archiveScreen,
    "#/desk": deskScreen,
    "#/review": reviewScreen,
};

body.append(shell);
navGroup.append(...navs);
appHeader.append(navGroup);
shell.append(appHeader, main, toastSpace());

function switchView() {
    const hash = currentHash();
    const navLinks = document.querySelectorAll<HTMLAnchorElement>("nav a");

    try {
        if (isRoute(hash)) {
            main.replaceChildren(screens[hash]());
        } else {
            location.replace(CAPTURE_ROUTE.hash);
        }

        navLinks.forEach((l) => {
            if (hash === l.hash) {
                l.ariaCurrent = "page";
            } else {
                l.ariaCurrent = null;
            }
        });
    } catch (e) {
        main.replaceChildren(errorScreen(toErrorMessage(e)));
    }
}

function refreshScreen() {
    if (currentHash() === CAPTURE_ROUTE.hash) return;

    switchView();
}

function currentHash() {
    return location.hash || CAPTURE_ROUTE.hash;
}

switchView();

window.addEventListener("hashchange", switchView);
