
import { University, Applicant } from './types';

export const COLORS = {
  NAVY: '#1A365D',
  CYBER_LIME: '#D9F99D',
  WHITE: '#FFFFFF',
  GRAY_LIGHT: '#F8FAFC',
};

export const MOCK_UNIVERSITIES: University[] = [
  {
    id: '1',
    name: 'Harvard University',
    tier: 'PRESTIGIOUS',
    location: 'Cambridge, MA, USA',
    specialties: ['Law', 'Medicine', 'Economics'],
    description: 'A world-renowned Ivy League institution known for its rigorous standards.',
    minGpa: 3.9,
    weightings: { academic: 0.8, skills: 0.2 }
  },
  {
    id: '2',
    name: 'University of Oxford',
    tier: 'PRESTIGIOUS',
    location: 'Oxford, UK',
    specialties: ['Philosophy', 'STEM'],
    description: 'The oldest university in the English-speaking world.',
    minGpa: 3.85,
    weightings: { academic: 0.75, skills: 0.25 }
  },
  {
    id: '3',
    name: 'MIT',
    tier: 'TECHNICAL',
    location: 'Cambridge, MA, USA',
    specialties: ['Engineering', 'AI', 'Physics'],
    description: 'A global leader in science and technology research.',
    minGpa: 3.9,
    weightings: { academic: 0.85, skills: 0.15 }
  },
  {
    id: '4',
    name: 'Stanford University',
    tier: 'PRESTIGIOUS',
    location: 'Stanford, CA, USA',
    specialties: ['Computer Science', 'Business'],
    description: 'Premier private research university in Silicon Valley.',
    minGpa: 3.88,
    weightings: { academic: 0.7, skills: 0.3 }
  },
  {
    id: '5',
    name: 'University of Toronto',
    tier: 'STATE',
    location: 'Toronto, Canada',
    specialties: ['Life Sciences', 'Humanities'],
    description: 'Canada\'s top research university.',
    minGpa: 3.4,
    weightings: { academic: 0.8, skills: 0.2 }
  },
  {
    id: '6',
    name: 'Georgia Tech',
    tier: 'TECHNICAL',
    location: 'Atlanta, GA, USA',
    specialties: ['Cybersecurity', 'Aerospace'],
    description: 'Top-ranked public research university for technology.',
    minGpa: 3.5,
    weightings: { academic: 0.8, skills: 0.2 }
  },
  {
    id: '7',
    name: 'National University of Singapore (NUS)',
    tier: 'PRESTIGIOUS',
    location: 'Singapore',
    specialties: ['Computing', 'Design'],
    description: 'A leading global university centered in Asia.',
    minGpa: 3.75,
    weightings: { academic: 0.75, skills: 0.25 }
  },
  {
    id: '8',
    name: 'Imperial College London',
    tier: 'TECHNICAL',
    location: 'London, UK',
    specialties: ['Medicine', 'Engineering'],
    description: 'Consistently ranked among the top science universities.',
    minGpa: 3.7,
    weightings: { academic: 0.8, skills: 0.2 }
  },
  {
    id: '9',
    name: 'ETH Zurich',
    tier: 'TECHNICAL',
    location: 'Zurich, Switzerland',
    specialties: ['Mathematics', 'Computer Science'],
    description: 'A world-leading technical university in Europe.',
    minGpa: 3.65,
    weightings: { academic: 0.9, skills: 0.1 }
  },
  {
    id: '10',
    name: 'UC Berkeley',
    tier: 'STATE',
    location: 'Berkeley, CA, USA',
    specialties: ['Public Policy', 'Data Science'],
    description: 'The world\'s premier public university.',
    minGpa: 3.6,
    weightings: { academic: 0.75, skills: 0.25 }
  },
  {
    id: '11',
    name: 'University of Melbourne',
    tier: 'STATE',
    location: 'Melbourne, Australia',
    specialties: ['Education', 'Law'],
    description: 'Australia\'s #1 university, globally recognized for excellence.',
    minGpa: 3.5,
    weightings: { academic: 0.8, skills: 0.2 }
  },
  {
    id: '12',
    name: 'University of Tokyo',
    tier: 'PRESTIGIOUS',
    location: 'Tokyo, Japan',
    specialties: ['Physics', 'Engineering'],
    description: 'Japan\'s leading research university with a rich history.',
    minGpa: 3.8,
    weightings: { academic: 0.85, skills: 0.15 }
  },
  {
    id: '13',
    name: 'Tsinghua University',
    tier: 'TECHNICAL',
    location: 'Beijing, China',
    specialties: ['Computer Science', 'Architecture'],
    description: 'A prestigious research university in China, top in STEM.',
    minGpa: 3.85,
    weightings: { academic: 0.9, skills: 0.1 }
  },
  {
    id: '14',
    name: 'McGill University',
    tier: 'STATE',
    location: 'Montreal, Canada',
    specialties: ['Medicine', 'Music'],
    description: 'One of Canada\'s best-known institutions of higher learning.',
    minGpa: 3.6,
    weightings: { academic: 0.75, skills: 0.25 }
  },
  {
    id: '15',
    name: 'TU Delft',
    tier: 'TECHNICAL',
    location: 'Delft, Netherlands',
    specialties: ['Aerospace', 'Industrial Design'],
    description: 'The largest and oldest Dutch public technical university.',
    minGpa: 3.5,
    weightings: { academic: 0.85, skills: 0.15 }
  },
  {
    id: '16',
    name: 'University of Nairobi',
    tier: 'STATE',
    location: 'Nairobi, Kenya',
    specialties: ['Medicine', 'Law', 'Business', 'Engineering'],
    description: 'The leading and oldest public university in Kenya, renowned for professional training and research.',
    minGpa: 2.7,
    weightings: { academic: 0.8, skills: 0.2 }
  },
  {
    id: '17',
    name: 'Strathmore University',
    tier: 'PRESTIGIOUS',
    location: 'Nairobi, Kenya',
    specialties: ['Computer Science', 'Finance', 'Law', 'Business'],
    description: 'A premium, highly-ranked private university in Kenya specializing in business, IT, and law.',
    minGpa: 3.0,
    weightings: { academic: 0.7, skills: 0.3 }
  },
  {
    id: '18',
    name: 'Jomo Kenyatta University of Agriculture and Technology (JKUAT)',
    tier: 'TECHNICAL',
    location: 'Juja, Kenya',
    specialties: ['Engineering', 'Agriculture', 'Computer Science'],
    description: 'A global trendsetter in technology, architecture, engineering, and innovative research.',
    minGpa: 2.5,
    weightings: { academic: 0.85, skills: 0.15 }
  },
  {
    id: '19',
    name: 'Kenyatta University',
    tier: 'STATE',
    location: 'Nairobi, Kenya',
    specialties: ['Education', 'Performing Arts', 'Medicine', 'Environmental Studies'],
    description: 'A dynamic public university offering comprehensive degree programs with excellent creative art disciplines.',
    minGpa: 2.5,
    weightings: { academic: 0.75, skills: 0.25 }
  },
  {
    id: '20',
    name: 'USIU-Africa',
    tier: 'PRESTIGIOUS',
    location: 'Nairobi, Kenya',
    specialties: ['International Relations', 'Psychology', 'Business Administration'],
    description: 'An elite dual-accredited international university offering global educational standards in East Africa.',
    minGpa: 2.8,
    weightings: { academic: 0.65, skills: 0.35 }
  }
];

export const MOCK_APPLICANTS: Applicant[] = [
  { id: 'a1', name: 'Alex Johnson', gpa: 3.95, skills: ['Python', 'Robotics', 'Basketball'], rankScore: 98 },
  { id: 'a2', name: 'Sarah Chen', gpa: 3.88, skills: ['UI/UX', 'Swimming', 'Debate'], rankScore: 94 },
  { id: 'a3', name: 'Marcus Smith', gpa: 3.75, skills: ['Mathematics', 'Guitar'], rankScore: 89 },
  { id: 'a4', name: 'Lila Patel', gpa: 3.62, skills: ['Journalism', 'Soccer'], rankScore: 85 },
  { id: 'a5', name: 'David Kim', gpa: 3.98, skills: ['Chemistry', 'Chess'], rankScore: 99 },
];
