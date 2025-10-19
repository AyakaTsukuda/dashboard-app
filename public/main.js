// ここからコードを書いてください
import setupTabs from "./js/tabs.js";
import setupConverter from "./js/converter.js";


// サイドバーのメニューをクリックすると表示が変わる
document.addEventListener("DOMContentLoaded", (event) => {
    event.preventDefault;
    setupTabs();
    setupConverter();
});



