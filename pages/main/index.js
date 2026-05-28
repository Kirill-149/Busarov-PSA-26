import { ProductCardComponent } from "../../components/product-card/index.js";
import { FilterComponent } from "../../components/filter/index.js";
import { ProductPage } from "../product/index.js";
import { FormPage } from "../form/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
    }

    getData(title = '') {
        ajax.get(stockUrls.getStocks(title), (data, status) => {
            if (status === 200 && data) {
                this.renderCards(data);
            } else {
                console.error('Ошибка загрузки карточек:', status);
            }
        });
    }

    get pageRoot() {
        return document.getElementById('main-page');
    }

    get cardsRoot() {
        return document.getElementById('cards-container');
    }

    getHTML() {
        return `
            <div id="main-page" style="display: flex; flex-direction: column; width: 100%;">

                <!-- Верхняя панель: фильтр + кнопка добавить -->
                <div style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 16px 20px 0;
                ">
                    <div id="filter-wrapper"></div>
                    <button id="btn-add-card" style="
                        height: 36px;
                        padding: 0 18px;
                        background: #fe2c55;
                        color: white;
                        border: none;
                        border-radius: 18px;
                        font-size: 14px;
                        font-weight: bold;
                        cursor: pointer;
                        margin-right: 20px;
                    ">+ Добавить</button>
                </div>

                <!-- Карточки -->
                <div id="cards-container" style="
                    display: flex;
                    flex-direction: row;
                    flex-wrap: wrap;
                    gap: 16px;
                    padding: 20px;
                    align-items: flex-start;
                "></div>
            </div>
        `;
    }

    renderCards(data) {
        this.cardsRoot.innerHTML = '';
        data.forEach((item) => {
            const productCard = new ProductCardComponent(this.cardsRoot);
            productCard.render(item, this.clickCard.bind(this));
        });
    }

    clickCard(e) {
        const cardId = e.target.closest('.product-card').dataset.id;
        const productPage = new ProductPage(this.parent, cardId);
        productPage.render();
    }

    render() {
        this.parent.innerHTML = '';
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        const filterWrapper = document.getElementById('filter-wrapper');
        const filter = new FilterComponent(filterWrapper);
        filter.render((title) => {
            this.getData(title);
        });

        document.getElementById('btn-add-card').addEventListener('click', () => {
            const formPage = new FormPage(this.parent, null);
            formPage.render();
        });

        this.getData();
    }
}
