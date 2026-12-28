dataSetVersion = "2026-11-30"; // Change this when creating a new data set version. YYYY-MM-DD format.
dataSet[dataSetVersion] = {};

dataSet[dataSetVersion].options = [
  {
    name: "Filter by School/Entity",
    key: "school",
    tooltip: "Select the schools/entities you want to include.",
    checked: true,
    sub: [
      { name: "School 1", key: "School 1" },
    ]
  },
  {
    name: "Disable Something",
    key: "aKey",
    tooltip: "Disable something.",
    checked: false
  },
];

dataSet[dataSetVersion].characterData = [
  //Abydos
  {
    name: "Character 1",
    img: "character_1.jpg",
    opts: {
      school: ["School 1"]
    }
  },
];

