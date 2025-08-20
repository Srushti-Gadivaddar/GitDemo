let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-button");
let newgamebtn = document.querySelector("#new-game");
let newConat = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let drawBtn = document.querySelector("#new-game2")

let turnO = true;

const disabled = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
}

const enable = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (winner) => {
    msg.innerText = ` Congratulations, Winner is ${winner}`;
    newConat.classList.remove("hide");
    disabled();
}

const draw = (count) => {
    if(count == 9) {
        msg.innerText = `ohh! it's Draw let's try again`;
        newConat.classList.remove("hide");
        disabled();
    }
}

const winPtr = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [3, 4, 5],
    [6, 7, 8],
    [2, 5, 8],
    [2, 4, 6]
];

const resetGame = () => {
    let turnO = true;
    enable();
    newConat.classList.add("hide");
}



boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("the box was clicked");
        count++;
        console.log(count);
        if(turnO) {
            box.innerText = "O";
            box.style.color = "#8dd0fc";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
            box.style.color = "#ddb4f6";
        }
        box.disabled = true;
        draw(count);
        checkWinner();
    });
});

let count = 0;

const checkWinner = () => {
    for(let pattern of winPtr) {
        let posi1 = boxes[pattern[0]].innerText;
        let posi2 = boxes[pattern[1]].innerText;
        let posi3 = boxes[pattern[2]].innerText;
       if(posi1 != "" && posi2 != "" && posi3 != "") {
           if(posi1 === posi2 && posi2 === posi3) {
            console.log("Winner" ,posi1.innerText );

            showWinner(posi1);
            
           }
       }

    }
};

newgamebtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);
drawBtn.addEventListener("click", resetGame);