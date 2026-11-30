function esconderTudo() {
  document.getElementById("telaLink").style.display = "none";
  document.getElementById("telaTema1").style.display = "none";
  document.getElementById("telaTema2").style.display = "none";
  document.getElementById("telaTema3").style.display = "none";
  document.getElementById("telaTema4").style.display = "none";
}

// LINK
function mostrarLink() {
  esconderTudo();
  document.getElementById("telaLink").style.display = "block";
}

function confirmarLink() {
  if(document.getElementById("linkVideo").value == "") {
    alert("Cole o link primeiro");
    return;
  }
  esconderTudo();
  document.getElementById("areaIniciarLink").style.display = "block";
  document.getElementById("mensagem").innerText = "Link pronto. Clique em INICIAR.";
}

// TEMA - PASSO A PASSO
function mostrarTemaPasso1() {
  esconderTudo();
  document.getElementById("telaTema1").style.display = "block";
}

function irParaPasso2() {
  if(document.getElementById("temaVideo").value == "") {
    alert("Digite o tema");
    return;
  }
  document.getElementById("telaTema1").style.display = "none";
  document.getElementById("telaTema2").style.display = "block";
}

function irParaPasso3() {
  if(document.getElementById("quantidadeVideo").value == "") {
    alert("Digite 1 a 10");
    return;
  }
  document.getElementById("telaTema2").style.display = "none";
  document.getElementById("telaTema3").style.display = "block";
}

function irParaPasso4() {
  document.getElementById("telaTema3").style.display = "none";
  document.getElementById("telaTema4").style.display = "block";
}

function finalizarTema() {
  esconderTudo();
  let tema = document.getElementById("temaVideo").value;
  let qtd = document.getElementById("quantidadeVideo").value;
  let tipo = document.getElementById("tipoVideo").value;
  let rede = document.getElementById("redeVideo").value;
  document.getElementById("resumoTema").innerText = tema + " - " + qtd + " vídeos - " + tipo + " - " + rede;
  document.getElementById("areaIniciarTema").style.display = "block";
  document.getElementById("mensagem").innerText = "Tema pronto. Clique em INICIAR.";
}

// ESSA É A SUA FUNÇÃO, QUE JÁ ESTAVA CERTA - DEIXEI ELA AQUI
function baixarPorLink() {
  let link = document.getElementById("linkVideo").value;
  if(link == "") {
    alert("Cole o link primeiro");
    return;
  }
  document.getElementById("mensagem").innerText = "Efetuando download automático...";
  let a = document.createElement("a");
  a.href = link;
  a.download = "pkw-video.mp4";
  a.target = "_blank";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  document.getElementById("barraProgresso").style.width = "100%";
  document.getElementById("barraProgresso").innerText = "100%";
  document.getElementById("mensagem").innerText = "Download iniciado! Olha na sua pasta de Downloads.";
}

function baixarPorTemaFinal() {
  document.getElementById("mensagem").innerText = "Iniciando download por tema...";
}

function abrirBiblioteca() {
  document.getElementById("arquivoCelular").click();
}

function dividirVideo() {
  let minutos = prompt("Vídeo de quantos minutos? Ex: 3");
  let partes = prompt("Dividir em quantas partes? Ex: 3");
  document.getElementById("mensagem").innerText = "Dividindo " + minutos + " min em " + partes + " partes";
}

function converter916() {
  document.getElementById("mensagem").innerText = "Convertendo para 9:16";
}

function colocarLegenda() {
  document.getElementById("mensagem").innerText = "Colocando legenda";
}
