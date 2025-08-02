# 🧩 13/100 React Tabs Component with Drag & Drop

Универсальный компонент вкладок с поддержкой drag & drop, кастомными стилями (`bookmarklet` / `switcher`), удалением и добавлением вкладок. Реализовано в рамках челленджа **"100 проектов"**.

## 📦 Стек

-   **React** + **TypeScript**
-   **HTML5 Drag and Drop API**
-   **SCSS**
-   **Lucide Icons**

## 🎯 Функционал

-   🔁 Drag & Drop вкладок с визуальным смещением и placeholder’ом
-   ➕ Добавление новых вкладок (до 10)
-   ❌ Удаление вкладок
-   🎨 Переключение стилей вкладок через проп style (bookmarklet / switcher)
-   ✅ Синхронизация activeTab при reorder-е

## 🖌 Кастомизация

Стили разделены по типам через className, задаваемый по пропу style:

-   bookmarklet — классический внешний вид с рамками и белым активным tab’ом.
-   switcher — минималистичный стиль с нижней полоской и цветом акцента.

## 🔧 Установка

```bash
# 1. Клонируй репозиторий
git clone https://github.com/dmitrychervochkin/13-tabs.git

# 2. Перейди в папку проекта
cd 13-tabs

# 3. Установи зависимости
npm install

# 4. Запусти в dev-режиме
npm run dev
```

![Превью](./public/preview.mov)
