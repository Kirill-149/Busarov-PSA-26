import { MainPage } from "../main/index.js";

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
                display:flex;align-items:center;justify-content:center;
                width:100%;height:100vh;background:#1a1a1a;
            ">
                <div style="
                    background:#2a2a2a;padding:36px;border-radius:16px;
                    width:420px;display:flex;flex-direction:column;gap:16px;
                ">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                        <h2 style="color:white;margin:0;font-size:20px;">${title}</h2>
                        <button id="form-back" style="background:none;border:none;color:#aaa;font-size:22px;cursor:pointer;">✕</button>
                    </div>

                    <div style="display:flex;flex-direction:column;gap:6px;">
                        <label style="color:#aaa;font-size:13px;">URL картинки</label>
                        <input id="form-src" type="text" value="${src}" placeholder="https://..." style="padding:10px 12px;border-radius:8px;border:1px solid #444;background:#1a1a1a;color:white;font-size:14px;outline:none;"/>
                    </div>

                    <div style="display:flex;flex-direction:column;gap:6px;">
                        <label style="color:#aaa;font-size:13px;">Название</label>
                        <input id="form-title" type="text" value="${name}" placeholder="Название карточки" style="padding:10px 12px;border-radius:8px;border:1px solid #444;background:#1a1a1a;color:white;font-size:14px;outline:none;"/>
                    </div>

                    <div style="display:flex;flex-direction:column;gap:6px;">
                        <label style="color:#aaa;font-size:13px;">Описание</label>
                        <textarea id="form-text" placeholder="Описание" style="padding:10px 12px;border-radius:8px;border:1px solid #444;background:#1a1a1a;color:white;font-size:14px;outline:none;resize:vertical;min-height:80px;">${text}</textarea>
                    </div>
                </div>
            </div>
        `;
    }

    render() {
        document.body.classList.add('show-product');
        this.parent.innerHTML = '';
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        document.getElementById('form-back').addEventListener('click', () => this.goBack());
    }

    goBack() {
        document.body.classList.remove('show-product');
        new MainPage(this.parent).render();
    }
}
