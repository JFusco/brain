export const corners = [
  [21, 14],
  [79, 14],
  [79, 86],
  [21, 86],
  [50, 50],
];
export const pages = [
  [
    'Daily work',
    [
      ['capture', 0, 1, 50, 14],
      ['reports', 0, 1, 50, 34, 'M28 14 V28 Q28 34 34 34 H66 Q72 34 72 28 V14'],
      ['save', 1, 2, 84, 50, 'M84 14 V86'],
      ['viewer', 2, 3, 50, 86],
      ['recall', 2, 0, 50, 56, 'M72 86 V63 Q72 56 65 56 H35 Q28 56 28 49 V14'],
      ['handoff', 3, 2, 50, 70, 'M28 86 V76 Q28 70 34 70 H66 Q72 70 72 76 V86'],
    ],
  ],
  [
    'Learning',
    [
      ['lessons', 0, 1, 50, 14],
      ['suggest', 1, 2, 79, 50],
      ['proposals', 0, 2, 50, 33, 'M21 14 V27 Q21 33 27 33 H62 Q68 33 68 39 V86'],
      ['approval', 2, 3, 50, 86],
      ['baseline', 3, 4, 28, 63, 'M21 86 V69 Q21 63 27 63 H43 Q50 63 50 56 V50'],
    ],
  ],
  [
    'Office',
    [
      ['office', 0, 1, 50, 14],
      ['office-results', 2, 3, 50, 86],
    ],
  ],
  [
    'Sources',
    [
      ['git', 4, 0, 21, 33, 'M50 50 H27 Q21 50 21 44 V14'],
      ['structure', 4, 1, 79, 33, 'M50 50 H73 Q79 50 79 44 V14'],
      ['rationale', 4, 2, 79, 67, 'M50 50 H73 Q79 50 79 56 V86'],
      ['knowledge', 4, 3, 21, 67, 'M50 50 H27 Q21 50 21 56 V86'],
    ],
  ],
];
export const direction = {
  office: '→',
  'office-results': '←',
  capture: '→',
  reports: '→',
  save: '↓',
  viewer: '←',
  recall: '←',
  handoff: '→',
  lessons: '→',
  suggest: '↓',
  proposals: '→',
  approval: '←',
  baseline: '→',
  git: '↑',
  structure: '↑',
  rationale: '↓',
  knowledge: '↓',
};
