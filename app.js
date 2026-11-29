// FUNÇÃO 1 - BAIXAR POR LINK - 1 vídeo só
function baixarPorLink() {
  let link = document.getElementById("linkVideo").value;
  if(link == "") {
    alert("Cole o link primeiro");
    return;
  }
  document.getElementById("mensagem").innerText = "Baixando vídeo do link: " + link;
}

// FUNÇÃO 2 - BAIXAR POR TEMA - 1 a 10 vídeos
function baixarPorTema() {
  let tema = document.getElementById("temaVideo").value;
  let quantidade = document.getElementById("quantidadeVideo").value;
  let tipo = document.getElementById("tipoVideo").value;
  let rede = document.getElementById("redeVideo").value;

  if(tema == "" || quantidade == "") {
    alert("Digite o tema e a quantidade de 1 a 10");
    return;
  }
  document.getElementById("mensagem").innerText = 
    "Buscando " + quantidade + " vídeos sobre " + tema + " - " + tipo + " - " + rede;
}

// FUNÇÃO 3 - BIBLIOTECA DO CELULAR
function abrirBiblioteca() {
  document.getElementById("arquivoCelular").click();
  document.getElementById("mensagem").innerText = "Escolha um vídeo da sua biblioteca";
}

// FUNÇÃO 4 - DIVIDIR VÍDEO
function dividirVideo() {
  let minutos = prompt("Vídeo de quantos minutos? Ex: 3");
  let partes = prompt("Dividir em quantas partes? Ex: 3");
  document.getElementById("mensagem").innerText = 
    "Dividindo vídeo de " + minutos + " minutos em " + partes + " partes";
}

// FUNÇÃO 5 - CONVERTER PARA 9:16
function converter916() {
  document.getElementById("mensagem").innerText = "Convertendo para 9:16 vertical";
}

// FUNÇÃO 6 - LEGENDA AUTOMÁTICA
function colocarLegenda() {
  document.getElementById("mensagem").innerText = "Colocando legenda branca com borda preta";
}
