**
 * Calcula Velocidade, Energia Cinética e Potência.
 * * @param {number} massa - Massa do objeto em quilogramas (kg)
 * @param {number} distancia - Distância percorrida em metros (m)
 * @param {number} tempo - Tempo gasto em segundos (s)
 * @returns {object|null} Objeto contendo os resultados ou null em caso de erro
 */
function calcularEnergiaEPotencia(massa, distancia, tempo) {
    // Validação das entradas
    if (typeof massa !== 'number' || typeof distancia !== 'number' || typeof tempo !== 'number') {
        console.error("Erro: Todos os parâmetros devem ser números.");
        return null;
    }

    if (tempo <= 0) {
        console.error("Erro: O tempo deve ser maior que zero.");
        return null;
    }

    if (massa < 0 || distancia < 0) {
        console.error("Erro: Massa e distância não podem ser negativas.");
        return null;
    }

    // 1. Velocidade média (v = d / t) em m/s
    const velocidade = distancia / tempo;

    // 2. Energia Cinética (E = 1/2 * m * v^2) em Joules (J)
    const energia = 0.5 * massa * Math.pow(velocidade, 2);

    // 3. Potência (P = E / t) em Watts (W)
    const potencia = energia / tempo;

    return {
        velocidade: parseFloat(velocidade.toFixed(2)),
        energia: parseFloat(energia.toFixed(2)),
        potencia: parseFloat(potencia.toFixed(2))
    };
}

// ==========================================
// Exemplo de Uso
// ==========================================

// Exemplo: Objeto de 10 kg, percorrendo 50 metros em 5 segundos
const massa = 10;       // kg
const distancia = 50;   // metros
const tempo = 5;        // segundos

const resultado = calcularEnergiaEPotencia(massa, distancia, tempo);

if (resultado) {
    console.log("=== RESULTADOS ===");
    console.log(`Velocidade: ${resultado.velocidade} m/s`);
    console.log(`Energia:    ${resultado.energia} J`);
    console.log(`Potência:   ${resultado.potencia} W`);
}
