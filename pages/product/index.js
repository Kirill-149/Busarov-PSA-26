import { MainPage } from "../main/index.js";
import { ProductComponent } from "../../components/product/index.js";
import { BackButtonComponent } from "../../components/back-button/index.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    getData() {
        return {
            id: this.id,
            src: "https://i.pinimg.com/originals/c9/ea/65/c9ea654eb3a7398b1f702c758c1c4206.jpg",
            title: `Акция ${this.id}`,
            text: "Подробное описание выбранной акции."
        };
    }

    get pageRoot() {
        return document.getElementById('product-page');
    }

    getHTML() {
        return `<div id="product-page" class="d-flex flex-column align-items-center gap-3"></div>`;
    }

    render() {
        document.body.classList.add('show-product');

        this.parent.innerHTML = '';
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        const backButton = new BackButtonComponent(this.pageRoot);
        backButton.render(this.clickBack.bind(this));

        const product = new ProductComponent(this.pageRoot);
        product.render(this.getData());
    }

    clickBack() {
        document.body.classList.remove('show-product');

        const mainPage = new MainPage(this.parent);
        mainPage.render();
    }
}
