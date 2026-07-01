const canvas =
document.getElementById("gameCanvas");


const ctx =
canvas.getContext("2d");



const box=20;



let snake;

let rat;

let direction;

let score;

let gameRunning;





function startGame(){


snake=[

{x:200,y:200},

{x:180,y:200},

{x:160,y:200}

];


rat=createRat();


direction="RIGHT";


score=0;


gameRunning=true;


document.getElementById("score")
.innerHTML=score;



document.getElementById("gameOver")
.style.display="none";



drawGame();


}







document.addEventListener(
"keydown",
function(e){


mobileMove(
e.key.replace("Arrow","").toUpperCase()
);


});








function mobileMove(move){


if(move==="UP" &&
direction!=="DOWN")

direction="UP";



if(move==="DOWN" &&
direction!=="UP")

direction="DOWN";



if(move==="LEFT" &&
direction!=="RIGHT")

direction="LEFT";



if(move==="RIGHT" &&
direction!=="LEFT")

direction="RIGHT";


}








function moveSnake(){


let head={

x:snake[0].x,

y:snake[0].y

};




if(direction==="UP")
head.y-=box;


if(direction==="DOWN")
head.y+=box;


if(direction==="LEFT")
head.x-=box;


if(direction==="RIGHT")
head.x+=box;





// wall collision


if(

head.x<0 ||

head.y<0 ||

head.x>=400 ||

head.y>=400

){

gameOver();

return;

}





snake.unshift(head);





// eat rat


if(

head.x===rat.x &&

head.y===rat.y

){


score++;


document.getElementById("score")
.innerHTML=score;


rat=createRat();


}

else{


snake.pop();


}



}








function createRat(){


return{


x:
Math.floor(Math.random()*20)*box,


y:
Math.floor(Math.random()*20)*box


};


}









function drawGame(){


ctx.fillStyle="#07100b";


ctx.fillRect(
0,
0,
400,
400
);




// rat

ctx.fillStyle="#ccc";

ctx.beginPath();

ctx.arc(
rat.x+10,
rat.y+10,
10,
0,
Math.PI*2
);

ctx.fill();





// snake


snake.forEach((part,index)=>{


ctx.shadowColor="#7cff00";

ctx.shadowBlur=15;


ctx.fillStyle=
index===0
?
"#d7ff00"
:
"#34c759";


ctx.beginPath();


ctx.roundRect(

part.x,

part.y,

18,

18,

7

);


ctx.fill();


ctx.shadowBlur=0;



});



}









function gameOver(){


gameRunning=false;



document.getElementById("finalScore")
.innerHTML=score;



document.getElementById("gameOver")
.style.display="flex";


}







document
.getElementById("restart")
.onclick=startGame;



document
.getElementById("playAgain")
.onclick=startGame;







setInterval(()=>{


if(gameRunning){

moveSnake();

drawGame();

}


},150);





startGame();