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
      ['reports', 0, 1, 50, 30, 'M28 14 V24 Q28 30 34 30 H66 Q72 30 72 24 V14'],
      ['save', 1, 2, 84, 50, 'M84 14 V86'],
      ['viewer', 2, 3, 50, 86],
      ['recall', 2, 0, 50, 44, 'M80 86 V50 Q80 44 74 44 H28 Q22 44 22 38 V14'],
      ['handoff', 3, 2, 50, 70, 'M28 86 V76 Q28 70 34 70 H66 Q72 70 72 76 V86'],
      ['handoff-retrieval', 2, 0, 50, 57, 'M76 86 V63 Q76 57 70 57 H22 Q16 57 16 51 V14'],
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
    'Check reviews',
    [
      ['check-review', 0, 1, 50, 36, 'M28 14 V30 Q28 36 34 36 H66 Q72 36 72 30 V14'],
      ['check-verdict', 1, 0, 50, 68, 'M79 14 V62 Q79 68 73 68 H27 Q21 68 21 62 V14'],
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
  'check-review': '→',
  'check-verdict': '←',
  office: '→',
  'office-results': '←',
  capture: '→',
  reports: '→',
  save: '↓',
  viewer: '←',
  recall: '←',
  handoff: '→',
  'handoff-retrieval': '←',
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
