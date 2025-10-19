// ここからコードを書いてください

const setupTabs = () => {
    // DOM要素の取得
    const dataTabHome = document.querySelector('[data-tab="home"]');
    const dataTabConverter = document.querySelector('[data-tab="converter"]');
    const idHome = document.getElementById("home");
    const idConverter = document.getElementById("converter");

    // ホームメニューがクリックされたらホーム画面を表示する
    dataTabHome.addEventListener('click',(event)=>{
        event.preventDefault();
        idConverter.classList.toggle('hidden');
        idHome.classList.remove('hidden');
    });

    // converterメニューがクリックされたらコンバーター画面を表示する
    dataTabConverter.addEventListener('click',(event)=>{
        event.preventDefault();
        idHome.classList.toggle('hidden');
        idConverter.classList.remove('hidden');
    });
}

export default setupTabs;