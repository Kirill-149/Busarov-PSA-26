import { MainPage } from "../main/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";

export class FormPage {
    constructor(parent, data) {
        this.parent = parent;
        this.data = data;
        this.isEdit = data !== null;
    }

    getHTML() {
        const title = this.isEdit ? 'Редактировать карточку' : 'Новая карточка';
        const src   = this.data?.src   || '';
        const name  = this.data?.title || '';
        const text  = this.data?.text  || '';

        return `
            <div id="form-page" style="
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                width: 100%;
                height: 100vh;
                background: #1a1a1a;
            ">
                <div style="
                    background: #2a2a2a;
                    padding: 36px;
                    border-radius: 16px;
                    width: 420px;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                ">
                    <!-- Заголовок -->
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <h2 style="color: white; margin: 0; font-size: 20px;">${title}</h2>
                        <button id="form-back" style="
                            background: none; border: none;
                            color: #aaa; font-size: 22px; cursor: pointer;
                        ">✕</button>
                    </div>

                    <!-- Поле: URL картинки -->
                    <div style="display: flex; flex-direction: column; gap: 6px;">
                        <label style="color: #aaa; font-size: 13px;">URL картинки</label>
                        <input id="form-src" type="text" value="${src}" placeholder="https://..." style="
                            padding: 10px 12px;
                            border-radius: 8px;
                            border: 1px solid #444;
                            background: #1a1a1a;
                            color: white;
                            font-size: 14px;
                            outline: none;
                        "/>
                    </div>

                    <!-- Поле: Название -->
                    <div style="display: flex; flex-direction: column; gap: 6px;">
                        <label style="color: #aaa; font-size: 13px;">Название</label>
                        <input id="form-title" type="text" value="${name}" placeholder="Название карточки" style="
                            padding: 10px 12px;
                            border-radius: 8px;
                            border: 1px solid #444;
                            background: #1a1a1a;
                            color: white;
                            font-size: 14px;
                            outline: none;
                        "/>
                    </div>

                    <!-- Поле: Описание -->
                    <div style="display: flex; flex-direction: column; gap: 6px;">
                        <label style="color: #aaa; font-size: 13px;">Описание</label>
                        <textarea id="form-text" placeholder="Описание карточки" style="
                            padding: 10px 12px;
                            border-radius: 8px;
                            border: 1px solid #444;
                            background: #1a1a1a;
                            color: white;
                            font-size: 14px;
                            outline: none;
                            resize: vertical;
                            min-height: 80px;
                        ">${text}</textarea>
                    </div>

                    <!-- Ошибка -->
                    <div id="form-error" style="color: #fe2c55; font-size: 13px; display: none;"></div>

                    <!-- Кнопка сохранить -->
                    <button id="form-submit" style="
                        padding: 12px;
                        background: #fe2c55;
                        color: white;
                        border: none;
                        border-radius: 8px;
                        font-size: 15px;
                        font-weight: bold;
                        cursor: pointer;
                    ">${this.isEdit ? 'Сохранить' : 'Создать'}</button>
                </div>
            </div>
        `;
    }

    showError(msg) {
        const el = document.getElementById('form-error');
        el.textContent = msg;
        el.style.display = 'block';
    }

    render() {
        document.body.classList.add('show-product');
        this.parent.innerHTML = '';
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        document.getElementById('form-back').addEventListener('click', () => {
            this.goBack();
        });

        document.getElementById('form-submit').addEventListener('click', () => {
            const src   = document.getElementById('form-src').value.trim();
            const title = document.getElementById('form-title').value.trim();
            const text  = document.getElementById('form-text').value.trim();

            if (!src || !title || !text) {
                this.showError('Заполните все поля');
                return;
            }

            const body = { src, title, text };

            if (this.isEdit) {
                ajax.patch(stockUrls.updateStockById(this.data.id), body, (data, status) => {
                    if (status === 200) {
                        this.goBack();
                    } else {
                        this.showError('Ошибка сохранения');
                    }
                });
            } else {
                ajax.post(stockUrls.createStock(), body, (data, status) => {
                    if (status === 201) {
                        this.goBack();
                    } else {
                        this.showError('Ошибка создания');
                    }
                });
            }
        });
    }

    goBack() {
        document.body.classList.remove('show-product');
        const mainPage = new MainPage(this.parent);
        mainPage.render();
    }
}
