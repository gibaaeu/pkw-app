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
