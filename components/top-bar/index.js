export class TopBarComponent {
    constructor(parent, onCategoryClick) {
        this.parent = parent;
        this.onCategoryClick = onCategoryClick;
    }

    getHTML() {
        return `
            <div id="top-bar" class="top-bar">
                <button id="btn_all" class="top-bar-btn">Все</button>
                <button id="btn_music" class="top-bar-btn">Пение и танцы</button>
                <button id="btn_humor" class="top-bar-btn">Юмор</button>
                <button id="btn_sport" class="top-bar-btn">Спорт</button>
                <button id="btn_anime" class="top-bar-btn">Аниме и комиксы</button>
                <button id="btn_relashionship" class="top-bar-btn">Отношения</button>
                <button id="btn_show" class="top-bar-btn">Шоу</button>
                <button id="btn_lipsink" class="top-bar-btn">Липсинк</button>
                <button id="btn_routine" class="top-bar-btn">Повседневность</button>
            </div>
        `;
    }

    addListeners() {
        document.querySelectorAll('.top-bar-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const category = e.currentTarget.id.replace('btn_', '');
                if (this.onCategoryClick) this.onCategoryClick(category);
            });
        });
    }

    render() {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
        this.addListeners();
    }
}
