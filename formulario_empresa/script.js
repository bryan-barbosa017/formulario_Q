let telefone = document.getElementById("telefone");

telefone.addEventListener("input", function(){

    let valor = telefone.value;

    // Remove letras e símbolos
    valor = valor.replace(/\D/g, "");

    // Limita em 11 números
    valor = valor.slice(0, 11);

    // Máscara
    valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");
    valor = valor.replace(/(\d{5})(\d)/, "$1-$2");

    telefone.value = valor;
});

document.getElementById("quizForm").addEventListener('submit', function(event) {
    event.preventDefault();

    let nome = document.getElementById('nome').value;
    let cidade = document.getElementById('cidade').value;
    let estado = document.getElementById('estado').value;
    let email = document.getElementById('email').value;
    let telefone = document.getElementById('telefone').value;
    let serviço = document.querySelector('input[name="question4"]:checked');
    let animal = document.querySelectorAll('input[name="question5"]:checked');
    let data = document.getElementById('data').value;
    let photo = document.getElementById('photo').files[0];

    if (!nome || !cidade || !estado || !email || !telefone || !serviço.length === 0 || !animal || !data || !photo) {
        alert('Por favor, preencha todos os campos antes de enviar. ');
        return;
    }else
        alert("Formulário enviado com sucesso!")

    let emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailValido.test(email)){
        alert("Por favor, insira um email válido");
        return;
    }

    let dateParts = data.split('-');
    let formattedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;

    let reader = new FileReader();

    reader.onload = function(event) {
        let photoUrl = event.target.result;

        let resultDiv = document.getElementById('result');
        resultDiv.innerHTML = `
            <h2>Suas Respostas</h2>
            <p><strong>Nome:</strong> ${nome}</p>
            <p><strong>Cidade:</strong> ${cidade}</p>
            <p><strong>Estado:</strong> ${estado}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Telefone:</strong> ${telefone}</p>
            <p><strong>Serviço que Procura:</strong> ${serviço.value}</p>
            <p><strong>Animais que tem:</strong> ${Array.from(animal).map(animal => animal.value).join(', ')}</p>
            <p><strong>Data de Atendimento:</strong> ${formattedDate}</p>
            <p><strong>Foto do pet:</strong></p>
            <img src="${photoUrl}" alt="Sua foto" styles="max-width: 100%; height: auto;"> 
        `;

        document.getElementById('quizForm').reset();
    };

    reader.readAsDataURL(photo);

});

