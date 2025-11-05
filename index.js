//O numero aleatorio
var numeroAleatorio = Math.floor(Math.random() *1000 + 1);
var numeroGerado = document.getElementById('numGerado');
numeroGerado.innerHTML = `O número Gerado foi ${numeroAleatorio}`

//dia atual
var data = new Date();
var hj = document.getElementById('hj');
hj.innerHTML = `Hoje é ${data.toLocaleDateString('pt-BR')} e são ${data.toLocaleTimeString('pt-BR')}`;

//data de 'x' dias atras
var dataSubtrair = new Date();
dataSubtrair.setDate(data.getDate() - numeroAleatorio)
console.log(dataSubtrair.toLocaleString('pt-BR'))

//numero/3
var nuAdicionar = parseInt(numeroAleatorio /3)
var dividido = document.getElementById('divisao')
dividido.innerHTML = `A divisão do numero ${numeroAleatorio} por 3 é igual a ${nuAdicionar}`

//adicionado as horas
data.setHours(data.getHours() + nuAdicionar);
var hora = data.toLocaleString('pt-BR')
console.log(data.toLocaleString('pt-BR'))


var subtrair = document.getElementById('n');
subtrair.textContent = `A ${numeroAleatorio} dias atrás era dia ${dataSubtrair.toLocaleDateString('pt-BR')} `;

var adicionando = document.getElementById('adicionando');
adicionando.innerHTML = `Daqui a ${nuAdicionar} horas será dia ${hora}  horas e`

hora = data.getHours();

var comercial = document.getElementById('com');
var img = document.getElementById('ft');

if (hora >= 8 && hora < 18){
    comercial.innerHTML = 'será horário comercial'
    img.src = "open.PNG"
    
}else{
    comercial.innerHTML = 'não estará em horario de comercial'
    img.src = "close.jpg"
}
