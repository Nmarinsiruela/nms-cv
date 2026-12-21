import type { CV } from './types'

/**
 * All CV content lives here. Edit this file to update the site;
 * the components only render what's in this object.
 * Entries marked TODO are placeholders.
 */
export const cv: CV = {
  profile: {
    name: 'Néstor Marín Siruela',
    title: 'Senior Software Engineer',
    summary:
      'Senior Software Engineer with more than seven years of experience building web applications with React, TypeScript and Node.js. Telecommunications Engineer, based in Gran Canaria, with a growing interest in software architecture and AI-assisted development.',
    location: 'Valsequillo, Gran Canaria, España',
    email: 'nmarinsiruela@gmail.com',
    phone: '', // (optional, leave empty to hide)
    links: [
      { label: 'GitHub', url: 'https://github.com/Nmarinsiruela' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/n-marin-siruela/' },
    ],
  },

  softSkills: [
    { name: 'Teamwork' },
    { name: 'Responsibility' },
    { name: 'Adaptability' },
    { name: 'Eagerness to learn' },
  ],

  experience: [
    {
      company: 'Insendi Spain',
      role: 'Senior Software Engineer',
      location: 'Remote',
      start: '2023-04',
      highlights: [
        'Helped to build the Canvas integration on LTI 1.3, with grade passback and just-in-time user provisioning and enrolment',
        'Created a core utility to handle critical areas',
        'Improved the backend, pruning years of outdated code',
        'Helped at improving the general testing to increase the reliability of the CI/CD deployment',
      ],
      tech: ['React', 'TypeScript', 'JavaScript', 'Express', 'LTI 1.3'],
    },
    {
      company: 'Insendi Spain',
      role: 'Software Engineer',
      location: 'Las Palmas de Gran Canaria',
      start: '2019-03',
      end: '2023-04',
      highlights: [
        'Managed to update the outdated Rich Text Editor of the LMS',
        'Worked on improving the start-up code into a more suitable state',
      ],
      tech: ['React', 'JavaScript', 'Express'],
    },
    {
      company: 'The Agile Monkeys (theam.)',
      role: 'Junior Software Developer',
      location: 'In-person / Remote',
      start: '2018-05',
      end: '2018-09',
      highlights: ['Handled talks with Product Managers as a junior with successful outcomes'],
      tech: ['React', 'Java', 'React Native'],
    },
    {
      company: 'Edosoft Factory',
      role: 'Junior Java Developer (Internship)',
      location: 'Las Palmas de Gran Canaria',
      start: '2018-01',
      end: '2018-03',
      highlights: [
        'Studied and applied Apache JMeter to a real-world performance testing case for the EUIPO (European Union Intellectual Property Office).',
      ],
      tech: ['Java', 'JMeter'],
    },
    {
      company: 'Universidad de Las Palmas de Gran Canaria',
      role: 'Student Scholar, Students, Mobility and Employability Office',
      location: 'School of Telecommunication and Electronic Engineering (EITE)',
      start: '2015-12',
      end: '2016-12',
      highlights: [
        "Assisted and regularly ran the school's Mobility Office alongside the Deputy Directorate for Students and Mobility.",
        'Supported the management of the ERASMUS and SICUE/SENECA exchange programmes.',
        "Helped organise the school's Mentor Programme and Open Days.",
        'Trained new scholars and wrote guides for the day-to-day running of the Mobility Office.',
        'Created new content for the Mobility section of the school website.',
      ],
    },
  ],

  // Seeded from your public GitHub repos and LinkedIn top skills; adjust freely.
  techSkills: [
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
    },
    { category: 'Mobile', items: ['React Native', 'Ionic', 'Android (Java)'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'Java', 'Python', 'Django'] },
    { category: 'Cloud', items: ['Amazon Web Services (AWS)'] },
    {
      category: 'Other',
      items: ['Git', 'Claude Code', 'Machine Learning', 'Jupyter'],
    },
  ],

  github: {
    username: 'Nmarinsiruela',
    featuredRepos: ['continental-webapp', 'mahjong-webapp', 'lista-compra'], // e.g. ['RC-Front', 'continental-webapp', 'SittingPlan']
    maxRepos: 6,
  },

  education: [
    {
      institution: 'Universidad de Las Palmas de Gran Canaria',
      degree: 'Master in Telecommunications',
      start: '2009',
      end: '2017',
      notes: [
        'Student Representative, member of the University Senate, member of the Assembly of Representatives',
      ],
    },
    {
      institution: 'EOI',
      degree: 'Machine Learning and Neural Networks course',
      start: '2018-11',
      end: '2018-12',
    },
    {
      institution: 'I.E.S. José Arencibia Gil',
      degree: 'High School Diploma (Bachillerato)',
      start: '2007',
      end: '2009',
    },
  ],

  hobbies: [
    { icon: '📚', name: 'Reading' },
    { icon: '🎲', name: 'Tabletop RPGs' },
    { icon: '🍳', name: 'Cooking' },
    { icon: '✍️', name: 'Writing' },
  ],

  extra: [
    { icon: '🗣️', title: 'Languages', content: ['Spanish (native)', 'English (B2)'] },
    { icon: '🚗', title: 'Driving licence', content: 'B' },
    {
      icon: '🎓',
      title: 'Certifications',
      content: [
        'Software Architecture: From Developer to Architect',
        'Claude Code 101',
        'EF SET English Certificate (C2)',
        'EF SET Quick English Check (C1/C2)',
        'Cambridge First Certificate in English',
      ],
    },
  ],
}
