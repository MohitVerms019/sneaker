export const PART_LABELS = {
  upper: 'Upper',
  toeBox: 'Toe box',
  sidePanels: 'Side panels',
  logo: 'Swoosh / logo',
  laces: 'Laces',
  tongue: 'Tongue',
  heel: 'Heel',
  midsole: 'Midsole',
  outsole: 'Outsole',
  stitching: 'Stitching',
  eyelets: 'Eyelets',
  collar: 'Collar / lining',
};

export const PART_HINTS = {
  upper: 'Main upper shell',
  toeBox: 'Front toe overlay',
  sidePanels: 'Lateral & medial panels',
  logo: 'Side swoosh & marks',
  laces: 'Lace bands & knot',
  tongue: 'Padded tongue',
  heel: 'Heel counter wrap',
  midsole: 'Cushioning layer',
  outsole: 'Tread & grip',
  stitching: 'Contrast seam thread',
  eyelets: 'Metal lace rings',
  collar: 'Ankle collar & lining',
};

/** Quick-access swatches shown inside the expanded colour picker. */
export const PICKER_PALETTE = [
  '#FFFFFF', '#F4F2EC', '#E8E5DC', '#B9B4A6',
  '#6B7280', '#2B2B2B', '#171717', '#0A0A0B',
  '#D7FF3F', '#C8FF00', '#FF5A1F', '#C8102E',
  '#1D4ED8', '#0E7490', '#15803D', '#7C3AED',
  '#DB2777', '#B97E4B', '#C9A57A', '#6B4F35',
];

export const PRESETS = [
  {
    id: 'studio',
    name: 'Studio White',
    colors: {
      upper: '#F4F2EC', toeBox: '#F4F2EC', sidePanels: '#E7E3D8', logo: '#171717',
      laces: '#FFFFFF', tongue: '#F4F2EC', heel: '#F4F2EC', midsole: '#FFFFFF',
      outsole: '#E4E0D6', stitching: '#D8D3C6', eyelets: '#B9B4A6', collar: '#EDE9DF',
    },
  },
  {
    id: 'midnight',
    name: 'Midnight',
    colors: {
      upper: '#15171A', toeBox: '#1B1E22', sidePanels: '#101214', logo: '#C8FF00',
      laces: '#2A2D33', tongue: '#15171A', heel: '#15171A', midsole: '#23262B',
      outsole: '#0A0A0B', stitching: '#3A3F46', eyelets: '#C8FF00', collar: '#2A2D33',
    },
  },
  {
    id: 'volt',
    name: 'Volt',
    colors: {
      upper: '#D7FF3F', toeBox: '#D7FF3F', sidePanels: '#C4EA2E', logo: '#1A1A1A',
      laces: '#1A1A1A', tongue: '#D7FF3F', heel: '#B8E02B', midsole: '#F4F2EC',
      outsole: '#1A1A1A', stitching: '#8FA31F', eyelets: '#1A1A1A', collar: '#B8E02B',
    },
  },
  {
    id: 'chicago',
    name: 'Chicago',
    colors: {
      upper: '#F4F2EC', toeBox: '#C8102E', sidePanels: '#F4F2EC', logo: '#C8102E',
      laces: '#F4F2EC', tongue: '#F4F2EC', heel: '#C8102E', midsole: '#FFFFFF',
      outsole: '#C8102E', stitching: '#BDB7AA', eyelets: '#171717', collar: '#C8102E',
    },
  },
  {
    id: 'desert',
    name: 'Desert',
    colors: {
      upper: '#C9A57A', toeBox: '#C9A57A', sidePanels: '#B99169', logo: '#6B4F35',
      laces: '#F2E7D5', tongue: '#C9A57A', heel: '#A9825C', midsole: '#F2E7D5',
      outsole: '#6B4F35', stitching: '#8E6B47', eyelets: '#6B4F35', collar: '#A9825C',
    },
  },
];

export const HERO_SWATCHES = [
  {
    id: 'bone',
    label: 'Bone',
    colors: {
      upper: '#F4F2EC', toeBox: '#F4F2EC', sidePanels: '#F4F2EC', logo: '#171717',
      laces: '#FFFFFF', tongue: '#F4F2EC', heel: '#F4F2EC', midsole: '#FFFFFF',
      outsole: '#C9AE8B', stitching: '#E2DED2', eyelets: '#CFC9BB', collar: '#EDE9DF',
    },
  },
  {
    id: 'midnight',
    label: 'Midnight',
    colors: {
      upper: '#15171A', toeBox: '#15171A', sidePanels: '#15171A', logo: '#C8FF00',
      laces: '#2A2D33', tongue: '#15171A', heel: '#15171A', midsole: '#23262B',
      outsole: '#0A0A0B', stitching: '#3A3F46', eyelets: '#C8FF00', collar: '#2A2D33',
    },
  },
  {
    id: 'volt',
    label: 'Volt',
    colors: {
      upper: '#D7FF3F', toeBox: '#D7FF3F', sidePanels: '#D7FF3F', logo: '#1A1A1A',
      laces: '#1A1A1A', tongue: '#D7FF3F', heel: '#B8E02B', midsole: '#F4F2EC',
      outsole: '#1A1A1A', stitching: '#8FA31F', eyelets: '#1A1A1A', collar: '#B8E02B',
    },
  },
  {
    id: 'chicago',
    label: 'Chicago',
    colors: {
      upper: '#F4F2EC', toeBox: '#F4F2EC', sidePanels: '#F4F2EC', logo: '#C8102E',
      laces: '#F4F2EC', tongue: '#F4F2EC', heel: '#C8102E', midsole: '#FFFFFF',
      outsole: '#C8102E', stitching: '#BDB7AA', eyelets: '#171717', collar: '#C8102E',
    },
  },
];
