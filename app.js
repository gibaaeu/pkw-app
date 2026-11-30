function esconderTudo() {
  document.getElementById("telaLink").style.display = "none";
  document.getElementById("telaTema1").style.display = "none";
  document.getElementById("telaTema2").style.display = "none";
  document.getElementById("telaTema3").style.display = "none";
  document.getElementById("telaTema4").style.display = "none";
  document.getElementById("telaDescobrir").style.display = "none";
}

function voltarPrincipal() {
  esconderTudo();
  document.getElementById("mensagem").innerText = "Pronto para usar";
}

function limparTudo() {
  document.getElementById("linkVideo").value = "";
  document.getElementById("temaVideo").value = "";
  document.getElementById("quantidadeVideo").value = "";
  document.getElementById("temaDescobrir").value = "";
  document.getElementById("listaDescobrir").innerHTML = "";
  document.getElementById("areaIniciarLink").style.display = "none";
  document.getElementById("areaIniciarTema").style.display = "none";
  esconderTudo();
  document.getElementById("mensagem").innerText = "Limpou tudo. Pronto para usar";
}

// LINK
function mostrarLink() {
  esconderTudo();
  document.getElementById("telaLink").style.display = "block";
}

function confirmarLink() {
  let link = document.getElementById("linkVideo").value;
  if(link == "") {
    alert("Cole o link primeiro");
    return;
  }
  esconderTudo();
  document.getElementById("mostrarLinkColado").innerText = "Link: " + link;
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

// DESCOBRIR - NOVO
function mostrarDescobrir() {
  esconderTudo();
  document.getElementById("telaDescobrir").style.display = "block";
}

function descobrirVideos() {
  let tema = document.getElementById("temaDescobrir").value;
  let tipo = document.getElementById("tipoDescobrir").value;
  if(tema == "") {
    alert("Digite o tema para descobrir");
    return;
  }
  document.getElementById("listaDescobrir").innerHTML =
    "<div class='card-descobrir'><b>Descobrindo: " + tema + " - " + tipo + "</b><br>Exemplo 1: Vídeo viral sobre " + tema + "<br>Exemplo 2: Vídeo mais curtido sobre " + tema + "<br>Exemplo 3: Vídeo mais visualizado sobre " + tema + "</div>";
  document.getElementById("mensagem").innerText = "Descoberta pronta para: " + tema;
}

// DOWNLOAD - SUA FUNÇÃO QUE JÁ ESTAVA CERTA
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
