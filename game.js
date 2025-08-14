let boxes = document.querySelectorAll(".box");
let button = document.querySelector("#btn");
let newbtn = document.querySelector(".newgame");
let msgcontainor = document.querySelector(".msg-containor");
let msg = document.querySelector(".msg");

let turnx = true;
let count = 0;
const winPatterns = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [0, 4, 8], // diagonal
    [2, 4, 6]  // diagonal
];


const resetGame = () => {
    turnx = true;
    count = 0;
    enableboxes();
    msgcontainor.classList.add("hide");
};
boxes.forEach ((box) => {
    box.addEventListener("click" , () => {
            console.log("Box was clicked");

            if(turnx == true) {
                box.innerText = "X";
                box.style.color = "Red";
                box.style.fontSize = "80px";
                box.style.fontWeight = "bold";
                turnx = false;
            } else {
                box.innerText= "O";
                box.style.color = "Blue";
                box.style.fontSize = "80px";
                box.style.fontWeight = "bold";
                turnx = true;
            }
            box.disabled = true;
            //checkwinner();
            count++;

            let iswinner = checkwinner();

            if (count === 9 && !iswinner) {
                    Drawgame();
            }
    });
});     
                const Drawgame = () => {
                    msg.innerText = `Game was Draw, Try again`;
                    msgcontainor.classList.remove("hide");
                    disableboxes();
                };

                let  disableboxes =  () => {
                    for (let box of boxes) {
                        box.disabled = true;
                    }

                    };
                let  enableboxes =  () => {
                    for (let box of boxes) {
                        box.disabled = false;
                        box.innerHTML = "";
                    }
                    };

                           
                const showWinner = (winner) => {
                     msg.innerText = `Congratulations, winner is ${winner}`;
                     msgcontainor.classList.remove("hide");
                     disableboxes();
                };

const checkwinner = () => {
    for (let pattren of winPatterns) {
        let pos1val = boxes[pattren[0]].innerText;
        let pos2val = boxes[pattren[1]].innerText;
        let pos3val = boxes[pattren[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if(pos1val === pos2val && pos2val === pos3val) {
                console.log("winner",pos1val);
                showWinner(pos1val);
                return true;   
            }
        }
        
    } 
     return false;
};

newbtn.addEventListener("click", resetGame);
button.addEventListener("click", resetGame);



