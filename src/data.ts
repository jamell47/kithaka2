export const candidate = {
  name: 'Gabriel Njuki Kithaka',
  position: 'MCA - Kamenu Ward',
  photo: require('../assets/images/candidate1.jpg'),
  bio:
    'Gabriel Njuki Kithaka is a dedicated leader committed to transforming Kamenu Ward through transparent governance, community-driven development, and sustainable growth. With over a decade of community service, he has been a vocal advocate for youth empowerment, improved infrastructure, and quality healthcare.',
  education: [
    'Bachelor of Arts in Political Science - University of Nairobi',
    'Diploma in Community Development - Kenya Institute of Management',
  ],
  leadership: [
    'Chairman, Kamenu Ward Development Committee (2018 - Present)',
    'Secretary, Machakos County Youth Alliance (2015 - 2018)',
  ],
  achievements: [
    'Constructed 3 new health centers in the ward',
    'Planted over 5,000 trees through the Green Kamenu Initiative',
    'Empowered 200 youth through the Ward Bursary Fund',
    'Connected 15 villages to clean water supply',
    'Rehabilitated 12 km of access roads',
  ],
  vision:
    'To transform Kamenu Ward into a model of sustainable development, where every citizen has access to quality services, economic opportunities, and a voice in governance.',
  mission:
    'To deliver accountable, inclusive, and result-oriented leadership that puts the needs of the people first.',
  social: {
    call: '+254 712 345 678',
    email: 'info@gabrielkithaka.co.ke',
    location: 'Kamenu Ward, Machakos County, Kenya',
  },
};

export const projects = [
  {
    id: '1',
    name: 'Kamenu Market Renovation',
    image: require('../assets/images/project1.jpg'),
    status: 'In Progress',
    budget: 'KES 12,500,000',
    completion: 65,
    contractor: 'BuildRight Contractors Ltd',
    description:
      'Comprehensive renovation of Kamenu open-air market including new stalls, drainage, and parking area.',
    timeline: 'Jan 2025 - Dec 2025',
    gallery: [
      require('../assets/images/gallery1.jpg'),
      require('../assets/images/gallery2.jpg'),
      require('../assets/images/gallery3.jpg'),
    ],
  },
  {
    id: '2',
    name: 'Kamenu Health Center',
    image: require('../assets/images/project2.jpg'),
    status: 'Completed',
    budget: 'KES 8,200,000',
    completion: 100,
    contractor: 'MediBuild Constructors',
    description:
      'Construction of a modern health center with maternity wing, laboratory, and outpatient department.',
    timeline: 'Mar 2024 - Nov 2024',
    gallery: [
      require('../assets/images/gallery4.jpg'),
      require('../assets/images/gallery5.jpg'),
    ],
  },
  {
    id: '3',
    name: 'Youth Innovation Hub',
    image: require('../assets/images/project3.jpg'),
    status: 'Planned',
    budget: 'KES 5,000,000',
    completion: 0,
    contractor: 'TBD',
    description:
      'A digital skills and innovation center for youth in Kamenu Ward.',
    timeline: 'Pending Approval',
    gallery: [],
  },
];

export const services = [
  { id: '1', title: 'Water', icon: 'water', description: 'Clean water access and borehole projects.', requirements: 'Application form, land ownership documents.', hours: 'Mon - Fri, 8:00 AM - 5:00 PM', officer: 'Eng. John Mwangi' },
  { id: '2', title: 'Roads', icon: 'road', description: 'Road maintenance and construction.', requirements: 'Community request letter, local admin endorsement.', hours: 'Mon - Fri, 8:00 AM - 5:00 PM', officer: 'Eng. Mary Wanjiku' },
  { id: '3', title: 'Education', icon: 'school', description: 'Bursaries, school infrastructure, and ECDE support.', requirements: 'Student ID, fee statement, parent/guardian ID.', hours: 'Mon - Fri, 8:00 AM - 4:00 PM', officer: 'Madam Grace Nduku' },
  { id: '4', title: 'Health', icon: 'medical', description: 'Health outreach, ambulances, and facility upgrades.', requirements: 'National ID, referral letter (if applicable).', hours: 'Mon - Fri, 8:00 AM - 5:00 PM', officer: 'Dr. Peter Mutua' },
  { id: '5', title: 'Agriculture', icon: 'leaf', description: 'Farming inputs, training, and market access.', requirements: 'Farmer registration, group membership proof.', hours: 'Tue - Thu, 9:00 AM - 3:00 PM', officer: 'Mr. Joseph Kilonzo' },
  { id: '6', title: 'Youth Affairs', icon: 'people', description: 'Bursaries, empowerment programs, and talent development.', requirements: 'Youth ID, recommendation letter.', hours: 'Mon - Fri, 9:00 AM - 4:00 PM', officer: 'Ms. Faith Ndunge' },
  { id: '7', title: 'Business', icon: 'briefcase', description: 'Licensing, permits, and SME support.', requirements: 'Business registration certificate, KRA PIN.', hours: 'Mon - Fri, 8:00 AM - 5:00 PM', officer: 'Mr. David Mutisya' },
  { id: '8', title: 'Security', icon: 'shield', description: 'Community policing, Nyumba Kumi coordination, and safety.', requirements: 'Incident report, witness statements.', hours: 'Mon - Fri, 8:00 AM - 5:00 PM', officer: 'Chief Inspector Anne Mwende' },
];

export const events = [
  { id: '1', title: 'Ward Meeting', date: '2026-08-15', time: '10:00 AM', location: 'Kamenu Chief\'s Camp', description: 'Monthly ward assembly to discuss development progress.' },
  { id: '2', title: 'Road Inspection', date: '2026-08-20', time: '9:00 AM', location: 'Kangundo-Kathiani Road', description: 'Inspection of ongoing road works.' },
  { id: '3', title: 'Tree Planting', date: '2026-09-05', time: '8:00 AM', location: 'Kamenu Primary School', description: 'Green Kamenu Initiative: 1,000 trees.' },
  { id: '4', title: 'Health Camp', date: '2026-09-12', time: '10:00 AM', location: 'Kamenu Health Center', description: 'Free medical checkups and vaccinations.' },
];

export const news = [
  { id: '1', title: 'New Borehole Commissioned', description: 'A new borehole has been commissioned at Kitengela village.', date: '2026-08-01', category: 'Water' },
  { id: '2', title: 'Youth Bursary Application Open', description: 'Applications for the Q3 bursary are now open.', date: '2026-07-28', category: 'Education' },
  { id: '3', title: 'Market Renovation 65% Complete', description: 'The Kamenu Market renovation project has reached 65% completion.', date: '2026-07-20', category: 'Projects' },
];

export const announcements = [
  { id: '1', title: 'Ward Budget Public Participation', description: 'All residents are invited to attend the budget public participation meeting.', date: '2026-08-10', category: 'Governance' },
  { id: '2', title: 'Road Closure Notice', description: 'Kangundo-Kathiani road will be closed for maintenance on Aug 18-20.', date: '2026-08-05', category: 'Infrastructure' },
  { id: '3', title: 'Free Health Camp', description: 'Free medical camp at Kamenu Health Center on September 12.', date: '2026-08-02', category: 'Health' },
];

export const emergencyContacts = [
  { id: '1', title: 'Police', number: '999', icon: 'shield', address: 'Machakos Police HQ, 2 km from ward office' },
  { id: '2', title: 'Fire Brigade', number: '991', icon: 'flame', address: 'Machakos Fire Station' },
  { id: '3', title: 'Hospital', number: '0720 111 222', icon: 'medical', address: 'Machakos Level 5 Hospital' },
  { id: '4', title: 'County Office', number: '+254 44 200 1234', icon: 'business', address: 'Machakos County Government Offices' },
];

export const gallery = [
  require('../assets/images/gallery1.jpg'),
  require('../assets/images/gallery2.jpg'),
  require('../assets/images/gallery3.jpg'),
  require('../assets/images/gallery4.jpg'),
  require('../assets/images/gallery5.jpg'),
  require('../assets/images/gallery6.jpg'),
];
