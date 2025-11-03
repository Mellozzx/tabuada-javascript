window.alert("Olá, seja bem vindo ao jogo da tabuada");
let nome = (prompt("Qual o seu nickname?"));
let numero = Number(prompt(`${nome}, Digite um número de 1 a 10`));
for(let i=0; i <= 10; i++){
        console.log(`${i} X ${numero} = ${1*numero}`)
}
