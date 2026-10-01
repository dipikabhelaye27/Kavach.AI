// Role definitions, theme colors, and demo persona profiles for KAVACH AI
// Order specified:
// 1. Farmer, Small Business, Startup
// 2. Researcher & Student
// 3. Food Manufacturer
// 4. Packaging Technologist

export const ROLES = {
  farmer_smallbiz: {
    id: 'farmer_smallbiz',
    title: 'Farmer, Small Business & Startup',
    subtitle: 'Grower & Local Producer',
    badge: 'Simple & Practical',
    focusDesc: 'Prioritizes simple product setup, practical packaging recommendations, cost-conscious alternatives, and easy explanations.'
  },
  researcher: {
    id: 'researcher',
    title: 'Researcher & Student',
    subtitle: 'Food Science & Academia',
    badge: 'Kinetics & Data',
    focusDesc: 'Emphasis on mechanistic models, respiration kinetics, polymer comparative tables, and degradation chemistry.'
  },
  food_manufacturer: {
    id: 'food_manufacturer',
    title: 'Food Manufacturer',
    subtitle: 'Production & Brand Lead',
    badge: 'Enterprise & Scale',
    focusDesc: 'Focus on shelf-life extension, scale costs, packaging line throughput, compliance, and reports.'
  },
  packaging_pro: {
    id: 'packaging_pro',
    title: 'Packaging Technologist',
    subtitle: 'R&D / Materials Engineer',
    badge: 'Barrier & Polymers',
    focusDesc: 'Deep dive into material/structure analysis, OTR/WVTR/permeability, What-If simulation, and ASTM standards.'
  }
};

export const ROLE_COLORS = {
  farmer_smallbiz:   '#D97706',
  researcher:        '#7C3AED',
  food_manufacturer: '#059669',
  packaging_pro:     '#0D9488',
};

export const DEMO_USERS = {
  farmer_smallbiz: {
    id: 'usr_frm_04',
    name: 'Rameshwar Patil',
    email: 'rameshwar@sahyadrifarmers.org',
    role: 'farmer_smallbiz',
    orgName: 'Sahyadri Agri-Produce FPO',
    subRole: 'FPO Secretary & Quality Lead',
    location: 'Nashik, Maharashtra',
    fssaiLicense: 'FPO-MH-NSK-2022',
    avatarInitials: 'RP',
    themeColor: '#D97706',
    memberSince: '2026'
  },
  researcher: {
    id: 'usr_res_03',
    name: 'Prof. Sudhir K. Sen',
    email: 'sudhir.sen@cftri.res.in',
    role: 'researcher',
    orgName: 'CFTRI / Dept. Food Engineering',
    subRole: 'Principal Investigator - Shelf-Life Kinetics',
    location: 'Mysuru, Karnataka',
    fssaiLicense: 'CFTRI-RES-4019',
    avatarInitials: 'SS',
    themeColor: '#7C3AED',
    memberSince: '2023'
  },
  food_manufacturer: {
    id: 'usr_mfg_01',
    name: 'Vikramaditya Roy',
    email: 'v.roy@heritagefoods.in',
    role: 'food_manufacturer',
    orgName: 'Heritage Agri-Foods Ltd.',
    subRole: 'Head of Packaging & Quality Ops',
    location: 'Pune, Maharashtra',
    fssaiLicense: 'FSSAI-10019022003891',
    avatarInitials: 'VR',
    themeColor: '#059669',
    memberSince: '2025'
  },
  packaging_pro: {
    id: 'usr_pkg_02',
    name: 'Dr. Ananya Iyer',
    email: 'ananya.iyer@polypack.res.in',
    role: 'packaging_pro',
    orgName: 'PolyPack Advanced Materials R&D',
    subRole: 'Senior Barrier Polymers Technologist',
    location: 'Bengaluru, Karnataka',
    fssaiLicense: 'NABL-LAB-8821',
    avatarInitials: 'AI',
    themeColor: '#0D9488',
    memberSince: '2024'
  }
};
