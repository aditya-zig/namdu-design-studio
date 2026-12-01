const launchSource = 'https://southasiaviacampesina.org/2020/10/03/india-krrs-farmers-launch-own-brand-namdu/amp/';
const mysuruSource = 'https://starofmysore.com/organic-farmers-buyers-unite-to-avoid-middlemen/';

export const marketPhotos = {
  launch: { file: 'namdu-launch-2020.webp', width: 618, height: 384, alt: 'Two people sort leafy vegetables at a produce stall during the Namdu launch', caption: 'Namdu launch · Chamarajanagar, 2020', credit: 'La Via Campesina South Asia', source: launchSource },
  mysuru: { file: 'namdu-mysuru-2022.webp', width: 960, height: 540, alt: 'Growers in green scarves join shoppers around a table of vegetables in Mysuru', caption: 'Namdu growers’ market · Mysuru, 2022', credit: 'Star of Mysore', source: mysuruSource },
};

// Historical participants, deliberately independent of the illustrative RR Nagar stalls.
export const people = [
  {
    id: 'honnur-prakash', name: 'Honnur Prakash', role: 'Farmer and organiser',
    photo: { file: 'honnur-prakash.webp', width: 430, height: 373, alt: 'Honnur Prakash in a white shirt and green scarf', credit: 'Down To Earth', source: 'https://www.downtoearth.org.in/agriculture/this-45-year-old-makes-farming-profitable-for-the-entire-soliga-tribe-66764' },
    intro: 'Honnur helped start Namdu so growers could sell their produce directly to shoppers.',
    detail: 'At Namdu’s 2020 launch in Chamarajanagar, he spoke as the district president of the Karnataka Rajya Raitha Sangha. He also helped organise a collective and a millet-processing unit so Soliga farmers in the MM Hills could get a better price for their harvest.',
    sources: [{ label: 'Namdu’s 2020 launch report', url: launchSource }, { label: 'The MM Hills millet collective', url: 'https://www.downtoearth.org.in/agriculture/this-45-year-old-makes-farming-profitable-for-the-entire-soliga-tribe-66764' }],
  },
  {
    id: 'chukki-nanjundaswamy', name: 'Chukki Nanjundaswamy', role: 'Agroecology educator',
    photo: { file: 'chukki-nanjundaswamy.webp', width: 730, height: 633, alt: 'Chukki Nanjundaswamy wearing glasses and a green scarf', credit: 'Giulio Napolitano / FAO, via One Earth', source: 'https://www.oneearth.org/agricultural-hero-chukki-nanjundaswamy/' },
    intro: 'Chukki helped launch Namdu and coordinates farmer-to-farmer training at Amrita Bhoomi.',
    detail: 'At the Amrita Bhoomi agroecology school in Karnataka, she works with growers to share practical farming knowledge and save native seed varieties. The school and the Karnataka Rajya Raitha Sangha worked together on Namdu’s first market.',
    sources: [{ label: 'Namdu’s 2020 launch report', url: launchSource }, { label: 'Farmer-to-farmer training at Amrita Bhoomi', url: 'https://leisaindia.org/the-power-of-womens-networks-for-agroecology-in-india/' }],
  },
];
