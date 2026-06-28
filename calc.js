const result = document.getElementById('result');
result.value = "0";


const numberButtons = document.querySelectorAll('.number');
let shouldResetScreen = false;

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        const number = button.textContent;

        const currentNumber = result.value.split(/[+\-×÷]/).pop();
        if (number === "." && currentNumber.includes(".")) return;

        if (result.value === "0" || shouldResetScreen) {
            if (number === ".") {
                result.value = result.value.replace(/0$/, "") + "0."; 
            } else {
                result.value = number;
            }
            shouldResetScreen = false;
        } else {
            result.value += number;
        }
    });
});


const operatorButtons = document.querySelectorAll('.operator');

const ops = ['÷', '×', '-', '+'];

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        const operator = button.textContent;
        const last = result.value.slice(-1);
        if (ops.includes(last)) {
            result.value = result.value.slice(0, -1) + operator;
        } else {
            result.value += operator;
        }
        shouldResetScreen = false;
    });
});





const equalsBtn = document.getElementById('equals');


equalsBtn.addEventListener('click', ()=>{

    try{

        let expression = result.value
            .replace(/×/g, '*')     
            .replace(/÷/g, '/');



            let raw = eval(expression);
            result.value = parseFloat(raw.toFixed(10));

            shouldResetScreen = true;


    } catch(error){
        result.value = "Error";
    }
    

});


const clearBtn = document.getElementById('clear');
clearBtn.addEventListener('click', ()=>{

    result.value = "0";
});


const plusMinusBtn = document.getElementById('plusminus');

plusMinusBtn.addEventListener('click', ()=>{
    if (result.value !== "0" && result.value !== "Error") {

        result.value = (parseFloat(result.value) * -1).toString();
        shouldResetScreen = false;
    
    
    }

});



const percentBtn = document.getElementById('percent');


percentBtn.addEventListener('click', ()=>{
    if (result.value !== "0" && result.value !== "Error") {
        result.value = (parseFloat(result.value) / 100).toString();
        shouldResetScreen = false;
    }
    
});