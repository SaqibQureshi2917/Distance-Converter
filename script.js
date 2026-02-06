function convert() {
            // Values get karna
            const inputVal = document.getElementById("inputValue").value;
            const fromUnit = document.getElementById("fromUnit").value;
            const toUnit = document.getElementById("toUnit").value;
            const resultDisplay = document.getElementById("resultText");

            // Agar input box khali hai
            if (inputVal === "") {
                resultDisplay.innerHTML = "Enter Any Value...";
                return;
            }

            let result;
            let val = parseFloat(inputVal);

            // Conversion Logic
            if (fromUnit === toUnit) {
                result = val;
            } 
            else if (fromUnit === "meters" && toUnit === "kilometers") {
                result = val / 1000;
            } 
            else if (fromUnit === "kilometers" && toUnit === "meters") {
                result = val * 1000;
            }

            resultDisplay.innerHTML = `<b>${val}</b> ${fromUnit} is equal to <b>${result}</b> ${toUnit}`;
        }