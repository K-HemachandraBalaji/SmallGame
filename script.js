let boxes=document.querySelectorAll("#box");
let htag=document.querySelector("#winner");
let cls=document.querySelector(".firstdiv");
let newgame=document.querySelector("#newgame");
let resetgame=document.querySelector("#reset");
let true0=true;
const winarr=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [3,4,5],
    [6,7,8],
    [2,5,8],
    [2,4,6],
];
const resetGame=()=>{
    true0=true;
    enableboxes();
    cls.classList.add("firstdiv");
    reset();
}
const reset=()=>{
    for(let box of boxes){
        box.innerText="";
    }
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(true0){
            box.innerText="O";
            true0=false;
        }
        else{
            box.innerText="X";
            true0=true;
        }
        box.disabled=true; 
        checkwinner();  
    });

});
const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
    }
}
const showwinner=(winner)=>{
    htag.innerText=`Congratulations.winner is ${winner}`;
    cls.classList.remove("firstdiv");
    disableboxes();

}
const checkwinner=()=>{
    for(let match of winarr){
        let var1=boxes[match[0]].innerText;
        let var2=boxes[match[1]].innerText;
        let var3=boxes[match[2]].innerText;
        if(var1!="" && var2!="" && var3!=""){
            if(var1===var2 && var2===var3){
                showwinner(var1);
            }
        }
        
    }

}
newgame.addEventListener("click",resetGame);
resetgame.addEventListener("click",resetGame);
