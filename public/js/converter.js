// ここからコードを書いてください
const setupConverter = () => {

    // DOM要素の取得
    const converterForm = document.querySelector(".converter-form");
    const converterInput = document.querySelector(".converter-input");
    const converterFrom = document.querySelector(".converter-from");
    const converterTo = document.querySelector(".converter-to");
    const converterResult = document.querySelector(".converter-result");

    // 初期値のデータセット
    const lengthUnit = [
        { name: "meter", base: 1 },
        { name: "kilometer", base: 1000 },
        { name: "centimeter", base: 0.01 },
        { name: "millimeter", base: 0.001 },
        { name: "inch", base: 0.0254 }, 
        { name: "foot", base: 0.3048 },
        { name: "yard", base: 0.9144 },
        { name: "mile", base: 1609.344 }
    ];

    // select .converter-from と .converter-to 内の option要素を作る
    lengthUnit.forEach((unit) => {
        const optionFrom = document.createElement("option");
        optionFrom.value = unit.base;
        optionFrom.textContent = unit.name;
        converterFrom.appendChild(optionFrom);

        const optionTo = document.createElement("option");
        optionTo.value = unit.base;
        optionTo.textContent = unit.name;
        converterTo.appendChild(optionTo);
    });

    // option の初期値を設定する
    converterFrom.selectedIndex = 0;
    converterTo.selectedIndex = 1;


    // Inputが渡ってきた際の処理
    const createResultMessage = () => {

        // input validation
        const inputValue = parseFloat(converterInput.value);
        if(isNaN( inputValue )){
            converterResult.querySelector(".converter-message").innerHTML
                = "Please enter a valid number";
            return;
    
        } else { // 変換計算
            const fromBase = lengthUnit[converterFrom.selectedIndex].base;
            const toBase = lengthUnit[converterTo.selectedIndex].base;
            const fromUnit = lengthUnit[converterFrom.selectedIndex].name;
            const toUnit = lengthUnit[converterTo.selectedIndex].name;
    
            const resultValue = ((inputValue * fromBase) / toBase).toFixed(3);
    
            // 画面に表示するメッセージを作成
            const resultMessage = `${inputValue} ${fromUnit} = ${resultValue} ${toUnit}`;
    
            return converterResult.querySelector(".converter-message").innerHTML = resultMessage;
        }
    }


    // リアルタイムに変換されるようにする
    converterForm.addEventListener("input", createResultMessage);
    converterForm.addEventListener("change", createResultMessage);
}

export default setupConverter;