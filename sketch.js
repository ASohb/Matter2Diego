const Motor= Matter.Engine,
      Mundo=Matter.World,
      Corpos= Matter.Bodies;

let mundo, motor; 
let plataforma= []; 

let jogador; 

function setup() {
  createCanvas(windowWidth, windowHeight);

  motor = Motor.create();
  mundo = motor.world; 

   plataforma.push( new Plataformas(100, height-100, 200,20));
   plataforma.push(new Plataformas(300, height -300, 200, 20));
   plataforma.push(new Plataformas(500, height -450, 200, 20));
   plataforma.push(new Plataformas(900, height -400, 200, 20));

   jogador = new Jogador(100, height-120,50, 50); 

}

function draw() {
  background("skyBlue");

  for (let plat of plataforma ){
      plat.mostrar();
  }

  jogador.mostrar();
  Motor.update(motor);
}

function windowResized(){
    resizeCanvas(windowWidth, windowHeight);
}