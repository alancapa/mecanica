// Seleciona os elementos do HTML usando o DOM
const valueDisplay = document.getElementById('value');
const btnDecrease = document.getElementById('btn-decrease');
const btnReset = document.getElementById('btn-reset');
const btnIncrease = document.getElementById('btn-increase');

// Variável que guarda o estado atual do contador
let count = 0;

// Função que atualiza o texto na tela e muda a cor conforme o valor
function updateDisplay() {
    valueDisplay.textContent = count;
    
    // Altera as classes CSS para mudar as cores dinamicamente
    if (count > 0) {
        valueDisplay.className = 'positive';
    } else if (count < 0) {
        valueDisplay.className = 'negative';
    } else {
        valueDisplay.className = '';
    }
}

// Escutadores de eventos para detectar os cliques nos botões
btnIncrease.addEventListener('click', () => {
    count++;
    updateDisplay();
});

btnDecrease.addEventListener('click', () => {
    count--;
    updateDisplay();
});

btnReset.addEventListener('click', () => {
    count = 0;
    updateDisplay();
});
