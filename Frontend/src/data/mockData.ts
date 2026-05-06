import { Bucket, UserProfile } from '../types';

export const MOCK_USER: UserProfile = {
  id: 'u1',
  name: 'Alex Rivers',
  avatar: 'https://picsum.photos/seed/alex/200/200',
  bio: 'Explorer of worlds, collector of moments. Living life one bucket list at a time.',
  joinedBuckets: ['b1', 'b2', 'b3'],
};

export const MOCK_BUCKETS: Bucket[] = [
  {
    id: 'b1',
    name: 'Alpine Adventures',
    description: 'Conquering the highest peaks and finding peace in the thin air.',
    accentColor: '#14b8a6', // teal
    members: [
      { id: 'u1', name: 'Alex Rivers', avatar: 'https://picsum.photos/seed/alex/200/200', isAdmin: true },
      { id: 'u2', name: 'Sarah Chen', avatar: 'https://picsum.photos/seed/sarah/200/200', isAdmin: false },
      { id: 'u3', name: 'Marcus Thorne', avatar: 'https://picsum.photos/seed/marcus/200/200', isAdmin: false },
    ],
    tasks: [
      { id: 't1', title: 'Summit Mont Blanc', description: 'The highest peak in the Alps.', deadline: '2026-07-15', createdBy: 'Alex Rivers', isCompleted: true, completionDate: '2025-08-20', relatedTaskIds: ['t2', 't3'] },
      { id: 't2', title: 'Ski the Vallee Blanche', description: 'A legendary 20km off-piste descent.', deadline: '2026-02-10', createdBy: 'Sarah Chen', isCompleted: false, relatedTaskIds: ['t3'] },
      { id: 't3', title: 'Visit the Aiguille du Midi', description: 'Take the cable car to 3,842m.', deadline: '2026-07-20', createdBy: 'Alex Rivers', isCompleted: false },
    ],
  },
  {
    id: 'b2',
    name: 'Culinary Odyssey',
    description: 'Tasting the world, one street stall and Michelin star at a time.',
    accentColor: '#f59e0b', // amber
    members: [
      { id: 'u1', name: 'Alex Rivers', avatar: 'https://picsum.photos/seed/alex/200/200', isAdmin: true },
      { id: 'u4', name: 'Elena Rossi', avatar: 'https://picsum.photos/seed/elena/200/200', isAdmin: false },
    ],
    tasks: [
      { id: 't4', title: 'Eat Sushi in Tsukiji', description: 'Fresh from the source in Tokyo.', deadline: '2026-11-05', createdBy: 'Alex Rivers', isCompleted: false },
      { id: 't5', title: 'Master the perfect Souffle', description: 'A challenge for any home cook.', deadline: '2025-12-25', createdBy: 'Elena Rossi', isCompleted: true, completionDate: '2025-12-24' },
      { id: 't6', title: 'Wine tasting in Bordeaux', description: 'Exploring the vineyards of France.', deadline: '2027-05-10', createdBy: 'Elena Rossi', isCompleted: false },
    ],
  },
  {
    id: 'b3',
    name: 'Digital Zen',
    description: 'Finding balance in a hyper-connected world.',
    accentColor: '#8b5cf6', // violet
    members: [
      { id: 'u1', name: 'Alex Rivers', avatar: 'https://picsum.photos/seed/alex/200/200', isAdmin: true },
      { id: 'u5', name: 'Jordan Lee', avatar: 'https://picsum.photos/seed/jordan/200/200', isAdmin: true },
    ],
    tasks: [
      { id: 't7', title: '1-week Digital Detox', description: 'No screens, no notifications, just presence.', deadline: '2026-01-01', createdBy: 'Jordan Lee', isCompleted: false },
      { id: 't8', title: 'Build a Meditation Habit', description: '20 minutes every morning for 30 days.', deadline: '2025-10-30', createdBy: 'Alex Rivers', isCompleted: true, completionDate: '2025-11-01' },
    ],
  },
];
