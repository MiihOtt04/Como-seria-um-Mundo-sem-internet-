document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // 1. ANIMAÇÃO HERO INITIAL LOAD
    // ==========================================================================
    const initAnimations = document.querySelectorAll('.animate-init');
    setTimeout(() => {
        initAnimations.forEach(element => {
            element.classList.add('active-init');
        });
    }, 100);

    // ==========================================================================
    // 2. MENU RESPONSIVO (MOBILE)
    // ==========================================================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Fecha o menu ao clicar em qualquer link (mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if(navMenu.classList.contains('active')) toggleMenu();
        });
    });

    // ==========================================================================
    // 3. SCROLL REVEAL (Intersection Observer)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active-reveal');
                observer.unobserve(entry.target); // Deixa de observar após animar
            }
        });
    }, revealOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================================================
    // 4. MUDANÇA DE ESTADO ATIVO NO MENU AO ROLAR A PÁGINA
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // 5. SIMULADOR DO BOTÃO "DESCONECTAR" (Efeito Cinematográfico)
    // ==========================================================================
    const btnDesconectar = document.getElementById('btn-desconectar');
    const glitchScreen = document.querySelector('.glitch-screen-effect');
    let isDisconnected = false;

    btnDesconectar.addEventListener('click', () => {
        if (!isDisconnected) {
            // Inicia o efeito cinemático de corte/glitch
            glitchScreen.style.opacity = '0.9';
            btnDesconectar.textContent = "CONECTANDO...";
            
            setTimeout(() => {
                glitchScreen.style.opacity = '0';
                document.body.classList.add('mode-disconnected');
                btnDesconectar.textContent = "CONECTAR";
                btnDesconectar.style.borderColor = "#ffffff";
                btnDesconectar.style.color = "#ffffff";
                isDisconnected = true;
                alert("Sinal de internet perdido globalmente. O mundo agora opera em Modo Analógico.");
            }, 300);

        } else {
            // Restaura o estado original
            glitchScreen.style.opacity = '0.5';
            
            setTimeout(() => {
                glitchScreen.style.opacity = '0';
                document.body.classList.remove('mode-disconnected');
                btnDesconectar.textContent = "DESCONECTAR";
                btnDesconectar.style.borderColor = "";
                btnDesconectar.style.color = "";
                isDisconnected = false;
            }, 250);
        }
    });

    // ==========================================================================
    // 6. QUIZ INTERATIVO (3 Perguntas Clássicas)
    // ==========================================================================
    const quizData = [
        {
            question: "Sua principal fonte de mapas e localização sumiu. O que você faz?",
            options: [
                "Fico rodando em círculos esperando o sinal voltar.",
                "Abro um mapa rodoviário impresso de papel e sigo a bússola.",
                "Vou parando de posto em posto para pedir informação aos locais."
            ],
            feedback: "Boa escolha analógica! Antigamente os postos de combustíveis e os mapas de bolso eram os melhores amigos de qualquer viajante."
        },
        {
            question: "Você precisa entregar um relatório de trabalho urgente até amanhã de manhã.",
            options: [
                "Escrevo à mão ou datilografo e envio de moto-táxi/mensageiro.",
                "Tento gritar muito alto da janela para ver se o chefe escuta.",
                "Vou a pé até a agência postal enviar via Sedex físico."
            ],
            feedback: "Excelente. Corporações do século passado gastavam fortunas com frotas de mensageiros em motocicletas para circular documentos importantes."
        },
        {
            question: "Sábado à noite sem streamings. Qual o plano de entretenimento?",
            options: [
                "Olhar fixamente para a parede escura da sala.",
                "Ir até a videolocadora de bairro alugar um filme em fita VHS.",
                "Reunir a família para jogar xadrez ou Banco Imobiliário à luz de velas."
            ],
            feedback: "Nostálgico e certeiro! As interações sociais e noites de jogos eram o verdadeiro pilar do lazer doméstico pré-internet."
        }
    ];

    let currentQuestionIndex = 0;
    const questionTextEl = document.getElementById('quiz-question-text');
    const optionsContainerEl = document.getElementById('quiz-options');
    const feedbackEl = document.getElementById('quiz-feedback');

    function loadQuizQuestion() {
        feedbackEl.classList.add('hidden');
        optionsContainerEl.innerHTML = '';
        
        if (currentQuestionIndex < quizData.length) {
            const currentQuiz = quizData[currentQuestionIndex];
            questionTextEl.textContent = `[Pergunta ${currentQuestionIndex + 1}/3] ${currentQuiz.question}`;
            
            currentQuiz.options.forEach((option) => {
                const button = document.createElement('button');
                button.classList.add('quiz-btn');
                button.textContent = option;
                button.addEventListener('click', () => handleQuizAnswer(currentQuiz.feedback));
                optionsContainerEl.appendChild(button);
            });
        } else {
            questionTextEl.textContent = "Quiz Concluído!";
            optionsContainerEl.innerHTML = `<p style='font-size: 0.9rem; color: var(--accent);'>Você possui excelente aptidão e resiliência analógica para sobreviver sem as redes!</p>`;
        }
    }

    function handleQuizAnswer(feedbackText) {
        feedbackEl.textContent = feedbackText;
        feedbackEl.classList.remove('hidden');
        
        // Espera 4 segundos e passa para a próxima questão automaticamente
        currentQuestionIndex++;
        setTimeout(() => {
            loadQuizQuestion();
        }, 4000);
    }

    // Inicializa o Quiz na tela
    loadQuizQuestion();
});
