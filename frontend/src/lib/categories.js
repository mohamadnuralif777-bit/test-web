// Central category metadata: labels, Arabic names, color themes & illustration art.
const IMG =
  "https://static.prod-images.emergentagent.com/jobs/461ba964-d8ed-47a0-89a3-1a8670c5cdb5/images";

export const CATEGORY_META = {
  tafsir: {
    label: "Tafsir Al-Qur'an",
    arabic: "تَفْسِيرُ الْقُرْآن",
    c1: "#0F3830",
    c2: "#1E7A6B",
    image: `${IMG}/29c4af5d592f52099ed6b1a9820c29ec261c7fba0dae81319c996827d21bf7d7.png`,
  },
  hadits: {
    label: "Hadits",
    arabic: "الْحَدِيث",
    c1: "#0E5B57",
    c2: "#14B8A6",
    image: `${IMG}/48f57968418e53270be195d39fa14fde890a8854e7bfa9ce736b0e1b45381841.png`,
  },
  sirah: {
    label: "Sirah Nabawiyyah",
    arabic: "السِّيرَةُ النَّبَوِيَّة",
    c1: "#9A4A1E",
    c2: "#D98E3A",
    image: `${IMG}/119df61b2dac46df161b0ac92a5ffd4568b76d58cda0ad25f8accf53b4f02fc8.png`,
  },
  fiqih: {
    label: "Fiqih",
    arabic: "الْفِقْه",
    c1: "#1E3A8A",
    c2: "#3B82F6",
    image: `${IMG}/c30c19d60514cb99a02e932d3fb79b97d05fea96ececa8ebf8dc9e091fc5e161.png`,
  },
  "kisah-nabi": {
    label: "Kisah Nabi",
    arabic: "قِصَصُ الْأَنْبِيَاء",
    c1: "#5B2A86",
    c2: "#9D5BD2",
    image: `${IMG}/b886f1175ff40dec993c099fcbb5a533de3152effb41da4bd62a7334a6708dce.png`,
  },
  akhlak: {
    label: "Akhlak",
    arabic: "الْأَخْلَاق",
    c1: "#9D2C5B",
    c2: "#E06A98",
    image: `${IMG}/48a2badb8ba55c9235e442f500f7ddca68dd9c4477d52ec6e518eecc350fba3f.png`,
  },
};

export const CATEGORY_LABELS = Object.fromEntries(
  Object.entries(CATEGORY_META).map(([k, v]) => [k, v.label])
);

export const getCategoryMeta = (id) =>
  CATEGORY_META[id] || {
    label: id,
    arabic: "",
    c1: "#0F3830",
    c2: "#1E7A6B",
    image: "",
  };

export const materialThumb = (material) =>
  material?.thumbnail || getCategoryMeta(material?.category).image;
