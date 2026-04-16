export class SidebarComponent {
    constructor(parent, onNavigate) {
        this.parent = parent;
        this.onNavigate = onNavigate;
    }

    getHTML() {
        return `
            <div class="header">
                <button id="logo-btn" class="logo-btn" data-page="home">TikTok</button>
                <button id="btn_search" class="search-btn">
                    <svg class="search-icon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path></svg>
                    Поиск
                </button>
            </div>
            <button id="btn_recommend" class="side-btn">
                <svg class="side-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                Рекомендации
            </button>
            <button id="btn_watch" class="side-btn" data-page="watch">
                <svg class="side-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"></path></svg>
                Смотреть
            </button>
            <button id="btn_subscribtions" class="side-btn">
                <svg class="side-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><polyline points="16 11 20 15 16 19"></polyline><line x1="20" y1="15" x2="8" y2="15"></line></svg>
                Подписки
            </button>
            <button id="btn_translation" class="side-btn">
                <svg class="side-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><line x1="12" y1="3" x2="12" y2="7"></line><line x1="8" y1="5" x2="12" y2="3"></line><line x1="16" y1="5" x2="12" y2="3"></line><line x1="7" y1="13" x2="7" y2="18"></line><line x1="12" y1="11" x2="12" y2="18"></line><line x1="17" y1="14" x2="17" y2="18"></line></svg>
                Трансляция
            </button>
            <button id="btn_upload" class="side-btn">
                <svg class="side-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3" ry="3"></rect><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                Загрузить
            </button>
            <button id="btn_profile" class="side-btn">
                <svg class="side-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"></circle><path d="M12 14c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5z"></path></svg>
                Профиль
            </button>
            <button id="btn_calculator" class="side-btn" data-page="calculator">
                <svg class="side-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="16" y1="14" x2="16" y2="14"></line><rect x="6" y="10" width="4" height="4" rx="1"></rect><rect x="10" y="10" width="4" height="4" rx="1"></rect><rect x="14" y="10" width="4" height="4" rx="1"></rect><rect x="6" y="14" width="4" height="4" rx="1"></rect><rect x="10" y="14" width="4" height="4" rx="1"></rect><rect x="14" y="14" width="4" height="4" rx="1"></rect></svg>
                Калькулятор
            </button>
        `;
    }

    addListeners() {
        document.querySelectorAll('[data-page]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const page = e.currentTarget.dataset.page;
                if (this.onNavigate) this.onNavigate(page);
            });
        });
    }

    render() {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
        this.addListeners();
    }
}
