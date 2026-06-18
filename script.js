// Requisito V: Validação dos campos e mensagem de alerta customizada gamer
document.getElementById("meuFormulario").addEventListener("submit", function(event) {
    // Evita o recarregamento padrão da página
    event.preventDefault(); 
    
    // Captura os dados digitados
    let nome = document.getElementById("nome").value;
    let jogoFavorito = document.getElementById("tipo").options[document.getElementById("tipo").selectedIndex].text;

    // Alerta de sucesso na validação
    alert("Inscrição confirmada, " + nome + "! Seu perfil foi salvo com sucesso na facção do " + jogoFavorito + ".");
    
    // Limpa o formulário
    this.reset();
});