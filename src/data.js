// ✏️ EDIT YOUR TEXT AND PHOTO NAMES HERE. Photos live in public/images/
export const profile = {
  greeting: 'Hello, I am',
  name: 'Tahmid Khandoker',
  role: 'Full Stack Web Tooling · Quantitative Trader · Technical Creator',
  photo: `${import.meta.env.BASE_URL}images/me.jpg`,
  intro:
    'I engineer responsive web applications, quantitative trading tools, and technical breakdowns across FX, crypto, and hardware systems — backed by hands-on skills, ready to inspect.',
  focus: [
    { n: '01', title: 'Full Stack Web Tooling', text: 'MERN · responsive applications' },
    { n: '02', title: 'Quantitative Trading', text: 'FX · Crypto · Stocks' },
    { n: '03', title: 'Technical Creation', text: 'Breakdowns · Hardware · Visuals' },
  ],
  chips: ['MERN', 'Pine Script', 'TradingView', 'AI'],
  about: [
    'I am a MERN stack developer, trained in MongoDB, Express, React and Node.js. MERN is the foundation of my website development skills, and I use it to build responsive web applications from the database all the way to the interface.',
    'Alongside software, I have been analysing the financial markets for three years, covering forex, crypto and stocks on TradingView. I write and edit Pine Script, turning trading ideas into custom indicators and strategies.',
    'I also work as a software engineer and an AI programmer, and I am a semi-specialist across both hardware and software, with hands-on skills ready to inspect real systems. On top of that, I create content: technical breakdowns across FX, crypto and hardware, supported by my photography.',
  ],
  stats: [
    { big: '3 Years', small: 'Market analysis' },
    { big: 'MERN', small: 'Full stack developer' },
    { big: 'Pine Script', small: 'Writer & editor' },
  ],
};

export const nav = [
  { id: 'home', label: 'Home', color: '#2ee6a6' },
  { id: 'about', label: 'About', color: '#ffb13d' },
  { id: 'skills', label: 'Skills', color: '#3d7bff' },
  { id: 'contact', label: 'Contact', color: '#a43dff' },
];

// image = photo file in public/images/   pos = which part of the photo to show
// Every card has its own photo. Leave image: '' to show a colored card instead.
export const skills = [
  { image: `${import.meta.env.BASE_URL}images/code.jpg`, pos: '45% 50%', tag: 'FULL STACK', title: 'Website Development', text: 'Responsive MERN applications, built end to end.' },
  { image: `${import.meta.env.BASE_URL}images/code-network.jpg`, pos: 'center 55%', tag: 'ENGINEERING', title: 'Software Engineering', text: 'Clean, scalable and maintainable software.' },
  { image: '', pos: 'center', tag: 'AI', title: 'AI Programming', text: 'Building intelligent, data-driven programs.' },
  { image: `${import.meta.env.BASE_URL}images/forex-chart.jpg`, pos: '40% 50%', tag: '3 YEARS', title: 'Market Analysis', text: 'Three years of disciplined price and trend analysis.' },
  { image: `${import.meta.env.BASE_URL}images/dashboard.jpg`, pos: '60% 50%', tag: 'FX · STOCKS', title: 'Forex & Stock Analysis', text: 'Technical analysis across currency pairs and equities.' },
  { image: `${import.meta.env.BASE_URL}images/pine-script.jpg`, pos: 'center', tag: 'INDICATORS', title: 'Pine Script', text: 'Custom indicators and strategies, written and edited.' },
  { image: `${import.meta.env.BASE_URL}images/city-night.jpg`, pos: 'center', tag: 'VISUAL', title: 'Photography', text: 'Composition, light and storytelling through the lens.' },
];
