function spanish({ languageLabel, settings, retry, tracking, supportRequest }) {
  const privacySettings = `${settings} → Privacidad y soporte`;
  return {
    policyTitle: 'Política de privacidad',
    supportTitle: 'Contactar con soporte',
    languageLabel,
    homeLabel: 'Inicio',
    publisher: '{publisher} publica Jellyfish Rising para iOS y iPadOS.',
    effective: 'En vigor desde el {date}.',
    links: {
      googlePartner: 'Cómo utiliza Google la información de las aplicaciones que usan sus servicios',
      applePrivacy: `Información de Apple sobre el ${tracking} y la privacidad`,
      googleIdfa: 'Información de Google sobre el IDFA',
      support: 'página de soporte para jugadores',
      githubData: 'Recopilación de datos en GitHub Pages',
      githubPrivacy: 'Declaración de privacidad de GitHub',
    },
    sections: [
      [
        'Datos del juego guardados en tu dispositivo',
        'Puedes jugar sin una cuenta. El progreso en los niveles, la medusa que eliges, el volumen, el idioma de la interfaz y tu decisión sobre el tratamiento de datos publicitarios se guardan en tu dispositivo. El juego también registra en el dispositivo los arranques en frío y la hora de las últimas impresiones de anuncios de apertura para limitar su frecuencia. El juego no envía estos registros locales a ningún servidor del juego. Al eliminar la aplicación, se borran los datos locales del juego. Las copias de seguridad del dispositivo se gestionan en la configuración del sistema.',
      ],
      [
        'Anuncios de apertura y anuncios para revivir',
        `La primera vez que llegas a la pantalla de inicio, el juego explica cómo se usan los datos para los dos tipos de anuncios y solicita tu consentimiento. Si lo rechazas, puedes seguir jugando y ${retry}. Puedes dar tu consentimiento en ese aviso o más adelante en «${privacySettings} → Datos publicitarios y privacidad». El juego solo solicita anuncios de apertura y anuncios para revivir después de que des tu consentimiento. El juego conserva las decisiones expresas de rechazar o retirar el consentimiento que quedaron registradas en una versión anterior. Si aceptaste los anuncios de una versión anterior, el juego vuelve a pedirte el consentimiento.`,
        'A partir del segundo nivel, si pierdes después de alcanzar el punto requerido del nivel, puedes ver un anuncio con recompensa para revivir una vez o volver a intentar el nivel de inmediato. Los anuncios de apertura se pueden cerrar y solo pueden aparecer mientras el juego se carga durante un arranque en frío que cumpla las condiciones. Los tres primeros arranques en frío tras incorporar esta función quedan exentos de anuncios de apertura. Estos anuncios pueden aparecer hasta dos veces al día según la fecha local del dispositivo. Deben pasar más de 30 minutos entre impresiones.',
      ],
      [
        'Servicios publicitarios de Google y opciones de privacidad',
        'Cuando das tu consentimiento, el juego utiliza los servicios de gestión del consentimiento y de publicidad de Google para mostrar y medir los dos tipos de anuncios. Al comprobar qué normas de privacidad publicitaria se aplican, gestionar tus opciones o mostrar anuncios, Google puede tratar tu dirección IP, tu ubicación aproximada deducida de la conexión, identificadores del dispositivo o de la aplicación, impresiones e interacciones con los anuncios y datos de rendimiento y diagnóstico, según tu región y tus opciones de privacidad. Google utiliza esta información para gestionar las opciones de privacidad, mostrar y medir anuncios, prevenir abusos y mantener sus servicios. {googlePartner}.',
        `Cuando las condiciones de privacidad aplicables de Google lo permitan, el sistema puede pedirte por separado permiso para el ${tracking} con fines de publicidad personalizada. Si lo permites, Google puede usar el identificador publicitario del dispositivo (IDFA) y la actividad en otras aplicaciones o sitios web para personalizar o medir la publicidad, según las opciones de privacidad aplicables. Si rechazas el ${tracking}, el juego aún puede solicitar anuncios no personalizados y envía a Google una señal de tratamiento de datos restringido. Puedes cambiar este permiso en la configuración del sistema. {applePrivacy} · {googleIdfa}.`,
        `Puedes cambiar o retirar tu consentimiento para el tratamiento de datos publicitarios en «${privacySettings}». Si lo retiras, el juego deja de solicitar los dos tipos de anuncios hasta que vuelvas a dar tu consentimiento. Puedes seguir jugando y ${retry}. Si las opciones de privacidad publicitaria de Google están disponibles, al abrirlas te conectas con Google, que puede tratar información de la red y del dispositivo para identificar o gestionar las opciones aplicables.`,
        'El responsable de la publicación exige a los proveedores de servicios que tratan datos personales en nombre del juego que los protejan de acuerdo con esta política y con los requisitos de privacidad aplicables.',
      ],
      [
        'Soporte, denuncias de anuncios y solicitudes sobre tus datos',
        `En «${privacySettings}» puedes abrir la página de soporte o crear un borrador editable de correo para denunciar un anuncio. El borrador puede incluir el identificador de respuesta de la última impresión de un anuncio de apertura o para revivir. Puedes revisar el borrador y decidir si lo envías.`,
        `Si ${supportRequest}, {publisher} recibe tu dirección de correo electrónico, el mensaje y los datos que decidas incluir. Esta información se conserva durante el tiempo necesario para responder, hacer un seguimiento, resolver el problema y cumplir las obligaciones aplicables. Para acceder a los datos que enviaste, corregirlos o solicitar que se eliminen, escribe a {email}. También encontrarás los datos de contacto en la {support}.`,
      ],
      [
        'Visita a este sitio web',
        'Este sitio web no usa scripts de analítica, rastreadores publicitarios ni formularios en línea. El sitio está alojado en GitHub Pages y GitHub registra la dirección IP de quienes lo visitan por motivos de seguridad. {githubData} · {githubPrivacy}.',
      ],
    ],
  };
}

function french({ languageLabel, emailAddress, emailDraft, emailMethod, personalData, website }) {
  const privacySettings = 'Paramètres → Confidentialité et assistance';
  return {
    policyTitle: 'Politique de confidentialité',
    supportTitle: 'Contacter l’assistance',
    languageLabel,
    homeLabel: 'Accueil',
    publisher: 'Jellyfish Rising pour iOS et iPadOS est publié par {publisher}.',
    effective: 'En vigueur depuis le {date}.',
    links: {
      googlePartner: 'Comment Google utilise les informations provenant des applications qui utilisent ses services',
      applePrivacy: 'Informations d’Apple sur le suivi et la confidentialité',
      googleIdfa: 'Informations de Google sur l’IDFA',
      support: 'page d’assistance aux joueurs',
      githubData: 'Collecte de données par GitHub Pages',
      githubPrivacy: 'Déclaration de confidentialité de GitHub',
    },
    sections: [
      [
        'Données de jeu enregistrées sur votre appareil',
        'Vous pouvez jouer sans compte. Votre progression, la méduse choisie, le volume, la langue de l’interface et votre choix concernant le traitement des données publicitaires sont enregistrés sur votre appareil. Le jeu y enregistre également les démarrages à froid et l’heure des derniers affichages de publicités au lancement afin d’en limiter la fréquence. Le jeu n’envoie pas ces données locales à un serveur de jeu. La suppression de l’application efface les données de jeu locales. Les sauvegardes de l’appareil sont gérées dans les réglages du système.',
      ],
      [
        'Publicités au lancement et publicités pour reprendre la partie',
        `Lorsque vous accédez pour la première fois à l’écran d’accueil, le jeu explique comment les données sont utilisées pour les deux types de publicités et vous demande votre consentement. Si vous refusez, vous pouvez continuer à jouer et réessayer les niveaux. Vous pouvez consentir dans ce message ou plus tard dans « ${privacySettings} → Données publicitaires et confidentialité ». Le jeu demande des publicités au lancement et des publicités pour reprendre la partie uniquement après votre consentement. Le jeu conserve les refus explicites et les retraits de consentement enregistrés dans une version antérieure. Si vous aviez consenti aux annonces d’une version précédente, le jeu vous demande à nouveau votre consentement.`,
        'À partir du deuxième niveau, si vous perdez après avoir atteint le point requis, vous pouvez regarder une publicité avec récompense pour reprendre la partie une fois ou recommencer le niveau directement. Les publicités au lancement peuvent être fermées. Elles ne peuvent apparaître que pendant le chargement du jeu lors d’un démarrage à froid qui remplit les conditions. Les trois premiers démarrages à froid suivant l’ajout de cette fonctionnalité sont exempts de publicités au lancement. Ces publicités peuvent s’afficher au maximum deux fois par jour, selon la date locale de l’appareil. Il doit s’écouler plus de 30 minutes entre deux affichages.',
      ],
      [
        'Services publicitaires de Google et choix de confidentialité',
        'Lorsque vous consentez, le jeu utilise les services de gestion du consentement et de publicité de Google pour diffuser et mesurer les deux types de publicités. Pour vérifier quelles règles de confidentialité publicitaire s’appliquent, gérer vos choix ou diffuser des publicités, Google peut traiter votre adresse IP, votre localisation approximative déduite de votre connexion, des identifiants de l’appareil ou de l’application, les affichages et les interactions publicitaires, ainsi que des données de performance et de diagnostic, selon votre région et vos choix de confidentialité. Google utilise ces informations pour gérer les choix de confidentialité, diffuser et mesurer les publicités, prévenir les abus et assurer le fonctionnement de ses services. {googlePartner}.',
        'Lorsque les conditions de confidentialité applicables de Google le permettent, votre système peut vous demander séparément d’autoriser le suivi à des fins de publicité personnalisée. Si vous l’autorisez, Google peut utiliser l’identifiant publicitaire de l’appareil (IDFA) et l’activité dans d’autres applications ou sur d’autres sites pour personnaliser ou mesurer les publicités, selon les choix de confidentialité applicables. En cas de refus, le jeu peut toujours demander des publicités non personnalisées et envoie à Google un signal de restriction du traitement des données. Vous pouvez modifier l’autorisation de suivi dans les réglages de votre appareil. {applePrivacy} · {googleIdfa}.',
        `Vous pouvez modifier ou retirer votre consentement au traitement des données publicitaires dans « ${privacySettings} ». Si vous le retirez, le jeu cesse de demander les deux types de publicités jusqu’à ce que vous consentiez de nouveau. Vous pouvez continuer à jouer et réessayer les niveaux. Ouvrir les options de confidentialité publicitaire de Google, lorsqu’elles sont proposées, établit une connexion à Google. Google peut alors traiter des informations sur le réseau et l’appareil afin de déterminer ou de gérer les options qui s’appliquent.`,
        `L’éditeur exige que les prestataires qui traitent ${personalData} pour le compte du jeu les protègent conformément à la présente politique et aux exigences applicables en matière de confidentialité.`,
      ],
      [
        'Assistance, signalement de publicités et demandes relatives à vos données',
        `Dans « ${privacySettings} », vous pouvez ouvrir la page d’assistance ou créer ${emailDraft} modifiable pour signaler une publicité. Le brouillon peut inclure l’identifiant de réponse de la dernière publicité affichée au lancement ou pour reprendre la partie. Vous pouvez relire le brouillon et choisir de l’envoyer ou non.`,
        `Si vous envoyez une demande d’assistance ou un signalement, {publisher} reçoit ${emailAddress}, votre message et les informations que vous décidez d’inclure. Ces informations sont conservées le temps nécessaire pour vous répondre, assurer le suivi, résoudre le problème et respecter les obligations applicables. Pour accéder aux informations que vous avez transmises, les corriger ou en demander la suppression, écrivez ${emailMethod} à {email}. Vous trouverez aussi les coordonnées sur la {support}.`,
      ],
      [
        `Visite de ce ${website}`,
        `Ce ${website} n’utilise ni scripts d’analyse, ni traceurs publicitaires, ni formulaires en ligne. Le site est hébergé par GitHub Pages. GitHub consigne les adresses IP des visiteurs à des fins de sécurité. {githubData} · {githubPrivacy}.`,
      ],
    ],
  };
}

const portugueseBrazil = {
  policyTitle: 'Política de privacidade',
  supportTitle: 'Falar com o suporte',
  languageLabel: 'Português · Brasil',
  homeLabel: 'Início',
  publisher: 'Jellyfish Rising para iOS e iPadOS é publicado por {publisher}.',
  effective: 'Em vigor desde {date}.',
  links: {
    googlePartner: 'Como o Google usa informações de apps que usam seus serviços',
    applePrivacy: 'Informações da Apple sobre rastreamento e privacidade',
    googleIdfa: 'Informações do Google sobre o IDFA',
    support: 'página de suporte aos jogadores',
    githubData: 'Coleta de dados no GitHub Pages',
    githubPrivacy: 'Declaração de privacidade do GitHub',
  },
  sections: [
    [
      'Dados do jogo armazenados no seu dispositivo',
      'Você pode jogar sem criar uma conta. O progresso nos níveis, a água-viva escolhida, o volume, o idioma da interface e sua escolha sobre o tratamento de dados de anúncios ficam salvos no seu dispositivo. O jogo também registra no dispositivo as inicializações a frio e os horários em que anúncios de abertura foram exibidos recentemente para limitar a frequência dessas exibições. O jogo não envia esses registros locais para um servidor de jogo. Excluir o aplicativo apaga os dados locais do jogo. O backup do dispositivo é gerenciado pelas configurações do sistema.',
    ],
    [
      'Anúncios de abertura e anúncios para reviver',
      'Quando você chega à tela inicial pela primeira vez, o jogo explica como os dados são usados para os dois tipos de anúncio e pede seu consentimento. Se você recusar, ainda poderá jogar e tentar os níveis novamente. Você pode consentir no aviso ou mais tarde em “Configurações → Privacidade e suporte → Dados de anúncios e privacidade”. O jogo só solicita anúncios de abertura e anúncios para reviver depois que você consente. O jogo preserva as recusas expressas e as retiradas de consentimento registradas em uma versão anterior. Caso tenha consentido com os anúncios de uma versão anterior, o jogo solicita seu consentimento novamente.',
      'A partir do segundo nível, se você perder depois de atingir o ponto exigido, pode assistir a um anúncio recompensado para reviver uma vez ou tentar novamente de imediato. Os anúncios de abertura podem ser fechados e só podem aparecer enquanto o jogo carrega durante uma inicialização a frio que cumpra as condições. As três primeiras inicializações a frio após a instalação do recurso ficam livres de anúncios de abertura. Esses anúncios podem aparecer até duas vezes por dia, de acordo com a data local do dispositivo. O intervalo entre duas exibições deve ser superior a 30 minutos.',
    ],
    [
      'Serviços de publicidade do Google e opções de privacidade',
      'Se você consentir, o jogo usa os serviços de gerenciamento de consentimento e publicidade do Google para exibir e medir os dois tipos de anúncio. Ao verificar quais regras de privacidade publicitária se aplicam, gerenciar suas escolhas ou veicular anúncios, o Google pode tratar seu endereço IP, a localização aproximada inferida da conexão, identificadores do dispositivo ou do aplicativo, impressões e interações com anúncios e informações de desempenho e diagnóstico, conforme sua região e suas opções de privacidade. O Google usa essas informações para gerenciar opções de privacidade, veicular e medir anúncios, prevenir abusos e manter seus serviços. {googlePartner}.',
      'Quando as condições de privacidade aplicáveis do Google permitirem, seu sistema pode pedir separadamente a sua permissão para rastreamento com fins de publicidade personalizada. Se você autorizar, o Google pode usar o identificador de publicidade do dispositivo (IDFA) e dados de atividade em outros aplicativos ou sites para personalizar ou medir a publicidade, conforme as opções de privacidade aplicáveis. Se você recusar o rastreamento, o jogo ainda pode solicitar anúncios não personalizados e envia ao Google um sinal de tratamento restrito de dados. Você pode alterar essa permissão nas configurações do sistema. {applePrivacy} · {googleIdfa}.',
      'Você pode alterar ou retirar o consentimento para o tratamento de dados de anúncios em “Configurações → Privacidade e suporte”. Ao retirar o consentimento, o jogo deixa de solicitar os dois tipos de anúncio até que você volte a consentir. Você pode continuar jogando e tentar os níveis novamente. Quando as opções de privacidade publicitária do Google estiverem disponíveis, abri-las conecta o jogo ao Google, que pode tratar informações de rede e do dispositivo para identificar ou gerenciar as opções aplicáveis.',
      'O responsável pela publicação exige que os prestadores de serviços que tratam dados pessoais em nome do jogo protejam esses dados de acordo com esta política e com os requisitos de privacidade aplicáveis.',
    ],
    [
      'Suporte, denúncias de anúncios e solicitações sobre seus dados',
      'Em “Configurações → Privacidade e suporte”, você pode abrir a página de suporte ou criar um rascunho de e-mail editável para denunciar um anúncio. O rascunho pode incluir o ID de resposta do anúncio de abertura ou para reviver exibido mais recentemente. Você pode revisar o rascunho e decidir se quer enviá-lo.',
      'Se você enviar uma solicitação de suporte ou uma denúncia, {publisher} recebe seu endereço de e-mail, sua mensagem e as informações que decidir incluir. As informações são guardadas pelo tempo necessário para responder, acompanhar a solicitação, resolver o problema e cumprir as obrigações aplicáveis. Para acessar ou corrigir as informações que você enviou, ou solicitar sua exclusão, escreva para {email}. Os dados de contato também estão disponíveis na {support}.',
    ],
    [
      'Visita a este site',
      'Este site não usa scripts de análise, rastreadores de publicidade nem formulários on-line. O site está hospedado no GitHub Pages, e o GitHub registra os endereços IP dos visitantes por motivos de segurança. {githubData} · {githubPrivacy}.',
    ],
  ],
};

const portuguesePortugal = {
  policyTitle: 'Política de privacidade',
  supportTitle: 'Falar com o suporte',
  languageLabel: 'Português · Portugal',
  homeLabel: 'Início',
  publisher: 'Jellyfish Rising para iOS e iPadOS é publicado por {publisher}.',
  effective: 'Em vigor desde {date}.',
  links: {
    googlePartner: 'Como a Google utiliza informações de aplicações que usam os seus serviços',
    applePrivacy: 'Informações da Apple sobre seguimento e privacidade',
    googleIdfa: 'Informações da Google sobre o IDFA',
    support: 'página de suporte aos jogadores',
    githubData: 'Recolha de dados no GitHub Pages',
    githubPrivacy: 'Declaração de privacidade do GitHub',
  },
  sections: [
    [
      'Dados do jogo guardados no seu dispositivo',
      'Pode jogar sem criar uma conta. O progresso nos níveis, a medusa escolhida, o volume, o idioma da interface e a sua escolha sobre o tratamento de dados publicitários ficam guardados no seu dispositivo. Para limitar a frequência dos anúncios de abertura, o jogo também guarda no dispositivo os arranques a frio e a hora de apresentação dos anúncios de abertura mais recentes. O jogo não envia estes registos locais para um servidor de jogo. A eliminação da aplicação apaga os dados locais do jogo. As cópias de segurança do dispositivo são geridas nas definições do sistema.',
    ],
    [
      'Anúncios de abertura e anúncios para reviver',
      'Quando chega pela primeira vez ao ecrã inicial, o jogo explica como os dados são utilizados para os dois tipos de anúncio e pede o seu consentimento. Se recusar, pode continuar a jogar e voltar a tentar os níveis. Pode dar o seu consentimento no aviso ou mais tarde em «Definições → Privacidade e suporte → Dados de anúncios e privacidade». O jogo só solicita anúncios de abertura e anúncios para reviver depois de obter o seu consentimento. O jogo conserva as recusas expressas e as retiradas de consentimento registadas numa versão anterior. Se consentiu com os anúncios de uma versão anterior, o jogo voltará a pedir o seu consentimento.',
      'A partir do segundo nível, se perder depois de atingir o ponto exigido, pode ver um anúncio com recompensa para reviver uma vez ou voltar a tentar o nível de imediato. Os anúncios de abertura podem ser fechados e só podem aparecer enquanto o jogo carrega num arranque a frio que preencha as condições. Os três primeiros arranques a frio após a instalação da funcionalidade ficam isentos de anúncios de abertura. Estes anúncios podem aparecer até duas vezes por dia, segundo a data local do dispositivo. Entre duas impressões têm de passar mais de 30 minutos.',
    ],
    [
      'Serviços de publicidade da Google e opções de privacidade',
      'Se der o seu consentimento, o jogo utiliza os serviços de gestão de consentimento e publicidade da Google para apresentar e medir os dois tipos de anúncio. Ao verificar quais as regras de privacidade publicitária aplicáveis, gerir as suas escolhas ou apresentar anúncios, a Google pode tratar o seu endereço IP, a localização aproximada deduzida da ligação, identificadores do dispositivo ou da aplicação, impressões e interações com anúncios e informações de desempenho e diagnóstico, de acordo com a sua região e as suas opções de privacidade. A Google usa estas informações para gerir as opções de privacidade, apresentar e medir anúncios, prevenir abusos e manter os seus serviços. {googlePartner}.',
      'Quando as condições de privacidade aplicáveis da Google o permitirem, o sistema pode pedir-lhe autorização de seguimento em separado para fins de publicidade personalizada. Se autorizar, a Google pode usar o identificador de publicidade do dispositivo (IDFA) e dados de atividade noutras aplicações ou sites para personalizar ou medir a publicidade, de acordo com as opções de privacidade aplicáveis. Se recusar o seguimento, o jogo pode continuar a solicitar anúncios não personalizados e envia à Google um sinal de tratamento restrito de dados. Pode alterar a autorização nas definições do sistema. {applePrivacy} · {googleIdfa}.',
      'Pode alterar ou retirar o seu consentimento para o tratamento de dados publicitários em «Definições → Privacidade e suporte». Se o retirar, o jogo deixa de solicitar os dois tipos de anúncio até que volte a consentir. Pode continuar a jogar e voltar a tentar os níveis. Quando as opções de privacidade publicitária da Google estiverem disponíveis, abri-las estabelece uma ligação à Google, que pode tratar informações sobre a rede e o dispositivo para identificar ou gerir as opções aplicáveis.',
      'O editor exige que os prestadores de serviços que tratam dados pessoais em nome do jogo os protejam de acordo com esta política e com os requisitos de privacidade aplicáveis.',
    ],
    [
      'Suporte, denúncias de anúncios e pedidos relativos a dados',
      'Em «Definições → Privacidade e suporte», pode abrir a página de suporte ou criar um rascunho editável de correio eletrónico para denunciar um anúncio. O rascunho pode incluir o identificador de resposta do anúncio de abertura ou para reviver que lhe foi apresentado mais recentemente. Pode rever o rascunho e decidir se o envia.',
      'Se enviar um pedido de suporte ou uma denúncia, {publisher} recebe o seu endereço de correio eletrónico, a sua mensagem e as informações que decidir incluir. As informações são conservadas durante o tempo necessário para responder, dar seguimento, resolver o problema e cumprir as obrigações aplicáveis. Para aceder às informações que enviou, corrigi-las ou pedir a sua eliminação, escreva para {email}. Também pode encontrar os contactos na {support}.',
    ],
    [
      'Visita a este site',
      'Este site não usa scripts de análise, rastreadores de publicidade nem formulários online. O site está alojado no GitHub Pages, e o GitHub regista os endereços IP dos visitantes por motivos de segurança. {githubData} · {githubPrivacy}.',
    ],
  ],
};

export default {
  'es-ES': spanish({
    languageLabel: 'Español · España',
    settings: 'Ajustes',
    retry: 'reintentar los niveles',
    tracking: 'seguimiento',
    supportRequest: 'envías una consulta al servicio de soporte o una denuncia',
  }),
  'es-MX': spanish({
    languageLabel: 'Español · México',
    settings: 'Configuración',
    retry: 'volver a intentar los niveles',
    tracking: 'rastreo',
    supportRequest: 'envías una solicitud de soporte o reportas un anuncio',
  }),
  'es-419': spanish({
    languageLabel: 'Español · Latinoamérica',
    settings: 'Configuración',
    retry: 'volver a intentar los niveles',
    tracking: 'rastreo',
    supportRequest: 'envías una solicitud de asistencia o una denuncia',
  }),
  'fr-FR': french({
    languageLabel: 'Français · France',
    emailAddress: 'votre adresse e-mail',
    emailDraft: 'un brouillon d’e-mail',
    emailMethod: 'par e-mail',
    personalData: 'des données personnelles',
    website: 'site web',
  }),
  'fr-CA': french({
    languageLabel: 'Français · Canada',
    emailAddress: 'votre adresse de courriel',
    emailDraft: 'un brouillon de courriel',
    emailMethod: 'par courriel',
    personalData: 'des renseignements personnels',
    website: 'site Web',
  }),
  'pt-BR': portugueseBrazil,
  'pt-PT': portuguesePortugal,
};
