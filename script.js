let gameSequence =[];
let userSequence =[];
let h3=document.querySelector('h3');
let buttons =['yellow','green','red','blue'];
let redbody =document.querySelector('body');
let highScore =0;
let dis =document.querySelector('.highscore');

let started =false;
let level =0;

document.addEventListener('keypress',function(){
    if (started==false) {
        console.log("Game started");
        started=true;
        levelUp();
    }
});


function checkAns(idx){
    if (userSequence[idx] == gameSequence[idx]) {
        if(userSequence.length == gameSequence.length){
           setTimeout(levelUp,500);
        }
    }
    else{
        wrong();
        reset();
    }
}

function wrong(){
    redbody.classList.add('redbg');
    setTimeout(function(){
        redbody.classList.remove('redbg');
    },200);
}

function gameflashBtn(btn){
    btn.classList.add('flashBtn');
    setTimeout(function(){
       btn.classList.remove('flashBtn');
    },200);
}
function userflashBtn(btn){
    btn.classList.add('flashBtn');
    btn.classList.add('btngreen');
    setTimeout(function(){
       btn.classList.remove('flashBtn');
       btn.classList.remove('btngreen');
    },200);
}

function levelUp(){
    if(highScore<level){
        highScore=level;
        dis.innerText =`High Score : ${highScore} `;
    }


    level++;
    h3.innerText=`Level ${level}`;
    let ri =Math.floor(Math.random() *4);
    let rc =buttons[ri];
    let flashb = document.querySelector(`.${rc}`);
    gameSequence.push(rc);
    console.log(rc);
    gameflashBtn(flashb);
    userSequence =[];
}

function btnPressed(){
    let btn = this;
    userflashBtn(btn);
    let usercolor =btn.getAttribute('id');
    userSequence.push(usercolor);
    console.log(usercolor);
    
    checkAns(userSequence.length-1);    
}

let allbtn =document.querySelectorAll('.btn');
for(let btnpressed of allbtn){
    btnpressed.addEventListener('click',btnPressed);
}

function reset(){
    h3.innerText=`Game Over! Your score was ${level}. Press any key to start again`;
        started = false;
        level =0;
        gameSequence=[];
        userSequence=[];
}