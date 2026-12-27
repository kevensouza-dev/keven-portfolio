const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  calmo = matchMedia('(prefers-reduced-motion:reduce)'),
  solto = matchMedia('(max-height:600px),(prefers-reduced-motion:reduce)'),
  lim = (x) => Math.max(0, Math.min(1, x));
/* idioma: o português é o texto da página; inglês e espanhol trocam cada trecho pelo dicionário */
const TR = {
    'Keven Souza · Desenvolvedor Júnior | Front-end ou Full Stack': [
      'Keven Souza · Junior Developer | Front-end or Full Stack',
      'Keven Souza · Desarrollador Júnior | Front-end o Full Stack',
    ],
    'Ir para os projetos': ['Skip to projects', 'Ir a los proyectos'],
    Seções: ['Sections', 'Secciones'],
    Trajetória: ['Journey', 'Trayectoria'],
    Painel: ['Painel', 'Painel'],
    Loja: ['Store', 'Tienda'],
    Contato: ['Contact', 'Contacto'],
    Projetos: ['Projects', 'Proyectos'],
    'Transformo problema do dia a dia em produto no ar.': [
      'I turn everyday problems into live products.',
      'Convierto problemas del día a día en productos en línea.',
    ],
    'Painel Jurídico, meu produto para escritórios de advocacia. Dados fictícios.': [
      'Painel Jurídico, my product for law firms. Fictional data.',
      'Painel Jurídico, mi producto para despachos de abogados. Datos ficticios.',
    ],
    'Vídeo curto feito no Radar Studio.': ['Short video made with Radar Studio.', 'Video corto hecho con Radar Studio.'],
    'Coruja do Painel Jurídico: fazer acenar': ['Painel Jurídico owl: make it wave', 'Búho de Painel Jurídico: hacer que salude'],
    'Estudo Análise e Desenvolvimento de Sistemas e já construo meus projetos com apoio de IA. Quero entrar na área e seguir carreira como desenvolvedor.':
      [
        'I study Systems Analysis and Development and already build my own projects with the help of AI. I want to join the field and grow a career as a developer.',
        'Estudio Análisis y Desarrollo de Sistemas y ya construyo mis proyectos con apoyo de IA. Quiero entrar en el área y hacer carrera como desarrollador.',
      ],
    'Conhecer o Painel': ['See the Painel', 'Conocer el Painel'],
    '(abre em outra aba)': ['(opens in a new tab)', '(se abre en otra pestaña)'],
    'Baixar currículo': ['Download résumé', 'Descargar currículum'],
    Procuro: ['Looking for', 'Busco'],
    'Desenvolvedor Júnior | Front-end ou Full Stack': [
      'Junior Developer\u00a0| Front-\u2060end or Full\u00a0Stack',
      'Desarrollador Júnior\u00a0| Front-\u2060end o Full\u00a0Stack',
    ],
    'Uso nos projetos': ['Used in my projects', 'Uso en los proyectos'],
    'React, TypeScript, Node.js, APIs REST e SQL': [
      'React, TypeScript, Node.js, REST APIs and SQL',
      'React, TypeScript, Node.js, APIs REST y SQL',
    ],
    'Moro em': ['Based in', 'Vivo en'],
    'São Paulo': ['São Paulo, Brazil', 'São Paulo, Brasil'],
    Inglês: ['English', 'Inglés'],
    'Intermediário, com seis meses em Dublin': ['Intermediate, with six months in Dublin', 'Intermedio, con seis meses en Dublín'],
    'Passei 12 anos ouvindo quem usa. Agora eu construo.': [
      'I spent 12 years listening to users. Now I build.',
      'Pasé 12 años escuchando a los usuarios. Ahora construyo.',
    ],
    Agora: ['Now', 'Ahora'],
    'Fases da trajetória': ['Stages of the journey', 'Etapas de la trayectoria'],
    'Fev/2014 a Set/2019': ['Feb 2014 to Sep 2019', 'feb 2014 a sep 2019'],
    'De operador a analista': ['From operator to analyst', 'De operador a analista'],
    'Flex, System Interact e Liderança Cobranças': [
      'Flex, System Interact and Liderança Cobranças',
      'Flex, System Interact y Liderança Cobranças',
    ],
    'Comecei como operador e passei a configurar discador, atendimento automático e CRM. Em 2018, fiz intercâmbio em Dublin.': [
      'I started as an operator and moved on to setting up dialers, automated phone menus and CRM. In 2018, I studied abroad in Dublin.',
      'Empecé como operador y pasé a configurar marcadores, atención automática y CRM. En 2018, hice un intercambio en Dublín.',
    ],
    'Set/2019 a Set/2020': ['Sep 2019 to Sep 2020', 'sep 2019 a sep 2020'],
    'Achar onde quebrou': ['Finding what broke', 'Encontrar dónde falló'],
    'Analista de Control Desk Jr. na OLOS Tecnologia': [
      'Junior Control Desk Analyst at OLOS Tecnologia',
      'Analista de Control Desk Jr. en OLOS Tecnologia',
    ],
    'Eu investigava o problema, ajustava a configuração e conferia o resultado nos números. Com um bug, começo igual: acho a causa antes de mexer.':
      [
        'I investigated the problem, adjusted the setup and checked the numbers. I start the same way with a bug: find the cause before changing anything.',
        'Investigaba el problema, ajustaba la configuración y revisaba el resultado en los números. Con un bug empiezo igual: encuentro la causa antes de tocar nada.',
      ],
    'Out/2020 a Nov/2021': ['Oct 2020 to Nov 2021', 'oct 2020 a nov 2021'],
    'A ponte entre dois lados': ['A bridge between two sides', 'El puente entre dos lados'],
    'Analista Pleno de Customer Experience na OLOS': [
      'Mid-level Customer Experience Analyst at OLOS',
      'Analista Semisenior de Customer Experience en OLOS',
    ],
    'Eu ouvia quem operava, explicava para o time técnico e treinava clientes. Hoje isso me ajuda a entender o problema antes de pensar no código.':
      [
        'I listened to the people running the operation, explained it to the technical team and trained clients. Today that helps me understand the problem before thinking about code.',
        'Escuchaba a quien operaba, se lo explicaba al equipo técnico y capacitaba a clientes. Hoy eso me ayuda a entender el problema antes de pensar en el código.',
      ],
    'Dez/2021 a Set/2026': ['Dec 2021 to Sep 2026', 'dic 2021 a sep 2026'],
    'Do pedido ao SOW': ['From request to SOW', 'Del pedido al SOW'],
    'Customer Success Specialist na OLOS, em soluções e pré-vendas': [
      'Customer Success Specialist at OLOS, in solutions and pre-sales',
      'Customer Success Specialist en OLOS, en soluciones y preventa',
    ],
    'Cada pedido virava um SOW, com solução, regras, responsáveis e validação. O esforço eu estimava com o time técnico. Nos meus projetos, a regra também vem escrita antes do código.':
      [
        'Each request became an SOW, with the solution, rules, owners and validation. I estimated effort with the technical team. In my projects, the rule is also written before the code.',
        'Cada pedido se convertía en un SOW, con solución, reglas, responsables y validación. El esfuerzo lo estimaba con el equipo técnico. En mis proyectos, la regla también se escribe antes que el código.',
      ],
    'Testar antes de prometer': ['Test before promising', 'Probar antes de prometer'],
    'Eu lia a documentação e testava APIs REST e SOAP, no Postman e no SoapUI, antes de dizer que dava. Trato do mesmo jeito as integrações que construo.':
      [
        'I read the documentation and tested REST and SOAP APIs, in Postman and SoapUI, before saying it could be done. I treat the integrations I build the same way.',
        'Leía la documentación y probaba APIs REST y SOAP, en Postman y SoapUI, antes de decir que era posible. Trato igual las integraciones que construyo.',
      ],
    'Desde 2025': ['Since 2025', 'Desde 2025'],
    'Faculdade e produto no ar': ['College and a live product', 'Universidad y producto en línea'],
    'Análise e Desenvolvimento de Sistemas, 4º semestre': [
      'Systems Analysis and Development, 4th semester',
      'Análisis y Desarrollo de Sistemas, 4.º semestre',
    ],
    'Voltei a estudar para construir o que eu antes só explicava. Em 2026, coloquei o Painel Jurídico no ar.': [
      'I went back to school to build what I used to only explain. In 2026, I launched Painel Jurídico.',
      'Volví a estudiar para construir lo que antes solo explicaba. En 2026, puse Painel Jurídico en línea.',
    ],
    Ligações: ['Calls', 'Llamadas'],
    Atendimento: ['Agents', 'Atención'],
    Investigar: ['Investigate', 'Investigar'],
    Configurar: ['Configure', 'Configurar'],
    Validar: ['Validate', 'Validar'],
    Operação: ['Operation', 'Operación'],
    'Time técnico': ['Technical team', 'Equipo técnico'],
    'Pedido do cliente': ['Client request', 'Pedido del cliente'],
    'Escopo de trabalho': ['Statement of Work', 'Alcance del trabajo'],
    'Solução proposta': ['Proposed solution', 'Solución propuesta'],
    'Regras de negócio': ['Business rules', 'Reglas de negocio'],
    'Critérios de validação': ['Validation criteria', 'Criterios de validación'],
    'Revisão do cliente': ['Client review', 'Revisión del cliente'],
    Aprovado: ['Approved', 'Aprobado'],
    Requisição: ['Request', 'Solicitud'],
    Resposta: ['Response', 'Respuesta'],
    'Prazos, casos e honorários de um escritório de advocacia em um só lugar. Role para abrir o sistema por dentro.': [
      'A law firm’s deadlines, cases and fees in one place. Scroll to open up the system.',
      'Plazos, casos y honorarios de un despacho de abogados en un solo lugar. Desplázate para abrir el sistema por dentro.',
    ],
    'O que a pessoa vê': ['What people see', 'Lo que ve la persona'],
    'O dia começa pelo que vence primeiro. Quem advoga não precisa procurar.': [
      'The day starts with whatever is due first. Lawyers don’t have to go looking.',
      'El día empieza por lo que vence primero. Quien ejerce no tiene que buscar.',
    ],
    'A conta por trás': ['The math behind it', 'La cuenta detrás'],
    'Somo o dinheiro em centavos inteiros. Assim, nenhuma parcela perde um centavo no caminho.': [
      'I add up money in whole cents, so no installment loses a cent along the way.',
      'Sumo el dinero en centavos enteros. Así, ninguna cuota pierde un centavo en el camino.',
    ],
    'Quem pode ver': ['Who can see it', 'Quién puede ver'],
    'É uma regra em SQL: o próprio banco confere quem pode ver cada cliente, mesmo que a tela falhe.': [
      'It’s a rule in SQL: the database itself checks who can see each client, even if the screen fails.',
      'Es una regla en SQL: la propia base de datos verifica quién puede ver a cada cliente, aunque la pantalla falle.',
    ],
    'Como eu sei que funciona': ['How I know it works', 'Cómo sé que funciona'],
    'São mais de 3.700 testes que rodam sozinhos. Estes três são do projeto.': [
      'More than 3,700 tests run on their own. These three are from the project.',
      'Son más de 3.700 pruebas que se ejecutan solas. Estas tres son del proyecto.',
    ],
    'Tela Hoje do Painel Jurídico, com vencidos no topo. Dados fictícios.': [
      'Today screen of Painel Jurídico, with overdue items on top. Fictional data.',
      'Pantalla Hoy de Painel Jurídico, con lo vencido arriba. Datos ficticios.',
    ],
    'Regra em TypeScript': ['A rule in TypeScript', 'Regla en TypeScript'],
    'Permissão no PostgreSQL': ['Permission in PostgreSQL', 'Permiso en PostgreSQL'],
    'Testes automatizados': ['Automated tests', 'Pruebas automatizadas'],
    'converte para centavos inteiros sem erro de ponto flutuante': [
      'converts to whole cents with no floating-point error',
      'convierte a centavos enteros sin error de punto flotante',
    ],
    'recebido + vencido + a vencer = previsto após taxas': [
      'received + overdue + upcoming = expected after fees',
      'recibido + vencido + por vencer = previsto después de comisiones',
    ],
    'isolamento entre escritórios': ['isolation between firms', 'aislamiento entre despachos'],
    'Teste uma regra do Painel': ['Try one of the Painel’s rules', 'Prueba una regla del Painel'],
    'Dividir R$ 1.000 em 3 parece fácil, até sumir um centavo. No Painel, a última parcela acerta a diferença. O código desta conta aparece junto, em centavos.':
      [
        'Splitting R$ 1,000 into 3 looks easy, until a cent goes missing. In the Painel, the last installment makes up the difference. The code for this math shows up alongside, in cents.',
        'Dividir R$ 1.000 en 3 parece fácil, hasta que desaparece un centavo. En el Painel, la última cuota ajusta la diferencia. El código de esta cuenta aparece al lado, en centavos.',
      ],
    Honorário: ['Fee', 'Honorario'],
    Parcelas: ['Installments', 'Cuotas'],
    'Menos uma parcela': ['One installment fewer', 'Una cuota menos'],
    'Mais uma parcela': ['One more installment', 'Una cuota más'],
    'Todas iguais somam': ['All equal, they add up to', 'Todas iguales suman'],
    'Com a regra do Painel': ['With the Painel’s rule', 'Con la regla del Painel'],
    'fecha exato': ['adds up exactly', 'cuadra exacto'],
    'Código desta conta': ['Code for this math', 'Código de esta cuenta'],
    'Recebimento errado não se apaga': ['A wrong payment is never erased', 'Un cobro equivocado no se borra'],
    'O sistema registra um estorno e guarda a história. Dá mais trabalho, mas ninguém fica com um saldo sem explicação.': [
      'The system records a reversal and keeps the history. It takes more work, but no one ends up with an unexplained balance.',
      'El sistema registra una reversión y guarda la historia. Da más trabajo, pero nadie se queda con un saldo sin explicación.',
    ],
    'Demorei a anotar as decisões': ['I was slow to write decisions down', 'Tardé en anotar las decisiones'],
    'Perdi tempo rediscutindo o que já estava resolvido. Hoje eu anotaria cada uma desde o primeiro dia.': [
      'I lost time reopening what was already settled. Today I would write each one down from day one.',
      'Perdí tiempo volviendo a discutir lo que ya estaba resuelto. Hoy anotaría cada una desde el primer día.',
    ],
    'React e TypeScript na tela, Supabase e PostgreSQL nos dados. Eu defini o produto e as regras, conduzi a implementação com apoio de IA, testei e revisei. O código é privado, mas dá para ler como ele foi construído.':
      [
        'React and TypeScript on screen, Supabase and PostgreSQL for data. I defined the product and its rules, led the implementation with the help of AI, tested and reviewed. The code is private, but you can read how it was built.',
        'React y TypeScript en la pantalla, Supabase y PostgreSQL en los datos. Definí el producto y las reglas, conduje la implementación con apoyo de IA, probé y revisé. El código es privado, pero se puede leer cómo fue construido.',
      ],
    'Ler como foi feito': ['Read how it was made', 'Leer cómo se hizo'],
    'Loja de motopeças': ['Motorcycle parts store', 'Tienda de repuestos para motos'],
    'Projeto de cliente. A loja vendia no balcão, com estoque e preço em um sistema antigo que não podia ser trocado. Construí a loja online, o painel da equipe e o servidor preparado para conversar com esse sistema.':
      [
        'A client project. The shop sold over the counter, with stock and prices in an old system that couldn’t be replaced. I built the online store, the team’s dashboard and the server prepared to talk to that system.',
        'Proyecto de cliente. La tienda vendía en el mostrador, con stock y precios en un sistema antiguo que no se podía cambiar. Construí la tienda en línea, el panel del equipo y el servidor preparado para conversar con ese sistema.',
      ],
    'Telas da loja': ['Store screens', 'Pantallas de la tienda'],
    Início: ['Home', 'Inicio'],
    Catálogo: ['Catalog', 'Catálogo'],
    Equipe: ['Team', 'Equipo'],
    'Início da loja: busca, categorias e a chamada Compre online, retire na loja. Nome e dados fictícios.': [
      'Store home: search, categories and the message Buy online, pick up in store. Fictional name and data.',
      'Inicio de la tienda: búsqueda, categorías y el mensaje Compra en línea, retira en la tienda. Nombre y datos ficticios.',
    ],
    'Catálogo com filtros por categoria, marca e disponibilidade.': [
      'Catalog with filters by category, brand and availability.',
      'Catálogo con filtros por categoría, marca y disponibilidad.',
    ],
    'Painel da equipe: pedidos atrasados, fila e próximos passos.': [
      'Team dashboard: late orders, queue and next steps.',
      'Panel del equipo: pedidos atrasados, cola y próximos pasos.',
    ],
    'Início da loja no celular.': ['Store home on a phone.', 'Inicio de la tienda en el celular.'],
    'Catálogo no celular.': ['Catalog on a phone.', 'Catálogo en el celular.'],
    'O navegador nunca decide o preço': ['The browser never sets the price', 'El navegador nunca decide el precio'],
    'O pedido só nasce depois que o servidor confirma o pagamento no Mercado Pago e confere o estoque de novo.': [
      'An order only exists after the server confirms the payment with Mercado Pago and checks the stock again.',
      'El pedido solo nace después de que el servidor confirma el pago en Mercado Pago y vuelve a revisar el stock.',
    ],
    'Eu devia ter perguntado antes': ['I should have asked sooner', 'Debí haber preguntado antes'],
    'O sistema da loja não tinha API, então preparei a integração em SQL, testada em PostgreSQL, MySQL e Azure SQL Edge, o motor do SQL Server. Hoje essa seria a pergunta da primeira conversa.':
      [
        'The shop’s system had no API, so I prepared the integration in SQL, tested on PostgreSQL, MySQL and Azure SQL Edge, the SQL Server engine. Today that would be the question in the first conversation.',
        'El sistema de la tienda no tenía API, así que preparé la integración en SQL, probada en PostgreSQL, MySQL y Azure SQL Edge, el motor de SQL Server. Hoy esa sería la pregunta de la primera conversación.',
      ],
    'React e TypeScript na tela, Node.js no servidor e SQL na integração, com apoio de IA. São 255 testes de regras e 134 no navegador. O pagamento foi testado com o Mercado Pago simulado, e a loja ainda não está em produção. Nome e dados trocados, e o código é do cliente.':
      [
        'React and TypeScript on screen, Node.js on the server and SQL for the integration, with the help of AI. 255 tests check the rules and 134 run in the browser. Payment was tested against a simulated Mercado Pago, and the store is not in production yet. Name and data were changed, and the code belongs to the client.',
        'React y TypeScript en la pantalla, Node.js en el servidor y SQL en la integración, con apoyo de IA. Son 255 pruebas de reglas y 134 en el navegador. El pago se probó con un Mercado Pago simulado, y la tienda todavía no está en producción. Nombre y datos cambiados, y el código es del cliente.',
      ],
    'Fazer um vídeo curto exige pular de programa em programa. Então criei o meu: ele vai do assunto ao vídeo agendado, e me espera quando preciso conferir.':
      [
        'Making a short video means jumping from app to app. So I built my own: it goes from topic to scheduled video, and waits for me when I need to check.',
        'Hacer un video corto exige saltar de programa en programa. Entonces creé el mío: va del tema al video programado, y me espera cuando necesito revisar.',
      ],
    'Radar Studio: assuntos em alta, cada um com a sua temperatura. Canais e números inventados.': [
      'Radar Studio: trending topics, each with its own temperature. Made-up channels and numbers.',
      'Radar Studio: temas en tendencia, cada uno con su temperatura. Canales y números inventados.',
    ],
    'Vídeo curto feito no Radar Studio: a Terra vista do espaço no começo do verão.': [
      'Short video made with Radar Studio: Earth seen from space at the start of summer.',
      'Video corto hecho con Radar Studio: la Tierra vista desde el espacio al comienzo del verano.',
    ],
    Cena: ['Scene', 'Escena'],
    Voz: ['Voice', 'Voz'],
    Legenda: ['Captions', 'Subtítulos'],
    Agenda: ['Schedule', 'Agenda'],
    'Amanhã, 11:30': ['Tomorrow, 11:30', 'Mañana, 11:30'],
    'O mesmo vídeo não sobe duas vezes': ['The same video never uploads twice', 'El mismo video no se sube dos veces'],
    'Se o envio cai no meio, o app consulta o canal antes de tentar de novo. Um teste derruba a conexão de propósito para conferir isso.':
      [
        'If an upload drops halfway, the app checks the channel before trying again. A test cuts the connection on purpose to check this.',
        'Si el envío se corta a la mitad, la app consulta el canal antes de intentarlo de nuevo. Una prueba corta la conexión a propósito para comprobarlo.',
      ],
    'No meu computador funcionava': ['It worked on my machine', 'En mi computadora funcionaba'],
    'Ali tudo já estava liberado. Hoje eu testaria desde cedo como quem acabou de instalar, sem nenhuma permissão dada.': [
      'Everything was already allowed there. Today I would test early on as someone who just installed it, with no permissions granted.',
      'Ahí todo ya estaba autorizado. Hoy probaría desde temprano como quien acaba de instalarla, sin ningún permiso dado.',
    ],
    'Python, JavaScript, ffmpeg e a API REST do YouTube, com apoio de IA. Uso no dia a dia, e posso conferir cada vídeo antes de agendar. Na tela, canais e números são inventados.':
      [
        'Python, JavaScript, ffmpeg and the YouTube REST API, with the help of AI. I use it every day, and I can check each video before scheduling it. On screen, channels and numbers are made up.',
        'Python, JavaScript, ffmpeg y la API REST de YouTube, con apoyo de IA. Lo uso a diario, y puedo revisar cada video antes de programarlo. En la pantalla, los canales y números son inventados.',
      ],
    'Onde tudo começou': ['Where it all started', 'Donde todo empezó'],
    'O Painel de Dívidas foi meu primeiro projeto. Mostra quanto falta e em que mês a dívida acaba, com HTML, CSS e JavaScript puros. As regras de dinheiro dele abriram caminho para o Painel Jurídico. Fiz com apoio de IA, e ele é uma demonstração: os dados ficam no navegador.':
      [
        'Painel de Dívidas, a debt tracker, was my first project. It shows how much is left and the month the debt ends, in plain HTML, CSS and JavaScript. Its money rules paved the way for Painel Jurídico. I built it with AI support, and it is a demo: the data stays in the browser.',
        'Painel de Dívidas, un panel de deudas, fue mi primer proyecto. Muestra cuánto falta y en qué mes termina la deuda, con HTML, CSS y JavaScript puros. Sus reglas de dinero abrieron camino a Painel Jurídico. Lo hice con apoyo de IA, y es una demostración: los datos quedan en el navegador.',
      ],
    'Painel de Dívidas, com saldo em aberto e próximas parcelas.': [
      'Painel de Dívidas, with outstanding balance and upcoming installments.',
      'Painel de Dívidas, con saldo pendiente y próximas cuotas.',
    ],
    'Front-end': ['Front-end', 'Front-end'],
    'React e TypeScript, no Painel e na loja. JavaScript, HTML e CSS puros, neste site. Para testar, Playwright e Vitest.': [
      'React and TypeScript, in the Painel and the store. Plain JavaScript, HTML and CSS, on this site. For testing, Playwright and Vitest.',
      'React y TypeScript, en el Painel y en la tienda. JavaScript, HTML y CSS puros, en este sitio. Para probar, Playwright y Vitest.',
    ],
    'Ler o código deste site': ['Read this site’s code', 'Leer el código de este sitio'],
    'Back-end e dados': ['Back-end and data', 'Back-end y datos'],
    'Node.js no servidor da loja, SQL no Painel e na loja. APIs REST eu testava na OLOS e hoje integro. Em Node.js e PostgreSQL, ainda estou me aprofundando.':
      [
        'Node.js on the store’s server, SQL in the Painel and the store. I used to test REST APIs at OLOS and now I integrate them. I’m still going deeper into Node.js and PostgreSQL.',
        'Node.js en el servidor de la tienda, SQL en el Painel y en la tienda. En OLOS probaba APIs REST y hoy las integro. En Node.js y PostgreSQL todavía estoy profundizando.',
      ],
    'IA com critério': ['AI with judgment', 'IA con criterio'],
    'Escrevo o problema e a regra antes. Ela implementa comigo, e eu testo, reviso e decido.': [
      'I write down the problem and the rule first. It implements with me, and I test, review and decide.',
      'Escribo antes el problema y la regla. Ella implementa conmigo, y yo pruebo, reviso y decido.',
    ],
    'Bora conversar?': ['Shall we talk?', '¿Conversamos?'],
    'Ainda estou estudando, e já aprendo construindo. Procuro minha primeira vaga como desenvolvedor júnior, front-end ou full stack, em um time onde eu possa crescer.':
      [
        'I’m still studying, and already learning by building. I’m looking for my first role as a junior developer, front-end or full stack, on a team where I can grow.',
        'Todavía estoy estudiando, y ya aprendo construyendo. Busco mi primer puesto como desarrollador júnior, front-end o full stack, en un equipo donde pueda crecer.',
      ],
    'Currículo em PDF': ['Résumé in PDF', 'Currículum en PDF'],
    'Pausar o fundo': ['Pause background', 'Pausar el fondo'],
    'Ligar o fundo': ['Resume background', 'Activar el fondo'],
    'Bom dia': ['Good morning', 'Buenos días'],
    'Boa tarde': ['Good afternoon', 'Buenas tardes'],
    'Boa noite': ['Good evening', 'Buenas noches'],
    ', eu sou o Keven.': [', I’m Keven.', ', soy Keven.'],
    'Ativar modo claro': ['Switch to light mode', 'Activar modo claro'],
    'Ativar modo escuro': ['Switch to dark mode', 'Activar modo oscuro'],
    'Reproduzir vídeo': ['Play video', 'Reproducir video'],
    'Pausar vídeo': ['Pause video', 'Pausar video'],
    'Pausar animação': ['Pause animation', 'Pausar animación'],
    'Reproduzir animação': ['Play animation', 'Reproducir animación'],
    'Copiar e-mail': ['Copy email', 'Copiar correo'],
    'E-mail copiado': ['Email copied', 'Correo copiado'],
    'Selecionado, é só copiar': ['Selected, just copy it', 'Seleccionado, solo falta copiar'],
    'faltam ': ['missing ', 'faltan '],
    'falta ': ['missing ', 'falta '],
    'sobram ': ['over by ', 'sobran '],
    'sobra ': ['over by ', 'sobra '],
    ' centavos': [' cents', ' centavos'],
    ' centavo': [' cent', ' centavo'],
    'aqui a conta fecha': ['here it adds up', 'aquí la cuenta cuadra'],
    ' reais': [' reais', ' reales'],
    'ultima =': ['last   =', 'ultima ='],
    ' parcelas': [' installments', ' cuotas'],
    '1 parcela': ['1 installment', '1 cuota'],
    'Com a regra': ['With the rule', 'Con la regla'],
    Última: ['Last', 'Última'],
    'Idioma: português': ['Language: English', 'Idioma: español'],
    'Alô?': ['Hello?', '¿Hola?'],
    'Caiu!': ['Dropped!', '¡Se cortó!'],
    'Travou!': ['It froze!', '¡Se trabó!'],
    'Dá para': ['Can it', '¿Se puede'],
    'fazer?': ['be done?', 'hacer?'],
    Solução: ['Solution', 'Solución'],
    Regras: ['Rules', 'Reglas'],
    Validação: ['Validation', 'Validación'],
    Erro: ['Error', 'Error'],
    'Eu configurava o discador': ['I set up the dialer', 'Yo configuraba el marcador'],
    'O sistema fazia a ligação': ['The system placed the call', 'El sistema hacía la llamada'],
    'O atendente conversava': ['The agent did the talking', 'El agente conversaba'],
    'A ligação caía': ['Calls were dropping', 'La llamada se cortaba'],
    'Eu achava a causa': ['I found the cause', 'Yo encontraba la causa'],
    'Conferia nos números': ['I checked the numbers', 'Revisaba los números'],
    'O cliente contava o problema': ['The client shared the problem', 'El cliente contaba el problema'],
    'Eu organizava e explicava': ['I sorted and explained it', 'Yo ordenaba y explicaba'],
    'O time técnico resolvia': ['The tech team solved it', 'El equipo técnico resolvía'],
    'O cliente fazia o pedido': ['The client made a request', 'El cliente hacía el pedido'],
    'Eu escrevia o SOW': ['I wrote the SOW', 'Yo escribía el SOW'],
    'Ele revisava e aprovava': ['They reviewed and approved', 'Él revisaba y aprobaba'],
    'Eu lia o manual': ['I read the manual', 'Yo leía el manual'],
    'Testava a integração': ['I tested the integration', 'Probaba la integración'],
    'E via se funcionava': ['And saw if it worked', 'Y veía si funcionaba'],
  },
  IDS = ['pt', 'en', 'es'];
let idi = 'pt';
/* a chave ignora o espaço fixo e o &#8288; que seguram a quebra de linha */
const limpo = (s) => s.replace(/\u2060/g, '').replace(/\s+/g, ' ').trim(),
  t = (s, l = idi) => (l === 'pt' ? s : (TR[s]?.[l === 'en' ? 0 : 1] ?? s)),
  loc = () => ({ pt: 'pt-BR', en: 'en-US', es: 'es-AR' })[idi];
const nos = [];
{
  const w = document.createTreeWalker(document.body, 4);
  while (w.nextNode()) {
    const n = w.currentNode;
    if (!n.parentElement.closest('script,.idi,.cvs a') && TR[limpo(n.data)]) nos.push([n, n.data]);
  }
}
const ats = $$('[aria-label],[alt]').flatMap((e) =>
  ['aria-label', 'alt'].filter((a) => TR[e.getAttribute(a)]).map((a) => [e, a, e.getAttribute(a)]),
);
/* cumprimento pela hora de quem visita */
const h = new Date().getHours(),
  oi = () =>
    ($('#oi').textContent = t(h < 5 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite') + t(', eu sou o Keven.'));
oi();
/* abertura: a câmera sai do detalhe, a tela ganha corpo e os outros entram em cena */
if (!calmo.matches && !location.hash && scrollY < 10) {
  const e = 'cubic-bezier(.22,.72,.18,1)',
    c = innerWidth < 861,
    a = (s, k, delay, duration = 900) => $(s).animate(k, { delay, duration, easing: e, fill: 'backwards' }),
    T = (s) => getComputedStyle($(s)).transform;
  a(
    '.t1',
    [
      { transform: `translate3d(${c ? '-10%,10%' : '-22%,14%'},${c ? 420 : 700}px)`, opacity: 0 },
      { transform: `translate3d(${c ? '-10%,10%' : '-22%,14%'},${c ? 420 : 700}px)`, opacity: 1, offset: 0.14 },
      { transform: T('.t1'), opacity: 1 },
    ],
    0,
    1700,
  );
  a(
    '.t0',
    [
      { opacity: 0, transform: T('.t1') },
      { opacity: 1, transform: T('.t0') },
    ],
    1150,
    800,
  );
  a(
    '.t2',
    [
      { opacity: 0, transform: 'translate3d(-60%,30%,0) rotateY(40deg)' },
      { opacity: 1, transform: T('.t2') },
    ],
    1050,
    950,
  );
  a(
    '.mun .cor',
    [
      { opacity: 0, transform: 'translate3d(0,60%,60px) scale(.7)' },
      { opacity: 1, transform: T('.mun .cor') },
    ],
    1350,
    800,
  );
  $$('.her h1,.sob').forEach((x, i) =>
    x.animate(
      [
        { opacity: 0, transform: 'translateY(26px)' },
        { opacity: 1, transform: 'none' },
      ],
      { delay: 350 + i * 140, duration: 900, easing: e, fill: 'backwards' },
    ),
  );
}
/* a cena acompanha o mouse, de leve */
if (matchMedia('(hover:hover) and (pointer:fine)').matches)
  $('.her').addEventListener('pointermove', (e) => {
    if (calmo.matches) return;
    const m = $('.mun').style;
    m.setProperty('--ry', (e.clientX / innerWidth - 0.5) * 7 + 'deg');
    m.setProperty('--rx', (0.5 - e.clientY / innerHeight) * 5 + 'deg');
  });
const v0 = $('.t2 video');
new IntersectionObserver((e) => (e[0].isIntersecting && !calmo.matches ? v0.play().catch(() => {}) : v0.pause())).observe(v0);
/* entrada das partes */
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('vi');
        io.unobserve(e.target);
      }
    }),
  { rootMargin: '0px 0px -8%' },
);
$$('[data-s]').forEach((e) => io.observe(e));
$$('.c4 li').forEach((l) =>
  l.insertAdjacentHTML(
    'afterbegin',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" style="fill:var(--b)"/><path d="M7 12.5l3.4 3.4L17 9" fill="none" style="stroke:var(--bx)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ),
);
/* Painel por dentro: a pilha abre e a camada da vez vem para a frente */
const de = $('.dent'),
  fx = $('.fx'),
  cs = $$('.ca'),
  li = $$('.et li'),
  lin = $('.lin');
let atual = -1;
/* linha do tempo: a rolagem gira o ano, troca a cena e enche a barra na proporção de cada fase */
const tr = $('.tra'),
  pf0 = $('.pal0'),
  fs = $$('.fs li'),
  eb = $$('.ei button[data-n]'),
  PE = [1, 0.8, 0.8, 1.3, 1.1, 1.1],
  SO = PE.reduce((a, b) => a + b),
  IN = PE.map((_, i) => PE.slice(0, i).reduce((a, b) => a + b, 0) / SO),
  AN = [
    [2014, 2019],
    [2019, 2020],
    [2020, 2021],
    [2021, 2022],
    [2023, 2024],
    [2026, 2026],
  ],
  EI = [0, 1, 2, 3, 3, 4],
  PR = [0, 1, 2, 3, 5];
let fa = -1,
  an = 0;
function tempo() {
  if (solto.matches) {
    if (fa !== -2) {
      fa = -2;
      fs.forEach((l) => (l.className = 'on'));
    }
    return;
  }
  const r = tr.getBoundingClientRect(),
    p = lim((68 - r.top) / (r.height - pf0.offsetHeight || 1));
  let n = IN.findLastIndex((x) => p >= x - 1e-6);
  const q = lim((p - IN[n]) / (PE[n] / SO));
  if (n !== fa) {
    fa = n;
    fs.forEach((l, i) => (l.className = i === n ? 'on' : i < n ? 'antes' : ''));
    eb.forEach((b, i) => (i === EI[n] ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
    $('.ano').classList.toggle('fim0', n === 5);
  }
  eb.forEach((b, i) =>
    b.firstChild.style.setProperty('--q', i < EI[n] ? 1 : i === EI[n] ? (n === 3 ? q * 0.54 : n === 4 ? 0.54 + q * 0.46 : q) : 0),
  );
  const y = AN[n][0] + Math.min(AN[n][1] - AN[n][0], Math.floor(q * (AN[n][1] - AN[n][0] + 0.35)));
  if (y !== an) {
    an = y;
    $$('.nu s').forEach((s, i) => s.style.setProperty('--d', String(y)[i]));
  }
}
eb.forEach(
  (b, i) =>
    (b.onclick = () =>
      scrollTo({
        top: scrollY + tr.getBoundingClientRect().top - 68 + (tr.offsetHeight - pf0.offsetHeight) * (IN[PR[i]] + (0.2 * PE[PR[i]]) / SO),
      })),
);
/* bonecos: ganham vida só com a trajetória na tela; o botão pausa e o olhar segue o mouse */
const pac = $('.pac');
let quieto = false,
  naTela = false;
const anima = () => {
  pf0.classList.toggle('vivo', naTela && !quieto && !solto.matches);
  pac.setAttribute('aria-label', t(quieto ? 'Reproduzir animação' : 'Pausar animação'));
  pac.querySelector('path').setAttribute('d', quieto ? 'M7 4l13 8-13 8z' : 'M6 4h4v16H6zM14 4h4v16h-4z');
};
pac.onclick = () => {
  quieto = !quieto;
  anima();
};
new IntersectionObserver((e) => {
  naTela = e[0].isIntersecting;
  anima();
}).observe(pf0);
solto.addEventListener('change', anima);
let olhar = 0;
pf0.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' || olhar || !pf0.classList.contains('vivo')) return;
  olhar = requestAnimationFrame(() => {
    olhar = 0;
    const r = $('.fs .on .ce').getBoundingClientRect();
    pf0.style.setProperty('--ox', lim((e.clientX - r.left) / r.width) * 5 - 2.5 + 'px');
    pf0.style.setProperty('--oy', lim((e.clientY - r.top) / r.height) * 5 - 3.5 + 'px');
  });
});
pf0.addEventListener('pointerleave', () => {
  cancelAnimationFrame(olhar);
  olhar = 0;
  pf0.style.removeProperty('--ox');
  pf0.style.removeProperty('--oy');
});
function pinta() {
  tempo();
  const r = de.getBoundingClientRect(),
    t = lim((68 - r.top) / (r.height - fx.offsetHeight || 1)),
    n = Math.min(3, Math.floor(t * 4)),
    ab = t > 0.05,
    mob = innerWidth < 861,
    g = mob ? 30 : 104;
  const ordem = (i, n) => (i > n ? i - 1 : i);
  cs.forEach((c, i) => {
    c.style.transform = !ab
      ? `translateY(${i * (mob ? 5 : 12)}px) scale(${1 - i * 0.035})`
      : i === n
        ? `translate3d(${mob ? 0 : -3}%,${mob ? -6 : -19}%,${mob ? 90 : 150}px) rotateX(5deg) rotateZ(-2deg) scale(${mob ? 0.84 : 0.76})`
        : `translate(${mob ? 3 : 8}%,${mob ? 9 : 24}%) rotateX(56deg) rotateZ(-26deg) translateZ(${(1 - ordem(i, n)) * g - (mob ? 20 : 40)}px) scale(${mob ? 0.68 : 0.8})`;
    c.style.zIndex = !ab ? 9 - i : i === n ? 9 : 4 - i;
  });
  if (n !== atual && !solto.matches) {
    atual = n;
    li.forEach((l, i) => {
      l.classList.toggle('on', i === n);
      l.querySelector('button').setAttribute('aria-expanded', i === n);
    });
  }
  if (solto.matches && atual !== -2) {
    atual = -2;
    li.forEach((l) => {
      l.classList.add('on');
      l.querySelector('button').setAttribute('aria-expanded', true);
    });
  }
  const k = lin.getBoundingClientRect();
  lin.style.setProperty('--p', (calmo.matches ? 1 : lim((innerHeight * 0.95 - k.top) / (innerHeight * 0.5))) * 100 + '%');
}
li.forEach(
  (l, i) =>
    (l.querySelector('button').onclick = () => {
      if (solto.matches) return cs[i].scrollIntoView({ block: 'center' });
      const y = scrollY + de.getBoundingClientRect().top - 68;
      scrollTo({ top: y + (de.offsetHeight - fx.offsetHeight) * (i * 0.25 + 0.125) });
    }),
);
const topo = $('.topo'),
  zs = $$('main [data-z],footer'),
  zona = () =>
    zs.findLast((e) => e.offsetHeight && e.getBoundingClientRect().top <= (e.matches('.loj,.rad') ? (innerWidth < 861 ? 41 : 29) : 73)) ||
    zs[0];
let pe = 0;
const pede = () => {
  if (!pe)
    pe = requestAnimationFrame(() => {
      pe = 0;
      pinta();
      const z = zona().dataset.z;
      if (z !== topo.dataset.z) {
        topo.dataset.z = z;
        tintas();
      }
    });
};
addEventListener('scroll', pede, { passive: true });
addEventListener('resize', pede);
pinta();
/* regra das parcelas: base arredondada, a última leva a diferença (tudo em centavos) */
const br = (c) => 'R$ ' + (c / 100).toLocaleString(loc(), { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' });
let qtd = 3,
  avt,
  pronto = 0;
function regra() {
  const T = +$('#val').value * 100,
    b = Math.round(T / qtd),
    u = T - b * (qtd - 1),
    d = b * qtd - T,
    a = Math.abs(d);
  $('#vo').textContent = br(T).slice(0, -3);
  $('#qo').textContent = qtd;
  $('#men').setAttribute('aria-disabled', qtd < 2);
  $('#mai').setAttribute('aria-disabled', qtd > 11);
  $('#chs').innerHTML = Array.from(
    { length: qtd },
    (_, i) =>
      `<li${i === qtd - 1 ? ' class="ult"' : ''}>${i + 1}${idi === 'en' ? '' : 'ª'}<b>${br(i === qtd - 1 ? u : b).replace('R$ ', '<i>R$ </i>')}</b></li>`,
  ).join('');
  $('#chs').className = qtd < 7 ? 'gde' : '';
  $('#cm').textContent = br(b * qtd);
  $('#cd').textContent = d
    ? t(d < 0 ? (a > 1 ? 'faltam ' : 'falta ') : a > 1 ? 'sobram ' : 'sobra ') + a + t(a > 1 ? ' centavos' : ' centavo')
    : t('aqui a conta fecha');
  $('#cd').style.color = d ? '' : 'var(--t)';
  $('#rg').textContent = br(b * (qtd - 1) + u);
  $('#val').style.setProperty('--v', (T / 100 - 500) / 95 + '%');
  $('#val').setAttribute('aria-valuetext', (T / 100).toLocaleString(loc()) + t(' reais'));
  $('#cta').innerHTML = `base   = Math.round(${T} / ${qtd})\n<i>// ${b}</i>\n${t('ultima =')} ${T} - ${b} * ${qtd - 1}\n<i>// ${u}</i>`;
  clearTimeout(avt);
  if (pronto)
    avt = setTimeout(
      () =>
        ($('#avr').textContent =
          `${qtd > 1 ? qtd + t(' parcelas') : t('1 parcela')}. ${t('Todas iguais somam')} ${br(b * qtd)}. ${t('Com a regra')}, ${br(T)}. ${t('Última')}: ${br(u)}.`),
      600,
    );
}
$('#val').oninput = regra;
$('#men').onclick = () => {
  if (qtd > 1) {
    qtd--;
    regra();
  }
};
$('#mai').onclick = () => {
  if (qtd < 12) {
    qtd++;
    regra();
  }
};
regra();
pronto = 1;
/* telas da loja */
const ab = $$('.abas button');
ab.forEach(
  (x, i) =>
    (x.onclick = () => {
      ab.forEach((y, j) => y.setAttribute('aria-pressed', i === j));
      $$('.gr img').forEach((y, j) => y.classList.toggle('on', i === j));
      $$('.pq img').forEach((y, j) => y.classList.toggle('on', Math.min(i, 1) === j));
      $('.pq').classList.toggle('some', i === 2);
    }),
);
/* voz */
const v = $('.voz');
for (let i = 0; i < 64; i++) {
  const e = document.createElement('i');
  e.style.height = 18 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.23)) * 80 + '%';
  v.append(e);
}
/* video: toca só quando aparece */
const vd = $('.fone video'),
  pb = $('.pau');
let parou = calmo.matches;
const ic = () => {
  pb.setAttribute('aria-label', t(vd.paused ? 'Reproduzir vídeo' : 'Pausar vídeo'));
  pb.querySelector('path').setAttribute('d', vd.paused ? 'M7 4l13 8-13 8z' : 'M6 4h4v16H6zM14 4h4v16h-4z');
};
vd.onplay = vd.onpause = ic;
pb.onclick = () => {
  parou = !vd.paused;
  vd.paused ? vd.play().catch(() => {}) : vd.pause();
};
new IntersectionObserver((e) => (e[0].isIntersecting ? parou || calmo.matches || vd.play().catch(() => {}) : vd.pause()), {
  threshold: 0.3,
}).observe(vd);
calmo.addEventListener('change', () => {
  if (!calmo.matches) return;
  v0.pause();
  vd.pause();
});
/* coruja */
const co = $('.cor');
let q = 0,
  rel = 0;
const acena = () => {
  if (rel) return;
  if (calmo.matches) {
    q = q ? 0 : 12;
    co.style.backgroundPosition = `${((q % 8) / 7) * 100}% ${(Math.floor(q / 8) / 8) * 100}%`;
    return;
  }
  rel = setInterval(() => {
    if (++q > 64) {
      q = 0;
      clearInterval(rel);
      rel = 0;
    }
    co.style.backgroundPosition = `${((q % 8) / 7) * 100}% ${(Math.floor(q / 8) / 8) * 100}%`;
  }, 55);
};
co.onclick = acena;
if (!calmo.matches) setTimeout(acena, 2000);
/* fundo vivo: um campo de traços que se vira para o ponteiro ou o dedo, inclina com a rolagem e abre em onda no toque */
const cv = $('.campo'),
  cx = cv.getContext('2d'),
  dedo = matchMedia('(hover:none)').matches;
let L = 0,
  A = 0,
  cores = [],
  px = -999,
  py = -999,
  fx0 = 0,
  forca = 0,
  alvo = 0,
  ult = -9e9,
  incl = 0,
  sy = scrollY,
  ondas = [],
  para = false,
  rf = 0;
const tintas = () => {
  cores = zs.map((z) => {
    const e = getComputedStyle(z);
    return [e.getPropertyValue('--tx').trim(), e.getPropertyValue('--b').trim()];
  });
  $('meta[name=theme-color]').content = getComputedStyle(topo).getPropertyValue('--bg').trim() || '#fff';
};
const txt = $$('main :is(h1,h2,h3,p,dl,.elo,.em,.per,.ano,.cvs,.ei,.b2),footer .w>*');
const mede = () => {
  const d = Math.min(devicePixelRatio || 1, 2);
  if (innerWidth === L && cv.offsetHeight === A) return;
  L = innerWidth;
  A = cv.offsetHeight;
  cv.width = L * d;
  cv.height = A * d;
  cx.setTransform(d, 0, 0, d, 0, 0);
};
let tp = 0;
function traca(t) {
  if (para || calmo.matches) {
    t = tp || (tp = t);
    forca = fx0 = incl = 0;
    ondas = [];
  } else tp = 0;
  cx.clearRect(0, 0, L, A);
  const g = L < 861 ? 38 : 52,
    R = L < 861 ? 140 : 210,
    q = zs.map((z) => {
      const r = z.getBoundingClientRect();
      return r.height ? [r.top, r.bottom] : [1e9, 1e9];
    }),
    tb = [],
    n = q.map(() => new Path2D()),
    f = q.map(() => new Path2D());
  let X = px,
    Y = py;
  if (dedo && !tp && t - ult > 1200) {
    X = L * (0.5 + 0.42 * Math.sin(t * 0.00031));
    Y = A * (0.5 + 0.4 * Math.cos(t * 0.00023));
    alvo = 0.75;
  } else alvo = tp ? 0 : t - ult < 4000 ? 1 : 0.35;
  forca += (alvo - forca) * 0.06;
  fx0 += (incl - fx0) * 0.12;
  incl *= 0.9;
  ondas = ondas.filter((o) => t - o.t < 1600);
  for (const e of txt) {
    const r = e.getBoundingClientRect();
    if (r.width && r.bottom > -20 && r.top < A + 20) tb.push([r.left - 24, r.top - 16, r.right + 24, r.bottom + 16]);
  }
  for (let y = g / 2; y < A; y += g) {
    if (y < 82) continue;
    let z = 0;
    for (let i = 0; i < q.length; i++) if (q[i][0] <= y) z = i;
    for (let x = (L % g) / 2 + g / 2; x < L; x += g) {
      if (tb.some((b) => x > b[0] && x < b[2] && y > b[1] && y < b[3])) continue;
      const dx = X - x,
        dy = Y - y,
        d = Math.hypot(dx, dy);
      let k = d < R ? (1 - d / R) * forca : 0,
        a = Math.sin(x * 0.0042 + t * 0.00028) * 0.9 + Math.cos(y * 0.0051 - t * 0.00021) * 0.9 - 0.5 + fx0;
      if (k) {
        let v = Math.atan2(dy, dx) - a;
        v = Math.atan2(Math.sin(v), Math.cos(v));
        a += v * Math.min(1, k * 1.7);
      }
      for (const o of ondas) {
        const p = (t - o.t) / 1600,
          w = Math.abs(Math.hypot(o.x - x, o.y - y) - p * Math.hypot(L, A));
        if (w < 90) k = Math.max(k, (1 - w / 90) * (1 - p));
      }
      const c = 5.5 + k * 9,
        m = Math.cos(a) * c,
        s = Math.sin(a) * c,
        P = k > 0.22 ? f[z] : n[z];
      P.moveTo(x - m, y - s);
      P.lineTo(x + m, y + s);
    }
  }
  cx.lineCap = 'round';
  cores.forEach((c, i) => {
    cx.lineWidth = 1.6;
    cx.globalAlpha = 0.2;
    cx.strokeStyle = c[0];
    cx.stroke(n[i]);
    cx.lineWidth = 2.4;
    cx.globalAlpha = 0.55;
    cx.strokeStyle = c[1];
    cx.stroke(f[i]);
  });
}
const roda = (t) => {
    rf = 0;
    traca(t);
    if (!para && !calmo.matches && !document.hidden) rf = requestAnimationFrame(roda);
  },
  vai = () => {
    if (!rf) rf = requestAnimationFrame(roda);
  };
const segue = (x, y) => {
  px = x;
  py = y;
  ult = performance.now();
};
addEventListener('pointermove', (e) => segue(e.clientX, e.clientY), { passive: true });
addEventListener('touchmove', (e) => segue(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
const onda = (x, y) => {
  if (ondas.length < 4) ondas.push({ x, y, t: performance.now() });
};
addEventListener(
  'pointerdown',
  (e) => {
    segue(e.clientX, e.clientY);
    onda(e.clientX, e.clientY);
  },
  { passive: true },
);
addEventListener(
  'scroll',
  () => {
    incl = Math.max(-1.3, Math.min(1.3, incl + (scrollY - sy) * 0.012));
    sy = scrollY;
    vai();
  },
  { passive: true },
);
addEventListener('resize', () => {
  mede();
  vai();
});
document.addEventListener('visibilitychange', vai);
calmo.addEventListener('change', vai);
document.addEventListener('transitionend', (e) => {
  if (e.target.matches('[data-s]')) vai();
});
const rotf = () => ($('#pf').textContent = t(para ? 'Ligar o fundo' : 'Pausar o fundo'));
$('#pf').onclick = (e) => {
  para = !para;
  guarda('fundo-parado', para ? '1' : '');
  rotf();
  vai();
};
const mostra = () => ($('#pf').hidden = calmo.matches);
mostra();
calmo.addEventListener('change', mostra);
try {
  if (localStorage.getItem('fundo-parado')) {
    para = true;
    rotf();
  }
} catch {}
/* claro e escuro: a troca nasce no botão e revela o novo tema em círculo */
const raiz = document.documentElement,
  te = $('.tema'),
  guarda = (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {}
  },
  rotulo = () => te.setAttribute('aria-label', t(raiz.dataset.theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'));
const troca = (el, fn) => {
  const r = el.getBoundingClientRect(),
    x = r.left + r.width / 2,
    y = r.top + r.height / 2,
    faz = () => {
      raiz.classList.add('seco');
      fn();
      tintas();
      rotulo();
      vai();
      void raiz.offsetHeight;
      raiz.classList.remove('seco');
    };
  raiz.style.setProperty('--tx0', x + 'px');
  raiz.style.setProperty('--ty0', y + 'px');
  if (calmo.matches || !document.startViewTransition) return faz();
  raiz.classList.add('troca');
  const v = document.startViewTransition(faz);
  v.finished.finally(() => raiz.classList.remove('troca'));
};
const sis = matchMedia('(prefers-color-scheme:dark)'),
  CH = 'keven-portfolio-theme';
te.onclick = () =>
  troca(te, () => {
    const n = raiz.dataset.theme === 'dark' ? 'light' : 'dark';
    raiz.dataset.theme = n;
    try {
      n === (sis.matches ? 'dark' : 'light') ? localStorage.removeItem(CH) : localStorage.setItem(CH, n);
    } catch {}
  });
sis.addEventListener('change', (e) => {
  let g;
  try {
    g = localStorage.getItem(CH);
  } catch {}
  if (!g)
    troca(te, () => {
      raiz.dataset.theme = e.matches ? 'dark' : 'light';
    });
});
rotulo();
mede();
tintas();
vai();
pede();
/* e-mail */
const m = $('#mail');
let tm;
m.onclick = async () => {
  let ok = true;
  try {
    await navigator.clipboard.writeText('keven.souza@icloud.com');
  } catch {
    ok = false;
    const s = getSelection(),
      r = document.createRange();
    r.selectNodeContents($('.em'));
    s.removeAllRanges();
    s.addRange(r);
    try {
      ok = document.execCommand('copy');
    } catch {}
  }
  m.textContent = t(ok ? 'E-mail copiado' : 'Selecionado, é só copiar');
  $('#av').textContent = '';
  $('#av').textContent = m.textContent;
  clearTimeout(tm);
  tm = setTimeout(() => (m.textContent = t('Copiar e-mail')), 3000);
};
/* troca de idioma: menu, currículo certo, endereço com ?lang e a mesma altura de leitura */
const ib = $('.ib'),
  im = $('#idm'),
  menu = (a, f) => {
    im.hidden = !a;
    ib.setAttribute('aria-expanded', a);
    if (f) (a ? im.querySelector('[aria-current]') : ib).focus({ preventScroll: true });
  },
  titulo = document.title;
function fala(l) {
  idi = l;
  document.documentElement.lang = l === 'pt' ? 'pt-BR' : l;
  document.title = t(titulo);
  for (const [n, o] of nos) n.data = l === 'pt' ? o : o.match(/^\s*/)[0] + t(limpo(o)) + o.match(/\s*$/)[0];
  for (const [e, a, o] of ats) e.setAttribute(a, t(o));
  eb.forEach((b, i) => b.setAttribute('aria-label', b.textContent + ': ' + t(b.dataset.n)));
  $('.cv').href = 'assets/Keven-Souza-CV' + (l === 'pt' ? '' : '-' + l.toUpperCase()) + '.pdf';
  ib.firstChild.textContent = l.toUpperCase();
  ib.setAttribute('aria-label', t('Idioma: português'));
  $$('#idm button').forEach((b) => (b.dataset.l === l ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  clearTimeout(tm);
  m.textContent = t('Copiar e-mail');
  oi();
  rotulo();
  rotf();
  ic();
  anima();
  pronto = 0;
  regra();
  pronto = 1;
  pede();
}
const muda = (l) => {
  menu(false, true);
  if (l === idi) return;
  const Y = innerHeight * 0.4,
    z =
      $$('main section,.dep').find((e) => {
        const q = e.getBoundingClientRect();
        return q.top <= Y && q.bottom > Y;
      }) || $('.her'),
    a = z.getBoundingClientRect(),
    k = (a.top - 68) / a.height,
    faz = () => {
      fala(l);
      const b = z.getBoundingClientRect();
      scrollBy({ top: b.top - 68 - k * b.height, behavior: 'instant' });
      vai();
    };
  guarda('keven-idioma', l);
  const u = new URL(location);
  l === 'pt' ? u.searchParams.delete('lang') : u.searchParams.set('lang', l);
  history.replaceState(null, '', u);
  calmo.matches || !document.startViewTransition ? faz() : document.startViewTransition(faz);
};
ib.onclick = () => menu(im.hidden, true);
im.onclick = (e) => {
  const b = e.target.closest('button');
  if (b) muda(b.dataset.l);
};
document.addEventListener('pointerdown', (e) => {
  if (!im.hidden && !e.target.closest('.idi')) menu(false);
});
$('.idi').addEventListener('focusout', (e) => {
  if (e.relatedTarget && !e.relatedTarget.closest('.idi')) menu(false);
});
$('.idi').addEventListener('keydown', (e) => {
  if (im.hidden) return;
  if (e.key === 'Escape') menu(false, true);
  const b = $$('#idm button'),
    i = b.indexOf(document.activeElement);
  if (/Arrow(Up|Down)/.test(e.key)) {
    e.preventDefault();
    b[(i + (e.key === 'ArrowDown' ? 1 : -1) + 3) % 3].focus({ preventScroll: true });
  }
});
{
  let l = new URLSearchParams(location.search).get('lang');
  try {
    l = l || localStorage.getItem('keven-idioma');
  } catch {}
  fala(IDS.includes(l) ? l : 'pt');
}
