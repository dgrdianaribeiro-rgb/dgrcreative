// Lugares acrescentados depois da lista inicial. Cada lote é gravado uma única vez
// (marcado em "meta/<marca>"); se alguém excluir um lugar no site, ele não volta.
// indicacao: true = sugestão pesquisada, aparece só na aba "Indicações".
export default [
  {
    marca: "extras-2026-12-09",
    ordem: 2026120900,
    lugares: [
      {
        nome: "Trupizupe Bar",
        categorias: ["bar", "cultura"],
        descricao: "Barzinho com música ao vivo: shows de voz e violão, karaokê e noites com DJ, muitas vezes de graça ou com entrada barata.",
        bairro: "Vila Ellery",
        horario: "",
        happyHour: null,
        precoMin: null,
        precoMax: null,
        dias: null,
        paraConhecer: true,
        cafeDaManha: false,
        anotacao: "Você falou \"Trupizuki\"; o mais parecido que achei foi o Trupizupe Bar (Rua Dr. Atualpa). Confira se é esse.",
        buscaGoogle: "Trupizupe Bar, Vila Ellery",
      },
      {
        nome: "Rotina",
        categorias: ["cafe"],
        descricao: "Cafeteria na Aldeota.",
        bairro: "Aldeota",
        horario: "",
        happyHour: null,
        precoMin: null,
        precoMax: null,
        dias: null,
        paraConhecer: true,
        cafeDaManha: false,
        anotacao: "Não achei informações na internet: completar endereço, horário e preço.",
        buscaGoogle: "Rotina café, Aldeota",
      },
      {
        nome: "Jass Bar Pista",
        categorias: ["bar", "date"],
        descricao: "Bar pequeno com pista, luz baixa e som de jazz e eletrônica. Drinks autorais da casa.",
        bairro: "Meireles",
        horario: "Qua–Sáb 19h–1h",
        happyHour: "Tem happy hour (confirmar horário)",
        precoMin: null,
        precoMax: null,
        dias: [3, 4, 5, 6],
        paraConhecer: true,
        cafeDaManha: false,
        anotacao: "Rua Tenente Benévolo, 1434. Escreve-se JASS. Horário tirado de post, confirmar.",
        buscaGoogle: "Jass Bar Pista, Meireles",
      },
      {
        nome: "Espetinho da Vila",
        categorias: ["bar", "trad"],
        descricao: "Espetinhos e carne de sol com cerveja gelada, ambiente simples de bairro.",
        bairro: "Joaquim Távora",
        horario: "Ter–Sáb 18h–0h (cozinha até 23h30)",
        happyHour: null,
        precoMin: 20,
        precoMax: 40,
        dias: [2, 3, 4, 5, 6],
        paraConhecer: true,
        cafeDaManha: false,
        anotacao: "Rua Capitão Gustavo, 3245. Instagram @espetinhodavilasince2021.",
        buscaGoogle: "Espetinho da Vila, Rua Capitão Gustavo 3245",
      },
      {
        nome: "Kōfuku",
        categorias: ["trad", "date"],
        descricao: "Ramen e izakaya (bar japonês). Considerado o primeiro restaurante especializado em ramen de Fortaleza; começou num container na Varjota e foi para a Aldeota.",
        bairro: "Aldeota",
        horario: "Qua–Sáb 18h–22h",
        happyHour: null,
        precoMin: null,
        precoMax: null,
        dias: [3, 4, 5, 6],
        paraConhecer: true,
        cafeDaManha: false,
        anotacao: "Nas fontes ele aparece como japonês, não coreano. Rua Joaquim Siqueira, 42. Horário varia entre fontes. @kofuku.br",
        buscaGoogle: "Kofuku ramen, Aldeota",
      },
      {
        nome: "Muá Tuá Bistrot",
        categorias: ["bar", "date", "esp"],
        descricao: "Bar de vinhos naturais e bistrô, com pratinhos para dividir. A chef Georgia Santiago comanda a cozinha; ambiente intimista e climatizado.",
        bairro: "Aldeota",
        horario: "Seg e Qua–Sáb 18h–23h",
        happyHour: null,
        precoMin: null,
        precoMax: null,
        dias: [1, 3, 4, 5, 6],
        paraConhecer: true,
        cafeDaManha: false,
        anotacao: "Rua Torres Câmara, 600, casa 21. Pode ter couvert (alguém citou R$ 30). Horário varia entre fontes. @muatuabar",
        buscaGoogle: "Muá Tuá Bistrot, Aldeota",
      },
      {
        nome: "Promenade Bar",
        categorias: ["bar", "date"],
        descricao: "Bar de alta coquetelaria, aberto em 2026: drinks autorais e clássicos, mocktails e vinhos. Petiscos como bolinho de bacalhau, tábua de frios e sanduíches.",
        bairro: "Meireles",
        horario: "",
        happyHour: "After Hours sex e sáb, 1h–2h30 (drinks com preço especial)",
        precoMin: null,
        precoMax: null,
        dias: null,
        paraConhecer: true,
        cafeDaManha: false,
        anotacao: "Rua Pereira Valente, 1168. Reservas (85) 99146-8353. Drinks da casa: Fitzgerald, Macunaíma, Ginger Blonde.",
        buscaGoogle: "Promenade Bar, Meireles",
      },
    ],
  },
  {
    marca: "indicacoes-2026-12-09",
    ordem: 2026120950,
    lugares: [
      ["Colher de Pau", ["trad"], "Especialista em peixada cearense e pratos regionais, ambiente familiar.", "Meireles", "Confirmar endereço (as fontes citam Meireles/Varjota).", "Colher de Pau restaurante"],
      ["Cantinho do Frango", ["trad", "bar"], "Clássico cearense: panelada, baião de dois, feijão de corda, macaxeira frita.", "Aldeota", "Rua Torres Câmara, 71.", "Cantinho do Frango, Aldeota"],
      ["Feijão Verde Original", ["trad"], "Comida regional cearense como especialidade.", "Varjota", "", "Feijão Verde Original, Varjota"],
      ["Carneiro do Ordones", ["trad"], "Focado em carneiro e churrasco.", "Varjota", "Tem unidade também na Parquelândia.", "Carneiro do Ordones, Varjota"],
      ["Brazão", ["trad"], "Tradicional da Praia de Iracema: camarão no coco e peixada.", "Praia de Iracema", "", "Brazão restaurante, Praia de Iracema"],
      ["Barraca Terra do Sol", ["trad"], "Barraca de praia famosa pelo caranguejo e petiscos regionais. Quinta-feira é dia de caranguejo.", "Praia do Futuro", "", "Barraca Terra do Sol, Praia do Futuro"],
      ["Ponto da Muqueca", ["trad"], "Moqueca de arraia com vista para o Mucuripe.", "Mucuripe", "Fica no Morro Santa Terezinha.", "Ponto da Muqueca, Fortaleza"],
      ["Coco Bambu Beira Mar", ["trad", "esp"], "Rede que nasceu em Fortaleza; referência em frutos do mar e peixada.", "Meireles", "", "Coco Bambu Beira Mar"],
      ["Siá", ["esp", "date"], "Cozinha cearense contemporânea no 12º andar, com vista da Beira-Mar. Eleito melhor experiência gastronômica no Prêmio Melhores Sabores 2025.", "Meireles", "Av. Beira Mar, 2800 (Praiano Hotel). (85) 4042-6012.", "Siá Restaurante, Beira Mar"],
      ["Cortile Ristorante", ["esp", "date"], "Italiano muito bem avaliado.", "Meireles", "Rua Vicente Leite, 520.", "Cortile Ristorante, Meireles"],
      ["Kriska Asian Cuisine", ["esp"], "Culinária asiática, aberto em 2026.", "Meireles", "Rua Ana Bilhar, 1140.", "Kriska Asian Cuisine"],
      ["K-Bab", ["trad"], "Restaurante coreano (bibimbap, pratos coreanos). Fica a dica, já que você procurava coreano.", "Meireles", "Av. Desembargador Moreira, 90. Seg–Sáb 12h–15h e 18h–21h (confirmar). @kbab.fortaleza", "K-Bab Fortaleza"],
      ["Entre Amigos", ["trad"], "Veio de Recife, aberto em 2026 no RioMar. Cardápio variado: costelinha de bode, rodízio de sushi.", "Papicu", "No Shopping RioMar Fortaleza.", "Entre Amigos RioMar Fortaleza"],
      ["Giz Cozinha Boêmia", ["bar"], "Gastrobar com drinks e comida de boteco caprichada.", "Meireles", "", "Giz Cozinha Boêmia"],
      ["Torra Café", ["cafe"], "Cafeteria de cafés especiais, com várias unidades na Aldeota.", "Aldeota", "Rua Vicente Leite, 504. Ter–Sex 12h–21h; Sáb–Dom 8h–21h (confirmar).", "Torra Café, Vicente Leite"],
      ["Terroir Café", ["cafe"], "Cafeteria de cafés especiais.", "Aldeota", "Rua Tibúrcio Cavalcante, 2492.", "Terroir Café Fortaleza"],
      ["Le Pain Le Café", ["cafe"], "Padaria e café.", "Aldeota", "Rua Professor Dias da Rocha, 670.", "Le Pain Le Café, Aldeota"],
    ].map(([nome, categorias, descricao, bairro, anotacao, buscaGoogle]) => ({
      nome, categorias, descricao, bairro, horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
      paraConhecer: true, cafeDaManha: false, indicacao: true, anotacao, buscaGoogle,
    })),
  },
  {
    // 2026-12-09: o que ela já conheceu e o que ainda não.
    marca: "conhecidos-2026-12-09",
    atualizar: {
      "boteco do murici": {
        "paraConhecer": false
      },
      "budega do moli": {
        "paraConhecer": false
      },
      "bar das luzes": {
        "paraConhecer": false
      },
      "brikynn": {
        "paraConhecer": false
      },
      "hey joe": {
        "paraConhecer": false
      },
      "donkey head": {
        "paraConhecer": false
      },
      "brewstone": {
        "paraConhecer": false
      },
      "muvuco": {
        "paraConhecer": false
      },
      "boteco cultural da angela": {
        "paraConhecer": false
      },
      "bulls beer house parquelandia": {
        "paraConhecer": false
      },
      "bulls beer house aldeota": {
        "paraConhecer": false
      },
      "mormaco bar": {
        "paraConhecer": false
      },
      "arrumacao": {
        "paraConhecer": false
      },
      "estacao das artes": {
        "paraConhecer": false
      },
      "el chancho": {
        "paraConhecer": false
      },
      "foccacio": {
        "paraConhecer": false
      },
      "enjoy sushi": {
        "paraConhecer": false
      },
      "damaki": {
        "paraConhecer": false
      },
      "bao": {
        "paraConhecer": false
      },
      "the ribs": {
        "paraConhecer": false
      },
      "parqfood": {
        "paraConhecer": false
      },
      "merendeiro": {
        "paraConhecer": false
      },
      "sao & salvo": {
        "paraConhecer": false
      },
      "mar de rosas": {
        "paraConhecer": false
      },
      "joa": {
        "paraConhecer": false
      },
      "zio": {
        "paraConhecer": false
      },
      "rio": {
        "paraConhecer": false
      },
      "aki": {
        "paraConhecer": false
      },
      "mammo": {
        "paraConhecer": false
      },
      "oazo": {
        "paraConhecer": false
      },
      "outback": {
        "paraConhecer": false
      },
      "madero": {
        "paraConhecer": false
      },
      "mayu": {
        "paraConhecer": false
      },
      "aconchego": {
        "paraConhecer": false
      },
      "atelier 1913": {
        "paraConhecer": false
      },
      "bleecker": {
        "paraConhecer": false
      },
      "colline": {
        "paraConhecer": false
      },
      "jardins": {
        "paraConhecer": false
      },
      "greta": {
        "paraConhecer": false
      },
      "cultive": {
        "paraConhecer": false
      },
      "la brasilerie": {
        "paraConhecer": false
      },
      "matina": {
        "paraConhecer": false
      },
      "paine": {
        "paraConhecer": false
      },
      "sao luiz": {
        "paraConhecer": false
      },
      "ze tropeiro": {
        "paraConhecer": true
      },
      "vinho e ponto": {
        "paraConhecer": true
      },
      "cantina tornatore": {
        "paraConhecer": true
      },
      "amika": {
        "paraConhecer": true
      },
      "velho ze": {
        "paraConhecer": true
      },
      "trupizupe bar": {
        "paraConhecer": true
      },
      "jass bar pista": {
        "paraConhecer": true,
        "addCategorias": [
          "date"
        ]
      },
      "espetinho da vila": {
        "paraConhecer": false,
        "addCategorias": [
          "date"
        ]
      }
    },
  },
  {
    marca: "extras-2026-12-09-b",
    ordem: 2026120960,
    lugares: [
      {
        nome: "Simpatizo Amor de Bar",
        categorias: ["bar", "cultura"],
        descricao: "Barzinho com música ao vivo como atração principal, mesas ao ar livre, drinks autorais. Pet friendly e kids friendly.",
        bairro: "Aldeota",
        horario: "Qua–Qui shows 19h30 · Sex–Dom shows 18h30",
        happyHour: null,
        precoMin: null,
        precoMax: null,
        dias: [0, 3, 4, 5, 6],
        paraConhecer: true,
        cafeDaManha: false,
        anotacao: "Rua Sabino Pires, 6. Couvert dos shows ~R$ 15 (2025). (85) 9624-4420 · @simpatizoamorbar",
        buscaGoogle: "Simpatizo Amor de Bar, Aldeota",
      },
    ],
  },
  {
    // 2026-12-09 (2): indicações em que ela já foi passam para o guia; tira o que não interessa.
    marca: "indicacoes-revisao-2026-12-09",
    atualizar: {
      "le pain le cafe": { indicacao: false, paraConhecer: false },
      "sia": { indicacao: false, paraConhecer: false },
      "carneiro do ordones": { indicacao: false, paraConhecer: false, bairro: "Parquelândia", anotacao: "A gente só vai na unidade da Parquelândia." },
      "ponto da muqueca": { remover: true },
      "coco bambu beira mar": { remover: true },
      "barraca terra do sol": { remover: true },
    },
  },
  {
    marca: "extras-2026-12-09-c",
    ordem: 2026120970,
    lugares: [
      {
        nome: "Moleskine Gastrobar", categorias: ["bar", "date"],
        descricao: "Gastrobar com quatro ambientes, considerado o primeiro gastrobar do Nordeste (abriu em 2014). Já foi eleito melhor bar de Fortaleza pela Exame Casual.",
        bairro: "Meireles", horario: "Todos os dias 17h–1h", happyHour: null, precoMin: null, precoMax: null, dias: [0, 1, 2, 3, 4, 5, 6],
        paraConhecer: false, cafeDaManha: false, anotacao: "Rua Professor Dias da Rocha, 578. Horário de guia, confirmar.", buscaGoogle: "Moleskine Gastrobar, Meireles",
      },
      {
        nome: "Esttaleiro Parrilla do Mar", categorias: ["esp", "date"],
        descricao: "Frutos do mar frescos e cozinha mediterrânea na parrilla, ambiente sofisticado e vista bonita. Nota 4,9 no Tripadvisor; costuma ter fila, melhor reservar.",
        bairro: "Cais do Porto", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "Rua Benedito Macedo, 50. Se o Estaleiro que você quis dizer for outro, me avise.", buscaGoogle: "Esttaleiro Parrilla do Mar",
      },
      {
        nome: "Sunrise Beach Club", categorias: ["praia"],
        descricao: "Barraca estilo beach club: piscinas, espreguiçadeiras, lounge e bar mais caprichado. Festas temáticas e música ao vivo; cardápio de petiscos e pratos leves.",
        bairro: "Praia do Futuro", horario: "Sex–Sáb 8h30–18h · Dom 8h30–22h", happyHour: null, precoMin: null, precoMax: null, dias: [0, 5, 6],
        paraConhecer: true, cafeDaManha: false, anotacao: "Av. Clóvis Arrais Maia, 4987. Um guia estima R$ 180–280 por pessoa com bebida.", buscaGoogle: "Sunrise Beach Club, Praia do Futuro",
      },
      {
        nome: "Arpão Praia Bar", categorias: ["praia"],
        descricao: "Barraca da Praia do Futuro lembrada pelos caranguejos.",
        bairro: "Praia do Futuro", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "Av. Zezé Diogo, 6417. Você falou \"Arrau\"; achei que fosse o Arpão. Confira.", buscaGoogle: "Arpão Praia Bar, Praia do Futuro",
      },
    ],
  },
  {
    marca: "indicacoes-praia-2026-12-09",
    ordem: 2026120980,
    lugares: [
      ["Crocobeach", "O complexo mais famoso da Praia do Futuro: piscinas para adultos e crianças, parque aquático infantil e música ao vivo.", ""],
      ["Chico do Caranguejo", "Referência em frutos do mar na Praia do Futuro; caranguejada tradicional na quinta à noite.", "Quinta é noite do caranguejo, vai até meia-noite."],
      ["Órbita Blue", "Barraca voltada ao público jovem, com música eletrônica.", ""],
      ["Marulho", "Barraca reconhecida como Patrimônio Cultural; pioneira em \"cozinha ao vivo\".", ""],
      ["Itapariká", "Barraca mais tranquila, boa para família, com espaço para crianças.", ""],
      ["Santa Praia", "Barraca mais tranquila, boa para família, com espaço para crianças.", ""],
      ["Vira Verão", "Barraca tradicional, popular entre moradores e turistas.", ""],
      ["Atlantidz", "Primeira barraca temática do Brasil, com toboáguas de mais de 7 metros.", ""],
    ].map(([nome, descricao, anotacao]) => ({
      nome, categorias: ["praia"], descricao, bairro: "Praia do Futuro", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
      paraConhecer: true, cafeDaManha: false, indicacao: true, anotacao, buscaGoogle: nome + ", Praia do Futuro",
    })),
  },
  {
    // 2026-12-09 (3): "Anotações" passa a ser só o que ela achou; informações do local vão para "Observação".
    marca: "observacao-2026-12-09",
    atualizar: {
      "trupizupe bar": {
        "obsDe": "Você falou \"Trupizuki\"; o mais parecido que achei foi o Trupizupe Bar (Rua Dr. Atualpa). Confira se é esse."
      },
      "rotina": {
        "obsDe": "Não achei informações na internet: completar endereço, horário e preço."
      },
      "jass bar pista": {
        "obsDe": "Rua Tenente Benévolo, 1434. Escreve-se JASS. Horário tirado de post, confirmar."
      },
      "espetinho da vila": {
        "obsDe": "Rua Capitão Gustavo, 3245. Instagram @espetinhodavilasince2021."
      },
      "kofuku": {
        "obsDe": "Nas fontes ele aparece como japonês, não coreano. Rua Joaquim Siqueira, 42. Horário varia entre fontes. @kofuku.br"
      },
      "mua tua bistrot": {
        "obsDe": "Rua Torres Câmara, 600, casa 21. Pode ter couvert (alguém citou R$ 30). Horário varia entre fontes. @muatuabar"
      },
      "promenade bar": {
        "obsDe": "Rua Pereira Valente, 1168. Reservas (85) 99146-8353. Drinks da casa: Fitzgerald, Macunaíma, Ginger Blonde."
      },
      "colher de pau": {
        "obsDe": "Confirmar endereço (as fontes citam Meireles/Varjota)."
      },
      "cantinho do frango": {
        "obsDe": "Rua Torres Câmara, 71."
      },
      "carneiro do ordones": {
        "obsDe": "A gente só vai na unidade da Parquelândia."
      },
      "ponto da muqueca": {
        "obsDe": "Fica no Morro Santa Terezinha."
      },
      "sia": {
        "obsDe": "Av. Beira Mar, 2800 (Praiano Hotel). (85) 4042-6012."
      },
      "cortile ristorante": {
        "obsDe": "Rua Vicente Leite, 520."
      },
      "kriska asian cuisine": {
        "obsDe": "Rua Ana Bilhar, 1140."
      },
      "k-bab": {
        "obsDe": "Av. Desembargador Moreira, 90. Seg–Sáb 12h–15h e 18h–21h (confirmar). @kbab.fortaleza"
      },
      "entre amigos": {
        "obsDe": "No Shopping RioMar Fortaleza."
      },
      "torra cafe": {
        "obsDe": "Rua Vicente Leite, 504. Ter–Sex 12h–21h; Sáb–Dom 8h–21h (confirmar)."
      },
      "terroir cafe": {
        "obsDe": "Rua Tibúrcio Cavalcante, 2492."
      },
      "le pain le cafe": {
        "obsDe": "Rua Professor Dias da Rocha, 670."
      },
      "simpatizo amor de bar": {
        "obsDe": "Rua Sabino Pires, 6. Couvert dos shows ~R$ 15 (2025). (85) 9624-4420 · @simpatizoamorbar"
      },
      "moleskine gastrobar": {
        "obsDe": "Rua Professor Dias da Rocha, 578. Horário de guia, confirmar."
      },
      "esttaleiro parrilla do mar": {
        "obsDe": "Rua Benedito Macedo, 50. Se o Estaleiro que você quis dizer for outro, me avise."
      },
      "sunrise beach club": {
        "obsDe": "Av. Clóvis Arrais Maia, 4987. Um guia estima R$ 180–280 por pessoa com bebida."
      },
      "arpao praia bar": {
        "obsDe": "Av. Zezé Diogo, 6417. Você falou \"Arrau\"; achei que fosse o Arpão. Confira."
      },
      "chico do caranguejo": {
        "obsDe": "Quinta é noite do caranguejo, vai até meia-noite."
      }
    },
  },
  {
    // 2026-12-09 (4): organização por vibe. "festa" = Sem limite (samba, pista, festa).
    marca: "vibes-2026-12-09",
    atualizar: {
      "boteco cultural da angela": { addCategorias: ["festa"], removeCategorias: ["bar"] },
      "arrumacao": { addCategorias: ["festa"], removeCategorias: ["bar"] },
      "mormaco bar": { addCategorias: ["festa"], removeCategorias: ["bar"] },
      "jass bar pista": { addCategorias: ["festa"], removeCategorias: ["bar"] },
      "bulls beer house parquelandia": { addCategorias: ["festa"], removeCategorias: ["bar"] },
      "bulls beer house aldeota": { addCategorias: ["festa"], removeCategorias: ["bar"] },
      "trupizupe bar": { addCategorias: ["festa"], removeCategorias: ["bar"] },
      "sao & salvo": { addCategorias: ["festa"] },
      "orbita blue": { addCategorias: ["festa"] },
    },
  },
  {
    marca: "extras-2026-12-09-d",
    ordem: 2026120990,
    lugares: [
      {
        nome: "Depot Medieval", categorias: ["esp", "date", "bar"],
        descricao: "Bar e restaurante com tema medieval, decoração caprichada e clima aconchegante. Pizza rústica, tamboril, carne de sol; de sobremesa, bolos de chocolate, queijada e pizza de Nutella.",
        bairro: "Cidade dos Funcionários", horario: "Ter–Dom a partir das 18h", happyHour: null, precoMin: null, precoMax: null, dias: [0, 2, 3, 4, 5, 6],
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Walter de Castro, 374 (perto da Av. Oliveira Paiva). Escreve-se DEPOT. Fecha segunda; horário varia entre fontes.",
        buscaGoogle: "Depot Medieval, Fortaleza",
      },
      {
        nome: "Villa Roots Bar", categorias: ["bar"],
        descricao: "Bar tranquilo com sinuca, cerveja gelada e música boa.",
        bairro: "Parquelândia", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Professor Castelo Branco, 201. Se o Roots que você quis dizer for o Espetinho Roots (Joaquim Távora), me avise.",
        buscaGoogle: "Villa Roots Bar, Parquelândia",
      },
    ],
  },
];
