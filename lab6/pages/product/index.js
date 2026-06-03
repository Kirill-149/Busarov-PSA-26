import { MainPage } from "../main/index.js";
import { FormPage } from "../form/index.js";
import { ProductComponent } from "../../components/product/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    async getData() {
        const { data, status } = await ajax.get(stockUrls.getStockById(this.id));
        if (status === 200 && data) {
            this.renderData(data);
        } else {
            console.error('Ошибка загрузки:', status);
        }
    }

    renderData(data) {
        const product = new ProductComponent(this.pageRoot);
        product.render(data, this.clickEdit.bind(this), this.clickDelete.bind(this));
        document.getElementById('back-button').addEventListener('click', () => this.clickBack());
    }

    get pageRoot() { return document.getElementById('product-page'); }

    getHTML() { return `<div id="product-page" style="width:100%;height:100%;"></div>`; }

    clickEdit(data) { new FormPage(this.parent, data).render(); }

    async clickDelete() {
        const { status } = await ajax.delete(stockUrls.removeStockById(this.id));
        if (status === 204) this.clickBack();
        else alert('Ошибка удаления');
    }

    render() {
        document.body.classList.add('show-product');
        this.parent.innerHTML = '';
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
        this.getData();
    }

    clickBack() {
        document.body.classList.remove('show-product');
        new MainPage(this.parent).render();
    }
}
