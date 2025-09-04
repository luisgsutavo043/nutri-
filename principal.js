//muda o nome a partir do seletor de classe
var subtitulo = document.querySelector(".subtitulo");
var titulo = document.querySelector(".titulo");
titulo.textContent = "luis Nutriçao";
subtitulo.textContent = "Meus pacientes";

//acesar a tag tr - paciente Paulo
var paciente = document.querySelector ("#primeiro-paciente");

for(var i = 0; < paciente.length; i++){//seleciona o conteudo da tag
    var tdPeso = paciente.querySelector(".info-peso");
    
    var peso = tdPeso.textContent;
    
    //seleciona o conteudo altura da tag
    var tdAltura = paciente.querySelector(".info-altura");
    
    var altura = tdAltura.textContent;
    
    //calcula o imc
    var imc = peso / (altura * altura);
    
    // acessa e altera imc
    var tdImc = paciente.querySelector(".info-imc");
    tdImc.textContent = imc;
    
    //variaveis com o valor true
    var pesoValido = true;
    var alturaVAlida = true;
    
    //define limites de peso e altura
    if(peso <= 0 || peso >= 1000){
        alert("peso invalido");
       var pesoValido = false;
       tdImcc.textContent ="altura invalida";
    }
    
    if(altura <= 0 || altura >= 3.00){
        alert("altura invalida");
       var alturaValida = false;
    }
    
    if (pesoValido && alturaValida){
        var tdImc = paciente.querySelector(".info-imc");
        tdImc.textContent = imc;
    }
    

}

//seleciona o conteudo da tag
var tdPeso = paciente.querySelector(".info-peso");

var peso = tdPeso.textContent;

//seleciona o conteudo altura da tag
var tdAltura = paciente.querySelector(".info-altura");

var altura = tdAltura.textContent;

//calcula o imc
var imc = peso / (altura * altura);

// acessa e altera imc
var tdImc = paciente.querySelector(".info-imc");
tdImc.textContent = imc;

//variaveis com o valor true
var pesoValido = true;
var alturaVAlida = true;

//define limites de peso e altura
if(peso <= 0 || peso >= 1000){
    alert("peso invalido");
   var pesoValido = false;
   tdImcc.textContent ="altura invalida";
}

if(altura <= 0 || altura >= 3.00){
    alert("altura invalida");
   var alturaValida = false;
}

if (pesoValido && alturaValida){
    var tdImc = paciente.querySelector(".info-imc");
    tdImc.textContent = imc;
}
