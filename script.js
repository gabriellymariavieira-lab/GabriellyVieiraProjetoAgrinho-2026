// =======================
// CONTADORES ANIMADOS
// =======================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = target / 100;

        if(current < target){

            counter.innerText = Math.ceil(current + increment);

            setTimeout(updateCounter,20);

        }else{

            counter.innerText = target;

        }

    }

    updateCounter();

});


// =======================
// QUIZ
// =======================

function checkQuiz(answer){

    const result = document.getElementById("quizResult");

    if(answer === 1){

        result.innerHTML =
        "✅ Correto! Os Sistemas Agroflorestais aumentam a biodiversidade, protegem o solo e melhoram a sustentabilidade.";

    }else{

        result.innerHTML =
        "❌ Não é essa. Tente novamente!";

    }

}


// =======================
// CALCULADORA AMBIENTAL
// =======================

function calculateImpact(){

    const trees =
    Number(document.getElementById("trees").value);

    const result =
    document.getElementById("impactResult");

    if(trees <= 0){

        result.innerHTML =
        "Digite uma quantidade válida.";

        return;

    }

    const carbon = trees * 21;

    result.innerHTML =
    `🌳 ${trees} árvores podem capturar aproximadamente <strong>${carbon} kg de CO₂</strong> por ano.`;

}


// =======================
// SIMULADOR SAF
// =======================

const slider =
document.getElementById("yearSlider");

const yearDisplay =
document.getElementById("yearDisplay");

const producao =
document.getElementById("producao");

const arvores =
document.getElementById("arvores");

const bio =
document.getElementById("bio");

const carbono =
document.getElementById("carbono");

slider.addEventListener("input", () => {

    let year = Number(slider.value);

    yearDisplay.innerHTML =
    `Ano: ${year}`;

    producao.innerHTML =
    10 + (year * 4);

    arvores.innerHTML =
    5 + (year * 3);

    bio.innerHTML =
    15 + (year * 4);

    carbono.innerHTML =
    3 + (year * 2);

});


// =======================
// GRÁFICO
// =======================

const ctx =
document.getElementById("carbonChart");

new Chart(ctx, {

    type:"line",

    data:{

        labels:[
            "0",
            "5",
            "10",
            "15",
            "20"
        ],

        datasets:[{

            label:"Captura de Carbono",

            data:[
                3,
                12,
                25,
                38,
                50
            ],

            borderWidth:4,

            fill:true,

            tension:0.4

        }]

    },

    options:{

        responsive:true,

        plugins:{

            legend:{
                display:true
            }

        }

    }

});


// =======================
// ANIMAÇÕES AO ROLAR
// =======================

const reveals =
document.querySelectorAll(
".section, .card, .timeline-item"
);

window.addEventListener("scroll", reveal);

function reveal(){

    reveals.forEach(item => {

        const windowHeight =
        window.innerHeight;

        const elementTop =
        item.getBoundingClientRect().top;

        const revealPoint = 100;

        if(elementTop < windowHeight - revealPoint){

            item.classList.add("active");

        }

    });

}

reveal();


// =======================
// EFEITO HERO
// =======================

window.addEventListener("mousemove",(e)=>{

    const hero =
    document.querySelector(".hero");

    let x =
    (window.innerWidth / 2 - e.pageX) / 80;

    let y =
    (window.innerHeight / 2 - e.pageY) / 80;

    hero.style.backgroundPosition =
    `${50 + x}% ${50 + y}%`;

});


// =======================
// MENSAGEM DE BOAS-VINDAS
// =======================

setTimeout(() => {

    console.log(
        "Projeto Agrinho carregado com sucesso 🌱🚜"
    );

},1000);
