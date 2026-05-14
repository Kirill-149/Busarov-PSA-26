import { MainPage } from "../main/index.js";
import { ProductComponent } from "../../components/product/index.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    async getData() {
        try {
            const response = await fetch(`http://localhost:3000/stocks/${this.id}`);
            if (!response.ok) throw new Error('Карточка не найдена');
            return await response.json();
        } catch (err) {
            console.error('Ошибка загрузки карточки:', err);
            return null;
        }
    }

    get pageRoot() {
        return document.getElementById('product-page');
    }

    getHTML() {
        return `<div id="product-page" style="width:100%; height:100%;"></div>`;
    }

    async render() {
        document.body.classList.add('show-product');
        this.parent.innerHTML = '';
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        const data = await this.getData();
        if (!data) {
            this.pageRoot.innerHTML = `<p style="color:white;padding:20px;">Ошибка загрузки</p>`;
            return;
        }

        const product = new ProductComponent(this.pageRoot);
        product.render(data);

        document.getElementById('back-button').addEventListener('click', () => {
            this.clickBack();
        });
    }

    clickBack() {
        document.body.classList.remove('show-product');
        const mainPage = new MainPage(this.parent);
        mainPage.render();
    }
}
