import { BookOpen, Building2, CalendarDays, ClipboardCheck, FileText, Fingerprint, HardHat, HeartHandshake, HeartPulse, House, IdCard, Landmark, Leaf, MessageSquare, Receipt, ScrollText, ShieldAlert, Siren, Store, Tractor } from 'lucide-react'

// Shown in the Services menu and on the Services page.
// The id is used in links such as /services#health, so keep it unique on the page.
// Use "to" when the topic has its own page here, or "url" and "source" for an official website.
export const serviceGroups = [
  {
    title: 'Resident services',
    items: [
      { id: 'certificates', icon: IdCard, label: 'Certificates & IDs', text: 'Birth, marriage and death certificates.', more: 'Ask the civil registrar of the city or town where the event was registered, or order a PSA copy online.', url: 'https://psahelpline.ph', source: 'PSAHelpline' },
      { id: 'social-welfare', icon: HeartHandshake, label: 'Social welfare', text: 'Help for families and people in crisis.', more: 'Start at the social welfare office of your city or town. National programs are run by the DSWD.', url: 'https://www.dswd.gov.ph', source: 'DSWD' },
      { id: 'health', icon: HeartPulse, label: 'Health services', text: 'Health centers and PhilHealth.', more: 'Your city or town health office can point you to the nearest health center. PhilHealth handles health insurance.', url: 'https://www.philhealth.gov.ph', source: 'PhilHealth' },
      { id: 'education', icon: BookOpen, label: 'Education & scholarships', text: 'Skills training and college support.', more: 'TESDA lists training courses. For college scholarships, ask your school or the Commission on Higher Education.', url: 'https://www.tesda.gov.ph', source: 'TESDA' },
      { id: 'barangay', icon: House, label: 'Barangay services', text: 'Clearances and certificates of residency.', more: 'Go to the barangay hall where you live and bring a valid ID.' },
    ],
  },
  {
    title: 'Business & payments',
    items: [
      { id: 'business', icon: Store, label: 'Business & trade', text: 'Register a business name.', more: 'Sole proprietors register their business name with the DTI. Corporations and partnerships register with the SEC.', url: 'https://bnrs.dti.gov.ph', source: 'DTI business name registration' },
      { id: 'taxes', icon: Receipt, label: 'Taxes & payments', text: 'National and local taxes.', more: 'National taxes go to the BIR. Local taxes and fees are paid to the treasurer of your city or town.', url: 'https://www.bir.gov.ph', source: 'BIR' },
      { id: 'property', icon: Landmark, label: 'Real property services', text: 'Land titles, assessment and property tax.', more: 'The assessor values the property and the treasurer collects the tax. Land titles are kept by the Registry of Deeds.', url: 'https://lra.gov.ph', source: 'Land Registration Authority' },
      { id: 'permits', icon: ClipboardCheck, label: 'Permits & licensing', text: 'Business permits and driver’s licenses.', more: 'Get a business permit, also called a mayor’s permit, at your city or town hall. Driver’s licenses are handled by the LTO.', url: 'https://ltoportal.ph', source: 'LTO Portal' },
      { id: 'construction', icon: HardHat, label: 'Building & construction', text: 'Building and occupancy permits.', more: 'Apply at the Office of the Building Official of your city or town before you start to build.' },
    ],
  },
  {
    title: 'Community & public safety',
    items: [
      { id: 'hotlines', icon: Siren, label: 'Emergency hotlines', text: 'Numbers to call in an emergency.', to: '/bohol/hotlines' },
      { id: 'disaster', icon: ShieldAlert, label: 'Disaster preparedness', text: 'Storm, flood and weather warnings.', more: 'Follow PAGASA for storms and heavy rain, and your local disaster office for evacuation advice.', url: 'https://www.pagasa.dost.gov.ph', source: 'PAGASA' },
      { id: 'environment', icon: Leaf, label: 'Environment & sanitation', text: 'Garbage, pollution and protected areas.', more: 'Ask your barangay or town about garbage collection. Report pollution to the Environmental Management Bureau.', url: 'https://emb.gov.ph', source: 'EMB' },
      { id: 'agriculture', icon: Tractor, label: 'Agriculture & fisheries', text: 'Support for farmers and fisherfolk.', more: 'Start at the agriculture office of your city or town. National fisheries programs are run by BFAR.', url: 'https://www.bfar.da.gov.ph', source: 'BFAR' },
      { id: 'municipalities', icon: Building2, label: 'Find your town', text: 'Every city and town in Bohol.', to: '/bohol/municipalities' },
    ],
  },
  {
    title: 'Online services & assistance',
    items: [
      { id: 'egov', icon: FileText, label: 'eGovPH', text: 'National government services online.', more: 'The national government’s website and app for online services.', url: 'https://e.gov.ph', source: 'eGovPH' },
      { id: 'appointments', icon: CalendarDays, label: 'Passport appointments', text: 'Book a visit to the DFA.', more: 'Book a passport appointment on the DFA’s own website.', url: 'https://www.passport.gov.ph', source: 'DFA passport appointments' },
      { id: 'national-id', icon: Fingerprint, label: 'National ID', text: 'Registration for adults and children.', more: 'Find out how to register and get your National ID.', url: 'https://philsys.gov.ph', source: 'PhilSys' },
      { id: 'complaints', icon: MessageSquare, label: 'Feedback & complaints', text: 'Report slow or poor service.', more: 'Call 8888, the national citizens’ complaint hotline, or use its website.', url: 'https://8888.gov.ph', source: '8888' },
      { id: 'citizens-charter', icon: ScrollText, label: 'Citizen’s Charter', text: 'Steps, fees and waiting times.', more: 'Every government office must publish what it needs from you, what it charges and how long it takes.', url: 'https://bohol.gov.ph/about/citizens-charter/', source: 'Province of Bohol Citizen’s Charter' },
    ],
  },
]
