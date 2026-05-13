import { MainPage } from "../main/index.js";
import { ProductComponent } from "../../components/product/index.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    getData() {
        return {
            id: this.id,
            src: "https://i.pinimg.com/originals/c9/ea/65/c9ea654eb3a7398b1f702c758c1c4206.jpg",
            title: `Видео ${this.id}`,
            text: "Подробное описание выбранного видео. Здесь может быть любая информация о ролике."
        };
    }

    get pageRoot() {
        return document.getElementById('product-page');
    }

    getHTML() {
        return `<div id="product-page" style="width:100%; height:100%;"></div>`;
    }

    render() {
        document.body.classList.add('show-product');
        this.parent.innerHTML = '';
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        const product = new ProductComponent(this.pageRoot);
        product.render(this.getData());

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
