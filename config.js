// ===== CONFIGURAÇÃO — edite só este arquivo =====
const CONFIG = {
  data: "2026-12-05T14:30:00-03:00",          // data/hora do evento (fuso de São Paulo)
  prazo: "25 de novembro de 2026",
  local: "Rua Santa Cruz, nº 5, Chácaras Califórnia, Embu-Guaçu — SP",
  formEndpoint: "https://script.google.com/macros/s/AKfycbw-PUQyHMM1lCKW3BKa5IkGBqQOScOirAtbetLeBdBVNVynb9NtTJbbot0F4NIhHsq4/exec",      // endereço que recebe a confirmação de presença (Google Apps Script) — ver LEIA-ME
  pix: "11984074656",               // chave Pix dos anfitriões
  pixNome: "Marina Wentz de Moura"            // nome do titular da chave (opcional)
};
// img: link da foto do produto (deixe "" para mostrar o espaço elegante sem foto)
// reservado: true esconde o presente da lista (se preferir fazer à mão)
const PRESENTES = [
  {"cat": "Eletrodomésticos", "nome": "Ferro de Passar Roupa (Black+Decker)", "url": "https://www.amazon.com.br/dp/B07WG9313J", "img": "imagens/ferro-de-passar-roupa.jpg", "reservado": false},
  {"cat": "Eletrodomésticos", "nome": "Chaleira Elétrica (Mondial Premium CE-06)", "url": "https://www.amazon.com.br/Chaleira-El%C3%A9trica-Premium-CE-06-Mondial/dp/B084KYGZM1", "img": "imagens/chaleira-eletrica.jpg", "reservado": false},
  {"cat": "Eletrodomésticos", "nome": "Sanduicheira e Grill (Britânia BGR27I)", "url": "https://www.amazon.com.br/dp/B0B5B7ZCZZ", "img": "imagens/sanduicheira-e-grill.jpg", "reservado": false},
  {"cat": "Eletrodomésticos", "nome": "Cafeteira Elétrica (Oster Compacta OCAF300)", "url": "https://www.magazineluiza.com.br/cafeteira-eletrica-oster-compacta-ocaf300-19-cafes-preto/p/230460000/ep/cafe/", "img": "imagens/cafeteira-eletrica.jpg", "reservado": false},
  {"cat": "Eletrodomésticos", "nome": "Liquidificador (Mondial Turbo Inox L-1100-BI, 1100 W, 12 velocidades, com filtro)", "url": "https://www.magazineluiza.com.br/liquidificador-mondial-turbo-inox-l-1100-bi-preto-com-filtro-12-velocidades-1100w/p/021756300/ep/liqu/", "img": "imagens/liquidificador.jpg", "reservado": false},
  {"cat": "Panelas e assadeiras", "nome": "Conjunto de Assadeiras Marinex Opaline (3 peças)", "url": "https://meli.la/2ZW642a", "img": "imagens/conjunto-de-assadeiras-marinex-opaline.jpg", "reservado": false},
  {"cat": "Panelas e assadeiras", "nome": "Jogo de Assadeiras de Bolo (Tramontina Starflon Max, 3 peças)", "url": "https://meli.la/2M5XHoz", "img": "imagens/jogo-de-assadeiras-de-bolo.jpg", "reservado": false},
  {"cat": "Panelas e assadeiras", "nome": "Panela de Pressão 4,2 L com revestimento cerâmico", "url": "https://meli.la/2RknNCU", "img": "imagens/panela-de-pressao.jpg", "reservado": false},
  {"cat": "Potes e recipientes", "nome": "Kit de Potes para Mantimentos (6 potes herméticos de vidro 450 ml, tampa de bambu)", "url": "https://meli.la/2Perur7", "img": "imagens/kit-de-potes-para-mantimentos.jpg", "reservado": false},
  {"cat": "Potes e recipientes", "nome": "Kit de Potes de Inox (3 bowls com tampa hermética)", "url": "https://meli.la/1zKPph5", "img": "imagens/kit-de-potes-de-inox.jpg", "reservado": false},
  {"cat": "Potes e recipientes", "nome": "Kit de Potes Herméticos para micro-ondas", "url": "https://www.amazon.com.br/Herm%C3%A9ticos-Micro-ondas-Refei%C3%A7%C3%B5es-Armazenamento-Organiza%C3%A7%C3%A3o/dp/B0HFD9GT4V", "img": "imagens/kit-de-potes-hermeticos.jpg", "reservado": false},
  {"cat": "Potes e recipientes", "nome": "Kit Potes Marinex 300 ml (3 potes)", "url": "https://shopee.com.br/Kit-03-Pe%C3%A7as-Facilita-300ml-Marinex-Nadir-i.596426098.16037708363", "img": "imagens/kit-potes-marinex-300ml.jpg", "reservado": false},
  {"cat": "Potes e recipientes", "nome": "Kit Potes Marinex 500 ml (3 potes)", "url": "https://meli.la/1QL7mr3", "img": "imagens/kit-potes-marinex-500ml.jpg", "reservado": false},
  {"cat": "Potes e recipientes", "nome": "Kit Potes Marinex 750 ml (3 potes)", "url": "https://meli.la/2V44NmY", "img": "imagens/kit-potes-marinex-750ml.jpg", "reservado": false},
  {"cat": "Utensílios e acessórios de cozinha", "nome": "Kit de Utensílios Brinox (8 peças)", "url": "https://meli.la/2rFFYix", "img": "imagens/kit-de-utensilios.jpg", "reservado": false},
  {"cat": "Utensílios e acessórios de cozinha", "nome": "Kit de Facas (aço inox, profissionais)", "url": "https://www.amazon.com.br/Profissionais-Inoxid%C3%A1vel-Inteiri%C3%A7as-Antiferrugem-Ergon%C3%B4mico/dp/B0GXP3YGLT", "img": "imagens/kit-de-facas.jpg", "reservado": false},
  {"cat": "Utensílios e acessórios de cozinha", "nome": "Kit de Escorredores e Peneiras (4 peças de inox)", "url": "https://meli.la/27NdGGn", "img": "imagens/kit-de-escorredores-e-peneiras.jpg", "reservado": false},
  {"cat": "Utensílios e acessórios de cozinha", "nome": "Kit de Porta Temperos (giratório em inox com 12 potes de vidro)", "url": "https://www.mercadolivre.com.br/porta-condimentos-giratorio-aco-inox-com-12-potes-vidro-360/up/MLBU4048542620", "img": "imagens/kit-de-porta-temperos.jpg", "reservado": false},
  {"cat": "Louças e itens para servir", "nome": "Jogo de Pratos (Tramontina Ingrid, porcelana)", "url": " https://meli.la/1jfZsKD", "img": "imagens/jogo-de-pratos.jpg", "reservado": false},
  {"cat": "Louças e itens para servir", "nome": "Jogo de Talheres (Tramontina)", "url": "https://www.amazon.com.br/dp/B076X6TXTC", "img": "imagens/jogo-de-talheres.jpg", "reservado": false},
  {"cat": "Louças e itens para servir", "nome": "Kit para Sobremesa", "url": "https://meli.la/1v2MNiV", "img": "imagens/kit-para-sobremesa.jpg", "reservado": false},
  {"cat": "Louças e itens para servir", "nome": "Prato para Bolo (cristal Wolff Pearl)", "url": "https://www.amazon.com.br/WOLFF-Pearl-Prato-Cristal-Transparente/dp/B076Z41X98", "img": "imagens/prato-para-bolo.jpg", "reservado": false},
  {"cat": "Organização e decoração", "nome": "Estante para Funkos (expositora com 50 nichos)", "url": "https://meli.la/2hxgbN1", "img": "imagens/estante-para-funkos.jpg", "reservado": false},
  {"cat": "Banheiro", "nome": "Kit Lixeira 5 L com pedal e Escova Sanitária de inox", "url": "https://meli.la/21prgUL", "img": "imagens/kit-lixeira-e-escova-sanitaria.jpg", "reservado": false},
  {"cat": "Lavanderia", "nome": "Varal de Chão (reforçado com abas, dobrável/retrátil, Slim Mor, branco)", "url": "https://www.mercadolivre.com.br/varal-de-chao-reforcado-com-abas-dobravel-retratil-slim-mor-cor-branco/up/MLBU1989071807", "img": "imagens/varal-de-chao.jpg", "reservado": false},
  {"cat": "Lavanderia", "nome": "Tábua de Passar Roupa", "url": "https://meli.la/2bRQGhj", "img": "imagens/tabua-de-passar-roupa.jpg", "reservado": false},
  {"cat": "Quarto", "nome": "Edredom Queen Supreme (First Class)", "url": "https://firstclass.com.br/products/edredom-queen-fresh-supreme-marrom?variant=44658829164587", "img": "imagens/edredom-queen-supreme.jpg", "reservado": false},
  {"cat": "Eletrodomésticos", "nome": "Ventilador de Coluna (Mondial)", "url": "https://link.amazon/B0bgWu5DD", "img": "imagens/ventilador-de-coluna.jpg", "reservado": false},
  {"cat": "Utensílios e acessórios de cozinha", "nome": "Pipoqueira de Silicone", "url": "https://meli.la/1cKCsd9", "img": "imagens/pipoqueira-de-silicone.jpg", "reservado": false},
  {"cat": "Eletrodomésticos", "nome": "Purificador de Água (Consul)", "url": "https://meli.la/2fLWtDB", "img": "imagens/purificador-de-agua.jpg", "reservado": false},
  {"cat": "Utensílios e acessórios de cozinha", "nome": "Escorredor de Louças", "url": "https://meli.la/1MPtgXo", "img": "imagens/escorredor-de-loucas.jpg", "reservado": false},
  {"cat": "Lavanderia", "nome": "Cesto de Roupa Suja", "url": "https://meli.la/2MFs3oJ", "img": "imagens/cesto-de-roupa-suja.jpg", "reservado": false},
  {"cat": "Utensílios e acessórios de cozinha", "nome": "Lixeira de Cozinha Reciclável", "url": "https://meli.la/1HSDUcb", "img": "imagens/lixeira-de-cozinha-reciclavel.jpg", "reservado": false},
  {"cat": "Louças e itens para servir", "nome": "Saleiro e Paliteiro", "url": "https://meli.la/18boinv", "img": "imagens/saleiro-e-paliteiro.jpg", "reservado": false},
  {"cat": "Louças e itens para servir", "nome": "Saleiro Grande de Porcelana", "url": "https://meli.la/2K5nftD", "img": "imagens/saleiro-grande-porcelana.jpg", "reservado": false},
  {"cat": "Banheiro", "nome": "Kit Banheiro (Tok&Stok, 3 peças)", "url": "https://www.tokstok.com.br/de-bain-kit-para-bancada-3pcs-branco-prata-salle/p", "img": "imagens/kit-banheiro-tokstok.jpg", "reservado": false},
  {"cat": "Utensílios e acessórios de cozinha", "nome": "Lixeira de Chão para Cozinha (12 litros)", "url": "https://meli.la/1roYMvX", "img": "imagens/lixeira-de-chao-12-litros.jpg", "reservado": false},
  {"cat": "Utensílios e acessórios de cozinha", "nome": "Kit Pia de Cozinha", "url": "https://meli.la/2nTMUdF", "img": "imagens/kit-pia-de-cozinha.jpg", "reservado": false},
  {"cat": "Louças e itens para servir", "nome": "Kit de Tigelas 500 ml", "url": "https://s.shopee.com.br/80EY8pcE72", "img": "imagens/kit-de-tigelas-500ml.jpg", "reservado": false},
  {"cat": "Lavanderia", "nome": "Kit Lavanderia", "url": "https://s.shopee.com.br/4LLFmAsZ5y", "img": "imagens/kit-lavanderia.jpg", "reservado": false},
  {"cat": "Panelas e assadeiras", "nome": "Frigideira 24 cm (Rochedo Expert Chocolate)", "url": "https://link.amazon/B01ndDbrn", "img": "imagens/frigideira-rochedo-24cm.jpg", "reservado": false},
  {"cat": "Panelas e assadeiras", "nome": "Frigideira Wok (Rochedo Expert Chocolate)", "url": "https://link.amazon/B0jkBOCpc", "img": "imagens/frigideira-wok-rochedo.jpg", "reservado": false},
  {"cat": "Louças e itens para servir", "nome": "Petisqueira (Lyor)", "url": "https://meli.la/24mTqfJ", "img": "imagens/petisqueira-lyor.jpg", "reservado": false},
  {"cat": "Utensílios e acessórios de cozinha", "nome": "Tábua de Corte (PEAD)", "url": "https://meli.la/16Z6vPL", "img": "imagens/tabua-de-corte-pead.jpg", "reservado": false},
  {"cat": "Organização e decoração", "nome": "Caixa Porta Chá de Bambu", "url": "https://meli.la/2u7b88S", "img": "imagens/caixa-porta-cha-de-bambu.jpg", "reservado": false},
  {"cat": "Organização e decoração", "nome": "Escadinha de 3 Degraus", "url": "https://link.amazon/B04gOyK2D", "img": "imagens/escadinha-3-degraus.jpg", "reservado": false},
  {"cat": "Louças e itens para servir", "nome": "Kit Tábua de Frios de Bambu (LUMAI)", "url": "https://link.amazon/B05bmvDrY", "img": "imagens/kit-tabua-de-frios-bambu.jpg", "reservado": false},
  {"cat": "Potes e recipientes", "nome": "Kit de Potes Herméticos com Trava (5 potes)", "url": "https://link.amazon/B09QyqQST", "img": "imagens/kit-de-potes-hermeticos-com-trava.jpg", "reservado": false},
  {"cat": "Louças e itens para servir", "nome": "Jogo de Talheres (Tramontina Laguna)", "url": "https://meli.la/1grpCFx", "img": "imagens/jogo-de-talheres-laguna.jpg", "reservado": false},
  {"cat": "Louças e itens para servir", "nome": "Prato para Bolo com Cúpula (cristal)", "url": "https://link.amazon/B04TxaTjP", "img": "imagens/prato-para-bolo-com-cupula.jpg", "reservado": false},
  {"cat": "Potes e recipientes", "nome": "Kit Potes Marinex 300 ml (opção 2)", "url": "https://s.shopee.com.br/2gD1nueiEr", "img": "imagens/kit-potes-marinex-300ml-opcao2.jpg", "reservado": false},
  {"cat": "Potes e recipientes", "nome": "Kit Potes Marinex 300 ml (opção 3)", "url": "https://meli.la/1A5Firg", "img": "imagens/kit-potes-marinex-300ml-opcao3.jpg", "reservado": false},
  {"cat": "Panelas e assadeiras", "nome": "Kit de Panelas (Tramontina Solar)", "url": "https://link.amazon/B00z7Hfat", "img": "imagens/kit-de-panelas-tramontina-solar.jpg", "reservado": false}
];
// meta e arrecadado em reais. Atualize "arrecadado" só após confirmar o Pix no seu banco.
const VAQUINHA = [
  {"nome": "Jogo de Panelas", "meta": 600, "arrecadado": 0, "img": "imagens/jogo-de-panelas.jpg"},
  {"nome": "Micro-ondas", "meta": 600, "arrecadado": 0, "img": "imagens/micro-ondas.jpg"},
  {"nome": "Air Fryer com Forno", "meta": 530, "arrecadado": 0, "img": "imagens/air-fryer-com-forno.jpg"},
  {"nome": "Aspirador de Pó Robô", "meta": 1600, "arrecadado": 0, "img": "imagens/aspirador-de-po-robo.jpg"},
  {"nome": "Lava e Seca", "meta": 3500, "arrecadado": 0, "img": "imagens/lava-e-seca.jpg"},
  {"nome": "Sofá", "meta": 4000, "arrecadado": 0, "img": "imagens/sofa.jpg"}
];
