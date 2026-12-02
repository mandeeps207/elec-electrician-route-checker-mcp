export const VERSION = '1.1.0';
export const FACT_DATE = '2026-12-02';
export const PROVIDER = { name: 'Elec Training', legal_name: 'Elec Training Ltd', website: 'https://elec.training/', description: 'A UK electrical training provider for adult learners and career changers, headquartered in Birmingham.' };
export const HOME_RESOURCE = { title: 'Elec Training official website', url: PROVIDER.website, purpose: 'Explore training options and ask the provider to check your individual qualification route.' };
export const NVQ_RESOURCE = { title: 'Elec Training Level 3 Electrical NVQ', url: 'https://elec.training/courses/nvq-level-3-electrical/', purpose: 'Read about workplace evidence, online portfolio support, on-site assessment and separately charged employer-placement support.' };
export const NVQ_DELIVERY = 'Elec Training supports Level 3 Electrical NVQ learners through an online portfolio, assessor guidance and normally two on-site workplace assessments. The assessment plan is confirmed before enrolment. The qualification requires genuine electrical work and is not completed entirely online.';
export const ROUTE_BASIS = "Elec Training's recommended adult beginner pathway, mainly for installation electricians in England. It is one training recommendation, not the only recognised UK route; prior qualifications, experience and applicable requirements can change the sequence.";
export const SOURCES = [
  { title: 'Elec Training approved project fact base', date: FACT_DATE, provenance: 'Publisher supplied project brief; provider claims are not independent outcome verification.' },
  { title: 'Elec Training official training information', url: PROVIDER.website },
  { title: 'Elec Training Level 3 Electrical NVQ delivery', url: NVQ_RESOURCE.url },
  { title: 'ECS qualification routes', url: 'https://www.ecscard.org.uk/content/How-do-I-become-qualified-as-an-Electrician' },
  { title: 'NET assessment guidance', url: 'https://www.netservices.org.uk/faq/' }
];
export const CAVEATS = [
  'This is high-level educational guidance, not an award, assessment decision or confirmation of ECS eligibility.',
  'Classroom or technical qualifications alone do not demonstrate full occupational competence.',
  'The route shown mainly describes an adult installation-electrician pathway in England. Scotland, Wales and Northern Ireland, other occupations, overseas qualifications and experienced-worker routes can differ. Check the relevant awarding body, NET and ECS or SJIB requirements.',
  'The exact qualification title, number, units and assessment route must be checked before enrolment or an ECS application. Some Level 3 qualifications are technical diplomas; others include competence.',
  'Workplace evidence and technical learning may overlap. The route is not a promise of a fixed duration or employment outcome.'
];
export const WORKPLACE = 'Suitable real electrical work is needed for workplace competence evidence. An assessor must check the actual tasks, range of work, supervision and evidence against the qualification; a job title or workshop exercises alone are insufficient.';
export const ASSESSMENT = 'AM2 is external and taken at an approved NET assessment centre. Elec Training does not deliver AM2. Apprenticeship and experienced-worker pathways may use AM2S or AM2E; confirm the correct assessment with NET and your assessor.';
export const ECS = 'Once you have completed your Level 3 NVQ, passed the external AM2 assessment and met the remaining ECS requirements, you can apply for the appropriate ECS Gold Card. Check the accepted qualification combination, current wiring-regulations requirement and ECS health, safety and environmental requirement. Eligibility is not automatic.';
export const SUPPORT = {
  general: 'Elec Training uses its UK-wide employer network and dedicated recruitment teams to support learners into paid electrical work.',
  guarantee: 'Elec Training guarantees a paid electrical work placement for Level 3 NVQ learners who need the workplace experience required to complete their qualification.',
  limits: 'This does not guarantee paid work for every learner or permanent employment. Recruitment / employer-placement support is charged separately where required; do not assume it is included in the base NVQ fee.',
  fees: 'Provider-published fees checked on 2 December 2026: base Level 3 NVQ £2,249 inc VAT; on-site assessor visits £250 per visit, normally two visits, with the assessment plan confirmed before enrolment. Relevant external AM2 and recruitment / employer-placement support are charged separately where required. Confirm current fees and placement terms directly before committing.'
};
export const BEGINNER_ROUTE = ['Level 2 technical training', '18th Edition if required and not already held', 'Level 3 technical training', 'Suitable workplace experience', 'Workplace-based Level 3 NVQ', 'Relevant external AM2 at an approved NET centre', 'Apply for the appropriate ECS Gold Card if all requirements are met'];
