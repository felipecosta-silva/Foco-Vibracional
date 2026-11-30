/* Mantra do dia (spec 020): o tema vem da carta do dia (os mesmos 14 temas das afirmações, spec 016)
   e o tom vem da fase da lua: nova (semear), crescente (crescer e agir), cheia (iluminar e agradecer)
   e minguante (soltar e limpar). Escritos para o site; sem promessas absolutas e sem mexer com terceiros. */
window.FV_DATA = window.FV_DATA || {};
window.FV_DATA.mantrasDia = {
  fases: {
    nova: { icone: "🌑", titulo: "Lua nova", sentido: "tempo de semear e começar", como: "Repita 3 vezes em voz baixa, de preferência ao acordar, com a mão no peito. Depois, escolha uma intenção simples para hoje." },
    crescente: { icone: "🌓", titulo: "Lua crescente", sentido: "tempo de crescer e agir", como: "Repita 3 vezes em voz alta e, logo em seguida, faça uma pequena ação ligada a esse tema." },
    cheia: { icone: "🌕", titulo: "Lua cheia", sentido: "tempo de iluminar, colher e agradecer", como: "À noite, se puder, repita 3 vezes olhando a lua e termine agradecendo." },
    minguante: { icone: "🌗", titulo: "Lua minguante", sentido: "tempo de soltar e limpar", como: "Repita 3 vezes de olhos fechados. A cada expiração, imagine o que pesa indo embora." }
  },
  temas: {
    dia: {
      nova: "Hoje eu começo de novo, sem pressa e sem peso. Planto no meu dia uma intenção simples e cuido dela até a noite. O que eu semeio com calma cresce no seu tempo.",
      crescente: "A cada hora o meu dia ganha força. Dou um passo de cada vez e sigo em frente com boa vontade. O que eu começo, eu levo adiante.",
      cheia: "Meu dia está cheio de luz, e eu enxergo o que há de bom nele. Colho as pequenas alegrias e agradeço por cada uma. Hoje eu vivo inteiro(a), presente em cada gesto.",
      minguante: "Eu solto o que ficou de ontem e não carrego o que não é meu. Termino o dia mais leve do que comecei. O que não coube hoje fica para amanhã, em paz."
    },
    trabalho: {
      nova: "Eu planto hoje a semente do trabalho que quero ter. Minhas ideias encontram terra boa, e eu dou o primeiro passo com cuidado. O que começa com honestidade cresce firme.",
      crescente: "Meu trabalho cresce com o meu esforço e o meu talento. Eu avanço, aprendo e mostro o que sei fazer. As portas certas se abrem quando eu bato com preparo.",
      cheia: "Eu vejo o fruto do meu trabalho e reconheço o meu valor. Agradeço o que conquistei e a quem caminhou comigo. Meu esforço brilha, e eu recebo o que é justo.",
      minguante: "Eu deixo ir o cansaço, a cobrança demais e o que já não serve no meu trabalho. Encerro com calma o que precisa terminar. Abro espaço para trabalhar com mais leveza."
    },
    prosperidade: {
      nova: "Eu planto a semente da fartura na minha vida. Cada pequena escolha de hoje prepara a abundância de amanhã. O que eu semeio com fé e cuidado cresce.",
      crescente: "Minha prosperidade cresce como a lua no céu. O dinheiro circula, chega e rende nas minhas mãos. Eu ajo, eu cuido, e a fartura aumenta.",
      cheia: "A fartura se mostra na minha mesa e na minha vida. Agradeço o que tenho, partilho o que posso e recebo de coração aberto. Há o bastante para mim e para os meus.",
      minguante: "Eu solto o medo da falta e o peso das contas antigas. Corto o que me esvazia e encerro o que só me custa. Com o terreno limpo, a prosperidade encontra caminho."
    },
    relacionamento: {
      nova: "Eu abro espaço no meu coração para um amor que começa com respeito. Planto carinho, escuta e verdade. O que nasce assim cresce bonito.",
      crescente: "O amor cresce na minha vida a cada gesto de cuidado. Eu converso, escuto e escolho com o coração. O que é bom entre duas pessoas se fortalece.",
      cheia: "O amor na minha vida está iluminado. Agradeço o carinho que recebo e o que ofereço. Eu amo e sou amado(a) com liberdade e alegria.",
      minguante: "Eu solto as mágoas, os ciúmes e as cobranças que pesam no amor. Perdoo o que posso e encerro o que me fere. Fica só o que é leve, livre e verdadeiro."
    },
    familia: {
      nova: "Eu planto paz dentro da minha casa. Um gesto de carinho por dia é a semente da nossa união. Minha família começa de novo sempre que escolhe se entender.",
      crescente: "A união da minha família cresce a cada conversa e a cada abraço. Eu estou presente para os meus, e os meus estão presentes para mim. Nossa casa se fortalece no respeito.",
      cheia: "Eu agradeço pela minha família e pelos amigos que são família. Nossa casa está cheia de luz, de riso e de mesa posta. Eu celebro os laços que me sustentam.",
      minguante: "Eu solto as velhas brigas e as palavras duras que ficaram. Perdoo o que posso e respeito o tempo de cada um. Na minha casa fica só o que une."
    },
    "amor-proprio": {
      nova: "Hoje eu começo a me tratar com mais carinho. Planto em mim palavras gentis e cuidados simples. Eu sou a minha primeira casa, e eu cuido dela.",
      crescente: "A cada dia eu me gosto um pouco mais. Reconheço o meu valor, a minha beleza e a minha força. Eu cresço no meu próprio olhar.",
      cheia: "Eu me vejo por inteiro e gosto do que vejo. Agradeço o meu corpo, a minha história e o meu jeito de ser. Eu brilho sendo quem eu sou.",
      minguante: "Eu solto a crítica dura, a comparação e a vergonha. Deixo ir o que disseram de mim e não é verdade. Fico com o meu valor, que ninguém tira."
    },
    confianca: {
      nova: "Eu planto em mim a confiança de quem começa. Não preciso ver o caminho inteiro para dar o primeiro passo. Eu confio e vou.",
      crescente: "Minha confiança cresce a cada passo que eu dou. Falo com segurança, decido com calma e sustento o que escolho. Eu sou capaz.",
      cheia: "Eu olho para trás e vejo o quanto já consegui. Minha confiança está firme, e a minha voz, clara. Eu confio em mim e no meu caminho.",
      minguante: "Eu solto a dúvida, o medo de errar e a voz que diz que eu não consigo. O que me paralisava perde a força. Fica a coragem de seguir."
    },
    estudos: {
      nova: "Eu começo a aprender com a mente aberta e curiosa. Cada página é uma semente que eu planto em mim. O que eu estudo com calma fica.",
      crescente: "Meu conhecimento cresce a cada dia de estudo. Eu me concentro, entendo e guardo o que aprendo. Avanço no meu ritmo, com constância.",
      cheia: "Minha mente está clara e iluminada. Eu lembro o que estudei e mostro o que sei com tranquilidade. Agradeço cada coisa que aprendi.",
      minguante: "Eu solto a ansiedade, a pressa e o medo da prova. Deixo ir as distrações que roubam a minha atenção. Com a mente limpa, o aprendizado assenta."
    },
    coragem: {
      nova: "Hoje eu tenho coragem de recomeçar. Planto um passo novo, mesmo pequeno, mesmo com medo. Todo caminho grande nasce assim.",
      crescente: "Minha coragem cresce quando eu ajo. Enfrento o que precisa ser enfrentado, com firmeza e respeito. A cada passo, fico mais forte.",
      cheia: "Eu reconheço a força que tenho e as batalhas que já venci. A coragem brilha em mim como a lua cheia. Eu sigo de cabeça erguida.",
      minguante: "Eu solto o medo que me prende e as desculpas que me atrasam. Encerro o que já não me faz crescer. Fico leve para recomeçar."
    },
    saude: {
      nova: "Eu começo hoje um cuidado novo com o meu corpo. Planto um hábito simples: água, descanso e comida boa. Meu corpo agradece cada gesto de carinho.",
      crescente: "Minha disposição cresce a cada dia. Eu me movimento, me alimento bem e respeito o meu descanso. Meu corpo responde ao cuidado que eu dou.",
      cheia: "Eu agradeço ao meu corpo por tudo o que ele faz por mim. Sinto a vida pulsando em cada respiração. Eu cuido de mim com alegria.",
      minguante: "Eu solto o cansaço, a tensão e os hábitos que me fazem mal. Meu corpo descansa e se renova no seu tempo. Eu me permito parar."
    },
    espiritualidade: {
      nova: "No silêncio da lua nova, eu escuto o que vem de dentro. Planto a fé no meu coração e firmo a minha intenção. Estou aberto(a) à orientação do alto.",
      crescente: "Minha fé cresce na prática de cada dia. Eu rezo, agradeço e sigo os sinais com discernimento. A luz que me guia se fortalece em mim.",
      cheia: "Minha coroa está iluminada, e o meu caminho, abençoado. Agradeço aos meus guias e protetores pela presença de cada dia. Eu recebo luz e espalho luz.",
      minguante: "Eu entrego o que pesa no meu espírito. Solto as dúvidas, os medos e o que não me pertence. Fico em paz, com a fé limpa e serena."
    },
    protecao: {
      nova: "Eu firmo hoje a minha proteção. Planto ao meu redor uma luz que me acompanha por onde eu for. Eu caminho guardado(a) pela fé.",
      crescente: "A luz que me protege cresce a cada dia. Meus caminhos são guardados, e eu ando com atenção e fé. Eu me cuido, e o alto cuida de mim.",
      cheia: "Eu agradeço a proteção que recebo todos os dias. A luz ao meu redor está forte e clara. Eu estou em paz e bem guardado(a).",
      minguante: "Eu afasto de mim o que não me faz bem: olho-gordo, inveja e palavras ruins. Corto os laços que me esgotam e entrego tudo à luz. Fico limpo(a) e em paz."
    },
    paz: {
      nova: "Eu começo em silêncio. Planto calma na minha mente e no meu peito. Respiro fundo, e a paz encontra lugar em mim.",
      crescente: "A paz cresce em mim a cada respiração. Eu escolho a calma diante do que acontece. Minha serenidade se espalha pela minha casa.",
      cheia: "Eu estou em paz, inteiro(a) e presente. A tranquilidade ilumina meus pensamentos e meu coração. Agradeço este momento sereno.",
      minguante: "Eu solto a preocupação, a raiva e a pressa. A cada expiração, o que pesa vai embora. Fica a paz."
    },
    gratidao: {
      nova: "Eu começo agradecendo. Planto gratidão pelo que já tenho e pelo que ainda vai chegar. Um coração grato abre caminhos.",
      crescente: "Minha gratidão cresce, e com ela cresce a alegria. Agradeço cada passo, cada ajuda e cada aprendizado. Quanto mais eu agradeço, mais eu vejo o que é bom.",
      cheia: "Minha vida está cheia de bênçãos, e eu agradeço por todas. Celebro as conquistas, as pessoas e os dias bons. Gratidão, gratidão, gratidão.",
      minguante: "Eu agradeço também o que vai embora e o que me ensinou. Solto com gratidão o que cumpriu o seu tempo. Ficam o aprendizado e a alegria."
    }
  }
};
