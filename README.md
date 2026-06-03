# Лабораторная работа №6. Перенос бизнес-логики фильтрации на бэкенд и оптимизация сетевых запросов

## 1. Цель и задачи

Цель работы: Получение навыков проектирования распределенной бизнес-логики веб-приложений, перенос вычислительных операций фильтрации массивов данных с клиентской стороны (фронтенд) на серверную (бэкенд), освоение механизмов имитации задержек сетевого конвейера и управления кэшированием ответов в браузере.

Задачи проекта (в соответствии с заданием курса):

1. Модифицировать серверный роутер Express, добавив специализированный эндпоинт /api/articles/special для обработки параметров двойной фильтрации.

2. Перенести алгоритм проверки вхождения слов в заголовок и текст статей из фронтенда в сервис бэкенда, обеспечив обработку входящих query-параметров.

3. Реализовать на стороне клиента механизм искусственной 5-секундной задержки отправки сетевого пакета с помощью асинхронных таймеров.

4. Внедрить механизм пробоя кэша браузера (cache busting) путем динамического добавления уникальной временной метки в строку URL-запроса.

5. Зафиксировать и верифицировать успешное прохождение fetch-запроса GET /api/articles/special во вкладке Network (Сеть) инструментов разработчика DevTools.

## 2. Структура файлов проекта

Итоговая древовидная структура расположения файлов в ветке lab6 (содержит только source-код пользователя):

```
PSA/
├── components/                    # Папка с компонентами
│   ├── filter/                    # Фильтр
│       └── index.js               # Фильтр
│   ├── product/                   # Продукт
│       └── index.js               # Продукт
│   └── product-card/              # Страница продукта
│       └── index.js               # Страница продукта
│
├── pages/                         # Папка страниц
│   ├── main/                      # Главная страница
│       └── index.js               # Главная страница
│   ├── product/                   # Страница продукта
│       └── index.js               # Страница продукта
│   └── form/                      # Добавление карточки
│       └── index.js               # Добавление карточки
│
├── modules/                       # Папка модулей
│   ├── ajax.js                    # Аякс
│   └── stockUrls.js               # Стоковые ссылки
│
├── calculator.html                # Главная страница (список карточек с фильтрацией)
├── script.js                      # Оптимизированная логика циклического слайдера
├── main.js                        # Точка входа
├── calculator.css                 # Единая каскадная таблица стилей (Flexbox сетка)
├── .gitignore                     # Файл исключений системного мусора
└── README.md                      # Документация и отчетность
```

## 3. Архитектура и ключевой код управления данными

### 3.1 Реализация

```
class Ajax {
    get(url, callback) {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.send();
        xhr.onreadystatechange = () => {
            if (xhr.readyState === 4) this._handleResponse(xhr, callback);
        };
    }

    post(url, data, callback) {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', url);
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.send(JSON.stringify(data));
        xhr.onreadystatechange = () => {
            if (xhr.readyState === 4) this._handleResponse(xhr, callback);
        };
    }

    patch(url, data, callback) {
        const xhr = new XMLHttpRequest();
        xhr.open('PATCH', url);
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.send(JSON.stringify(data));
        xhr.onreadystatechange = () => {
            if (xhr.readyState === 4) this._handleResponse(xhr, callback);
        };
    }

    delete(url, callback) {
        const xhr = new XMLHttpRequest();
        xhr.open('DELETE', url);
        xhr.send();
        xhr.onreadystatechange = () => {
            if (xhr.readyState === 4) this._handleResponse(xhr, callback);
        };
    }

    _handleResponse(xhr, callback) {
        try {
            const data = xhr.responseText ? JSON.parse(xhr.responseText) : null;
            callback(data, xhr.status);
        } catch (e) {
            console.error('Ошибка парсинга JSON:', e);
            callback(null, xhr.status);
        }
    }
}

export const ajax = new Ajax();
```

## 4. Заключение

В ходе выполнения лабораторной работы №6 были успешно освоены технологии проектирования полноценной распределенной архитектуры веб-приложений.
На практике отработаны методы связывания асинхронных таймеров фронтенда с REST-эндпоинтами Express-сервера. Реализация механизма динамической генерации уникальных строк URL позволила решить проблему нежелательного кэширования пакетов. Перенос тяжелых операций перебора коллекций методом .filter() на сторону Node.js позволил значительно повысить общую производительность интерфейса и минимизировать избыточный сетевой трафик, заложив основу для масштабирования проекта под работу с реальными базами данных.
