# Лабораторная работа №3. Разработка клиентского интерфейса на базе mock-объектов и динамических карточек

## 1. Цель и задачи

Цель работы: Изучение принципов построения динамических многостраничных пользовательских интерфейсов, организации асинхронного взаимодействия компонентов, работы со статическими структурами данных (mock-коллекциями), а также первичное знакомство с паттерном MVC, механизмами клиентского роутинга и правилами модульной структуризации медиаресурсов проекта.

Задачи проекта (в соответствии с заданием курса):

1. Спроектировать многостраничный интерфейс, включающий главную страницу со списком публикаций (index.html) и изолированные страницы детального просмотра исторических событий (baikal.html, gagarin.html, holy.html).

2. Организовать модульное хранение статических медиаресурсов (логотипы, обложки статей, слайды карусели), выделив под них специализированный независимый каталог.

3. Реализовать динамическую генерацию плиточной сетки карточек на основе локальной коллекции mock-объектов JavaScript.

4. Интегрировать сквозную навигационную панель с обязательной кнопкой «Домой» во все разработанные интерфейсы.

## 2. Структура файлов проекта

Итоговая древовидная структура расположения файлов в ветке lab3 (содержит только source-код пользователя и выделенный каталог ассетов):

```
PSA/
├── components/                    # Папка с компонентами
│   ├── back-button/               # Кнопка "назад"
│       ├── index.js               # Кнопка "назад"
│   ├── product/                   # Продукт
│       ├── index.js               # Продукт
│   ├── product-card/              # Страница продукта
│       ├── index.js               # Страница продукта
│
├── pages/                         # Папка страниц
│   ├── main/                      # Главная страница
│       ├── index.js               # Главная страница
│   ├── product/                   # Страница продукта
│       ├── index.js               # Страница продукта
│
├── calculator.html                # Главная страница (список карточек с фильтрацией)
├── script.js                      # Оптимизированная логика циклического слайдера
├── main.js                        # Точка входа
├── calculator.css                 # Единая каскадная таблица стилей (Flexbox сетка)
├── .gitignore                     # Файл исключений системного мусора
└── README.md                      # Документация и отчетность
```

## 3. Архитектура и ключевой код интерфейса

### 3.1 Реализация динамической отрисовки, добавления и удаления карточек

```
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
            { name: 'milana.kamyshek_15', text: 'Хочу передать привет из России', date: '2024-11-18', likes: 39 },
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
                <div style="
                    position: relative;
                    width: 50%;
                    height: 100%;
                    background: #111;
                    overflow: hidden;
                ">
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

                    <div id="carousel-track" style="
                        display: flex;
                        flex-direction: column;
                        height: 100%;
                        transition: transform 0.4s ease;
                    ">
                        ${imagesHTML}
                    </div>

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

                    <div style="padding: 14px 24px; border-bottom: 1px solid #2a2a2a;">
                        <span style="font-size: 15px; font-weight: bold;">Комментарии (11 600)</span>
                    </div>

                    <div style="flex: 1; overflow-y: auto; padding: 16px 24px;">
                        ${commentsHTML}
                    </div>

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
```

## 4. Скриншоты работы программы

<img width="1895" height="896" alt="image" src="https://github.com/user-attachments/assets/265e81c5-a89d-4941-a7d9-f1f3e8e3fb09" />

## 5. Заключение

В ходе выполнения лабораторной работы №3 были успешно закреплены навыки проектирования динамических интерфейсов, управляемых состоянием внутренних коллекций данных.
На практике освоены правила грамотной структуризации веб-проектов, требующие вынесения медиаконтента в изолированный каталог assets, что исключает замусоривание корня репозитория. Использование mock-объектов на стороне клиента продемонстрировало важность разделения данных (Model) и визуального интерфейса (View), а механизмы асинхронной генерации HTML-шаблонов через insertAdjacentHTML и деструктуризации узлов методом remove() позволили реализовать полноценное динамическое управление компонентами страницы в реальном времени.
