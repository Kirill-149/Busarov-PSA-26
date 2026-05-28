export class FilterComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML() {
        return `
            <div style="
                display: flex;
                gap: 10px;
                padding: 16px 20px 0;
                align-items: center;
            ">
                <input
                    id="filter-input"
                    type="text"
                    placeholder="Поиск по названию..."
                    style="
                        height: 36px;
                        padding: 0 12px;
                        border: 1px solid #ddd;
                        border-radius: 18px;
                        font-size: 14px;
                        width: 260px;
                        outline: none;
                    "
                />
                <button id="filter-btn" style="
                    height: 36px;
                    padding: 0 18px;
                    background: #fe2c55;
                    color: white;
                    border: none;
                    border-radius: 18px;
                    font-size: 14px;
                    cursor: pointer;
                ">Найти</button>
                <button id="filter-reset" style="
                    height: 36px;
                    padding: 0 18px;
                    background: #f2f2f2;
                    color: #333;
                    border: none;
                    border-radius: 18px;
                    font-size: 14px;
                    cursor: pointer;
                ">Сбросить</button>
            </div>
        `;
    }

    render(onFilter) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        const input = document.getElementById('filter-input');
        const btn = document.getElementById('filter-btn');
        const reset = document.getElementById('filter-reset');

        btn.addEventListener('click', () => {
            onFilter(input.value.trim());
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') onFilter(input.value.trim());
        });

        reset.addEventListener('click', () => {
            input.value = '';
            onFilter('');
        });
    }
}
