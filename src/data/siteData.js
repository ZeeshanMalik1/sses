const events = [
  {
    id: 1,
    title: 'Intro to AI Workshop',
    date: '2025-11-10',
    location: 'Auditorium A',
    description: 'Hands-on workshop covering basics of machine learning and model building.',
    image: '/images/1.jpg'
  },
  {
    id: 2,
    title: 'Hackathon Weekend',
    date: '2025-12-05',
    location: 'Lab 3',
    description: '48-hour team hackathon focused on building practical projects.',
    image: '/images/2.jpg'
  },
  {
    id: 3,
    title: 'Guest Talk: Cloud Native',
    date: '2026-01-20',
    location: 'Lecture Hall B',
    description: 'Industry expert talk on cloud-native architectures and best practices.',
    image: '/images/3.jpg'
  }
];
// 📸 Photo Gallery (same as before)
 const gallery = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  image: `/images/${i + 1}.jpg`,
  caption: `Gallery image ${i + 1}`,
}));

// 🎥 Video Gallery (new section)
export const videos = [
  {
    id: 1,
    video: '/videos/video1.mp4',
    caption: 'Tech Expo Highlights',
  },
  {
    id: 2,
    video: '/videos/video2.mp4',
    caption: 'Workshop Recap',
  },
  {
    id: 3,
    video: '/videos/video3.mp4',
    caption: 'Panel Discussion Snippets',
  },
  
];

const team = [
  {
    id: 1,
    name: 'Ali Khan',
    role: 'President',
    photo: '/images/member1.jpg',
    bio: 'Leading SESS with a focus on collaboration and student projects.'
  },
  {
    id: 2,
    name: 'Zahid Malik',
    role: 'VP - Events',
    photo: '/images/member2.jpg',
    bio: 'Organizes workshops, seminars and community events.'
  },
  {
    id: 3,
    name: 'Omar Farooq',
    role: 'Tech Lead',
    photo: '/images/member3.jpg',
    bio: 'Maintains club tech infrastructure and mentors project teams.'
  }
];

const contact = {
  email: 'info@sess.example.edu',
  phone: '+1 (555) 123-4567',
  address: '123 University Ave, City, Country',
  socials: {
    instagram: 'https://instagram.com/example',
    twitter: 'https://twitter.com/example'
  }
};

export { events, gallery, team, contact };
