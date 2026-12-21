/**
 * ALL your details live in this one file.
 * Edit anything here and the whole site updates.
 * Tip: delete an item to remove it, copy an item to add another.
 */
export const site = {
  name: 'Imesh Udayanga',
  firstName: 'Imesh',
  lastName: 'Udayanga',
  // Roles shown by the typing effect in the hero. Add as many as you like.
  roles: ['IT Student', 'Bot Developer', 'Problem Solver'],
  tagline: 'I build bots and web apps that are simple, fast and genuinely useful.',
  photo: '/photo.jpg', // the file lives at public/photo.jpg
  email: 'imeshudayanga0414@gmail.com',
  cv: '', // later: put public/cv.pdf in the project, then write '/cv.pdf' here

  // Social links. Delete a line to remove it, or add one using an icon name.
  // Icons: whatsapp | telegram | instagram | facebook | github | linkedin | x | youtube | tiktok | discord
  socials: [
    { icon: 'whatsapp', label: 'WhatsApp', url: 'https://wa.me/94763683774' },
    { icon: 'telegram', label: 'Telegram', url: 'https://t.me/IUcontactbot' },
    { icon: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/_imesh_udayanga_' },
    { icon: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/imeshudayanga.imeshudayanga.96' },
    { icon: 'github', label: 'GitHub', url: 'https://github.com/imeshudayanga' },
  ],

  nav: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ],

  about: {
    title: 'About me',
    // One string per paragraph.
    paragraphs: [
      "I'm an IT student who loves turning ideas into working software. Most of my time goes into building bots and small web apps that automate boring tasks.",
      'I enjoy learning by building: every project teaches me something new, and I like sharing what I learn along the way.',
    ],
    // Small highlight numbers. Edit or remove freely.
    stats: [
      { value: '10+', label: 'Projects built' },
      { value: '3+', label: 'Years learning' },
      { value: '5+', label: 'Bots shipped' },
    ],
  },

  // icon: any emoji
  services: [
    { icon: '🤖', title: 'Bot Development', text: 'Telegram, Whatsapp and Discord bots that automate tasks and engage communities.' },
    { icon: '🌐', title: 'Web Development', text: 'Fast, responsive websites and web apps built with modern tools.' },
    { icon: '⚙️', title: 'Automation', text: 'Scripts and tools that save you hours of repetitive work.' },
    { icon: '🎨', title: 'UI Design', text: 'Clean, modern interfaces that are easy and pleasant to use.' },
  ],

  contact: {
    title: "Let's work together",
    text: "Have a project in mind or just want to say hi? Send me a message.",
    // Free form backend: create a form at https://formspree.io and paste its URL here
    // (looks like 'https://formspree.io/f/xxxxxxx'). Leave '' to open the visitor's email app instead.
    formEndpoint: 'https://formspree.io/f/xgaynzre',
  },

  // image: optional, e.g. '/projects/mybot.png' (put the file in public/projects/)
  // live / code: optional links. Leave '' to hide a button.
  projects: [
    { title: 'Telegram Helper Bot', text: 'A Telegram bot that answers questions, sends reminders and manages group chats.', image: '', tags: ['Node.js', 'Telegram API'], live: '', code: 'https://github.com/imeshudayanga' },
    { title: 'Portfolio Website', text: 'This very website: fast, themeable and easy to edit from a single file.', image: '', tags: ['Astro', 'CSS'], live: '', code: 'https://github.com/imeshudayanga' },
    { title: 'Discord Moderation Bot', text: 'Keeps a community tidy with auto-moderation, roles and logging.', image: '', tags: ['Python', 'Discord API'], live: '', code: 'https://github.com/imeshudayanga' },
  ],

  // Newest first. Works for school, university, courses and certificates.
  education: [
    { period: '2026 - Present', title: 'BSc in Information Technology', place: 'University of Galenbindunuwewa', text: 'Studying software development, databases and networking.' },
    { period: '2025', title: 'Bot Development Course', place: 'Online', text: 'Hands-on course covering the Telegram and Discord APIs.' },
    { period: '2024', title: 'G.C.E. Advanced Level - Physical Science', place: 'Sri Lanka', text: 'Completed with a focus on science subjects.' },
  ],

  // level is 0 to 100.
  skills: [
    {
      group: 'Languages',
      items: [
        { name: 'JavaScript', level: 70 },
        { name: 'Python', level: 85 },
        { name: 'HTML & CSS', level: 80 },
      ],
    },
    {
      group: 'Tools & Platforms',
      items: [
        { name: 'Node.js', level: 70 },
        { name: 'Git & GitHub', level: 75 },
        { name: 'Telegram / Discord APIs', level: 80 },
      ],
    },
  ],
};
