const atempt = document.getElementById("att");
const send = document.getElementById("send")
const atempts = document.getElementById("atts");
const count = document.getElementById("count");
const title = document.getElementById("title");
const background = document.querySelector(".corpo");
const label = document.getElementById("label");
const atemptsArray = [];
let acabou = false;

const numeroSurpresa = Math.round(Math.random() * 100);


send.addEventListener('click', function() {
        if(atempt.value.trim != "" && atempt.value > 0 && atempt.value <= 100 && !atemptsArray.includes(atempt.value) && acabou != true){
        atemptsArray.push(atempt.value)
        if (atempt.value > numeroSurpresa){
            atempts.innerHTML = "Menor que : " + atempt.value;
            background.style.backgroundColor = "rgb(200, 255, 0)";
        }
        else if(atempt.value < numeroSurpresa){
            atempts.innerHTML = "Maior que : " + atempt.value;
            background.style.backgroundColor = "rgb(255, 230, 0)";
        }
        else {
            atempts.innerHTML = "<b>O valor é : " + atempt.value + "</b>";
            count.innerHTML = "Tentativas : " + atemptsArray.length;
            title.innerHTML = "Você acertou o número!"
            background.style.backgroundColor = "rgb(0, 87, 4)";
            background.style.color = "white";
            send.style.display = "none";
            label.innerHTML = "<u>Parabéns!</u>"
            acabou = true;
        }
        count.innerHTML = "Tentativas : " + atemptsArray.length;
    }  
})