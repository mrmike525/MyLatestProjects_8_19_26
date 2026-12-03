const number = document.querySelector('.number');

const randomNum = () => Math.floor(Math.random() * 10 + 1);
console.log(randomNum())
const button = document.querySelector(".button");

button.addEventListener('click', () => {
    number.innerText = randomNum();
})




function generateDiceFace(nums = 1, dice, numberObject) {
    for (let num = 0; num < nums; num++) {
        
        
        const { left, top } = numberObject[num] === undefined ? 0 : numberObject[num];
        console.log(left)
        console.log(num)
        //dice num which is also a div
        const diceNum = document.createElement('div');
        diceNum.innerText = "•";
        //dic num styles
        diceNum.style.color = "white";
        diceNum.style.fontSize = "40px";
        diceNum.style.position = "absolute";
        diceNum.style.left = left[num] === undefined ? "" : left[num];
        diceNum.style.top = top[num] === undefined ? "" : top[num];
        diceNum.style.transform = "translate(-50%, -50%)";
        // append dice, then append diceNum to body
        dice.append(diceNum);
        const body = document.body;
    body.append(dice);
    }
    
}


function generateDice(num, numberObject) {
    // dice element which is a div
    const dice = document.createElement('div');
    // dice styles
    dice.style.aspectRatio = "1/1";
    dice.style.width = "auto";
    dice.style.height = "100px";
    dice.style.backgroundColor = "black";
    dice.style.position = "relative";
    generateDiceFace(num, dice, numberObject)
}
const numberObject = [
            {
                id: "one",
                left: ["50%"],
                top: ["50%"]
            },
            {
                id: "two",
                left: ["10%", "80%"],
                top: ["50%", "80%"]
            }
];
        
generateDice(1, numberObject);
generateDice(2, numberObject)