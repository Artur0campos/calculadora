const display = document.getElementById('resultado');


function clean(){
    return display.textContent = " "
}

function insert(element){
    return display.textContent = display.textContent + element
}

function calcular(){
    let resultado = display.innerHTML
    if(resultado){
        display.innerHTML = eval(resultado)
    }
    else{
        display.textContent = "ERRO!"
    }
}

function back(){
    return display.textContent = display.textContent.slice(0, -1)
}

