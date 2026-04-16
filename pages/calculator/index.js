import { SidebarComponent } from "../../components/sidebar/index.js";
import { CalculatorWindowComponent } from "../../components/calculator-window/index.js";

export class CalculatorPage {
    constructor(parent) {
        this.parent = parent;
    }

    get pageRoot() {
        return document.getElementById('calculator-page');
    }

    getHTML() {
        return `<div id="calculator-page" class="page active"></div>`;
    }

    render() {
        this.parent.innerHTML = '';
        this.parent.insertAdjacentHTML('beforeend', '<div class="container"><aside class="sidebar" id="sidebar-host"></aside><main class="main-content" id="content-host"></main></div>');

        const sidebarHost = document.getElementById('sidebar-host');
        const contentHost = document.getElementById('content-host');

        const sidebar = new SidebarComponent(sidebarHost, this.onNavigate.bind(this));
        sidebar.render();

        contentHost.insertAdjacentHTML('beforeend', this.getHTML());

        const calc = new CalculatorWindowComponent(this.pageRoot);
        calc.render();
    }

    onNavigate(pageName) {
        if (pageName === 'home') import('../home/index.js').then(m => new m.HomePage(this.parent).render());
        else if (pageName === 'watch') import('../watch/index.js').then(m => new m.WatchPage(this.parent).render());
        else if (pageName === 'calculator') this.render();
    }
}
