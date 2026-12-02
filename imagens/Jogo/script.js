let tela = document.querySelector("#tela");
let pincel = tela.getContext("2d");
let msg = document.querySelector("#mensagem");
tela.width = 1600;
tela.height = 800;
pincel.scale(2, 2);

function foto(nome) {
  let i = new Image();
  i.src = "imagens/" + nome;
  return i;
}

let img = {
  heroi: foto("heroi.png"), inimigo: foto("inimigo.png"), moeda: foto("moeda.png"),
  nuvem: foto("nuvem.png"), morro: foto("morro.png"), arvore: foto("arvore.png"), bandeira: foto("bandeira.png")
};

let heroi = { x: 60, y: 200, largura: 46, altura: 56, vy: 0, chao: false, virado: false };
let fase = 1, pontos = 0, ganhou = false, cam = 0, tempo = 0;
let tamanho = 3200, ceu1 = "#4FB6F0", ceu2 = "#DFF6FF";
let chao = [], blocos = [], moedas = [], inimigos = [], bandeira = {}, teclas = {};

function montarFase(f) {
  fase = f;
  heroi.x = 60; heroi.y = 200; heroi.vy = 0; heroi.chao = false; heroi.virado = false;
  pontos = 0; ganhou = false; cam = 0;

  if (fase == 1) {
    tamanho = 3200; ceu1 = "#4FB6F0"; ceu2 = "#DFF6FF";
    chao = [{ x: 0, y: 340, largura: 900, altura: 60 }, { x: 1000, y: 340, largura: 900, altura: 60 }, { x: 2020, y: 340, largura: 1180, altura: 60 }];
    blocos = [{ x: 300, y: 250, largura: 120, altura: 24 }, { x: 520, y: 190, largura: 120, altura: 24 }, { x: 1150, y: 250, largura: 120, altura: 24 }, { x: 1400, y: 200, largura: 160, altura: 24 }, { x: 2200, y: 250, largura: 120, altura: 24 }, { x: 2450, y: 190, largura: 120, altura: 24 }];
    moedas = [{ x: 345, y: 205 }, { x: 565, y: 145 }, { x: 720, y: 300 }, { x: 1195, y: 205 }, { x: 1465, y: 155 }, { x: 2245, y: 205 }, { x: 2495, y: 145 }];
    inimigos = [{ x: 650, min: 480, max: 850, vel: 1.5, vivo: true }, { x: 1500, min: 1250, max: 1850, vel: 2, vivo: true }, { x: 2400, min: 2100, max: 2740, vel: 2.5, vivo: true }];
    bandeira = { x: 3060, y: 220, largura: 60, altura: 120 };
    msg.textContent = "Fase 1: Pegue as moedas e chegue na bandeira!";
  } else {
    tamanho = 3500; ceu1 = "#2B1B4D"; ceu2 = "#F28B50";
    chao = [{ x: 0, y: 340, largura: 750, altura: 60 }, { x: 880, y: 340, largura: 750, altura: 60 }, { x: 1780, y: 340, largura: 800, altura: 60 }, { x: 2720, y: 340, largura: 780, altura: 60 }];
    blocos = [{ x: 260, y: 250, largura: 110, altura: 24 }, { x: 470, y: 185, largura: 110, altura: 24 }, { x: 770, y: 265, largura: 90, altura: 24 }, { x: 1060, y: 240, largura: 120, altura: 24 }, { x: 1640, y: 260, largura: 100, altura: 24 }, { x: 2000, y: 220, largura: 130, altura: 24 }, { x: 2600, y: 265, largura: 95, altura: 24 }, { x: 2980, y: 230, largura: 120, altura: 24 }];
    moedas = [{ x: 300, y: 205 }, { x: 510, y: 140 }, { x: 800, y: 220 }, { x: 1105, y: 195 }, { x: 1675, y: 215 }, { x: 2045, y: 175 }, { x: 2635, y: 220