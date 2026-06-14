const formulario = document.getElementById("formCadastro");
const modal = document.getElementById("modal");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    modal.style.display = "flex";

});

document.getElementById("confirmar")
.addEventListener("click", function(){

    modal.style.display = "none";

    alert("Dados enviados com sucesso!");

    formulario.reset();

});

document.getElementById("cancelar")
.addEventListener("click", function(){

    modal.style.display = "none";

});