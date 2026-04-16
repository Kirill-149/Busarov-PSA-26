import { SidebarComponent } from "../../components/sidebar/index.js";

export class HomePage {
    constructor(parent) {
        this.parent = parent;
    }

    get pageRoot() {
        return document.getElementById('home-page');
    }

    getHTML() {
        return `
            <div id="home-page" class="page active">
                <div class="text">
                    <p>Лабораторная работа</p>
                    <p>студента группы ИУ5-46Б</p>
                    <p>Бусарова Кирилла</p>
                </div>
            </div>
        `;
    }

    render() {
        this.parent.innerHTML = '';
        this.parent.insertAdjacentHTML('beforeend', '<div class="container"><aside class="sidebar" id="sidebar-host"></aside><main class="main-content" id="content-host"></main></div>');

        const sidebarHost = document.getElementById('sidebar-host');
        const contentHost = document.getElementById('content-host');

        const sidebar = new SidebarComponent(sidebarHost, this.onNavigate.bind(this));
        sidebar.render();

        contentHost.insertAdjacentHTML('beforeend', this.getHTML());
    }

    onNavigate(pageName) {
        if (pageName === 'home') {
            this.render();
        } else if (pageName === 'watch') {
            import('../watch/index.js').then(module => {
                new module.WatchPage(this.parent).render();
            });
        } else if (pageName === 'calculator') {
            import('../calculator/index.js').then(module => {
                new module.CalculatorPage(this.parent).render();
            });
        }
    }
}
