// All copy follows "Birr_Academy_Brochure_Final_Text" (Elizabeth Gorringe, 8 Dec 2026),
// the version sent to George for final design. Educator names are deliberately left out
// until contributors are confirmed.

export const img = (name: string) => `/img/${name}.webp`;

export const programme = {
  name: 'Birr Academy',
  place: 'at Birr Castle',
  title: 'Science & Discovery Academic Programme',
  dates: '20th – 29th July 2027',
};

export type Tile = { image: string; label: string; title: string; caption: string };

export const discoveries: Tile[] = [
  {
    image: 'great-telescope',
    label: 'Astronomy',
    title: 'The Great Telescope',
    caption:
      "Completed in 1845 by William Parsons, 3rd Earl of Rosse, it was the largest telescope in the world for more than 70 years. Students explore Birr's historic astronomical discoveries beneath it.",
  },
  {
    image: 'ilofar-gallery',
    label: 'Radio astronomy',
    title: 'I-LOFAR',
    caption: "Exploring Ireland's I-LOFAR radio telescope and working with real radio astronomy data.",
  },
  {
    image: 'turbine-gallery',
    label: 'Engineering',
    title: 'The Turbinia Challenge',
    caption:
      "Students build and test a model steam turbine, inspired by Sir Charles Parsons, then design and race model propeller boats in the Turbinia Challenge.",
  },
  {
    image: 'mary-rosse-darkroom',
    label: 'Photography',
    title: 'The science of photography',
    caption:
      "Creating early-style photographic prints inspired by Mary Rosse's pioneering work. Her darkroom, the oldest intact darkroom in the world, survives at the Castle.",
  },
  {
    image: 'formal-gardens',
    label: 'Ecology',
    title: 'Field ecology',
    caption: 'Fieldwork collecting and recording real species data, with bird watching and biodiversity study in the historic gardens.',
  },
  {
    image: 'slieve-bloom',
    label: 'Excursion',
    title: 'Slieve Bloom Mountains',
    caption: 'A guided outdoor day in the mountains studying landscape and the natural environment, with a photography challenge.',
  },
];

export const stats = [
  { value: '1620', label: 'the Parsons family arrives at Birr' },
  { value: '1845', label: 'the Great Telescope is completed' },
  { value: '70+', label: 'years as the largest telescope in the world' },
  { value: '1st', label: 'the oldest intact darkroom in the world' },
  { value: '7', label: 'Science Galleries in the Historic Science Centre' },
];

export const atAGlance = [
  { label: 'Dates', value: '20th to 29th July 2027' },
  { label: 'Duration', value: 'Ten days, nine nights' },
  { label: 'Ages', value: '13 to 18' },
  { label: 'Group size', value: 'Exclusive to 15 students' },
  { label: 'English level', value: 'Minimum B1 intermediate' },
  { label: 'Assessment', value: 'Student journal, practical investigations and final project presentation' },
  { label: 'Accompanying teachers', value: 'Two per group of 15' },
  { label: 'Accommodation', value: 'Giltraps, Kinnitty, Co. Offaly' },
  { label: 'Award', value: 'Birr Castle Scholars Award and a personal letter from Lord Oxmantown' },
];

export type Slot = string[];
export type Day = { day: number; theme: string; am: Slot; pm: Slot; image: string };

export const days: Day[] = [
  { day: 1, theme: 'Arrival', am: ['Arrival in Dublin'], pm: ['Transfer to County Offaly', 'Welcome, orientation and group introduction'], image: 'offaly-sunrise' },
  { day: 2, theme: 'Engineering', am: ['Welcome to Birr', 'The Parsons family and scientific heritage'], pm: ['Engineering laboratory', 'Build and test a model steam turbine', 'Turbinia Challenge'], image: 'turbine-gallery' },
  { day: 3, theme: 'Photography', am: ['Photographic chemistry inspired by Mary Rosse', 'Historic photography and the Science Galleries'], pm: ['Social Graces, Posture & Deportment and Dining Etiquette', 'Private afternoon tea'], image: 'mary-rosse' },
  { day: 4, theme: 'Astronomy', am: ['Astronomy and the Great Telescope'], pm: ['I-LOFAR and modern radio astronomy', 'Exploring astronomical data'], image: 'ilofar-visit' },
  { day: 5, theme: 'The West', am: ['Cliffs of Moher', 'Geology and landscape'], pm: ['Wild Atlantic Way experience'], image: 'cliffs-of-moher' },
  { day: 6, theme: 'Mountains', am: ['Slieve Bloom Mountains', 'Landscape and natural environment'], pm: ['Guided outdoor experience', 'Photography challenge'], image: 'waterfall' },
  { day: 7, theme: 'Field science', am: ['Historic gardens and field ecology survey'], pm: ['Bird watching, wildlife and scientific field study'], image: 'formal-gardens' },
  { day: 8, theme: 'Exchange', am: ['Birr history and specialist heritage session'], pm: ['China–Ireland Cultural Exchange, with a senior representative from the Chinese Embassy in Ireland', 'Archery and team competition'], image: 'archery' },
  { day: 9, theme: 'Trinity', am: ['Trinity College Dublin', 'Academic heritage, university culture and the Book of Kells'], pm: ['Trinity College Dublin', 'Campus and educational visit'], image: 'library-session' },
  { day: 10, theme: 'Graduation', am: ['Birr Science & Culture Challenge'], pm: ['Final presentations', 'Birr Castle Scholars Award', 'Departure transfers'], image: 'castle-evening' },
];

export const culture = [
  'Excursions to Trinity College Dublin, the Cliffs of Moher and the Wild Atlantic Way, and the Slieve Bloom Mountains',
  'Social Graces, Posture & Deportment and Dining Etiquette, including a private afternoon tea',
  'A coached archery session ending in a team competition',
  "A China–Ireland cultural exchange exploring Birr's longstanding relationship with China, with a senior representative from the Chinese Embassy in Ireland",
  'Evenings of Irish music, BBQ, games and group activities',
];

export const projectThemes = ['Astronomy', 'Engineering', 'Biodiversity', 'Heritage and photography'];

export const takeHome = [
  'Scientific curiosity',
  'Critical thinking',
  'Teamwork',
  'Communication & confidence',
  'Independence',
  'International friendships',
];

export const included = [
  'Accommodation at Giltraps, Kinnitty',
  'Breakfast, lunch and dinner',
  'Airport and programme transfers',
  'All scheduled activities and entry fees',
  'Specialist-led sessions',
  'Birr Castle Scholars Award and a personal letter from Lord Oxmantown',
  'Accommodation, meals and scheduled programme costs for two accompanying teachers per group of 15',
];

export const whyIreland = [
  { value: '66.8%', title: 'Highly educated', text: 'of Irish 25 to 34-year-olds hold a tertiary qualification, the highest rate in the EU (EU average: 44.8%).' },
  { value: '36.4%', title: 'Leading in STEM', text: 'of tertiary students in Ireland study STEM subjects, the highest proportion in the EU.' },
  { value: '84%', title: 'Outstanding in reading', text: 'of Irish 15-year-olds reached at least Level 2 in reading, against an OECD average of 69% (PISA 2025).' },
  { value: '82%', title: 'Strong in science', text: 'of Irish 15-year-olds reached at least Level 2 in science, against an OECD average of 74% (PISA 2025).' },
  { value: '12%', title: 'International outlook', text: 'of tertiary enrolment in Ireland is international, and around 12% of international students come from China.' },
  { value: '5th', title: 'Peaceful', text: 'most peaceful country in the world, and 4th in Europe (Global Peace Index 2026).' },
];

export const contacts = [
  { name: 'Lord Oxmantown', role: 'Bookings and enquiries', email: 'oxmantown@spiritofbirr.com', phone: '+353 (87) 332 8778' },
  { name: 'Elizabeth Gorringe', role: 'Hospitality Experience, on behalf of the Parsons family', email: 'egorringe@spiritofbirr.com' },
];

// Areas the programme's specialists teach. Names are left off until contributors are confirmed
// (per the brochure's content note); add `name` to each entry once they are.
export const expertise: { field: string; name?: string }[] = [
  { field: 'The Parsons family legacy' },
  { field: 'Birr, its gardens and heritage' },
  { field: 'History and heritage' },
  { field: 'Ecology, landscape and biodiversity' },
  { field: 'Education and STEM' },
  { field: 'Astrophysics and radio astronomy at I-LOFAR' },
  { field: 'Bird watching and wildlife' },
  { field: 'Communication and etiquette' },
  { field: 'Archery' },
];

export const ENQUIRY_URL =
  import.meta.env.VITE_ENQUIRY_URL ?? 'https://jrbsnwbtlmacrakzwfmp.supabase.co/functions/v1/birr-enquiry';
