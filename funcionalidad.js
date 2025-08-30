function cambiarOrden() {
  let siteBody = document.querySelector(".siteBody");
  if (siteBody.style.display == "flex") {
    siteBody.style.display = "block"; // Pasa a columnas
  } else {
    siteBody.style.display = "flex"; // vuelve a filas
  }
}

function cambiarTitulo() {
  let titulo = document.getElementById("tituloPrincipal");
  if (titulo.innerText == "Parcial 1-Programacion Web") {
    titulo.innerText = "HTML & CSS: Curso práctico avanzado";
    document.title = "HTML & CSS: Curso práctico avanzado"; // <- cambia también la pestaña
  } else {
    titulo.innerText = "Parcial 1-Programacion Web";
    document.title = "Parcial 1-Programacion Web";
  }
}

function cambiarEstilo() {
  let subtitulos = document.querySelectorAll(".subtitulo");
  let parrafo = document.querySelectorAll(".Parrafo");

  for (let i = 0; i < subtitulos.length; i++) {
    if (subtitulos[i].style.color == "black") {
      subtitulos[i].style.color = "red";
    } else {
      subtitulos[i].style.color = "black";
    }
  }

  for (let i = 0; i < parrafo.length; i++) {
    parrafo[i].style.fontFamily = "fantasy";
}
}
