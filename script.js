/* =========================================
   1. MENU MOBILE
========================================= */
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

/* =========================================
   2. SCROLL E NAVEGAÇÃO
========================================= */
const header = document.getElementById('header');
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    // Efeito de sombra/blur no header
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Botão Voltar ao Topo
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

// Atualizar ano dinâmico no footer
document.getElementById('current-year').textContent = new Date().getFullYear();

/* =========================================
   3. TYPEWRITER EFFECT
========================================= */
const typewriterText = document.getElementById('typewriter');
const phrases = [
    "Desenvolvedor Front-End", 
    "Soluções Digitais", 
    "Estudante de Tecnologia"
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typewriterText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        typewriterText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pausa no final da frase
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Pausa antes de digitar a nova
    }

    setTimeout(typeEffect, typeSpeed);
}

// Iniciar typewriter
if(typewriterText) {
    setTimeout(typeEffect, 1000);
}

/* =========================================
   4. INTERSECTION OBSERVER (ANIMAÇÕES)
========================================= */
const fadeElements = document.querySelectorAll('.fade-in');
const counters = document.querySelectorAll('.counter');

const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Adiciona classe de animação
            entry.target.classList.add('visible');

            // Anima contadores
            if (entry.target.classList.contains('stats-container')) {
                animateCounters();
            }

            // Para de observar depois de animar
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

fadeElements.forEach(el => observer.observe(el));

/* =========================================
   5. CONTADORES ANIMADOS
========================================= */
let countersAnimated = false;

function animateCounters() {
    if (countersAnimated) return;
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000; // 2 segundos
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = target + (target > 1000 ? '+' : '');
            }
        };
        updateCounter();
    });

    countersAnimated = true;
}

/* =========================================
   6. ALTERNADOR DE TEMA (DARK/LIGHT)
========================================= */
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Verifica tema salvo ou preferência do sistema
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') {
    body.classList.remove('dark-theme');
    themeIcon.classList.replace('fa-sun', 'fa-moon');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    
    if (body.classList.contains('dark-theme')) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('portfolio-theme', 'dark');
    } else {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('portfolio-theme', 'light');
    }
});

/* =========================================
   7. FILTRO DE PROJETOS E MODAL
========================================= */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class das outras
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => { card.style.display = 'none'; }, 300);
            }
        });
    });
});

// Lógica do Modal
const modal = document.getElementById('project-modal');
const closeBtn = document.querySelector('.close-modal');
const viewBtns = document.querySelectorAll('.view-project');

viewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const card = e.target.closest('.project-card');
        const title = card.querySelector('h3').innerText;
        const desc = card.querySelector('p').innerText;
        const img = card.querySelector('img').src;
        const techs = card.querySelector('.project-techs').innerHTML;

        document.getElementById('modal-title').innerText = title;
        document.getElementById('modal-desc').innerText = desc;
        document.getElementById('modal-img').src = img;
        document.getElementById('modal-techs').innerHTML = techs;

        modal.classList.add('show');
    });
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
    }
});

/* =========================================
   8. VALIDAÇÃO DE FORMULÁRIO DE CONTATO
========================================= */
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validação simples
        if (name === '' || email === '' || subject === '' || message === '') {
            formStatus.className = 'form-status error';
            formStatus.innerText = 'Por favor, preencha todos os campos!';
            return;
        }

        if (!validateEmail(email)) {
            formStatus.className = 'form-status error';
            formStatus.innerText = 'Por favor, insira um e-mail válido!';
            return;
        }

        // =========================================================================
        // CONFIGURAÇÕES DO EMAILJS - Substitua com as suas credenciais reais!
        // =========================================================================
        const publicKey = "e7iQ0jmp26wU-nDwc";     // Insira sua Public Key (User ID) do EmailJS
        const serviceID = "service_mxmkl98";     // Insira seu Service ID do EmailJS
        const templateID = "template_y71bx1b";   // Insira seu Template ID do EmailJS
        // =========================================================================

        // Inicializa o EmailJS
        emailjs.init(publicKey);

        // Altera o estado do botão para indicar o envio
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';

        // Mostra o status temporariamente
        formStatus.style.display = 'block';
        formStatus.className = 'form-status success';
        formStatus.innerText = 'Processando envio...';

        // Prepara os dados de envio de forma explícita, evitando que dados extras ou extensões do navegador interfiram
        const templateParams = {
            name: name,
            email: email,
            subject: subject,
            message: message
        };

        // Envia o e-mail de verdade usando o EmailJS
        emailjs.send(serviceID, templateID, templateParams)
            .then(() => {
                formStatus.className = 'form-status success';
                formStatus.innerHTML = '<i class="fa-solid fa-check-circle"></i> Mensagem enviada com sucesso! Responderei em breve.';
                form.reset();
            })
            .catch((error) => {
                console.error("Erro no envio do EmailJS:", error);
                formStatus.className = 'form-status error';
                formStatus.innerText = 'Ops! Algo deu errado ao enviar a mensagem. Por favor, tente novamente.';
            })
            .finally(() => {
                // Restaura o botão de envio
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;

                // Oculta o status após 5 segundos
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 5000);
            });
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/* =========================================
   9. ANIMAÇÃO DE PARTICULAS (CANVAS)
========================================= */
const canvas = document.getElementById('particles-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray;

    // Classe da Partícula
    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }
        
        // Desenha a partícula
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
        
        // Verifica colisões com bordas e move a partícula
        update() {
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }
            
            this.x += this.directionX;
            this.y += this.directionY;
            
            this.draw();
        }
    }

    // Inicializa Array de partículas
    function init() {
        particlesArray = [];
        let numberOfParticles = (canvas.height * canvas.width) / 15000;
        
        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2) + 0.5;
            let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
            let directionX = (Math.random() * 1) - 0.5;
            let directionY = (Math.random() * 1) - 0.5;
            // Cor adaptável dependendo do tema pode ser implementada ou apenas branca translúcida
            let color = 'rgba(114, 9, 183, 0.2)'; 
            
            if(document.body.classList.contains('dark-theme')) {
                color = 'rgba(69, 162, 158, 0.2)';
            }
            
            particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
        }
    }

    // Loop de animação
    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
    }

    window.addEventListener('resize', () => {
        canvas.width = innerWidth;
        canvas.height = innerHeight;
        init();
    });

    // Detectar mudança de tema para atualizar cor das partículas
    themeToggle.addEventListener('click', () => {
        init();
    });

    init();
    animate();
}

/* =========================================================================
   10. TRABALHO ACADÊMICO - RENDERIZAÇÃO DINÂMICA DE HABILIDADES
   (Atende Requisito 5: Laço de repetição & Requisito 6: Array de Objetos)
   ========================================================================= */
const skillsData = [
    { name: "HTML", icon: "fa-brands fa-html5", color: "#E34F26", glow: "rgba(227, 79, 38, 0.25)" },
    { name: "CSS", icon: "fa-brands fa-css3-alt", color: "#1572B6", glow: "rgba(21, 114, 182, 0.25)" },
    { name: "JavaScript", icon: "fa-brands fa-js", color: "#F7DF1E", glow: "rgba(247, 223, 30, 0.25)" },
    { name: "Node.js", icon: "fa-brands fa-node-js", color: "#339933", glow: "rgba(51, 153, 51, 0.25)" },
    { name: "Python", icon: "fa-brands fa-python", color: "#3776AB", glow: "rgba(55, 118, 171, 0.25)" },
    { name: "Banco de Dados", icon: "fa-solid fa-database", color: "#00a8ff", glow: "rgba(0, 168, 255, 0.25)" },
    { name: "MySQL", icon: "fa-solid fa-server", color: "#00758F", glow: "rgba(0, 117, 143, 0.25)" },
    { name: "Git / GitHub", icon: "fa-brands fa-github", color: "#F05032", glow: "rgba(240, 80, 50, 0.25)" },
    { name: "Figma", icon: "fa-brands fa-figma", color: "#A259FF", glow: "rgba(162, 89, 255, 0.25)" },
    { name: "Insomnia", icon: "fa-solid fa-bolt", color: "#5849BE", glow: "rgba(88, 73, 190, 0.25)" },
    { name: "UI/UX Design", icon: "fa-solid fa-pen-nib", color: "#FF007F", glow: "rgba(255, 0, 127, 0.25)" },
    { name: "React", icon: "fa-brands fa-react", color: "#61DAFB", glow: "rgba(97, 218, 251, 0.25)" }
];

function renderSkills() {
    const container = document.getElementById('js-skills-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Laço de repetição forEach (Requisito 5 e 6)
    skillsData.forEach(skill => {
        const item = document.createElement('div');
        item.className = 'skill-item';
        // Define as cores oficiais como variáveis CSS dinâmicas para o hover neon
        item.style.setProperty('--skill-color', skill.color);
        item.style.setProperty('--skill-color-glow', skill.glow);
        
        item.innerHTML = `
            <i class="${skill.icon}"></i>
            <span>${skill.name}</span>
        `;
        
        container.appendChild(item);
    });
}

/* =========================================================================
   11. TRABALHO ACADÊMICO - SEÇÃO SOBRE MIM DINÂMICA E CÁLCULO
   (Atende Requisito 2: Sobre mim preenchido via JS & Requisito 3: Cálculo com operador)
   ========================================================================= */
const aboutData = {
    birthYear: 2008, // Usado para o cálculo dinâmico da idade
    course: "Técnico em ADS (Análise e Desenv. de Sistemas)",
    location: "Itapecerica - MG",
    area: "Desenvolvedor Front-End",
    bio: "Olá! Meu nome é Isaac Rezende, sou apaixonado por tecnologia desde muito jovem. Minha jornada no mundo da programação começou de forma despretensiosa, mas rapidamente se tornou uma paixão que molda meu dia a dia e meus objetivos futuros. Eu amo criar soluções inovadoras e transformar ideias em códigos funcionais, sempre buscando aprender novas linguagens, ferramentas e abordagens para entregar projetos que realmente façam a diferença para quem usa. Este portfólio é um reflexo do meu caminho, dos desafios que superei e da minha dedicação em me tornar um desenvolvedor cada vez melhor."
};

function renderAboutMe() {
    const jsBio = document.getElementById('js-bio');
    const jsIdade = document.getElementById('js-idade');
    const jsLocalizacao = document.getElementById('js-localizacao');
    const jsArea = document.getElementById('js-area');
    const jsCurso = document.getElementById('js-curso');
    
    if (!jsBio) return;
    
    // Requisito 3: Cálculo matemático com operadores (Operador de subtração '-')
    const currentYear = new Date().getFullYear();
    const calculatedAge = currentYear - aboutData.birthYear;
    
    // Requisito 2: Preenchendo os dados na tela via variáveis do objeto Javascript
    jsBio.textContent = aboutData.bio;
    jsIdade.textContent = `${calculatedAge} Anos`;
    jsLocalizacao.textContent = aboutData.location;
    jsArea.textContent = aboutData.area;
    jsCurso.textContent = aboutData.course;
}

/* =========================================================================
   12. TRABALHO ACADÊMICO - CHAMADA DE API EXTERNA COM FETCH
   (Atende Requisito 9: Chamada a API externa com fetch)
   ========================================================================= */
function fetchQuote() {
    const quoteText = document.getElementById('js-quote-text');
    if (!quoteText) return;
    
    // 1. Faz a chamada assíncrona para obter o conselho aleatório em inglês (Requisito 9)
    fetch('https://api.adviceslip.com/advice')
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao obter conselho.');
            }
            return response.json();
        })
        .then(data => {
            if (data && data.slip && data.slip.advice) {
                const adviceEn = data.slip.advice;
                
                // 2. Encadeia outra Promise realizando o Fetch na API MyMemory para traduzir de Inglês (en) para Português (pt)
                return fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(adviceEn)}&langpair=en|pt`);
            }
            
            throw new Error('Formato de dados inválido.');
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao obter tradução.');
            }
            return response.json();
        })
        .then(translateData => {
            if (translateData && translateData.responseData && translateData.responseData.translatedText) {
                // Insere a frase traduzida para o Português na tela do portfólio!
                quoteText.textContent = `"${translateData.responseData.translatedText}"`;
            }
        })
        .catch(error => {
            console.error('Erro nas chamadas das APIs:', error);
            // Fallback amigável em português caso ocorra falta de internet ou erro
            quoteText.textContent = '"A persistência é o caminho do êxito na programação."';
        });
}

// Inicia as renderizações do trabalho acadêmico ao carregar a página completamente
document.addEventListener('DOMContentLoaded', () => {
    renderAboutMe();
    renderSkills();
    fetchQuote();
});

