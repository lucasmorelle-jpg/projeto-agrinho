


let crescimentoPlanta = 0;
let nivelAgua = 100;
let mensagem = "Clique e segure para regar com consciência! 💧";

function setup() {
  createCanvas(500, 400);
}

function draw() {
  // Céu
  background(135, 206, 235);
  
  // Sol animado
  fill(255, 223, 0);
  noStroke();
  ellipse(420, 60, 70 + sin(frameCount * 0.05) * 5, 70 + sin(frameCount * 0.05) * 5);
  
  // Solo (Terra e Grama)
  fill(139, 69, 19);
  rect(0, 300, 500, 100);
  fill(34, 139, 34);
  rect(0, 290, 500, 10);
  
  // Desenho da Planta
  if (crescimentoPlanta > 0) {
    stroke(50, 205, 50);
    strokeWeight(6);
    // Caule crescendo
    line(250, 300, 250, 300 - crescimentoPlanta); 
    
    // Quando cresce o suficiente, nasce uma flor/fruto
    if (crescimentoPlanta >= 80) {
      noStroke();
      fill(255, 99, 71); // Tomate / Fruto
      ellipse(250, 300 - crescimentoPlanta, 25, 25);
      fill(34, 139, 34);
      ellipse(250, 308 - crescimentoPlanta, 10, 5); // Folhinha
    }
  } else {
    // Semente na terra
    fill(100, 50, 10);
    noStroke();
    ellipse(250, 305, 10, 7);
  }
  
  // Interface de Texto (HUD)
  noStroke();
  fill(0);
  textSize(18);
  text("Projeto Agrinho: Tecnologia no Campo", 20, 40);
  
  textSize(14);
  text("Reserva de Água: " + Math.ceil(nivelAgua) + "%", 20, 70);
  
  // Barra de água visual
  fill(200);
  rect(20, 80, 150, 15, 5);
  fill(0, 191, 255);
  rect(20, 80, map(nivelAgua, 0, 100, 0, 150), 15, 5);
  
  // Lógica de vitória ou Game Over
  if (crescimentoPlanta >= 100) {
    mensagem = "Sucesso! Você usou a água direitinho! 🌱🏆";
  } else if (nivelAgua <= 0 && crescimentoPlanta < 100) {
    mensagem = "A água acabou! Cuidado com o desperdício na irrigação. ⚠️";
  }
  
  fill(0);
  textAlign(CENTER);
  textSize(16);
  text(mensagem, width / 2, 230);
  textAlign(LEFT); // Reseta o alinhamento
  
  // Regador que segue o mouse
  desenharRegador(mouseX, mouseY);
  
  // Lógica de regar ao segurar o clique
  if (mouseIsPressed && nivelAgua > 0 && crescimentoPlanta < 100) {
    nivelAgua -= 0.4;
    crescimentoPlanta += 0.5;
    
    // Gotas de chuva caindo do regador
    fill(0, 191, 255);
    noStroke();
    ellipse(mouseX - 20, mouseY + 15, 4, 8);
    ellipse(mouseX - 15, mouseY + 25, 4, 8);
  }
}

// Função customizada para desenhar o regador
function desenharRegador(x, y) {
  push();
  translate(x, y);
  fill(100, 149, 237); // Azul do regador
  rect(-15, -10, 30, 20, 3); // Corpo
  rect(-25, -5, 10, 6); // Bico
  noFill();
  stroke(100, 149, 237);
  strokeWeight(3);
  arc(15, 0, 12, 12, -HALF_PI, HALF_PI); // Alça
  pop();
}