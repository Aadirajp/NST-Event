export type EventTrackCategory =
  | 'ALL'
  | 'HACKATHON'
  | 'WORKSHOP'
  | 'SPRINT'
  | 'ROBOTICS'
  | 'CLOUD'
  | 'DESIGN'
  | 'OPENSOURCE'
  | 'FEST';

export interface CampusEventItem {
  id: string;
  slug: string;
  title: string;
  club: string;
  category: Exclude<EventTrackCategory, 'ALL'>;
  format: 'SOLO' | 'TEAM';
  teamSize?: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  geofence: string;
  tagline: string;
  description: string;
  xpReward: number;
  seatsTaken: number;
  seatsTotal: number;
  status: 'OPEN' | 'FILLING FAST' | 'LIVE NOW' | 'WAITLIST';
}

export interface CampusClubItem {
  id: string;
  name: string;
  shortCode: string;
  category: string;
  tagline: string;
  members: number;
  eventsHosted: number;
  accent: string;
  kind: string;
  leadRole: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  handle: string;
  club: string;
  events: number;
  xp: number;
  badge: string;
}

export interface ClubLeaderboardEntry {
  rank: number;
  name: string;
  code: string;
  members: number;
  attendanceRate: string;
  xp: number;
}

export const CAMPUS_EVENTS: CampusEventItem[] = [
  {
    id: 'hacknst-2026',
    slug: 'hacknst-2026',
    title: 'HackNST 36H',
    club: 'NST SDC',
    category: 'HACKATHON',
    format: 'TEAM',
    teamSize: '2–4 Builders',
    dateLabel: '14–15 JAN',
    timeLabel: '09:00 AM IST',
    venue: 'Auditorium A · Block 1',
    geofence: '120m radius · Verified',
    tagline: 'Thirty-six hours. Real systems. Ship before dawn.',
    description:
      'Flagship campus hackathon where NST student squads build autonomous AI workflows, developer tools, and full-stack campus utilities reviewed by industry engineers.',
    xpReward: 450,
    seatsTaken: 214,
    seatsTotal: 250,
    status: 'FILLING FAST',
  },
  {
    id: 'rag-systems-lab',
    slug: 'rag-systems-lab',
    title: 'RAG & Agent Lab',
    club: 'AI / ML Guild',
    category: 'WORKSHOP',
    format: 'SOLO',
    dateLabel: '18 JAN',
    timeLabel: '04:30 PM IST',
    venue: 'AI Lab 3 · Floor 2',
    geofence: '60m radius · Verified',
    tagline: 'Move past toy prompts. Measure retrieval, latency & evals.',
    description:
      'Hands-on engineering workshop covering hybrid vector search, tool-calling guards, structured outputs, and live evaluation harnesses.',
    xpReward: 180,
    seatsTaken: 78,
    seatsTotal: 100,
    status: 'OPEN',
  },
  {
    id: 'cp-midnight-sprint',
    slug: 'cp-midnight-sprint',
    title: 'CodeSprint #14',
    club: 'CP Collective',
    category: 'SPRINT',
    format: 'SOLO',
    dateLabel: '21 JAN',
    timeLabel: '08:00 PM IST',
    venue: 'Coding Arena · Lab 1',
    geofence: '80m radius · Verified',
    tagline: 'Six algorithmic rounds. One ticking clock.',
    description:
      'Timed campus contest featuring dynamic programming, graph theory, and segment trees with live leaderboard scoring and post-contest editorial walkthroughs.',
    xpReward: 220,
    seatsTaken: 142,
    seatsTotal: 150,
    status: 'FILLING FAST',
  },
  {
    id: 'bot-arena-build',
    slug: 'bot-arena-build',
    title: 'BotLab Showcase',
    club: 'Robotics & IoT',
    category: 'ROBOTICS',
    format: 'TEAM',
    teamSize: '2–5 Makers',
    dateLabel: '25 JAN',
    timeLabel: '02:00 PM IST',
    venue: 'Maker Court · Ground',
    geofence: '100m radius · Verified',
    tagline: 'Sensors, firmware, and autonomous line runners.',
    description:
      'Hardware sprint and campus demo day showcasing ESP32 mesh networks, drone telemetry rigs, and custom PCB prototypes built by student squads.',
    xpReward: 300,
    seatsTaken: 64,
    seatsTotal: 80,
    status: 'OPEN',
  },
  {
    id: 'k8s-observability',
    slug: 'k8s-observability',
    title: 'Zero-Downtime Jam',
    club: 'Cloud & Systems',
    category: 'CLOUD',
    format: 'SOLO',
    dateLabel: '29 JAN',
    timeLabel: '05:00 PM IST',
    venue: 'Systems Lab 2',
    geofence: '60m radius · Verified',
    tagline: 'Containers, traces, and rolling deploys on real clusters.',
    description:
      'Deploy a multi-service stack behind Traefik ingress with Prometheus metrics, structured logging, and automated health checks.',
    xpReward: 200,
    seatsTaken: 55,
    seatsTotal: 90,
    status: 'OPEN',
  },
  {
    id: 'design-systems-clinic',
    slug: 'design-systems-clinic',
    title: 'UI Craft Clinic',
    club: 'Design Studio',
    category: 'DESIGN',
    format: 'SOLO',
    dateLabel: '02 FEB',
    timeLabel: '03:30 PM IST',
    venue: 'Studio Pod · Block 2',
    geofence: '50m radius · Verified',
    tagline: 'Typography, tokens, motion, and accessible contrast.',
    description:
      'Live critique and component-building session translating sharp editorial layouts into responsive CSS and accessible React primitives.',
    xpReward: 160,
    seatsTaken: 48,
    seatsTotal: 60,
    status: 'OPEN',
  },
  {
    id: 'oss-night-pune',
    slug: 'oss-night-pune',
    title: 'Open Source Night',
    club: 'OSS Collective',
    category: 'OPENSOURCE',
    format: 'SOLO',
    dateLabel: '07 FEB',
    timeLabel: '06:30 PM IST',
    venue: 'Amphitheatre Courtyard',
    geofence: '110m radius · Verified',
    tagline: 'First PR to production release in one evening.',
    description:
      'Mentor-guided contributor sprint across campus repos and upstream open-source libraries with live code reviews and maintainer Q&A.',
    xpReward: 240,
    seatsTaken: 96,
    seatsTotal: 120,
    status: 'LIVE NOW',
  },
  {
    id: 'neutron-kickoff',
    slug: 'neutron-kickoff',
    title: 'Neutron Prep Summit',
    club: 'Campus Council',
    category: 'FEST',
    format: 'TEAM',
    teamSize: 'Open Squads',
    dateLabel: '14 FEB',
    timeLabel: '10:00 AM IST',
    venue: 'Main Plaza · ADYPU',
    geofence: '150m radius · Verified',
    tagline: 'All clubs, one roadmap for NST’s flagship season.',
    description:
      'Cross-club kickoff aligning technical tracks, speaker stages, logistics, and volunteer crews ahead of the annual Neutron techno-cultural fest.',
    xpReward: 350,
    seatsTaken: 300,
    seatsTotal: 300,
    status: 'WAITLIST',
  },
];

export const CAMPUS_CLUBS: CampusClubItem[] = [
  {
    id: 'nst-sdc',
    name: 'NST SDC',
    shortCode: 'SDC',
    category: 'Software & Infra',
    tagline: 'Student Developer Community building campus platforms, hackathons, and open-source tools.',
    members: 412,
    eventsHosted: 34,
    accent: '#a8e27c',
    kind: 'HACKATHON',
    leadRole: 'CLUB_ADMIN',
  },
  {
    id: 'ai-guild',
    name: 'AI / ML Guild',
    shortCode: 'AIM',
    category: 'Applied AI',
    tagline: 'Weekly paper readings, model fine-tuning sprints, RAG evaluations, and agent engineering.',
    members: 286,
    eventsHosted: 22,
    accent: '#6ad5e7',
    kind: 'AI',
    leadRole: 'CORE_MEMBER',
  },
  {
    id: 'cp-collective',
    name: 'CP Collective',
    shortCode: 'CPC',
    category: 'Algorithms',
    tagline: 'Structured problem sets, ICPC prep cohorts, and high-tempo bi-weekly contests.',
    members: 334,
    eventsHosted: 41,
    accent: '#d9a520',
    kind: 'SPRINT',
    leadRole: 'CLUB_ADMIN',
  },
  {
    id: 'robotics-lab',
    name: 'Robotics & IoT',
    shortCode: 'BOT',
    category: 'Hardware',
    tagline: 'Autonomous rovers, flight controllers, embedded Rust, and hardware hack nights.',
    members: 168,
    eventsHosted: 18,
    accent: '#ff7b6b',
    kind: 'ROBOTICS',
    leadRole: 'CORE_MEMBER',
  },
  {
    id: 'cloud-systems',
    name: 'Cloud & Systems',
    shortCode: 'SYS',
    category: 'DevOps & Linux',
    tagline: 'Kubernetes clusters, eBPF labs, self-hosting, CI/CD pipelines, and SRE drills.',
    members: 192,
    eventsHosted: 15,
    accent: '#6ad5e7',
    kind: 'CLOUD',
    leadRole: 'MEMBER',
  },
  {
    id: 'design-studio',
    name: 'Design Studio',
    shortCode: 'UXD',
    category: 'Product & Craft',
    tagline: 'Editorial systems, typography clinics, motion prototypes, and UI accessibility audits.',
    members: 145,
    eventsHosted: 19,
    accent: '#a8e27c',
    kind: 'DESIGN',
    leadRole: 'MEMBER',
  },
];

export const STUDENT_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: 'Ananya Kulkarni', handle: '@ananya.k', club: 'NST SDC', events: 19, xp: 4120, badge: 'ARCHITECT' },
  { rank: 2, name: 'Rohan Deshmukh', handle: '@rohan.d', club: 'CP Collective', events: 17, xp: 3890, badge: 'GRANDMASTER' },
  { rank: 3, name: 'Meera Joshi', handle: '@meera.j', club: 'AI / ML Guild', events: 16, xp: 3640, badge: 'BUILDER' },
  { rank: 4, name: 'Aditya Patil', handle: '@aditya.p', club: 'NST SDC', events: 15, xp: 3410, badge: 'CORE LEAD' },
  { rank: 5, name: 'Siddharth Rao', handle: '@sid.rao', club: 'Robotics & IoT', events: 14, xp: 3180, badge: 'MAKER' },
  { rank: 6, name: 'Tanvi Nair', handle: '@tanvi.n', club: 'Design Studio', events: 13, xp: 2950, badge: 'CRAFT LEAD' },
];

export const CLUB_LEADERBOARD: ClubLeaderboardEntry[] = [
  { rank: 1, name: 'NST SDC', code: 'SDC', members: 412, attendanceRate: '94%', xp: 18420 },
  { rank: 2, name: 'CP Collective', code: 'CPC', members: 334, attendanceRate: '91%', xp: 16210 },
  { rank: 3, name: 'AI / ML Guild', code: 'AIM', members: 286, attendanceRate: '89%', xp: 14350 },
  { rank: 4, name: 'Cloud & Systems', code: 'SYS', members: 192, attendanceRate: '88%', xp: 10940 },
  { rank: 5, name: 'Robotics & IoT', code: 'BOT', members: 168, attendanceRate: '86%', xp: 9810 },
];

export const PLATFORM_FAQS = [
  {
    q: 'Who can sign in to NST-Events?',
    a: 'Access is restricted to verified institutional Google accounts: @adypu.edu.in for students and @newtonschool.co for faculty and management. OAuth tokens are strictly domain-validated on the backend.',
  },
  {
    q: 'How does dynamic QR attendance prevent proxy check-ins?',
    a: 'Organizers project a cryptographically rotating TOTP QR code that refreshes every 30 seconds. Each scan validates the live HMAC window, enforces a PostGIS campus geofence, and rejects mock-location spoofing.',
  },
  {
    q: 'Can one student hold different roles across multiple clubs?',
    a: 'Yes. NST-Events uses a two-tier role model: a single global role (STUDENT, FACULTY_ADMIN, or PLATFORM_ADMIN) plus per-club scoped roles (FACULTY_MENTOR, CLUB_ADMIN, CORE_MEMBER, or MEMBER).',
  },
  {
    q: 'How do team registrations and waitlists work?',
    a: 'Events can be configured as solo or team-based with min/max squad sizes. Once capacity fills, new registrations automatically join the live waitlist and promote in FIFO order when a seat opens.',
  },
  {
    q: 'What if venue Wi-Fi drops during attendance check-in?',
    a: 'Authorized organizer devices in Operations Mode support encrypted offline attendance caching with automatic audited reconciliation once connectivity returns.',
  },
  {
    q: 'Does the platform track campus-wide participation & leaderboards?',
    a: 'Yes. Every verified check-in awards XP toward individual and club leaderboards, giving transparent visibility across all campus activity, hackathons, and technical sprints.',
  },
];
