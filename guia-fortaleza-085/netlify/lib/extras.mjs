// Lugares acrescentados depois da lista inicial. Cada lote é gravado uma única vez
// (marcado em "meta/<marca>"); se alguém excluir um lugar no site, ele não volta.
// indicacao: true = sugestão pesquisada, aparece só na aba "Indicações".
const EXTRAS = [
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
  {
    marca: "comidas-2026-12-09",
    // O que cada lugar serve, para o filtro de comida. Tira o Villa Roots (o Roots dela é o do Náutico).
    atualizar: {
      "boteco do murici": { comidas: ["regional", "petisco"] },
      "estacao das artes": { comidas: ["regional", "contemp"] },
      "ze mexicano": { comidas: ["mexicana", "drinks"] },
      "ze tropeiro": { comidas: ["regional"] },
      "el chancho": { comidas: ["burger"] },
      "foccacio": { comidas: ["massas"] },
      "enjoy sushi": { comidas: ["sushi"] },
      "damaki": { comidas: ["sushi"] },
      "bao": { comidas: ["asia"] },
      "the ribs": { comidas: ["carnes"] },
      "parqfood": { comidas: ["petisco"] },
      "merendeiro": { comidas: ["regional"] },
      "sao & salvo": { comidas: ["petisco"] },
      "mar de rosas": { comidas: ["regional", "mar"] },
      "joa": { comidas: ["massas", "drinks"] },
      "zio": { comidas: ["massas"] },
      "rio": { comidas: ["drinks", "contemp"] },
      "aki": { comidas: ["asia", "mar"] },
      "mammo": { comidas: ["massas"] },
      "oazo": { comidas: ["contemp"] },
      "outback": { comidas: ["carnes"] },
      "vinho e ponto": { comidas: ["vinho"] },
      "cantina tornatore": { comidas: ["massas"] },
      "madero": { comidas: ["carnes", "burger"] },
      "mayu": { comidas: ["contemp"] },
      "aconchego": { comidas: ["regional", "contemp"] },
      "budega do moli": { comidas: ["petisco"] },
      "bar das luzes": { comidas: ["drinks", "petisco"] },
      "brikynn": { comidas: ["drinks", "cerveja"] },
      "hey joe": { comidas: ["burger", "carnes", "drinks"] },
      "donkey head": { comidas: ["cerveja"] },
      "brewstone": { comidas: ["cerveja", "petisco"] },
      "velho ze": { comidas: ["petisco"] },
      "muvuco": { comidas: ["mar", "drinks"] },
      "boteco cultural da angela": { comidas: ["petisco"] },
      "bulls beer house parquelandia": { comidas: ["burger", "cerveja"] },
      "bulls beer house aldeota": { comidas: ["burger", "cerveja"] },
      "mormaco bar": { comidas: ["drinks"] },
      "arrumacao": { comidas: ["petisco", "drinks"] },
      "illa mare": { comidas: ["mar", "carnes"] },
      "medit": { comidas: ["contemp", "mar"] },
      "mestre sussa": { comidas: ["petisco", "regional"] },
      "trupizupe bar": { comidas: ["petisco"] },
      "jass bar pista": { comidas: ["drinks"] },
      "espetinho da vila": { comidas: ["espetinho", "carnes"] },
      "kofuku": { comidas: ["sushi", "asia"] },
      "mua tua bistrot": { comidas: ["vinho", "contemp"] },
      "promenade bar": { comidas: ["drinks"] },
      "colher de pau": { comidas: ["regional", "mar"] },
      "cantinho do frango": { comidas: ["regional"] },
      "feijao verde original": { comidas: ["regional"] },
      "carneiro do ordones": { comidas: ["carnes", "regional"] },
      "brazao": { comidas: ["mar", "regional"] },
      "sia": { comidas: ["regional", "contemp"] },
      "cortile ristorante": { comidas: ["massas"] },
      "kriska asian cuisine": { comidas: ["asia"] },
      "k-bab": { comidas: ["asia"] },
      "entre amigos": { comidas: ["regional", "carnes"] },
      "giz cozinha boemia": { comidas: ["drinks", "petisco"] },
      "simpatizo amor de bar": { comidas: ["drinks", "petisco"] },
      "moleskine gastrobar": { comidas: ["drinks", "contemp"] },
      "esttaleiro parrilla do mar": { comidas: ["mar", "carnes"] },
      "sunrise beach club": { comidas: ["drinks", "mar"] },
      "arpao praia bar": { comidas: ["mar"] },
      "crocobeach": { comidas: ["mar", "petisco"] },
      "chico do caranguejo": { comidas: ["mar"] },
      "orbita blue": { comidas: ["drinks"] },
      "marulho": { comidas: ["mar"] },
      "itaparika": { comidas: ["mar", "petisco"] },
      "santa praia": { comidas: ["mar", "petisco"] },
      "vira verao": { comidas: ["mar", "petisco"] },
      "atlantidz": { comidas: ["mar", "petisco"] },
      "depot medieval": { comidas: ["pizza", "regional"] },
      "atelier 1913": { comidas: ["cafe"] },
      "amika": { comidas: ["cafe"] },
      "bleecker": { comidas: ["cafe"] },
      "colline": { comidas: ["cafe"] },
      "jardins": { comidas: ["cafe"] },
      "greta": { comidas: ["cafe"] },
      "cultive": { comidas: ["cafe"] },
      "la brasilerie": { comidas: ["cafe"] },
      "matina": { comidas: ["cafe"] },
      "paine": { comidas: ["cafe"] },
      "sao luiz": { comidas: ["cafe"] },
      "rotina": { comidas: ["cafe"] },
      "torra cafe": { comidas: ["cafe"] },
      "terroir cafe": { comidas: ["cafe"] },
      "le pain le cafe": { comidas: ["cafe"] },
      "villa roots bar": { remover: true },
    },
  },
  {
    marca: "extras-2026-12-09-e",
    ordem: 2026120995,
    lugares: [
      {
        nome: "Hoots Gastropub", categorias: ["bar", "date"], comidas: ["burger", "carnes", "drinks"],
        descricao: "Gastropub com hambúrgueres, carnes na brasa, petiscos e drinks, num clima de pub descontraído.",
        bairro: "Meireles", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Av. Desembargador Moreira, 125, loja 2, perto do Náutico. Você falou \"Roots\": o nome se escreve HOOTS. Confirme se é esse.",
        buscaGoogle: "Hoots Gastropub, Fortaleza",
      },
      {
        nome: "Yoto Cozinha Nikkei", categorias: ["trad", "date"], comidas: ["sushi"], indicacao: true,
        descricao: "Cozinha japonesa e nikkei (japonesa com toque peruano): sushis, ceviches e pratos quentes. Muito bem avaliado.",
        bairro: "Aldeota", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Vicente Leite, 520, loja 2.", buscaGoogle: "Yoto Cozinha Nikkei, Fortaleza",
      },
      {
        nome: "Ryori", categorias: ["trad"], comidas: ["sushi"], indicacao: true,
        descricao: "Restaurante japonês tradicional da cidade, com sushis, sashimis e pratos quentes.",
        bairro: "Aldeota", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Unidade do Buganvília Shopping (Av. Dom Luís, 1113, lojas 18 e 19). Tem outra no Iguatemi.", buscaGoogle: "Ryori Buganvília, Fortaleza",
      },
      {
        nome: "Vasto Restaurante", categorias: ["trad", "esp"], comidas: ["carnes"], indicacao: true,
        descricao: "Steakhouse com cortes nobres na brasa, entre os churrascos mais bem avaliados da cidade.",
        bairro: "Meireles", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Confirmar endereço e horário.", buscaGoogle: "Vasto Restaurante, Fortaleza",
      },
      {
        nome: "Domenico's", categorias: ["trad", "date"], comidas: ["pizza", "massas"], indicacao: true,
        descricao: "Pizzaria especialista em pizza napolitana. Em 2026 entrou na lista de pizzarias de excelência do 50 Top Pizza América Latina.",
        bairro: "Meireles", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Uma fonte cita a Av. Acaraú; confirmar endereço.", buscaGoogle: "Domenico's Pizzaria, Fortaleza",
      },
      {
        nome: "Matteos Pizza Napoletana", categorias: ["trad"], comidas: ["pizza"], indicacao: true,
        descricao: "Pizza napolitana de forno a lenha, nota 4,8 com mais de 2.700 avaliações.",
        bairro: "Cambeba", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Crisanto Moreira da Rocha, 1172.", buscaGoogle: "Matteos Pizza Napoletana, Fortaleza",
      },
    ],
  },
  {
    marca: "exclusivos-2026-12-10",
    // Locais Exclusivos: os lugares da Diana e da Ester. Visitante não vê.
    atualizar: {
      "boteco do murici": { addCategorias: ["excl"], obsMais: "Local exclusivo: Diana e Ester." },
      "mar de rosas": { addCategorias: ["excl"], obsMais: "Local exclusivo: Diana e Ester." },
    },
  },
  {
    marca: "extras-2026-12-14",
    ordem: 2026121400,
    lugares: [
      {
        nome: "Tropicanos Bar", categorias: ["bar", "date"], comidas: ["drinks", "petisco"],
        descricao: "Bar latino de decoração colorida e clima descontraído, com drinks autorais e comida de bar a preço bom. Famoso pelo drink \"Tô na Fossa\", servido num cano de PVC com tampa de ralo.",
        bairro: "Aldeota", horario: "Ter–Qui 17h–0h (confirmar no Instagram)", happyHour: null, precoMin: null, precoMax: null, dias: [2, 3, 4],
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua João Carvalho, 785. Instagram @somos.tropicanos. Uma fonte fala em reserva antecipada; horário pode estar desatualizado. Mesmos sócios do Boteco do Murici.",
        buscaGoogle: "Tropicanos Bar, Aldeota, Fortaleza",
      },
    ],
  },
  {
    marca: "extras-2026-12-15",
    ordem: 2026121500,
    lugares: [
      {
        nome: "Aquitanda", categorias: ["trad", "bar", "date"], comidas: ["contemp", "regional"],
        descricao: "Gastrobar numa casa charmosa no Benfica, com duas cozinhas: uma vegana e vegetariana, e outra contemporânea com produtos regionais.",
        bairro: "Benfica", horario: "Ter–Qui 11h30–22h, Dom 11h30–17h (fontes divergem; confirmar)", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Waldery Uchôa, 230. Telefone (85) 3085-8389. Bom para quem quer opção vegana ou vegetariana.",
        buscaGoogle: "Aquitanda, Benfica, Fortaleza",
      },
    ],
  },
  {
    marca: "extras-2026-12-15-b",
    ordem: 2026121510,
    lugares: [
      {
        nome: "Anima Bakery", categorias: ["cafe"], comidas: ["cafe"],
        descricao: "Padaria artesanal de pães de fermentação natural, com cardápio que muda com frequência e molhos exclusivos da casa.",
        bairro: "Meireles", horario: "Ter–Sáb 13h–19h", happyHour: null, precoMin: null, precoMax: null, dias: [2, 3, 4, 5, 6],
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Barão de Aracati, 786-A (o registro da empresa diz 772). Instagram @animabakerypadaria. Abre só à tarde.",
        buscaGoogle: "Anima Bakery Padaria Artesanal, Meireles, Fortaleza",
      },
    ],
  },
  {
    // Garante Aquitanda e Anima Bakery na Vercel sem duplicar, caso os lotes de 15/12 não tenham entrado.
    marca: "garante-2026-12-15",
    ordem: 2026121520,
    soSeFaltar: true,
    lugares: [],
  },
  {
    marca: "extras-2026-12-15-c",
    ordem: 2026121530,
    soSeFaltar: true,
    lugares: [
      {
        nome: "Déia do Caranguejo", categorias: ["trad", "bar"], comidas: ["mar", "regional"],
        descricao: "Caranguejo e sabor regional à beira da lagoa.",
        bairro: "São Gerardo", horario: "Qua–Dom 12h–22h", happyHour: null, precoMin: null, precoMax: null, dias: [0, 3, 4, 5, 6],
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Maria Bandeira, 106. Cardápio digital: canva.link/jz222ga87nmwzpx",
        buscaGoogle: "Déia do Caranguejo, São Gerardo, Fortaleza",
      },
    ],
  },
  {
    marca: "extras-2026-12-16",
    ordem: 2026121600,
    soSeFaltar: true,
    lugares: [
      {
        nome: "Ciao Mercato", categorias: ["cafe"], comidas: ["cafe", "massas"],
        descricao: "Padaria artesanal e cafeteria de pães de fermentação natural, com focaccia famosa, bolos, cookies, cappuccino, pão de queijo, molhos e geleias feitos na casa.",
        bairro: "Meireles", horario: "Ter–Sex 10h–19h · Sáb–Dom de manhã (confirmar)", happyHour: null, precoMin: null, precoMax: null, dias: [0, 2, 3, 4, 5, 6],
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Monsenhor Bruno, 700. Também aparece como Ciao Padaria (Instagram @ciao.mercato e @ciaopadaria). Fim de semana: fontes dizem 8h30–12h30 ou 9h–13h; fecha segunda.",
        buscaGoogle: "Ciao Mercato, Meireles, Fortaleza",
      },
    ],
  },
  {
    marca: "extras-2026-12-18",
    ordem: 2026121800,
    soSeFaltar: true,
    lugares: [
      {
        nome: "Tomolino", categorias: ["trad", "date"], comidas: ["pizza"],
        descricao: "Pizzaria nova e charmosa (“a pizza que aprendi a fazer pros meus filhos”), com toldo vermelho e mesinhas na calçada. Inaugurou em 17/12/2026.",
        bairro: "Dionísio Torres", horario: "Qua–Sex 18h–22h · Sáb–Dom 17h–22h", happyHour: null, precoMin: null, precoMax: null, dias: [0, 3, 4, 5, 6],
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Assis Chateaubriand, 35. Instagram @tomolinopizza. Fecha segunda e terça.",
        buscaGoogle: "Tomolino Pizza, Dionísio Torres, Fortaleza",
      },
    ],
  },
  {
    // Indicações de vídeos de date em Fortaleza + Ovelha Negra (prints que ela mandou).
    marca: "extras-2026-12-19",
    ordem: 2026121900,
    soSeFaltar: true,
    lugares: [
      {
        nome: "Ovelha Negra Baaar", categorias: ["bar", "festa"], comidas: ["drinks", "petisco"],
        descricao: "Bar “pra quem não segue o rebanho”: drinks clássicos, drinks autorais e petiscos, com eventos e hora do bebum.",
        bairro: "Varjota", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Frederico Borges, 65. Instagram @ovelhanegra.baaar.",
        buscaGoogle: "Ovelha Negra Baaar, Varjota, Fortaleza",
      },
      {
        nome: "Amecari Restaurante", categorias: ["esp", "date"], comidas: ["contemp"],
        descricao: "Casarão histórico com luz de velas e clima elegante. Indicado entre os restaurantes perfeitos para um date.",
        bairro: "Aldeota", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Silvia Paulet, 1100. Instagram @amecarirestaurante. Vale reservar.",
        buscaGoogle: "Amecari Restaurante, Aldeota, Fortaleza",
      },
      {
        nome: "Casa Fontana", categorias: ["esp", "date"], comidas: ["massas"],
        descricao: "Parece uma mansão italiana, com vibe romântica.",
        bairro: "A confirmar", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Instagram @_casafontana. Não achei o endereço na internet; confirme no Instagram.",
        buscaGoogle: "Casa Fontana, Fortaleza",
      },
      {
        nome: "Flores Arte Bistrô", categorias: ["esp", "date", "cultura"], comidas: ["contemp"],
        descricao: "Une arte e gastronomia num ambiente cheio de personalidade.",
        bairro: "Praia de Iracema", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Xavier de Castro, 68 (endereço de 2024; confirmar). Instagram @floresartebistro.",
        buscaGoogle: "Flores Arte Bistrô, Praia de Iracema, Fortaleza",
      },
      {
        nome: "Casulo", categorias: ["esp", "date"], comidas: ["contemp", "drinks"],
        descricao: "Um dos restaurantes mais charmosos de Fortaleza: ambiente aconchegante, gastronomia especial e música ao vivo. Perfeito para um date.",
        bairro: "A confirmar", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Não achei o endereço na internet; confirme no Instagram do lugar.",
        buscaGoogle: "Casulo restaurante, Fortaleza",
      },
      {
        nome: "Allez Brasserie", categorias: ["esp", "date", "bar"], comidas: ["contemp", "drinks"],
        descricao: "Brasserie lindíssima, com bar de mármore, banquinhos vermelhos e luminárias clássicas. Um dos restaurantes mais bonitos da cidade.",
        bairro: "Meireles", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Frederico Borges, 584. Instagram @allezbrasserie.",
        buscaGoogle: "Allez Brasserie, Meireles, Fortaleza",
      },
      {
        nome: "Fuji Lounge", categorias: ["esp", "date"], comidas: ["sushi"],
        descricao: "Japonês para curtir a noite em grande estilo.",
        bairro: "Aldeota", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Leonardo Mota, 774. Instagram @fujilounge.",
        buscaGoogle: "Fuji Lounge, Aldeota, Fortaleza",
      },
      {
        nome: "Ninetto", categorias: ["date", "trad"], comidas: ["massas"],
        descricao: "Italiano com ambiente lindo: plantas no teto, estantes iluminadas e poltronas de veludo.",
        bairro: "Edson Queiroz", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Shopping Iguatemi, piso L1. Instagram @ninettofortaleza.",
        buscaGoogle: "Ninetto, Shopping Iguatemi, Fortaleza",
      },
      {
        nome: "Masuta Sushi Bar", categorias: ["esp", "date"], comidas: ["sushi", "drinks"],
        descricao: "Sushi bar com ambiente super romântico, luz baixa e nichos iluminados.",
        bairro: "Cocó", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Doutor Gilberto Studart, 155. Instagram @masutasushibar.",
        buscaGoogle: "Masuta Sushi Bar, Cocó, Fortaleza",
      },
      {
        nome: "Pecorino", categorias: ["date", "trad"], comidas: ["massas", "vinho"],
        descricao: "Um pedacinho da Itália: salão aconchegante com luminárias de palha e mesas compridas.",
        bairro: "Meireles", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Frederico Borges, 585. Instagram @pecorinofortalezace.",
        buscaGoogle: "Pecorino, Meireles, Fortaleza",
      },
    ],
  },
  {
    marca: "extras-2026-12-22",
    ordem: 2026122200,
    soSeFaltar: true,
    lugares: [
      {
        nome: "Quintal Vibes", categorias: ["bar", "festa"], comidas: ["espetinho", "petisco", "drinks"],
        descricao: "Bar ao ar livre: gela, drinks, espetinho e petiscos, com shows ao vivo e noites de reggae direto do vinil.",
        bairro: "A confirmar", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Rua Capitão Gustavo, 3667. Couvert R$ 10. Instagram @quintal.vibes · WhatsApp (85) 99818-3630. Festas de sábado vão das 20h às 2h.",
        buscaGoogle: "Quintal Vibes, Rua Capitão Gustavo 3667, Fortaleza",
      },
    ],
  },
  {
    marca: "extras-2026-12-22-b",
    ordem: 2026122210,
    soSeFaltar: true,
    lugares: [
      {
        nome: "Vannamei Varjota", categorias: ["trad", "date"], comidas: ["mar"],
        descricao: "Restaurante com pátio charmoso: parede pink, muitas plantas, fonte de azulejos coloridos e mesas de madeira. Pelo nome (vannamei é um tipo de camarão), a pedida deve ser frutos do mar.",
        bairro: "Varjota", horario: "", happyHour: null, precoMin: null, precoMax: null, dias: null,
        paraConhecer: true, cafeDaManha: false, anotacao: "",
        observacao: "Instagram @vannameivarjota. Não achei endereço nem cardápio na internet; confirme no Instagram.",
        buscaGoogle: "Vannamei Varjota, Fortaleza",
      },
    ],
  },
];
// O lote "garante" reaproveita os lugares dos lotes de 15/12.
EXTRAS.find((l) => l.marca === "garante-2026-12-15").lugares = EXTRAS
  .filter((l) => l.marca === "extras-2026-12-15" || l.marca === "extras-2026-12-15-b")
  .flatMap((l) => l.lugares);
export default EXTRAS;
