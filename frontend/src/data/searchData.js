
import articles from './articles';

// Community posts currently used by the Explore page.
// Later, these will come from the backend.
const posts = [
  {
    id: 101,
    author: 'Grace Wanjiku',
    role: 'Senior Correspondent',
    category: 'Press Freedom',
    title: 'Why press freedom matters more than ever',
    content:
      'Independent journalism remains one of the strongest pillars of accountability. Journalists have a responsibility to keep asking questions and giving communities a voice.',
  },
  {
    id: 102,
    author: 'David Mwangi',
    role: 'Digital Journalist',
    category: 'Technology',
    title: 'How artificial intelligence is changing newsrooms',
    content:
      'AI is creating new opportunities for research, fact-checking and storytelling while raising questions about accuracy and public trust.',
  },
  {
    id: 103,
    author: 'Faith Njeri',
    role: 'Political Correspondent',
    category: 'Politics',
    title: 'The importance of local voices in national conversations',
    content:
      'Local reporting helps connect national decisions to the people they affect.',
  },
  {
    id: 104,
    author: 'Brian Otieno',
    role: 'Media Researcher',
    category: 'Media',
    title: 'Building trust between journalists and their audiences',
    content:
      'Transparency, responsible reporting and meaningful engagement build stronger relationships between media organisations and communities.',
  },
  {
    id: 105,
    author: 'Mary Atieno',
    role: 'Community Correspondent',
    category: 'Community',
    title: 'Why community reporting deserves more attention',
    content:
      'Community journalism brings visibility to local challenges, achievements and the people making a difference.',
  },
];

// Media currently used by the Media page.
const media = [
  {
    id: 1,
    title: 'Journalism and the Future of Media',
    description:
      'Journalists and media professionals discuss the changing media landscape.',
    category: 'Events',
    type: 'Photo',
  },
  {
    id: 2,
    title: 'Building Stronger Newsrooms',
    description:
      'A collaborative training session focused on professional development.',
    category: 'Training',
    type: 'Photo',
  },
  {
    id: 3,
    title: 'Behind the Camera',
    description:
      'A look at the people and equipment that bring important stories to audiences.',
    category: 'Behind the Scenes',
    type: 'Video',
  },
  {
    id: 4,
    title: 'The Power of Press Freedom',
    description:
      'Highlighting independent journalism and the protection of media workers.',
    category: 'Press Freedom',
    type: 'Photo',
  },
  {
    id: 5,
    title: 'Inside a Media Workshop',
    description:
      'Journalists sharing knowledge, practical skills and experiences.',
    category: 'Training',
    type: 'Video',
  },
  {
    id: 6,
    title: 'Reporting From the Field',
    description:
      'Capturing field reporting and community storytelling.',
    category: 'Behind the Scenes',
    type: 'Photo',
  },
];

export const searchArticles = articles;
export const searchPosts = posts;
export const searchMedia = media;
