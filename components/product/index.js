export class ProductComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getImages(src) {
        return [src, src, src];
    }

    getHTML(data) {
        const images = this.getImages(data.src);
        const imagesHTML = images.map((s, i) => `
            <img src="${s}" alt="слайд ${i + 1}" style="
                width: 100%;
                height: 100%;
                object-fit: cover;
                flex-shrink: 0;
            ">
        `).join('');

        const comments = [
            { name: 'milana.kamyshek_15', text: 'Хочу привет от всех городов России', date: '2024-11-18', likes: 39 },
            { name: 'Хто я?', text: 'Ну надо делат как показано а не как хочешь', date: '2024-11-19', likes: 12 },
            { name: 'user_three', text: 'Очень классное видео, давай ещё!', date: '2024-11-20', likes: 7 },
        ];

        const commentsHTML = comments.map(c => `
            <div style="margin-bottom: 20px; display: flex; gap: 10px; align-items: flex-start;">
                <div style="
                    width: 36px; height: 36px; border-radius: 50%;
                    background: #333; flex-shrink: 0;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 14px; color: #aaa;
                ">👤</div>
                <div style="flex: 1;">
                    <div style="display: flex; justify-content: space-between;">
                        <span style="font-weight: bold; font-size: 13px; color: #fff;">${c.name}</span>
                        <span style="color: #555; font-size: 12px;">${c.date}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
                        <span style="font-size: 14px; color: #ddd;">${c.text}</span>
                        <span style="color: #aaa; font-size: 13px; flex-shrink:0; margin-left: 12px;">♡ ${c.likes}</span>
                    </div>
                </div>
            </div>
        `).join('');

        return `
            <div id="product-inner" style="
                display: flex;
                width: 100%;
                height: 100%;
            ">
                <!-- ===== ЛЕВАЯ ЧАСТЬ: карусель ===== -->
                <div style="
                    position: relative;
                    width: 50%;
                    height: 100%;
                    background: #111;
                    overflow: hidden;
                ">
                    <!-- Кнопка выхода -->
                    <button id="back-button" style="
                        position: absolute;
                        top: 16px; left: 16px;
                        z-index: 10;
                        width: 40px; height: 40px;
                        border-radius: 50%;
                        border: none;
                        background: rgba(255,255,255,0.2);
                        color: white;
                        font-size: 18px;
                        cursor: pointer;
                        backdrop-filter: blur(4px);
                        display: flex; align-items: center; justify-content: center;
                    ">✕</button>

                    <!-- Слайды -->
                    <div id="carousel-track" style="
                        display: flex;
                        flex-direction: column;
                        height: 100%;
                        transition: transform 0.4s ease;
                    ">
                        ${imagesHTML}
                    </div>

                    <!-- Кнопка вверх -->
                    <button id="carousel-up" style="
                        position: absolute;
                        right: 16px; top: calc(50% - 56px);
                        z-index: 10;
                        width: 40px; height: 40px;
                        border-radius: 50%;
                        border: none;
                        background: rgba(255,255,255,0.25);
                        color: white; font-size: 20px;
                        cursor: pointer;
                        backdrop-filter: blur(4px);
                    ">∧</button>

                    <!-- Кнопка вниз -->
                    <button id="carousel-down" style="
                        position: absolute;
                        right: 16px; top: calc(50% + 16px);
                        z-index: 10;
                        width: 40px; height: 40px;
                        border-radius: 50%;
                        border: none;
                        background: rgba(255,255,255,0.25);
                        color: white; font-size: 20px;
                        cursor: pointer;
                        backdrop-filter: blur(4px);
                    ">∨</button>

                    <!-- Индикаторы -->
                    <div id="carousel-dots" style="
                        position: absolute;
                        bottom: 16px; left: 50%;
                        transform: translateX(-50%);
                        display: flex; gap: 6px;
                    ">
                        ${images.map((_, i) => `
                            <div class="carousel-dot" data-index="${i}" style="
                                width: 8px; height: 8px; border-radius: 50%;
                                background: ${i === 0 ? 'white' : 'rgba(255,255,255,0.4)'};
                                transition: background 0.3s;
                                cursor: pointer;
                            "></div>
                        `).join('')}
                    </div>
                </div>

                <!-- ===== ПРАВАЯ ЧАСТЬ: инфо ===== -->
                <div style="
                    width: 50%;
                    height: 100%;
                    background: #1a1a1a;
                    color: white;
                    display: flex;
                    flex-direction: column;
                    box-sizing: border-box;
                    overflow: hidden;
                ">
                    <!-- Шапка: автор -->
                    <div style="padding: 24px 24px 16px; border-bottom: 1px solid #2a2a2a;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <div style="
                                width: 48px; height: 48px; border-radius: 50%;
                                background: #fe2c55;
                                display: flex; align-items: center; justify-content: center;
                                font-weight: bold; font-size: 20px; flex-shrink: 0;
                            ">А</div>
                            <div style="flex: 1; min-width: 0;">
                                <div style="font-weight: bold; font-size: 15px;">${data.title}</div>
                                <div style="color: #888; font-size: 13px; margin-top: 2px;">@author · 2024-01-01</div>
                            </div>
                            <button style="
                                background: #fe2c55;
                                color: white; border: none;
                                border-radius: 4px;
                                padding: 8px 16px;
                                font-size: 14px; font-weight: bold;
                                cursor: pointer; flex-shrink: 0;
                            ">Подписаться</button>
                        </div>

                        <!-- Описание -->
                        <div style="margin-top: 14px; color: #ccc; font-size: 14px; line-height: 1.5;">
                            ${data.text}
                        </div>

                        <!-- Статистика -->
                        <div style="display: flex; gap: 20px; margin-top: 14px; color: #aaa; font-size: 14px;">
                            <span>❤️ 7.9M</span>
                            <span>💬 11.6K</span>
                            <span>🔖 126.5K</span>
                        </div>
                    </div>

                    <!-- Заголовок комментариев -->
                    <div style="padding: 14px 24px; border-bottom: 1px solid #2a2a2a;">
                        <span style="font-size: 15px; font-weight: bold;">Комментарии (11 600)</span>
                    </div>

                    <!-- Список комментариев (скроллится) -->
                    <div style="flex: 1; overflow-y: auto; padding: 16px 24px;">
                        ${commentsHTML}
                    </div>

                    <!-- Кнопка войти -->
                    <div style="padding: 16px 24px; border-top: 1px solid #2a2a2a;">
                        <button style="
                            width: 100%; padding: 14px;
                            background: #fe2c55; color: white;
                            border: none; border-radius: 40px;
                            font-size: 15px; font-weight: bold;
                            cursor: pointer;
                        ">💬 Войти, чтобы прокомментировать</button>
                    </div>
                </div>
            </div>
        `;
    }

    render(data) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(data));
        this.initCarousel();
    }

    initCarousel() {
        const track = document.getElementById('carousel-track');
        const dots = document.querySelectorAll('.carousel-dot');
        const total = track.children.length;
        let current = 0;

        const update = () => {
            track.style.transform = `translateY(${-current * 100}%)`;
            dots.forEach((d, i) => {
                d.style.background = i === current
                    ? 'white'
                    : 'rgba(255,255,255,0.4)';
            });
        };

        document.getElementById('carousel-down').addEventListener('click', () => {
            if (current < total - 1) { current++; update(); }
        });

        document.getElementById('carousel-up').addEventListener('click', () => {
            if (current > 0) { current--; update(); }
        });

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                current = +dot.dataset.index;
                update();
            });
        });
    }
}
