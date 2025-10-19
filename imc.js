function calcularIMC(){
        //Entrada de dados
    let peso=document.getElementById("peso").value;
    let altura=document.getElementById("altura").value;




    //processamento de dados
    let imc = peso/(altura*altura);
    const imagem = document.getElementById("imagem");


    //saída de dados
     document.getElementById("resultado").textContent="IMC:"+imc.toFixed(2);
    if (imc <=18.5) {
        document.getElementById("classificacao").textContent="Classificação: Abaixo do Peso";
        imagem.src = "abaixodopeso.jpeg";
    }else if (imc <=24.9) {
        document.getElementById("classificacao").textContent="Classificação: Peso Normal";
        imagem.src = "pesonormal.jpeg";
    }
    else if (imc <=29.9) {
        document.getElementById("classificacao").textContent="Classificação: Sobrepeso";
        imagem.src = "sobrepeso.jpeg";
    } else {
                document.getElementById("classificacao").textContent="Classificação: Obesidade";
                imagem.src = "obesidade.jpeg";

    }
        


   
    


}
