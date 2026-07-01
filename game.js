const canvas =
document.getElementById("gameCanvas");


const ctx =
canvas.getContext("2d");


const box = 20;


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


if(e.key==="ArrowUp" &&
direction!=="DOWN")

direction="UP";



if(e.key==="ArrowDown" &&
direction!=="UP")

direction="DOWN";



if(e.key==="ArrowLeft" &&
direction!=="RIGHT")

direction="LEFT";



if(e.key==="ArrowRight" &&
direction!=="LEFT")

direction="RIGHT";


});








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




// wall

if(

head.x<0 ||

head.y<0 ||

head.x>=400 ||

head.y>=400

){

gameOver();

return;

}




// body collision

for(let i=0;i<snake.length;i++){


if(

head.x===snake[i].x &&

head.y===snake[i].y

){

gameOver();

return;

}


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




// grid

ctx.strokeStyle="#10251a";


for(let i=0;i<400;i+=20){


ctx.beginPath();

ctx.moveTo(i,0);

ctx.lineTo(i,400);

ctx.stroke();



ctx.beginPath();

ctx.moveTo(0,i);

ctx.lineTo(400,i);

ctx.stroke();


}







drawRat(
rat.x,
rat.y
);





snake.forEach(
(part,index)=>{


drawSnake(

part.x,

part.y,

index===0

);


});


}








function drawSnake(x,y,head){



ctx.shadowColor="#7cff00";

ctx.shadowBlur=15;



ctx.fillStyle=head
?
"#d8ff00"
:
"#34c759";



ctx.beginPath();


ctx.roundRect(

x+1,

y+1,

18,

18,

7

);


ctx.fill();



ctx.shadowBlur=0;




if(head){


ctx.fillStyle="black";


ctx.beginPath();

ctx.arc(
x+7,
y+7,
2,
0,
Math.PI*2
);

ctx.fill();



ctx.beginPath();

ctx.arc(
x+14,
y+7,
2,
0,
Math.PI*2
);

ctx.fill();


}


}









function drawRat(x,y){


ctx.fillStyle="#bcbcbc";


ctx.beginPath();


ctx.ellipse(

x+10,

y+12,

12,

8,

0,

0,

Math.PI*2

);


ctx.fill();



ctx.fillStyle="#ff8fa3";


ctx.beginPath();

ctx.arc(
x+4,
y+4,
5,
0,
Math.PI*2
);

ctx.fill();



ctx.beginPath();

ctx.arc(
x+17,
y+4,
5,
0,
Math.PI*2
);

ctx.fill();



ctx.fillStyle="black";


ctx.beginPath();

ctx.arc(
x+17,
y+11,
2,
0,
Math.PI*2
);

ctx.fill();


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


},300);





startGame();