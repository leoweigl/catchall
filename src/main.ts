import './style.css'

import { toastSpace } from './components/toastSpace';
import { header } from './components/header';
import { navButton } from './components/navButton';
import { REVIEW_ROUTE, CAPTURE_ROUTE, DESK_ROUTE, routes } from './data/routes';
import { reviewScreen } from './screens/review/reviewScreen';
import { captureScreen } from './screens/capture/captureScreen';
import { deskScreen } from './screens/desk/deskScreen';
import { navContainer } from './components/navContainer';
import '@fontsource-variable/source-sans-3';

const body = document.body;
const shell = document.createElement("div");
shell.className = "w-full md:max-w-xl lg:max-w-3xl flex flex-col gap-4";

const navGroup = navContainer();
const main = document.createElement("main");
const appHeader = header();

const navs = routes.map(r => {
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

    navs.forEach(n => {
        if (hash === n.hash) {
            n.ariaCurrent = "page";
        } else {
            n.ariaCurrent = null;
        }
    });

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
        default:
            location.hash = CAPTURE_ROUTE.hash;
            break;
    }
}

switchView();

window.addEventListener("hashchange", switchView);