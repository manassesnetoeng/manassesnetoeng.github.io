const translations = {
  pt: {
    available: 'Disponível para oportunidades',
    heroTitle: 'Transformando<br><em>problemas reais</em><br>em sistemas úteis.',
    heroLead: 'Engenheiro de Controle e Automação e pós-graduado em IA e Machine Learning, atuando como desenvolvedor e pesquisador em automação, otimização de processos, simulação e inteligência artificial.',
    viewProjects: 'Ver projetos',
    whatsapp: 'WhatsApp',
    statusLabel: 'Atuação atual',
    statusRole: 'Engenheiro Pesquisador',
    downloadPdf: 'Currículo em PDF',
    fullDigitalVersion: 'Versão digital completa',
    imagesFullDigitalVersion: 'Imagens na versão digital completa',
    navAbout: 'Sobre', navExperience: 'Experiência', navProjects: 'Projetos', navEducation: 'Formação', navContact: 'Contato'
  },
  en: {
    available: 'Available for opportunities',
    heroTitle: 'Turning<br><em>real problems</em><br>into useful systems.',
    heroLead: 'Control and Automation Engineer and postgraduate in AI and Machine Learning, working as a developer and researcher in automation, process optimization, simulation, and artificial intelligence.',
    viewProjects: 'View projects',
    whatsapp: 'WhatsApp',
    statusLabel: 'Current role',
    statusRole: 'Research Engineer',
    downloadPdf: 'Resume (PDF)',
    fullDigitalVersion: 'Full digital version',
    imagesFullDigitalVersion: 'Images in the full digital version',
    navAbout: 'About', navExperience: 'Experience', navProjects: 'Projects', navEducation: 'Education', navContact: 'Contact'
  }
};

const pageTranslations = {
  pt: {
    title: 'Manassés Fernandes | Desenvolvedor & Engenheiro',
    stats: ['14+', '10+', '2025'],
    statsDescriptions: ['anos com pesquisa e robótica', 'produções técnicas e científicas', 'pesquisador na Ford via IEL'],
    aboutKicker: '01 / Perfil', aboutTitle: 'Automação aplicada.<br><em>Processos inteligentes.</em>',
    about: [
      'Atuo no desenvolvimento de soluções que conectam engenharia, programação e dados. Minha trajetória combina pesquisa acadêmica, automação de processos, robótica educacional e inteligência artificial.',
      'Busco construir sistemas claros, reutilizáveis e orientados a resultado: desde o tratamento de dados até interfaces de projeto guiadas por simulação.'
    ],
    skills: [
      ['Otimização & Metamodelagem', 'modeFRONTIER, DOE, RSM, metamodelos e redes neurais.'],
      ['IA & Dados', 'Python, preparação e validação de dados, machine learning e avaliação de modelos.'],
      ['CAD / CAE', 'CATIA, SolidWorks, AutoCAD, SimSolid e Moldflow.'],
      ['Automação', 'Scripts e macros, integração entre ferramentas, pós-processamento e extração de resultados.'],
      ['Infraestrutura & Prototipagem', 'HPC, MySQL, impressão 3D, Arduino, ESP32, ESP8266, CNC e corte a laser.']
    ],
    experienceKicker: '02 / Trajetória', experienceTitle: 'Experiência que<br>gera <em>impacto.</em>',
    projectKicker: '03 / Portfólio', projectTitle: 'Projetos recentes<br><em>e ativos.</em>',
    filters: ['Todos', 'SaaS', 'Websites', 'IA & Dados', 'Pesquisa', 'Robótica'],
    projectCards: [
      ['Interface Inteligente para Projeto Guiado por Simulação', 'Workflow integrado de automação e otimização de processos para acelerar o ciclo de desenvolvimento de peças, conectando CATIA, Moldflow, modeFRONTIER e SimSolid em um ambiente CAD/CAE orientado à eficiência.', 'Integrações com simulações em HPC, pós-processamento automatizado, otimização multidisciplinar e metamodelagem por redes neurais para apoiar decisões rápidas de projeto.', 'Ferramentas integradas: CATIA, Moldflow, modeFRONTIER, SimSolid, HPC e implantação em ambiente Google Cloud Platform (GCP).'],
      ['Extractor Surfaces', 'Aplicação em Python desenvolvida na Ford para automatizar a extração de áreas em superfícies do CATIA e gerar estimativas organizadas de consumo e custo de tecidos para assentos de veículos.', 'Automação CAD · Processamento de superfícies · Cálculo de áreas · Estimativa de materiais'],
      ['Sistema de Renovação de Ar para Ambientes Climatizados', 'Proposta de sistema de baixo custo para renovação de ar em ambientes climatizados por aparelhos split, envolvendo programação em C, prototipagem com microcontroladores, simulações CAE e análise de dados ambientais.'],
      ['Floweven — Gestão de Eventos Científicos', 'Plataforma SaaS utilizada em eventos científicos, incluindo instituições como o Instituto Federal Baiano, para centralizar submissões, avaliação por pares, atividades, resultados, rankings e emissão de certificados.', 'Banco de dados PostgreSQL · API REST · Autenticação · Supabase · Deploy na Vercel · PDF e Excel'],
      ['TeraFlow — Gestão para Terapeutas', 'Plataforma SaaS para gestão clínica, agenda, pacientes, prontuários, financeiro e acompanhamento contínuo por meio do TheraLink.', 'API REST · LGPD · Google Calendar · Resend · Realtime · Deploy na Vercel'],
      ['FEMMIC — Website de Evento Científico', 'Website desenvolvido para o Instituto Federal de Educação, Ciência e Tecnologia da Bahia, apresentando programação, submissões, cronograma e informações da Feira de Municípios e do evento FEMMIC.', 'React Router · Interface responsiva · Deploy web · Componentização'],
      ['MTEK — Robótica Educacional', 'Website institucional de uma empresa com mais de 10 anos no mercado, com loja online de kits e componentes e sistema de matrículas para cursos de robótica educacional.', 'Loja web · Sistema de matrículas · Interface responsiva · Deploy web'],
      ['RobôDelas', 'Projeto de educação científica orientado por Manassés Neto para incentivar o protagonismo feminino na robótica, utilizando lixo eletrônico para construir protótipos sustentáveis e funcionais.', 'Conquistou 1º lugar no Encontro Nacional de Jovens Cientistas e recebeu destaque nacional em iniciativas educacionais apresentadas durante a COP30. O projeto utiliza robótica, STEAM e reutilização de materiais para desenvolver criatividade, pensamento computacional e confiança das estudantes.'],
      ['R.O.V MERO — Vigilância e Conservação da Biodiversidade Marinha', 'Projeto de iniciação científica orientado e tutoriado por Manassés Fernandes Costa Neto, apresentado na FEMMIC 2026.', 'Utiliza visão computacional com inteligência artificial para identificar espécies invasoras. Homologado para exposição na XIV FECEAP — Feira de Ciências e Engenharia do Estado do Amapá, evento voltado à apresentação e avaliação de trabalhos científicos e tecnológicos de estudantes. A participação representa a Bahia em uma feira realizada em outro estado.'],
      ['Olimpíada Brasileira de Robótica — Modalidades Prática e Teórica', 'Atuação como orientador e tutor de equipes em projetos de robótica educativa, preparando estudantes para as modalidades prática e teórica da Olimpíada Brasileira de Robótica.', 'Orientação voltada à programação, montagem de robôs, resolução de desafios, lógica, fundamentos teóricos e desenvolvimento de equipes participantes em competições estaduais e nacionais.']
    ],
    educationKicker: '04 / Formação', educationTitle: 'Cursos recentes concluídos',
    contact: 'Tem uma oportunidade ou projeto em mente?', contactMain: 'Vamos conversar',
    footerCourse: 'Cursos recentes concluídos'
  },
  en: {
    title: 'Manassés Fernandes | Developer & Engineer',
    stats: ['14+', '10+', '2025'],
    statsDescriptions: ['years in research and robotics', 'technical and scientific publications', 'researcher at Ford via IEL'],
    aboutKicker: '01 / Profile', aboutTitle: 'Applied automation.<br><em>Intelligent processes.</em>',
    about: [
      'I develop solutions that connect engineering, programming, and data. My career combines academic research, process automation, educational robotics, and artificial intelligence.',
      'I build clear, reusable, outcome-driven systems, from data processing to simulation-guided project interfaces.'
    ],
    skills: [
      ['Optimization & Metamodeling', 'modeFRONTIER, DOE, RSM, metamodels, and neural networks.'],
      ['AI & Data', 'Python, data preparation and validation, machine learning, and model evaluation.'],
      ['CAD / CAE', 'CATIA, SolidWorks, AutoCAD, SimSolid, and Moldflow.'],
      ['Automation', 'Scripts and macros, tool integration, post-processing, and results extraction.'],
      ['Infrastructure & Prototyping', 'HPC, MySQL, 3D printing, Arduino, ESP32, ESP8266, CNC, and laser cutting.']
    ],
    experienceKicker: '02 / Career', experienceTitle: 'Experience that<br>creates <em>impact.</em>',
    projectKicker: '03 / Portfolio', projectTitle: 'Recent and<br><em>active projects.</em>',
    filters: ['All', 'SaaS', 'Websites', 'AI & Data', 'Research', 'Robotics'],
    projectCards: [
      ['Smart Interface for Simulation-Driven Design', 'Integrated engineering automation and process optimization workflow to accelerate part development by connecting CATIA, Moldflow, modeFRONTIER, and SimSolid in an efficiency-focused CAD/CAE environment.', 'HPC simulation integration, automated post-processing, multidisciplinary optimization, and neural-network metamodeling to support faster design decisions.', 'Integrated tools: CATIA, Moldflow, modeFRONTIER, SimSolid, HPC, and deployment in Google Cloud Platform (GCP).'],
      ['Extractor Surfaces', 'Python application developed at Ford to automate surface area extraction in CATIA and generate organized estimates of textile consumption and cost for vehicle seats.', 'CAD automation · Surface processing · Area calculation · Material estimation'],
      ['Low-Cost Air Renewal System for Air-Conditioned Environments', 'Proposal for a low-cost system to renew air in artificially conditioned environments using split units, involving C programming, microcontroller prototyping, CAE simulations, and environmental data analysis.'],
      ['Floweven — Scientific Event Management', 'SaaS platform used for scientific events, including institutions such as the Federal Institute of Bahia, to centralize submissions, peer review, activities, results, rankings, and certificate issuance.', 'PostgreSQL database · REST API · Authentication · Supabase · Vercel deployment · PDF and Excel'],
      ['TeraFlow — Practice Management for Therapists', 'SaaS platform for clinical management, scheduling, patient records, financial control, and continuous follow-up through TeraLink.', 'REST API · LGPD · Google Calendar · Resend · Realtime · Vercel deployment'],
      ['FEMMIC — Scientific Event Website', 'Website developed for the Federal Institute of Education, Science and Technology of Bahia, presenting the event schedule, submissions, timeline, and participant information.', 'React Router · Responsive interface · Web deployment · Component-based architecture'],
      ['MTEK — Educational Robotics', 'Institutional website for a company with more than ten years in the market, featuring an online store for kits and components and an enrollment system for robotics courses.', 'Web store · Enrollment system · Responsive interface · Web deployment'],
      ['RobôDelas', 'Scientific education project led by Manassés Neto to encourage female participation in robotics, using electronic waste to build sustainable and functional prototypes.', 'First place at the National Meeting of Young Scientists and national recognition during COP30. The project uses robotics, STEAM, and material reuse to build creativity, computational thinking, and student confidence.'],
      ['R.O.V MERO — Marine Biodiversity Conservation', 'Scientific initiation project led and tutored by Manassés Fernandes Costa Neto, presented at FEMMIC 2026.', 'Uses artificial-intelligence-based computer vision to identify invasive species. Homologated for the XIV FECEAP, a science and engineering fair in Amapá, representing Bahia at national level.'],
      ['Brazilian Robotics Olympiad — Practice and Theory', 'Mentoring and tutoring of student teams in educational robotics projects, preparing participants for the practice and theory stages of the Brazilian Robotics Olympiad.', 'Mentoring in programming, robot assembly, challenge solving, logic, theoretical fundamentals, and team development for state and national competitions.']
    ],
    educationKicker: '04 / Education', educationTitle: 'Recent completed courses',
    contact: 'Do you have an opportunity or project in mind?', contactMain: 'Let’s talk',
    footerCourse: 'Recent completed courses'
  }
};

function updateVideoModalCopy(language) {
  const isEnglish = language === 'en';
  const title = document.querySelector('.video-modal-title');
  const closeButton = document.querySelector('.video-modal-close');
  const modalPlayer = document.querySelector('.video-modal-player');
  const printLink = document.querySelector('.language-video-print-link');
  if (title) title.textContent = isEnglish ? 'English presentation' : 'Apresentação em inglês';
  if (closeButton) closeButton.setAttribute('aria-label', isEnglish ? 'Close video' : 'Fechar vídeo');
  if (modalPlayer) modalPlayer.setAttribute('aria-label', isEnglish ? 'Presentation video in English' : 'Vídeo de apresentação em inglês');
  if (printLink) printLink.textContent = isEnglish ? 'Watch presentation video ↗' : 'Assistir vídeo de apresentação ↗';
}

function applyPageTranslations(language) {
  const copy = pageTranslations[language] || pageTranslations.en;
  document.title = copy.title;

  const setText = (selector, text, index = 0) => {
    const elements = document.querySelectorAll(selector);
    if (elements[index]) elements[index].textContent = text;
  };
  const setHtml = (selector, html, index = 0) => {
    const elements = document.querySelectorAll(selector);
    if (elements[index]) elements[index].innerHTML = html;
  };

  setText('.hero-stats dt', copy.stats[0], 0);
  setText('.hero-stats dt', copy.stats[1], 1);
  setText('.hero-stats dt', copy.stats[2], 2);
  setText('.hero-stats dd', copy.statsDescriptions[0], 0);
  setText('.hero-stats dd', copy.statsDescriptions[1], 1);
  setText('.hero-stats dd', copy.statsDescriptions[2], 2);

  setText('#sobre .section-kicker', copy.aboutKicker);
  setHtml('#sobre h2', copy.aboutTitle);
  setText('#sobre .about-copy p', copy.about[0], 0);
  setText('#sobre .about-copy p', copy.about[1], 1);

  copy.skills.forEach((item, index) => {
    setText('.skills-grid h3', item[0], index);
    setText('.skills-grid p', item[1], index);
  });

  setText('#experiencia .section-kicker', copy.experienceKicker);
  setHtml('#experiencia .section-heading h2', copy.experienceTitle);

  const timeline = document.querySelectorAll('#experiencia .timeline-item');
  if (language === 'en') {
    const experienceCopy = [
      ['04.2025 — Present', 'Ford Motor Company · IEL', 'Design Research Engineer', 'Development of an intelligent interface for simulation-driven design, using AI to accelerate the vehicle component development cycle.', ['Workflow automation with Python, macros, and scripts', 'Standardization of inputs, outputs, and post-processing', 'Extraction and analysis of simulation results']],
      ['2018 — Dec. 2026', 'Education & Robotics', 'Robotics Instructor', 'Creation of practical programming and electronics experiences to develop logic, teamwork, and problem-solving skills.', ['Pojuca City Hall: 2023–Dec. 2026', 'João-de-Barro School: 2023–2024', 'MTEK Educational Robotics: 2018–2024']],
      ['2012 — Present', 'Scientific Research', 'Research Fellow', 'Participation in research funded by science and technology institutions in energy, drones, educational robotics, and smart devices.', ['CNPq and PICT / UNIRUY', 'Petrobras PFRH / IF Baiano', 'Pro-Extension / IF Baiano']]
    ];
    experienceCopy.forEach((item, index) => {
      const article = timeline[index];
      if (!article) return;
      setText('.timeline-meta span', item[0], index);
      setText('.timeline-meta strong', item[1], index);
      setText('.timeline-content h3', item[2], index);
      setText('.timeline-content > p', item[3], index);
      article.querySelectorAll('.timeline-content li').forEach((li, liIndex) => {
        if (item[4][liIndex]) li.textContent = item[4][liIndex];
      });
    });
  } else {
    const experienceCopy = [
      ['04.2025 — Atual', 'Ford Motor Company · IEL', 'Engenheiro Pesquisador de Design', 'Desenvolvimento de interface inteligente para projeto guiado por simulação, usando IA para acelerar o ciclo de desenvolvimento de peças.', ['Automação de workflows com Python, macros e scripts', 'Padronização de entradas, saídas e pós-processamento', 'Extração e análise de resultados de simulação']],
      ['2018 — dez. 2026', 'Educação & Robótica', 'Professor Instrutor de Robótica', 'Criação de experiências práticas de programação e eletrônica para o desenvolvimento de lógica, trabalho em equipe e resolução de problemas.', ['Prefeitura de Pojuca: 2023–dez. 2026', 'Colégio João-de-Barro: 2023–2024', 'MTEK Robótica Educacional: 2018–2024']],
      ['2012 — Atual', 'Pesquisa científica', 'Pesquisador bolsista', 'Participação em projetos financiados por instituições de ciência e tecnologia nas áreas de energia, drones, robótica educativa e dispositivos inteligentes.', ['CNPq e PICT / UNIRUY', 'Petrobras PFRH / IF Baiano', 'Pró-reitoria de Extensão']]
    ];
    experienceCopy.forEach((item, index) => {
      const article = timeline[index];
      if (!article) return;
      setText('.timeline-meta span', item[0], index);
      setText('.timeline-meta strong', item[1], index);
      setText('.timeline-content h3', item[2], index);
      setText('.timeline-content > p', item[3], index);
      article.querySelectorAll('.timeline-content li').forEach((li, liIndex) => {
        if (item[4][liIndex]) li.textContent = item[4][liIndex];
      });
    });
  }

  setText('#projetos .section-kicker', copy.projectKicker);
  setHtml('#projetos .section-heading h2', copy.projectTitle);

  document.querySelectorAll('.filter').forEach((button, index) => {
    if (copy.filters[index]) button.textContent = copy.filters[index];
  });

  const cards = document.querySelectorAll('.project-grid .project-card');
  copy.projectCards.forEach((project, index) => {
    const card = cards[index];
    if (!card) return;
    const title = card.querySelector('h3');
    const paragraphs = card.querySelectorAll('.project-content p');
    if (title) title.textContent = project[0];
    if (paragraphs[0]) paragraphs[0].textContent = project[1];
    if (paragraphs[1] && project[2]) paragraphs[1].textContent = project[2];
  });

  setText('#formacao .section-kicker', copy.educationKicker);
  setText('.recent-courses-heading span', copy.educationTitle);

  const educationCards = document.querySelectorAll('#formacao .education-grid article');
  if (language === 'en') {
    const educationCopy = [
      ['2026 · Completed', 'Postgraduate Degree in<br>AI and Machine Learning', 'Unopar Anhanguera'],
      ['2026 · In progress', 'Specialization in AI applied to teaching didactics', 'Uninassau'],
      ['2022 · Completed', 'Bachelor of Science in Control and Automation Engineering', 'Centro Universitário UniRuy'],
      ['2016 · Completed', 'Technical Degree in<br>Oil and Gas', 'Federal Institute of Education, Science and Technology of Bahia'],
      ['Languages', 'Communication', 'English · Intermediate', 'Spanish · Basic']
    ];
    educationCopy.forEach((item, index) => {
      const card = educationCards[index];
      if (!card) return;
      setHtml('#formacao .education-grid article:nth-child(' + (index + 1) + ') span', item[0]);
      setHtml('#formacao .education-grid article:nth-child(' + (index + 1) + ') h3', item[1]);
      if (index === 4) {
        const paragraphs = card.querySelectorAll('p');
        const videoLabel = card.querySelector('.language-video-label');
        const videoEl = card.querySelector('.language-video');
        const videoToggle = card.querySelector('.language-video-toggle');
        if (paragraphs[0]) paragraphs[0].innerHTML = '<strong>English</strong> · Intermediate';
        if (paragraphs[1]) paragraphs[1].innerHTML = '<strong>Spanish</strong> · Basic';
        if (videoLabel) videoLabel.textContent = 'English presentation';
        if (videoEl) videoEl.setAttribute('aria-label', 'Presentation video in English');
        if (videoToggle) {
          videoToggle.textContent = 'Expand ⤢';
        }
        updateVideoModalCopy('en');
      } else {
        setText('#formacao .education-grid article:nth-child(' + (index + 1) + ') p', item[2]);
      }
    });
  } else {
    const educationCopy = [
      ['2026 · Concluído', 'Pós-graduação em<br>IA e Machine Learning', 'Unopar Anhanguera'],
      ['2026 · Em andamento', 'Especialização em IA aplicada à didática do ensino', 'Uninassau'],
      ['2022 · Concluído', 'Bacharelado em Engenharia de Controle e Automação', 'Centro Universitário UniRuy'],
      ['2016 · Concluído', 'Técnico em<br>Petróleo e Gás', 'Instituto Federal de Educação, Ciência e Tecnologia Baiano'],
      ['Idiomas', 'Comunicação', 'Inglês · Intermediário', 'Espanhol · Básico']
    ];
    educationCopy.forEach((item, index) => {
      const card = educationCards[index];
      if (!card) return;
      setHtml('#formacao .education-grid article:nth-child(' + (index + 1) + ') span', item[0]);
      setHtml('#formacao .education-grid article:nth-child(' + (index + 1) + ') h3', item[1]);
      if (index === 4) {
        const paragraphs = card.querySelectorAll('p');
        const videoLabel = card.querySelector('.language-video-label');
        const videoEl = card.querySelector('.language-video');
        const videoToggle = card.querySelector('.language-video-toggle');
        if (paragraphs[0]) paragraphs[0].innerHTML = '<strong>Inglês</strong> · Intermediário';
        if (paragraphs[1]) paragraphs[1].innerHTML = '<strong>Espanhol</strong> · Básico';
        if (videoLabel) videoLabel.textContent = 'Apresentação em inglês';
        if (videoEl) videoEl.setAttribute('aria-label', 'Vídeo de apresentação em inglês');
        if (videoToggle) {
          videoToggle.textContent = 'Ampliar ⤢';
        }
        updateVideoModalCopy('pt');
      } else {
        setText('#formacao .education-grid article:nth-child(' + (index + 1) + ') p', item[2]);
      }
    });
  }

  const courseCards = document.querySelectorAll('.recent-courses-list > div');
  if (language === 'en') {
    const courseCopy = [
      ['Visualisation and Data Intelligence', 'PUC-Rio ECOA · Completed'],
      ['Fundamentals of CRM Low-Code Solutions', 'PUC-Rio ECOA · Completed'],
      ['Introduction to LLMs', 'PUC-Rio ECOA · Completed']
    ];
    courseCards.forEach((card, index) => {
      const title = card.querySelector('strong');
      const subtitle = card.querySelector('span');
      if (title) title.textContent = courseCopy[index][0];
      if (subtitle) subtitle.textContent = courseCopy[index][1];
    });
  } else {
    const courseCopy = [
      ['Visualização e Inteligência de Dados', 'PUC-Rio ECOA · Concluído'],
      ['Desenvolvimento de Soluções CRM em Low-Code', 'PUC-Rio ECOA · Concluído'],
      ['Introdução a LLMs', 'PUC-Rio ECOA · Concluído']
    ];
    courseCards.forEach((card, index) => {
      const title = card.querySelector('strong');
      const subtitle = card.querySelector('span');
      if (title) title.textContent = courseCopy[index][0];
      if (subtitle) subtitle.textContent = courseCopy[index][1];
    });
  }

  setText('.contact-section > p', copy.contact);
  const mainContact = document.querySelector('.contact-actions > a:first-child');
  if (mainContact) mainContact.innerHTML = `${copy.contactMain} <span>↗</span>`;
}

function setLanguage(language, persist = false) {
  const selectedLanguage = translations[language] ? language : 'en';
  const dictionary = translations[selectedLanguage];
  document.documentElement.lang = selectedLanguage === 'en' ? 'en' : 'pt-BR';
  applyPageTranslations(selectedLanguage);

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (!dictionary[key]) return;
    if (key === 'heroTitle') {
      element.innerHTML = dictionary[key];
    } else if (element.firstElementChild && key === 'available') {
      element.innerHTML = `<span></span> ${dictionary[key]}`;
    } else if (element.classList.contains('button-primary')) {
      element.innerHTML = `${dictionary[key]} <span aria-hidden="true">↘</span>`;
    } else {
      element.textContent = dictionary[key];
    }
  });

  document.querySelectorAll('.language-switch button').forEach((button) => {
    const active = button.dataset.lang === selectedLanguage;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  document.querySelectorAll('[data-pdf-link]').forEach((pdfLink) => {
    pdfLink.href = selectedLanguage === 'en'
      ? 'curriculo-manasses-fernandes-costa-neto-en.pdf'
      : 'curriculo-manasses-fernandes-costa-neto-pt.pdf';
    pdfLink.setAttribute('download', pdfLink.href.split('/').pop());
  });

  if (persist) {
    localStorage.setItem('curriculum-language-preference', selectedLanguage);
  }
}

document.querySelectorAll('.language-switch button').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang, true));
});

const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
const initialLanguage = translations[requestedLanguage]
  ? requestedLanguage
  : localStorage.getItem('curriculum-language-preference') || 'en';
setLanguage(initialLanguage);

const languageVideoToggle = document.querySelector('.language-video-toggle');
const inlineLanguageVideo = document.querySelector('.language-video');
const videoModal = document.querySelector('.video-modal');
const videoModalPlayer = document.querySelector('.video-modal-player');
const videoModalClose = document.querySelector('.video-modal-close');

function openVideoModal() {
  if (!videoModal) return;
  if (inlineLanguageVideo) {
    inlineLanguageVideo.pause();
    if (videoModalPlayer && inlineLanguageVideo.currentTime > 0) {
      videoModalPlayer.currentTime = inlineLanguageVideo.currentTime;
    }
  }
  videoModal.hidden = false;
  document.body.style.overflow = 'hidden';
  languageVideoToggle?.setAttribute('aria-expanded', 'true');
  videoModalClose?.focus();
}

function closeVideoModal() {
  if (!videoModal || videoModal.hidden) return;
  videoModalPlayer?.pause();
  videoModal.hidden = true;
  document.body.style.overflow = '';
  languageVideoToggle?.setAttribute('aria-expanded', 'false');
  languageVideoToggle?.focus();
}

languageVideoToggle?.addEventListener('click', openVideoModal);
videoModalClose?.addEventListener('click', closeVideoModal);
videoModal?.addEventListener('click', (event) => {
  if (event.target === videoModal) closeVideoModal();
});

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project-card');

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    filter.classList.add('active');

    const category = filter.dataset.filter;
    projects.forEach((project) => {
      const isVisible = category === 'all' || project.dataset.category === category;
      project.classList.toggle('hidden', !isVisible);
    });
  });
});

const revealTargets = document.querySelectorAll(
  '.section-heading, .about-grid, .skills-rail, .timeline-item, .project-card, .education-grid article'
);

revealTargets.forEach((target) => target.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach((target) => observer.observe(target));

const galleryModal = document.querySelector('.image-modal');
const galleryImage = galleryModal?.querySelector('figure img');
const galleryCaption = galleryModal?.querySelector('figcaption');
const flowevenItems = Array.from(document.querySelectorAll('.floweven-gallery-thumb'));
const teraflowItems = Array.from(document.querySelectorAll('.teraflow-gallery-thumb'));
const femmicItems = Array.from(document.querySelectorAll('.femmic-gallery-thumb'));
const mtekItems = Array.from(document.querySelectorAll('.mtek-gallery-thumb'));
const researchItems = Array.from(document.querySelectorAll('.research-gallery-thumb')); 
const rovItems = Array.from(document.querySelectorAll('.rov-gallery-thumb'));
const obrItems = Array.from(document.querySelectorAll('.obr-gallery-thumb')); 
let galleryItems = flowevenItems;
let galleryIndex = 0;

function openGallery(index = 0) {
  if (!galleryModal || galleryItems.length === 0) return;
  galleryIndex = index;
  const item = galleryItems[galleryIndex];
  galleryImage.src = item.dataset.src;
  galleryImage.alt = item.querySelector('img').alt;
  galleryCaption.textContent = item.dataset.gallery;
  galleryModal.hidden = false;
  document.body.style.overflow = 'hidden';
  galleryModal.querySelector('.modal-close').focus();
}

function closeGallery() {
  if (!galleryModal) return;
  galleryModal.hidden = true;
  document.body.style.overflow = '';
}

function moveGallery(direction) {
  galleryIndex = (galleryIndex + direction + galleryItems.length) % galleryItems.length;
  openGallery(galleryIndex);
}

function openNamedGallery(items, index = 0) {
  galleryItems = items;
  openGallery(index);
}

flowevenItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(flowevenItems, index)));
document.querySelector('.gallery-expand')?.addEventListener('click', () => openNamedGallery(flowevenItems, 0));
teraflowItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(teraflowItems, index)));
document.querySelector('.teraflow-expand')?.addEventListener('click', () => openNamedGallery(teraflowItems, 0));
femmicItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(femmicItems, index)));
document.querySelector('.femmic-expand')?.addEventListener('click', () => openNamedGallery(femmicItems, 0));
mtekItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(mtekItems, index)));
document.querySelector('.mtek-expand')?.addEventListener('click', () => openNamedGallery(mtekItems, 0));
researchItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(researchItems, index)));
document.querySelector('.research-expand')?.addEventListener('click', () => openNamedGallery(researchItems, 0));
const robodelasItems = Array.from(document.querySelectorAll('.robodelas-gallery-thumb'));
robodelasItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(robodelasItems, index)));
document.querySelector('.robodelas-expand')?.addEventListener('click', () => openNamedGallery(robodelasItems, 0));
rovItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(rovItems, index)));
document.querySelector('.rov-expand')?.addEventListener('click', () => openNamedGallery(rovItems, 0));
obrItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(obrItems, index)));
document.querySelector('.obr-expand')?.addEventListener('click', () => openNamedGallery(obrItems, 0));
document.querySelector('.modal-close')?.addEventListener('click', closeGallery);
document.querySelector('.modal-prev')?.addEventListener('click', () => moveGallery(-1));
document.querySelector('.modal-next')?.addEventListener('click', () => moveGallery(1));

galleryModal?.addEventListener('click', (event) => {
  if (event.target === galleryModal) closeGallery();
});

document.addEventListener('keydown', (event) => {
  if (videoModal && !videoModal.hidden && event.key === 'Escape') {
    closeVideoModal();
    return;
  }
  if (!galleryModal || galleryModal.hidden) return;
  if (event.key === 'Escape') closeGallery();
  if (event.key === 'ArrowLeft') moveGallery(-1);
  if (event.key === 'ArrowRight') moveGallery(1);
});
