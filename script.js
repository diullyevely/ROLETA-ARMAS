const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

const spinBtn = document.getElementById("spin");
const result = document.getElementById("result");

const desafios = [

"🏆 DESERT",
"👥 UMP",
"🔫 SPAS12 ",
"🎮 M1014",
"🤝 AC80",
"🚫 CARAPINA",
"🎒 SKS",
"⚡ XM8",

];

const cores=[

"#ff4df5",
"#ff7af6",
"#d04fff",
"#8c3fff",
"#ff3ad7",
"#ff66c4",
"#bf4fff",
"#ff5bf2",
"#ff33aa",
"#ff88ff",
"#ff55dd"

];

let rotation=0;
let spinning=false;



function desenharRoleta(){

const total=desafios.length;

const angulo=
(2*Math.PI)/total;

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

ctx.save();

ctx.translate(
325,
325
);

ctx.rotate(
rotation
);

for(let i=0;i<total;i++){

ctx.beginPath();

ctx.fillStyle=
cores[i];

ctx.moveTo(
0,
0
);

ctx.arc(
0,
0,
315,
i*angulo,
(i+1)*angulo
);

ctx.fill();

ctx.save();

ctx.rotate(
i*angulo+
angulo/2
);

ctx.fillStyle=
"white";

ctx.font=
"bold 14px Poppins";

ctx.textAlign=
"right";

ctx.fillText(
desafios[i],
275,
5
);

ctx.restore();

}

ctx.restore();

}

desenharRoleta();



spinBtn.addEventListener(
"click",
()=>{

if(spinning)return;

spinning=true;

const voltas=
5+
Math.random()*5;

const rotacaoFinal=
rotation+
(voltas*2*Math.PI);

const inicio=rotation;

const duracao=5000;

const tempoInicial=
Date.now();


function animar(){

const tempo=
Date.now()-
tempoInicial;

const progresso=
Math.min(
tempo/duracao,
1
);

const ease=
1-
Math.pow(
1-progresso,
3
);

rotation=
inicio+
(
(rotacaoFinal-inicio)
*ease
);

desenharRoleta();

if(progresso<1){

requestAnimationFrame(
animar
);

}else{

spinning=false;

mostrarResultado();

}

}

animar();

});



function mostrarResultado(){

const total=
desafios.length;

const angulo=
360/total;

/* ajuste da seta */
const ponteiro=90;

let graus=
(rotation*180/Math.PI);

graus=
(graus+ponteiro)%360;

const indice=
Math.floor(
((360-graus)%360)
/angulo
);

result.innerHTML=
desafios[indice];

}