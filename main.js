import { HomePage } from "./pages/home/index.js";

document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('root');
    if (!root) {
        console.error('Элемент #root не найден');
        return;
    }
    const homePage = new HomePage(root);
    homePage.render();
});
