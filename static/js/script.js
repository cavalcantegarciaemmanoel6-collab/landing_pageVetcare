// Velocidade das patinhas //

var velocidade = 5;
var bolas = document.querySelectorAll(".bola");

window.addEventListener("wheel", function(event) {
    if (event.deltaY < 0) {
        velocidade = velocidade -0.5;
    } else {
        velocidade = velocidade +0.5; 
    }

    if (velocidade < 0.5) {
        velocidade = 0.5;
    }

    if (velocidade > 10) {
        velocidade = 10;
    }

    bolas.forEach(function(bola) {
        bola.style.animationDuration = velocidade + "s";
    });
});

// Informações dos benefícios //

function mostrarBeneficio(numero) {

    var caixa = document.getElementById("Informacao");
    var titulo = document.getElementById("titulo-info");
    var texto = document.getElementById("texto-info");

    if (numero == 1) {
        titulo.innerHTML = "Seguraça dos dados";

        texto.innerHTML = "Mantenha as informações dos tutores e dos animais organizadas, facilitando o acesso e o gerenciamento dos registros";

    } else if (numero == 2) {
        titulo.innerHTML = "Agendamentos organizados";

        texto.innerHTML = "Organize os horarios das consultas e acompanhe os agendamentos de maneira prática, facilitando a rotina da clínica.";

    } else if (numero == 3) {
        titulo.innerHTML = "Mais cuidado com seu pet";

        texto.innerHTML = "Tenha os dados dos animais e seus tutores reunidos, facilitando a organização a organização e o acompanhamento dos atendimentos.";

    }

    caixa.style.display = "block";

    caixa.scrollIntoView({
        behavior: "smooth",
        block:"nearest"
    });

}

// Destaque dos links do menu //
var links = document.querySelectorAll(".links a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        links.forEach(function(item) {
            item.style.color = "#222222";

        });

        link.style.color = "#0A6640"
    });
});

