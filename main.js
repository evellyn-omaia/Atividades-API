let botao = document.getElementById("btn-dog")
botao.addEventListener("click", carregarUsuarios )

async function carregarUsuarios(){
let response = await fetch("https://dog.ceo/api/breeds/image/random");

let data =  await response.json();

let imagem = document.getElementById("mydog");
imagem.src = data.message;
console.log(data.message);

}
