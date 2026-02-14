let display=document.getElementById("display");
let buttons=document.querySelectorAll(".btn");
let operators = ["+", "-", "*", "/"];

buttons.forEach(function(btn){
    btn.addEventListener("click",function(){
        let value=btn.value;
        if(value==="AC"){
            display.value="";
        }
        else if(value==="DEL"){
            display.value=display.value.slice(0,-1);
        }
        else if (value === "%") {
            display.value = display.value / 100;
        }
        else if (value === "=") {
            display.value = eval(display.value);
        }

       else {
        let lastChar = display.value.slice(-1);
        if (operators.includes(lastChar) && operators.includes(value)) {
            return;
        }
        display.value += value;
    }
});
});