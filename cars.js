// Catálogo público da Tripulação Auto.
window.TRIP_CONFIG = {
  // WhatsApp em formato internacional, só dígitos (ex.: "244923000000"). Vazio = o botão deixa escolher o contacto.
  whatsapp: "244949977550",
  telefones: ["+244 949 977 550", "+244 945 019 973"],
  tiktok: "https://www.tiktok.com/@tripulao.auto",
  instagram: "https://www.instagram.com/tripulacaoauto/",
  facebook: "https://www.facebook.com/profile.php?id=61596968471999",
};

window.TRIP_CARS = [
  {
    id: "nissan-patrol-nismo", tipo: "carro", marca: "Nissan", modelo: "Patrol V8 · Kit Nismo", preco: 42000000,
    local: "Camama", pasta: "patrol", showroom: "patrol", capaReal: true, fotos: 7,
    resumo: "Automático · Gasolina · V8 5.6L · 13.224 km",
    destaque: "SUV V8 personalizado, com ecrãs traseiros e luzes no teto.",
    detalhes: ["Motor V8 5.6L", "Gasolina", "Caixa automática", "13.224 km", "Série AF", "Ar condicionado gelado",
      "Ignição start", "Sistema de navegação", "Bancos em couro", "Ecrãs traseiros de 13 polegadas", "Luzes no teto",
      "Kit Nismo", "Muito limpo, dentro e fora"],
  },
  {
    id: "kia-picanto", tipo: "carro", marca: "Kia", modelo: "Picanto 1.2", preco: 4300000,
    local: "Cidade", pasta: "picanto", showroom: "picanto", fotos: 6,
    resumo: "Automático · Gasolina · Série F",
    destaque: "Pequeno, ágil e com bom som. Para a cidade.",
    detalhes: ["Motor selado (tampinha)", "Caixa automática selada", "Ar condicionado gelado", "Gasolina", "Série F",
      "Pintura de origem", "Interior e exterior confortáveis", "Boa música", "Documentação completa"],
  },
  {
    id: "hyundai-i10", tipo: "carro", marca: "Hyundai", modelo: "i10 1.2", preco: 3900000,
    local: "Zango", pasta: "i10", showroom: "i10", fotos: 6,
    resumo: "Automático · Gasolina · Série D",
    destaque: "O mais em conta do catálogo, com o interior limpo.",
    detalhes: ["Motor selado (tampinha)", "Caixa automática selada", "Ar condicionado gelado", "Gasolina", "Série D",
      "Interior limpo", "Documentos certos"],
  },
  {
    id: "hyundai-elantra-camama", tipo: "carro", marca: "Hyundai", modelo: "Elantra", preco: 7300000,
    local: "Camama", pasta: "elantra-camama", showroom: "elantra-camama", fotos: 5,
    resumo: "Automático · Gasolina · 68.000 km",
    destaque: "Sedan branco, completo, com câmara e sensores.",
    detalhes: ["Estado: usado", "Cor: branco", "68.000 km", "Série KEH", "Motor selado", "Caixa automática",
      "Ar condicionado gelado", "Gasolina", "Ecrã touch", "Bancos em tecido", "Comandos no volante",
      "Câmara e sensores ativos", "Ignição por chave", "Muito limpo"],
  },
  {
    id: "hyundai-elantra-kilamba", tipo: "carro", marca: "Hyundai", modelo: "Elantra", preco: 7850000,
    local: "Kilamba", pasta: "elantra-kilamba", showroom: "elantra-kilamba", fotos: 2,
    resumo: "Automático · Gasolina · 67.000 km",
    destaque: "Elantra com faróis em LED e caixa selada.",
    detalhes: ["Cor: branco", "67.000 km", "Série F", "Motor selado (pequeno)", "Caixa automática selada",
      "Ar condicionado gelado", "Faróis em LED", "Gasolina", "Documentação em ordem"],
  },
];
