const buttonE1 = document.getElementById("roll-button");
const dice1E1 = document.getElementById("dice1");
const dice2E1 =document.getElementById("dice2");
const rollHistoryE1 = document.getElementById("roll-history")

let history = [];

//Triada de datos con colores dinamicos
function rollDice(){
    const roll1 = Math.floor(Math.random() * 6) + 1;
    const roll2 = Math.floor(Math.random() * 6) + 1;

    dice1E1.innerHTML = getDiceFace(roll1);
    dice2E1.innerHTML = getDiceFace(roll2);

    dice1E1.style.color = getDiceColor(roll1);
    dice2E1.style.color = getDiceColor(roll2);

    const sum = roll1 + roll2;
    history.push({roll1, roll2, sum});
    updateRollHistory();
}
//Actualizar historial
function updateRollHistory(){
    rollHistoryE1.innerHTML = "";
    history.forEach((item,index) =>{
        const li = document.createElement("li");
        li.innerHTML = `Tiro ${index + 1}: <span>${getDiceFace(item.roll1)}</span> + <span>${getDiceFace(item.roll2)}</span> = <strong>${item.sum}</strong>`;
        rollHistoryE1.appendChild(li);
    });

}
    //Simbolo de dado
    function getDiceFace(num){
        switch (num){
            case 1: return "&#98456"
            case 2: return "&#9857"
            case 3: return "&#9858"
            case 4: return "&#9859"
            case 5: return "&#9860"
            case 6: return "&#9861"
            default: return "";
        }
    }
    function getDiceColor(num){
        switch(num){
            case 1: return "red"
            case 2: return "orange"
            case 3: return "yellow"
            case 4: return "green"
            case 5: return "blue"
            case 6: return "purple"
            default: return "black"
        }
    }


//Evento de boton con animacion y rebote
buttonE1.addEventListener("click", () => {
    dice1E1.classList.add("roll-animation");
    dice2E1.classList.add("roll-animation");

    setTimeout(() =>{
        dice1E1.classList.remove("roll-animation");
        dice2E1.classList.remove("roll-animation");
        rollDice();
    },1000);
});
