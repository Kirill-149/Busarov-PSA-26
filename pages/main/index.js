import { ProductCardComponent } from "../../components/product-card/index.js";
import { ProductPage } from "../product/index.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
    }

    async getData() {
        try {
            const response = await fetch('http://localhost:3000/stocks');
            if (!response.ok) throw new Error('Ошибка сети');
            return await response.json();
        } catch (err) {
            console.error('Не удалось загрузить карточки:', err);
            return [];
        }
    }

    get pageRoot() {
        return document.getElementById('main-page');
    }

    getHTML() {
        return `
            <div id="main-page" style="
                display: flex;
                flex-direction: row;
                flex-wrap: wrap;
                gap: 16px;
                padding: 20px;
                align-items: flex-start;
            "></div>
        `;
    }

    clickCard(e) {
        const cardId = e.target.closest('.product-card').dataset.id;
        const productPage = new ProductPage(this.parent, cardId);
        productPage.render();
    }

    async render() {
        this.parent.innerHTML = '';
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        const data = await this.getData();
        data.forEach((item) => {
            const productCard = new ProductCardComponent(this.pageRoot);
            productCard.render(item, this.clickCard.bind(this));
        });
    }
}
