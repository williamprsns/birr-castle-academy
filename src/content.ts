export const img = (name: string) => `/img/${name}.webp`;

export type Tile = { image: string; label: string; title: string; caption: string };

export const discoveries: Tile[] = [
  {
    image: 'great-telescope',
    label: 'Astronomy',
    title: 'The Great Telescope',
    caption:
      'Completed in 1845 by William Parsons, 3rd Earl of Rosse, the Leviathan of Parsonstown was the largest telescope in the world for more than 70 years. Students stand beneath it.',
  },
  {
    image: 'mary-rosse-darkroom',
    label: 'Photography',
    title: "Mary Rosse's darkroom",
    caption:
      'Mary Rosse was a pioneer of early photography. Birr Castle is home to the oldest intact darkroom in the world.',
  },
  {
    image: 'turbine-gallery',
    label: 'Engineering',
    title: 'The steam turbine',
    caption:
      "Sir Charles Parsons transformed engineering with the steam turbine. Students follow the Birr Engineering Trail through his story.",
  },
  {
    image: 'ilofar-gallery',
    label: 'Radio astronomy',
    title: 'I-LOFAR',
    caption:
      "Ireland's internationally connected radio telescope sits on the demesne, linking Birr with twenty-first-century astronomical research.",
  },
  {
    image: 'formal-gardens',
    label: 'Ecology',
    title: 'Historic gardens',
    caption:
      'The gardens and demesne become a field laboratory for biodiversity, ecology, birdlife and conservation.',
  },
  {
    image: 'slieve-bloom',
    label: 'Landscape',
    title: 'Slieve Bloom Mountains',
    caption: 'A day in the mountains studying landscape and the natural environment, ending with a team challenge and a BBQ.',
  },
];

export const stats = [
  { value: '400+', label: 'years of the Parsons family at Birr' },
  { value: '1845', label: 'the Great Telescope is completed' },
  { value: '70+', label: 'years as the largest telescope on Earth' },
  { value: '7', label: 'Science Galleries in the Historic Science Centre' },
  { value: '15', label: 'students, at most, on each programme' },
];

export type Day = { day: number; theme: string; am: string; pm: string; image: string };

export const days: Day[] = [
  { day: 1, theme: 'Arrival', am: 'Arrival in Ireland and transfer to County Offaly', pm: 'Welcome, orientation and group introduction', image: 'offaly-sunrise' },
  { day: 2, theme: 'Heritage', am: 'Birr Castle, the Parsons family and its scientific heritage', pm: 'Gardens, Demesne and the Engineering Trail', image: 'castle-garden' },
  { day: 3, theme: 'Photography', am: 'Mary Rosse, photography and the Science Galleries', pm: 'Communication, etiquette and private afternoon tea at Birr Castle', image: 'mary-rosse' },
  { day: 4, theme: 'Landscape', am: 'Slieve Bloom Mountains: landscape and natural environment', pm: 'Outdoor team challenge and BBQ', image: 'waterfall' },
  { day: 5, theme: 'Astronomy', am: 'Astronomy, the Great Telescope and scientific engineering', pm: 'I-LOFAR and modern radio astronomy', image: 'ilofar-visit' },
  { day: 6, theme: 'The West', am: 'Cliffs of Moher: geology and landscape', pm: 'Wild Atlantic Way experience', image: 'cliffs-of-moher' },
  { day: 7, theme: 'The Shannon', am: 'River Shannon: waterways, ecology and environment', pm: 'Clonmacnoise and Irish history', image: 'shannon-boat' },
  { day: 8, theme: 'Field science', am: 'Historic gardens, biodiversity, ecology and environmental science', pm: 'Bird watching, wildlife and scientific field study', image: 'formal-gardens' },
  { day: 9, theme: 'Exchange', am: 'Birr Castle history and a specialist heritage session', pm: 'China–Ireland Cultural Exchange, archery and science project development', image: 'archery' },
  { day: 10, theme: 'Graduation', am: 'The Birr Science & Culture Challenge', pm: 'Presentations, the Birr Castle Scholars Award and departure transfers', image: 'castle-evening' },
];

export const experts = [
  { name: 'Patrick Parsons, Lord Oxmantown', field: 'The Parsons family legacy' },
  { name: 'Alison, Countess of Rosse', field: 'Birr, gardens and heritage' },
  { name: 'Brian Kennedy', field: 'History and heritage' },
  { name: 'Professor John Feehan', field: 'Ecology, landscape and biodiversity' },
  { name: 'Colm Hogan', field: 'Education and STEM' },
  { name: 'Professor Peter Gallagher', field: 'Astrophysics, solar physics and I-LOFAR' },
  { name: 'Dr Alex Copland', field: 'Bird watching and wildlife' },
  { name: 'Patricia Maybury', field: 'Communication and etiquette' },
  { name: 'Brendan Browne', field: 'Archery' },
];

export const takeHome = [
  'Scientific curiosity',
  'Critical thinking',
  'Problem-solving',
  'Teamwork',
  'Communication',
  'Independence',
  'Confidence',
  'Cultural awareness',
  'International friendships',
];

export const included = [
  'Accommodation',
  'Breakfast, lunch and dinner',
  'Airport and programme transfers',
  'All scheduled activities and entry fees',
  'Specialist sessions',
  'The Birr Castle Scholars Award',
];

export const whyIreland = [
  {
    title: 'Safe, stable and welcoming',
    text: 'Ireland is politically stable, peaceful and known for its warm welcome, giving parents the reassurance of a safe place for young people to study, explore and grow in confidence.',
  },
  {
    title: 'English-language immersion',
    text: 'Students develop their spoken English naturally through everyday conversation, activities, friendships and excursions, far beyond the classroom.',
  },
  {
    title: 'A prestigious educational heritage',
    text: 'Home to Trinity College Dublin and University College Dublin, Ireland values academic development alongside independent thinking, creativity and confidence.',
  },
  {
    title: 'Countryside, clean air and the outdoors',
    text: 'Green landscapes, castles, coastlines and mountains offer a refreshing contrast to large cities, and a chance to explore something very different.',
  },
  {
    title: 'Culture, friendliness and the wider world',
    text: "Hospitality, storytelling, music and community, in an English-speaking EU country that hosts the European headquarters of Google, Apple, Microsoft and Meta.",
  },
];

export const contacts = [
  {
    name: 'Lord Oxmantown',
    role: 'Programme enquiries',
    email: 'oxmantown@spiritofbirr.com',
    phone: '+353 87 332 8778',
  },
  {
    name: 'Elizabeth Gorringe',
    role: 'Hospitality Experience, on behalf of the Parsons family',
    email: 'egorringe@spiritofbirr.com',
  },
];
