// Jogo de Adivinhação (1 a 100, 10 tentativas)
alert("Bem vindo ao jogo de adivinhação");
// Gerar número secreto entre 1 e 100
let numeroSecreto = 50; 

// Número de tentativas
let tentativas = 10;
let historicoDeAdivinhação = [];

while(tentativas > 0){
   let Palpite = Number(prompt("Digite um numero de 1 a 100: "));
    historicoDeAdivinhação.push(Palpite);
    if(Number.isNaN(Number(Palpite))){
        alert("O valor inserido não é válido!");
        tentativas++;
    }
    else if(Palpite === numeroSecreto){
        alert("🎉 Parabéns! Você acertou o número " + numeroSecreto + "!");
        break;

    } else if (Palpite < numeroSecreto){
        alert("O numero secreto é maior");
        
    } else if (Palpite > numeroSecreto){
        alert("O numero secreto é menor")
    }
  
     tentativas--;

     if(tentativas === 0){
        alert(" Fim de jogo! O número secreto era " + numeroSecreto + ".");
     } else{
        alert("Você ainda tem " + tentativas + " tentativas.");
     }
}
alert(`Aqui estão as tentativas: ${historicoDeAdivinhação}`);
