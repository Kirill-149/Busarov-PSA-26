export class ProductCardComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(data) {
        return `
            <div class="product-card" data-id="${data.id}" style="
                width: 220px;
                height: 300px;
                border-radius: 12px;
                overflow: hidden;
                cursor: pointer;
                flex-shrink: 0;
                flex-grow: 0;
            ">
                <img src="${data.src}" alt="картинка" style="
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                ">
            </div>
        `;
    }

    addListeners(data, listener) {
        document.querySelector(`.product-card[data-id="${data.id}"]`)
            .addEventListener("click", listener);
    }

    render(data, listener) {
        const html = this.getHTML(data);
        this.parent.insertAdjacentHTML('beforeend', html);
        this.addListeners(data, listener);
    }
}
