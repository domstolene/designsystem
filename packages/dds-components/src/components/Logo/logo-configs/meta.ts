import { createTexts } from '../../../i18n';

const DEFAULT_COURTS_LOGO_HEIGHT = 70;
const DEFAULT_SUPREME_HORISONTAL_LOGO_HEIGHT = 40;
const DEFAULT_SUPREME_VERTICAL_LOGO_HEIGHT = 70;

const texts = createTexts({
  courtsOfNorway: {
    nb: 'Norges domstoler',
    no: 'Norges domstoler',
    nn: 'Norges domstolar',
    en: 'The Courts of Norway',
    se: 'Norgga Duopmostuolut',
  },
  supremeCourt: {
    nb: 'Norges Høyesterett',
    no: 'Norges Høyesterett',
    nn: 'Noregs Høgsterett',
    en: 'The Supreme Court of Norway',
    se: 'Norgga Alimusriekti',
  },
});

export const courtsMeta = {
  default: {
    nb: {
      alt: texts.courtsOfNorway.nb,
      width: 132,
      height: DEFAULT_COURTS_LOGO_HEIGHT,
    },
    nn: {
      alt: texts.courtsOfNorway.nn,
      width: 133,
      height: DEFAULT_COURTS_LOGO_HEIGHT,
    },
    en: {
      alt: texts.courtsOfNorway.en,
      width: 137,
      height: DEFAULT_COURTS_LOGO_HEIGHT,
    },
    se: {
      alt: texts.courtsOfNorway.se,
      width: 200,
      height: DEFAULT_COURTS_LOGO_HEIGHT,
    },
  },
  coat: {
    nb: {
      alt: texts.courtsOfNorway.nb,
      width: 144,
      height: DEFAULT_COURTS_LOGO_HEIGHT,
    },
    nn: {
      alt: texts.courtsOfNorway.nn,
      width: 145,
      height: DEFAULT_COURTS_LOGO_HEIGHT,
    },
    en: {
      alt: texts.courtsOfNorway.en,
      width: 146,
      height: DEFAULT_COURTS_LOGO_HEIGHT,
    },
    se: {
      alt: texts.courtsOfNorway.se,
      width: 194,
      height: DEFAULT_COURTS_LOGO_HEIGHT,
    },
  },
} as const;

export const supremeMeta = {
  horisontal: {
    nb: {
      alt: texts.supremeCourt.nb,
      width: 251,
      height: DEFAULT_SUPREME_HORISONTAL_LOGO_HEIGHT,
    },
    nn: {
      alt: texts.supremeCourt.nn,
      width: 251,
      height: DEFAULT_SUPREME_HORISONTAL_LOGO_HEIGHT,
    },
    en: {
      alt: texts.supremeCourt.en,
      width: 343,
      height: DEFAULT_SUPREME_HORISONTAL_LOGO_HEIGHT,
    },
    se: {
      alt: texts.supremeCourt.se,
      width: 278,
      height: DEFAULT_SUPREME_HORISONTAL_LOGO_HEIGHT,
    },
  },
  coat: {
    nb: {
      alt: texts.supremeCourt.nb,
      width: 265,
      height: DEFAULT_SUPREME_HORISONTAL_LOGO_HEIGHT,
    },
    nn: {
      alt: texts.supremeCourt.nn,
      width: 265,
      height: DEFAULT_SUPREME_HORISONTAL_LOGO_HEIGHT,
    },
    en: {
      alt: texts.supremeCourt.en,
      width: 348,
      height: DEFAULT_SUPREME_HORISONTAL_LOGO_HEIGHT,
    },
    se: {
      alt: texts.supremeCourt.se,
      width: 289,
      height: DEFAULT_SUPREME_HORISONTAL_LOGO_HEIGHT,
    },
  },
  vertical: {
    nb: {
      alt: texts.supremeCourt.nb,
      width: 175,
      height: DEFAULT_SUPREME_VERTICAL_LOGO_HEIGHT,
    },
    nn: {
      alt: texts.supremeCourt.nn,
      width: 175,
      height: DEFAULT_SUPREME_VERTICAL_LOGO_HEIGHT,
    },
    en: {
      alt: texts.supremeCourt.en,
      width: 231,
      height: DEFAULT_SUPREME_VERTICAL_LOGO_HEIGHT,
    },
    se: {
      alt: texts.supremeCourt.se,
      width: 199,
      height: DEFAULT_SUPREME_VERTICAL_LOGO_HEIGHT,
    },
  },
} as const;
