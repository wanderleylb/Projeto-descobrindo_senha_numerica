
// Função responsável por descobrir a senha
function descobrirSenha() {

    // Recupera a senha digitada no campo HTML
    let senhaCorreta = document.getElementById("senha").value;

    // Recupera a área onde será exibido o resultado
    let resultado = document.getElementById("resultado");

    // Verifica se foram digitados exatamente 4 números
    if (!/^[0-9]{4}$/.test(senhaCorreta)) {

        resultado.innerHTML = "Digite uma senha com 4 números!";

        return;
    }

    // Variável que conta as tentativas
    let tentativas = 0;

    // Variável que guardará a senha encontrada
    let senhaEncontrada = "";

    // Inicia o teste de todas as combinações
    // Começa em 0 e termina em 9999
    for (let i = 0; i <= 9999; i++) {

        // Transforma o número em uma senha de 4 dígitos
        // Exemplo: 25 será transformado em 0025
		// padStart() - Completa a senha com zeros à esquerda.
        let tentativa = String(i).padStart(4, "0");

        // Aumenta o contador de tentativas
        tentativas++;

        // Compara a tentativa com a senha informada
        if (tentativa === senhaCorreta) {

            // Guarda a senha encontrada
            senhaEncontrada = tentativa;

            // Interrompe o FOR quando encontra a senha
            break;
        }
    }

    // Exibe o resultado na tela
    resultado.innerHTML =
        "<h2 class='sucesso'>Senha descoberta!</h2>" +
        "<p>Senha encontrada: <strong>" + senhaEncontrada + "</strong></p>" +
        "<p>Total de tentativas: <strong>" + tentativas + "</strong></p>";

}
