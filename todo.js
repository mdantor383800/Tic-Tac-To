const boxes = document.querySelectorAll('.box');
const resetBtn = document.querySelector('.btn');
const msg = document.querySelector('.msg');
const newBtn = document.querySelector('.newBtn');

let  turnO = true;
 
const winnerPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

boxes.forEach((box)=>{
    box.addEventListener('click', ()=>{
        if(turnO){
            box.innerText='0';
            turnO = false;
            box.disabled = true;
        }else{
            box.innerText = 'X';
            turnO = true;
            box.disabled = true;
        }
        checkWinner();
    });
});
const showWinner = (post1Val)=>{
    msg.innerText = `Congratulations, winner is ${post1Val}`;
    msg.classList.remove('hide');
    newBtn.classList.remove('hidden')
}
const boxDisable = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const boxEnable = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText ='';
    }
}
const resetGame = ()=>{
    turnO = true;
    boxEnable();
    msg.classList.add('hide');
    newBtn.classList.add('hidden')
    
}


const checkWinner = ()=>{
    for(let pattern of winnerPattern ){
            let post1Val = boxes [pattern[0]].innerText;
            let post2Val = boxes [pattern[1]].innerText;
            let post3Val = boxes [pattern[2]].innerText;
        if(post1Val != '' && post2Val != '' && post3Val != '') {
            if(post1Val === post2Val && post2Val === post3Val) {
                console.log('winner', post1Val)
                showWinner(post1Val);
                boxDisable();
            }
        }
    }
}

resetBtn.addEventListener("click", resetGame)
newBtn.addEventListener("click", resetGame)