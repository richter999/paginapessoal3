function mostrarMenu() {
    document.getElementById("menu").style.display = "block";
}

function mudarNome() {
    let nome = document.getElementById("novoNome").value;

    document.getElementById("nome").textContent = nome;

    alert("Nome alterado com sucesso!");
}

function mudarCor() {
    let cor = document.getElementById("novaCor").value;

    document.getElementById("foto").style.backgroundColor = cor;

    alert("Cor alterada com sucesso!");
}

function mudarDescricao() {
    let descricao = document.getElementById("novaDescricao").value;

    document.getElementById("descricao").textContent = descricao;

    alert("Descrição alterada com sucesso!");
}