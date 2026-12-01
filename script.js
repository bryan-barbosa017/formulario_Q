document.getElementById("quizForm").addEventListener('submit', function(event) {
    event.preventDefault();

    let question1 = document.getElementById('question1').value;
    let question2 = document.getElementById('question2').value;
    let question3 = document.getElementById('question3').value;
    let question4 = document.querySelector('input[name="question4"]:checked');
    let hobbies = document.querySelectorAll('input[name="question5"]:checked');
    let question6 = document.getElementById('question6').value;
    let birthdate = document.getElementById('birthdate').value;
    let photo = document.getElementById('photo').files[0];

    if (!question1 || !question2 || !question3 || !question4 || !hobbies.length === 0 || !question6 || !birthdate || !photo) {
        alert('Por favor, preencha todos os campos antes de enviar. ');
        return;
    }

    let dateParts = birthdate.split('-');
    let formattedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;

    let reader = new FileReader();

    reader.onload = function(event) {
        let photoUrl = event.target.result;

        let resultDiv = document.getElementById('result');
        resultDiv.innerHTML = `
            <h2>Suas Respostas</h2>
            <p><strong>Cor favorita:</strong> ${question1}</p>
            <p><strong>Animal favorito:</strong> ${question2}</p>
            <p><strong>Comida favorita:</strong> ${question3}</p>
            <p><strong>Tipo de filme favorito:</strong> ${question4.value}</p>
            <p><strong>Hobbies:</strong> ${Array.from(hobbies).map(hobby => hobby.value).join(', ')}</p>
            <p><strong>Estado:</strong> ${question6}</p>
            <p><strong>Data de Nascimento:</strong> ${formattedDate}</p>
            <p><strong>Foto:</strong></p>
            <img src="${photoUrl}" alt="Sua foto" styles="max-width: 100%; height: auto;"> 
        `;

        document.getElementById('quizForm').reset();
    };

    reader.readAsDataURL(photo);

});

