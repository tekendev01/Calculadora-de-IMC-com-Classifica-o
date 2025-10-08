function calcularImc() {
    // 1. Pegar e converter os valores
    let peso = parseFloat(document.getElementById('peso').value);
    let altura = parseFloat(document.getElementById('altura').value);

    // 2. Validar os dados
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        alert("Por favor, insira valores válidos para peso e altura!");
        return;
    }

    // 3. Calcular IMC
    let imc = peso / (altura * altura);
    
    // 4. Classificar o IMC
    let classificacao = "";
    let classeCSS = "";
    
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        classeCSS = "abaixo-peso";
    } else if (imc >= 18.5 && imc < 25) {
        classificacao = "Peso ideal";
        classeCSS = "peso-ideal";
    } else if (imc >= 25 && imc < 30) {
        classificacao = "Sobrepeso";
        classeCSS = "sobrepeso";
    } else if (imc >= 30 && imc < 35) {
        classificacao = "Obesidade Grau I";
        classeCSS = "obesidade-i";
    } else if (imc >= 35 && imc < 40) {
        classificacao = "Obesidade Grau II";
        classeCSS = "obesidade-ii";
    } else {
        classificacao = "Obesidade Grau III";
        classeCSS = "obesidade-iii";
    }
    
    // 5. Mostrar resultados
    const resultadoIMC = document.getElementById('IMC');
    const resultadoClassificacao = document.getElementById('classificaçãodoIMC');
    const resultsContainer = document.querySelector('.results');
    
    resultadoIMC.innerHTML = `<strong>Seu IMC:</strong> ${imc.toFixed(2)}`;
    resultadoClassificacao.innerHTML = `<strong>Classificação:</strong> ${classificacao}`;
    
    // Aplicar classes CSS
    resultadoClassificacao.className = 'result-item classification ' + classeCSS;
    
    // Mostrar container de resultados com animação
    resultsContainer.classList.add('show');
}