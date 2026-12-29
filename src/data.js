// All the lists and links live here.
import eldokan from './assets/p-eldokan.webp'
import olives from './assets/p-olives.webp'
import vArrays from './assets/v-arrays.webp'
import vGrid from './assets/v-grid.webp'
import vUx from './assets/v-ux.webp'
import vCss from './assets/v-css.webp'

export const links = {
  whatsapp: 'https://wa.me/201012661145',
  phone: '01012661145',
  email: 'ma7moudamer2020@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mahmoud-amer~',
  github: 'https://github.com/Mahmoud-Said-Mahmoud',
  youtube: 'https://www.youtube.com/@undefine-m',
}

export const chapters = [
  { id: 'plan', name: 'the plan' },
  { id: 'glove', name: 'the first turn' },
  { id: 'skills', name: 'the toolbox' },
  { id: 'work', name: 'the work' },
  { id: 'record', name: 'along the way' },
  { id: 'teach', name: 'giving back' },
  { id: 'talk', name: 'your turn' },
]

// x and y are percentages of the drawing. `at` is how much of the line is drawn when the stop lights up.
export const road = [
  { x: 16.7, y: 28, up: true, at: 0.09, year: '2018', text: 'Communications engineering' },
  { x: 35, y: 71.7, at: 0.32, year: '2023', text: 'A glove that talks' },
  { x: 51.7, y: 47.8, at: 0.51, year: '2024', text: 'Teaching in the lab' },
  { x: 68.3, y: 84.8, at: 0.73, year: '2024 – 2026', text: 'The army, as IT support' },
  { x: 90, y: 52, up: true, at: 0.97, year: '2026', text: 'Front-end developer' },
]

export const projects = [
  {
    name: 'Eldokan',
    image: eldokan,
    text: 'An online store with catalog, cart and checkout, and a dashboard where merchants manage products, orders and sales. I build and maintain its interfaces at I\u2060-\u2060Technology.',
    stack: [['React', 'react'], ['TypeScript', 'typescript'], ['Tailwind CSS', 'tailwind']],
    url: 'https://sell.eldokan.com/',
    action: 'Open Eldokan',
    note: 'where merchants live',
  },
  {
    name: 'Arab Olives',
    image: olives,
    text: 'A company website in Arabic and English for an Egyptian olive producer. Importers can explore the products and request a quote.',
    stack: [['React', 'react'], ['Vite', 'vite'], ['Right-to-left layout', 'rtl']],
    url: 'https://www.arab-olives.com/',
    action: 'Visit Arab Olives',
    note: 'may cause hunger',
  },
]

// [name, icon]; icons are files in src/logos.
export const skills = [
  {
    group: 'Front-end development',
    main: true,
    items: [
      ['React.js', 'react'], ['JavaScript (ES6+)', 'javascript'],
      ['TypeScript', 'typescript'], ['HTML5', 'html'], ['CSS3', 'css'],
      ['Tailwind CSS', 'tailwind'], ['Bootstrap', 'bootstrap'], ['Git', 'git'],
      ['GitHub', 'github'], ['Responsive design', 'responsive'], ['REST APIs', 'api'],
    ],
  },
  { group: 'UI/UX design', items: [['Figma', 'figma'], ['Adobe XD', 'xd'], ['Photoshop', 'photoshop'], ['Illustrator', 'illustrator'], ['Wireframing', 'wireframe'], ['Prototyping', 'prototype']] },
  { group: 'AI tools', items: [['Claude', 'claude'], ['ChatGPT', 'chatgpt'], ['Cursor', 'cursor']] },
]

export const jobs = [
  {
    when: 'July 2026 – present',
    role: 'Front-End Developer',
    place: 'I\u2060-\u2060Technology',
    did: [
      'Develop and maintain responsive interfaces for Eldokan and I\u2060-\u2060Technology with React.js and JavaScript.',
      'Build reusable components and dashboard interfaces, and integrate REST APIs.',
      'Work closely with UI/UX designers, and fix interface issues across screen sizes.',
    ],
  },
  {
    when: 'September 2024 – April 2026',
    role: 'IT Specialist',
    place: 'Egyptian Armed Forces, military service (completed)',
    did: [
      'Installed and configured Windows, Microsoft Office and the software needed for daily operations.',
      'Diagnosed hardware and software faults, maintained computers and supported users.',
      'Helped set up and maintain the internal network, and solved connectivity issues.',
      'Installed and updated antivirus software.',
    ],
  },
  {
    when: 'January – May 2024',
    role: 'Teaching Assistant',
    place: 'EGI Academy',
    did: [
      'Supported students with laboratory exercises and academic projects.',
      'Explained technical concepts, and helped students and instructors stay in touch.',
    ],
  },
]

export const study = [
  { title: 'Education', list: [['Communications and Electronics Engineering', 'EGI Academy, Faculty of Engineering, 2018 – 2023. Very Good, GPA 2.94.']] },
  { title: 'Training', list: [['Front-End Development Diploma', 'Route Academy'], ['UI/UX Design Track', 'Digital Egypt Pioneers, Ministry of Communications and Information Technology']] },
  { title: 'Languages', list: [['Arabic', 'Native'], ['English', 'Very good reading and writing, good speaking']] },
]

export const firstLesson = { title: 'CSS for beginners', image: vCss, url: 'https://www.youtube.com/watch?v=I4qNsXLwLtM' }
export const lessons = [
  { title: 'JavaScript Arrays', image: vArrays, url: 'https://www.youtube.com/watch?v=OZxZ1NxnWNE' },
  { title: 'CSS Grid', image: vGrid, url: 'https://www.youtube.com/watch?v=9WimP-GWky4' },
  { title: 'UX Research', image: vUx, url: 'https://www.youtube.com/watch?v=GxexzerTDt0' },
]
