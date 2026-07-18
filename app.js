const boxes = document.querySelectorAll(".box");
const reset = document.querySelector(".reset-btn");
const turn = document.querySelector(".turn");
const winner = document.querySelector(".winner");

let counter = 0;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]


function checkWinner(){

    for(let i = 0 ; i < winPatterns.length ; i++){
        //for(let j = 0 ; j<3 ; j++){
            //for(let k = 0 ; k<9 ; k++) {

                if(boxes[winPatterns[i][0]].textContent ===  boxes[winPatterns[i][1]].textContent && boxes[winPatterns[i][0]].textContent === boxes[winPatterns[i][2]].textContent  && boxes[winPatterns[i][0]].textContent != ""){
                    boxes.forEach(function(box){
                        box.disabled = true;
                    })
                    return true;
                }
                
                //}
           // }
        }
    
            return false;
}




let currentPlayer = "X"

boxes.forEach(function(box){

    box.addEventListener("click" , function(e){
        
        if(box.innerHTML === ""){

            if(currentPlayer === "X"){
                box.innerHTML = "X";
                currentPlayer = "O";
                turn.innerHTML = "Player O's Turn";

                counter++;

                if(checkWinner())
                {
                    winner.innerHTML = "🎉 X Winner 🎉";
                    return;
                }
                else if (counter === 9) {
                        winner.innerHTML = "🎉 DRAW 🎉";
                        boxes.forEach(function(box){
                            box.disabled = true;
                    })
                }

      
            }
             else if (currentPlayer === "O"){
                box.innerHTML = "O";
                currentPlayer = "X";
                turn.innerHTML = "Player X's Turn";

                counter++;

                if(checkWinner())
                {
                    winner.innerHTML = "🎉 O Winner 🎉";
                    return;
                }
                else if (counter === 9) {
                        winner.innerHTML = "🎉 DRAW 🎉";
                        boxes.forEach(function(box){
                            box.disabled = true;
                    });
                }

            }
             

        }

    });

    

});

    


reset.addEventListener("click" , function(e){

        boxes.forEach(function(box){
            box.innerHTML = "";
            box.disabled = false;
        });

        winner.innerHTML = "";
        turn.innerHTML = "Player X's Turn";
        currentPlayer = "X";
        counter = 0;
})





    


