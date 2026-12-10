import "./style.css";

import { toastSpace } from "./components/toastSpace";
import { header } from "./components/header";
import { navButton } from "./components/navButton";
import {
    REVIEW_ROUTE,
    CAPTURE_ROUTE,
    DESK_ROUTE,
    routes,
    ARCHIVE_ROUTE,
} from "./data/routes";
import { reviewScreen } from "./screens/review/reviewScreen";
import { captureScreen } from "./screens/capture/captureScreen";
import { deskScreen } from "./screens/desk/deskScreen";
import { navContainer } from "./components/navContainer";
import "@fontsource-variable/source-sans-3";
import { archiveScreen } from "./screens/archive/archiveScreen";
import { errorScreen } from "./screens/errorScreen";
import { toErrorMessage } from "./lib/toErrorMessage";

const body = document.body;
const shell = document.createElement("div");
shell.className = "w-full md:max-w-xl lg:max-w-3xl flex flex-col gap-4";

const navGroup = navContainer();
const main = document.createElement("main");
const appHeader = header();

const navs = routes.map((r) => {
    const nav = navButton();
    nav.href = r.hash;
    nav.textContent = r.text;
    return nav;
});

body.append(shell);
navGroup.append(...navs);
appHeader.append(navGroup);
shell.append(appHeader, main, toastSpace());

function switchView() {
    const hash = location.hash || CAPTURE_ROUTE.hash;
    const navLinks = document.querySelectorAll<HTMLAnchorElement>("nav a");

    navLinks.forEach((l) => {
        if (hash === l.hash) {
            l.ariaCurrent = "page";
        } else {
            l.ariaCurrent = null;
        }
    });

    try {
        switch (hash) {
            case REVIEW_ROUTE.hash:
                main.replaceChildren(reviewScreen());
                break;
            case CAPTURE_ROUTE.hash:
                main.replaceChildren(captureScreen());
                break;
            case DESK_ROUTE.hash:
                main.replaceChildren(deskScreen());
                break;
            case ARCHIVE_ROUTE.hash:
                main.replaceChildren(archiveScreen());
                break;
            default:
                location.hash = CAPTURE_ROUTE.hash;
                break;
        }
    } catch (e) {
        main.replaceChildren(errorScreen(toErrorMessage(e)));
    }
}

switchView();

window.addEventListener("hashchange", switchView);
