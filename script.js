const buttonGerar = document.querySelector("button");
const imageAnimal = document.querySelector("img");
const nameAnimal = document.querySelector("h2")
const habitatAnimal = document.querySelector(".text-description")
const curiosidadeAnimal = document.querySelector("#text-curiosidade")

function gerarAnimal() {
  const animais = [
    { nome: "Dragão Azul", 
      imagem: "./assets/dragao-azul.jfif", 
      habitat: "Flutua na superfície de mares tropicais e subtropicais pelo mundo.",
      curiosidade: "Ele come águas-vivas venenosas como a Caravela-portuguesa e armazenha o veneno delas, ficando ainda mais venenoso." },

    { nome: "Formiga-Panda", 
      imagem: "./assets/formiga-panda.webp", 
      habitat:" Regiões áridas do Chile e da Argentina.",
      curiosidade: "Apesar do nome, não é uma formiga, mas sim uma vespa sem asas com uma picada muito dolorosa." },

    { nome: "Peixe-mao-rosa", 
      imagem: "./assets/peixe-mao-rosa.jpg", 
      habitat: "Águas rasas próximas à ilha da Tasmânia, na Austrália.",
      curiosidade: "Em vez de nadar muito, ele “anda” no fundo do mar usando as nadadeiras, que parecem pequenas mãos." },

    { nome: "Pichiego-menor", 
      imagem: "./assets/pichiego-menor.jpg", 
      habitat: "Regiões arenosas e secas da Argentina, onde cava túneis no solo.",
      curiosidade: "É o menor tatu do mundo e possui uma carapaça rosada que parece separada do corpo." },

    { nome: "Saola", 
      imagem: "./assets/saola.jpg", 
      habitat: "Florestas montanhosas e densas da cordilheira Annamita, entre Vietnã e Laos.",
      curiosidade: "É um dos mamíferos grandes mais raros do mundo, descoberto pela ciência apenas em 1992." },

    { nome: "Sapo-roxo", 
      imagem: "./assets/sapo-roxo.jfif", 
      habitat:" Florestas tropicais do oeste da Índia, vivendo quase sempre debaixo da terra.",
      curiosidade: "Ele passa quase o ano inteiro subterrâneo e só aparece na superfície por poucos dias durante a época de reprodução." },

    { nome: "Tubarão-duende", 
      imagem: "./assets/tubarao-duende.webp", 
      habitat: "Vive em águas profundas dos oceanos Pacífico, Atlântico e Índico.",
      curiosidade: "Sua mandíbula pode se projetar rapidamente para frente para capturar presas, algo raro entre tubarões." },
  ];

  const animalAleatorio = Math.floor(Math.random() * animais.length);
  const animalSelecionado = animais[animalAleatorio];
  imageAnimal.src = animalSelecionado.imagem;
  nameAnimal.textContent = animalSelecionado.nome;
  habitatAnimal.textContent = animalSelecionado.habitat;
  curiosidadeAnimal.textContent = animalSelecionado.curiosidade;  
}
buttonGerar.addEventListener("click", gerarAnimal);