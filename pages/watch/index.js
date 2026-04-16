import { SidebarComponent } from "../../components/sidebar/index.js";
import { TopBarComponent } from "../../components/top-bar/index.js";
import { ProductCardComponent } from "../../components/product-card/index.js";

export class WatchPage {
    constructor(parent) {
        this.parent = parent;
    }

    get pageRoot() {
        return document.getElementById('watch-page');
    }

    getHTML() {
        return `<div id="watch-page" class="page active"></div>`;
    }

    getData() {
        return [
            { id: 1, src: "https://i.pinimg.com/originals/c9/ea/65/c9ea654eb3a7398b1f702c758c1c4206.jpg", title: "Танцевальный челлендж", text: "Смотри, как это делают профи! 🔥" },
            { id: 2, src: "https://i.pinimg.com/originals/c9/ea/65/c9ea654eb3a7398b1f702c758c1c4206.jpg", title: "Приколы с котиками", text: "Смешные моменты из жизни питомцев 😹" },
            { id: 3, src: "https://i.pinimg.com/originals/c9/ea/65/c9ea654eb3a7398b1f702c758c1c4206.jpg", title: "Футбольные трюки", text: "Невероятные голы и финты ⚽" },
            { id: 4, src: "https://i.pinimg.com/originals/c9/ea/65/c9ea654eb3a7398b1f702c758c1c4206.jpg", title: "Аниме-обзор", text: "Топ-10 аниме этой недели 🎌" },
            { id: 5, src: "https://i.pinimg.com/originals/c9/ea/65/c9ea654eb3a7398b1f702c758c1c4206.jpg", title: "Советы по отношениям", text: "Как найти общий язык с партнёром 💕" },
            { id: 6, src: "https://i.pinimg.com/originals/c9/ea/65/c9ea654eb3a7398b1f702c758c1c4206.jpg", title: "За кадром шоу", text: "Что не показывают в эфире 🎬" }
        ];
    }

    render() {
        this.parent.innerHTML = '';
        this.parent.insertAdjacentHTML('beforeend', '<div class="container"><aside class="sidebar" id="sidebar-host"></aside><main class="main-content" id="content-host"></main></div>');

        const sidebarHost = document.getElementById('sidebar-host');
        const contentHost = document.getElementById('content-host');

        const sidebar = new SidebarComponent(sidebarHost, this.onNavigate.bind(this));
        sidebar.render();

        contentHost.insertAdjacentHTML('beforeend', this.getHTML());

        const topBar = new TopBarComponent(this.pageRoot, this.onCategoryClick.bind(this));
        topBar.render();

        const data = this.getData();
        data.forEach(item => {
            const card = new ProductCardComponent(this.pageRoot);
            card.render(item, this.clickCard.bind(this));
        });
    }

    onNavigate(pageName) {
        if (pageName === 'home') import('../home/index.js').then(m => new m.HomePage(this.parent).render());
        else if (pageName === 'watch') this.render();
        else if (pageName === 'calculator') import('../calculator/index.js').then(m => new m.CalculatorPage(this.parent).render());
    }

    onCategoryClick(category) { console.log('Категория:', category); }
    clickCard(e) { console.log('ID карточки:', e.target.dataset.id); }
}
