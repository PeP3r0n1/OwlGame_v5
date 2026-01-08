const canvas = document.getElementById('floresta');
const ctx = canvas.getContext('2d');

//==========================================
//FUNDO
//==========================================
const fundo =new Image();
fundo.src ='pixil-frame-0 (2).png';//Cria o background

//==========================================
//CORUJA
//==========================================
const owlImg =new Image();
owlImg.src ='pixilart-drawing.gif';


let owl = {
    x : 50,
    y : 400,
    width : 50,
    height : 50
};

//==========================================
//ARVORES
//==========================================
const treeImg =new Image();//cria arvore(obstaculo)
treeImg.src ='pixil-frame-0 (4).png';

const coconutImg =new Image();//cria arvore(obstaculo)
coconutImg.src ='pixil-frame-0 (1) - cópia.png';

const rockImg =new Image();//cria arvore(obstaculo)
rockImg.src ='pixil-frame-0 - cópia.png';

//==========================================
//LISTA DE OBSTACULOS
//==========================================
let walls =[ 
    { x : canvas.width, y : 300, width : 100, height : 250, Speed : 3, img : treeImg},
    { x : canvas.width+20, y : 250, width : 85, height : 300, Speed : 2, img : coconutImg},
    { x : canvas.width+30, y : 370, width : 150, height : 150, Speed : 4, img : rockImg}
];

//==========================================
//COLISÃO
//==========================================
function collision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
 }

//==========================================
//LOOP
//==========================================
function update() {
    
    //desenha o fundo
    ctx.drawImage(fundo, 0, 0, canvas.width, canvas.height);

    //desenha a coruja
    ctx.drawImage(owlImg, owl.x, owl.y, owl.width, owl.height);

    //percorre todas as arvores
    walls.forEach(w=> {

    //desenha as arvores
    ctx.drawImage(w.img, w.x, w.y, w.width, w.height);

    //movimento das arvores
    w.x = w.x - w.Speed;

    //limite da tela
if (w.x + w.width<0) {
    w.x = canvas.width+Math.random()*400;
}

//==========================================
//COLISÃO
//==========================================
if (collision(owl, w)) {
    console.log('Colisão detectada');
    
    //parar movimento das arvores
    w.Speed = 0;
}
    });
    requestAnimationFrame(update);
}

update();