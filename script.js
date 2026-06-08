document.getElementById('btn-calcular').addEventListener('click', function() {
    // Obtém o valor digitado pelo usuário
    const hectaresInput = document.getElementById('hectares');
    const hectares = parseFloat(hectaresInput.value);

    // Validação simples
    if (isNaN(hectares) || hectares <= 0) {
        alert('Por favor, insira um número válido de hectares maior que zero.');
        return;
    }

    // Fator de cálculo hipotético: média de 4 toneladas de CO2 sequestradas por hectare/ano
    // dependendo do tipo de manejo regenerativo adotado.
    const fatorSequestro = 4; 
    const totalCO2 = hectares * fatorSequestro;

    // Equivalência aproximada em carros retirados de circulação por 1 ano 
    // (Média de emissão anual de um carro comum é cerca de 4.6 toneladas de CO2)
    const carrosEquivalentes = Math.round(totalCO2 / 4.6);

    // Atualiza o DOM com os resultados
    document.getElementById('toneladas').textContent = totalCO2.toFixed(1);
    
    const equivalenciaTexto = `Isso equivale a retirar cerca de ${carrosEquivalentes} carros de circulação por um ano inteiro!`;
    document.getElementById('equivalencia').textContent = equivalenciaTexto;

    // Mostra a div de resultado removendo a classe 'hidden'
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.classList.remove('hidden');
});