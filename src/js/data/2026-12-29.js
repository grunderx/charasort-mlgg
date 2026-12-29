dataSetVersion = "2026-12-29"; // Change this when creating a new data set version. YYYY-MM-DD format.
dataSet[dataSetVersion] = {};

dataSet[dataSetVersion].options = [
  {
    name: "Filter by Team",
    key: "team",
    tooltip: "Select the Teams you want to include.",
    checked: true,
    sub: [
      { name: "Sirius Sugar", key: "SiriusSugar" },
      { name: "Colorful Bouquet", key: "ColorfulBouquet" },
      { name: "Chaos Maiden", key: "ChaosMaiden" },
      { name: "Pre-Class A", key: "PreClassA" },
      { name: "Treble Quintet", key: "TrebleQuintet" },
      { name: "Trinity Jewel", key: "TrinityJewel" },
      { name: "Pyxis Ma Soeur", key: "PyxisMaSoeur" },
      { name: "InScarlet", key: "InScarlet" },
      { name: "Disclipinary Committee", key: "DisciplinaryCommittee" },
      { name: "Krasna", key: "Krasna" },
      { name: "Double-Headed Axe", key: "DoubleHeadedAxe" },
      { name: "Stella Maris", key: "StellaMaris" },
      { name: "STRANGERS I (Collab)", key: "StrangersI" },
      { name: "STRANGERS II (Collab)", key: "StrangersII" },
      { name: "The Manor's Favor (Collab)", key: "TheManorsFavor" },
      { name: "New World, New Dawn (Collab)", key: "NewWorldNewDawn" },
    ]
  },
  // {
  //   name: "Disable Collab Characters",
  //   key: "isCollab",
  //   tooltip: "Disable collab characters.",
  //   checked: false
  // },
];

dataSet[dataSetVersion].characterData = [
  // Sirius Sugar
  {
    name: "Momozono Meru",
    img: "momozono_meru.jpg",
    opts: {
      team: ["SiriusSugar"]
    }
  },
  {
    name: "Narutaki Nanairo",
    img: "narutaki_nanairo.jpg",
    opts: {
      team: ["SiriusSugar"]
    }
  },
  {
    name: "Tsukigase Chiyuru",
    img: "tsukigase_chiyuru.jpg",
    opts: {
      team: ["SiriusSugar"]
    }
  },
  {
    name: "Kuchiba Rami",
    img: "kuchiba_rami.jpg",
    opts: {
      team: ["SiriusSugar"]
    }
  },
  {
    name: "Ichijo Shirona",
    img: "ichijo_shirona.jpg",
    opts: {
      team: ["SiriusSugar"]
    }
  },

  // Colorful Bouquet
  {
    name: "Ikoma Aoi",
    img: "ikoma_aoi.jpg",
    opts: {
      team: ["ColorfulBouquet"]
    }
  },
  {
    name: "Himekawa Senka",
    img: "himekawa_senka.jpg",
    opts: {
      team: ["ColorfulBouquet"]
    }
  },
  {
    name: "Kira Kurara",
    img: "kira_kurara.jpg",
    opts: {
      team: ["ColorfulBouquet"]
    }
  },
  {
    name: "Namise Uruu",
    img: "namise_uruu.jpg",
    opts: {
      team: ["ColorfulBouquet"]
    }
  },
  {
    name: "Yunagi Maia",
    img: "yunagi_maia.jpg",
    opts: {
      team: ["ColorfulBouquet"]
    }
  },

  // Chaos Maiden
  {
    name: "Julia Barnes",
    img: "julia_barnes.jpg",
    opts: {
      team: ["ChaosMaiden"]
    }
  },
  {
    name: "Shiun Saya",
    img: "shiun_saya.jpg",
    opts: {
      team: ["ChaosMaiden"]
    }
  },
  {
    name: "Fee Drese",
    img: "fee_drese.jpg",
    opts: {
      team: ["ChaosMaiden"]
    }
  },
  {
    name: "Anis Bennett",
    img: "anis_bennett.jpg",
    opts: {
      team: ["ChaosMaiden"]
    }
  },
  {
    name: "Liu Cuilan",
    img: "liu_cuilan.jpg",
    opts: {
      team: ["ChaosMaiden"]
    }
  },

  // Pre-Class A
  {
    name: "Julie Stacy",
    img: "julie_stacy.jpg",
    opts: {
      team: ["PreClassA"]
    }
  },
  {
    name: "Himukai Shinka",
    img: "himukai_shinka.jpg",
    opts: {
      team: ["PreClassA"]
    }
  },
  {
    name: "Noelle Arouet",
    img: "noelle_arouet.jpg",
    opts: {
      team: ["PreClassA"]
    }
  },
  {
    name: "Kuromori Laura",
    img: "kuromori_laura.jpg",
    opts: {
      team: ["PreClassA"]
    }
  },

  // Treble Quintet
  {
    name: "Flute Melville",
    img: "flute_melville.jpg",
    opts: {
      team: ["TrebleQuintet"]
    }
  },
  {
    name: "Evi Leenhardt",
    img: "evi_leenhardt.jpg",
    opts: {
      team: ["TrebleQuintet"]
    }
  },
  {
    name: "Sienna Clark",
    img: "sienna_clark.jpg",
    opts: {
      team: ["TrebleQuintet"]
    }
  },
  {
    name: "Layla Jenkins",
    img: "layla_jenkins.jpg",
    opts: {
      team: ["TrebleQuintet"]
    }
  },
  {
    name: "Rosie Hughes",
    img: "rosie_hughes.jpg",
    opts: {
      team: ["TrebleQuintet"]
    }
  },
  
  // Trinity Jewel
  {
    name: "Reivel Brightleaf",
    img: "reivel_brightleaf.jpg",
    opts: {
      team: ["TrinityJewel"]
    }
  },
  {
    name: "Luna Mellow",
    img: "luna_mellow.jpg",
    opts: {
      team: ["TrinityJewel"]
    }
  },
  {
    name: "Lydia Eldridge",
    img: "lydia_eldridge.jpg",
    opts: {
      team: ["TrinityJewel"]
    }
  },

  // Pyxis Ma Soeur
  {
    name: "Dorothea Kirkland",
    img: "dorothea_kirkland.jpg",
    opts: {
      team: ["PyxisMaSoeur"]
    }
  },
  {
    name: "Miriam Hayward",
    img: "miriam_hayward.jpg",
    opts: {
      team: ["PyxisMaSoeur"]
    }
  },
  {
    name: "Harriet Millis",
    img: "harriet_millis.jpg",
    opts: {
      team: ["PyxisMaSoeur"]
    }
  },
  {
    name: "Kate Fournier",
    img: "kate_fournier.jpg",
    opts: {
      team: ["PyxisMaSoeur"]
    }
  },
  {
    name: "Lucie Moorcroft",
    img: "lucie_moorcroft.jpg",
    opts: {
      team: ["PyxisMaSoeur"]
    }
  },

  // In Scarlet
  {
    name: "Sakakino Hiiro",
    img: "sakakino_hiiro.jpg",
    opts: {
      team: ["InScarlet"]
    }
  },

  // Disciplinary Committee
  {
    name: "Lilly Lavoix",
    img: "lilly_lavoix.jpg",
    opts: {
      team: ["DisciplinaryCommittee"]
    }
  },
  {
    name: "Jiang Xiaohua",
    img: "jiang_xiaoghua.jpg",
    opts: {
      team: ["DisciplinaryCommittee"]
    }
  },
  {
    name: "Taiga Mao",
    img: "taiga_mao.jpg",
    opts: {
      team: ["DisciplinaryCommittee"]
    }
  },
  {
    name: "Carina Gentile",
    img: "carina_gentile.jpg",
    opts: {
      team: ["DisciplinaryCommittee"]
    }
  },

  // Krasna
  {
    name: "Nadja Volkova",
    img: "nadja_volkova.jpg",
    opts: {
      team: ["Krasna"]
    }
  },
  {
    name: "Olga Volkova",
    img: "olga_volkova.jpg",
    opts: {
      team: ["Krasna"]
    }
  },
  {
    name: "Elena Pastelkova",
    img: "elena_pastelkova.jpg",
    opts: {
      team: ["Krasna"]
    }
  },
  {
    name: "Tatyana Drozdova",
    img: "tatyana_drozdova.jpg",
    opts: {
      team: ["Krasna"]
    }
  },
  {
    name: "Nina/Gina Mishina",
    img: "nina_gina_mishina.jpg",
    opts: {
      team: ["Krasna"]
    }
  },
];

