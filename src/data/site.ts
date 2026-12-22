export const links = {
  signIn: 'https://app.facelessmgr.com/login',
  privacy: '/privacy',
  terms: '/terms',
  email: 'contact@facelessmgr.com',
  /** This site's code. The app's own repo is private: never link to it. */
  source: 'https://github.com/jcuervo/facelessmgr-site',
};

/** Waitlist switch: off for now (owner, 2026-12-22). true brings back every waitlist button and the closing panel on Home. */
export const waitlistOpen: boolean = false;

const waitlistBody = [
  'Your channel(s):',
  'Platforms (YouTube, Facebook):',
  'Roughly how many videos a month:',
  'What you would want it to do:',
  '',
].join('\n');

export const waitlistHref =
  `mailto:${links.email}?subject=${encodeURIComponent('Faceless Manager waitlist')}&body=${encodeURIComponent(waitlistBody)}`;

/** The date FEATURES.md was copied from; shown on the Features page and in the footer. */
export const asOf = { iso: '2026-12-21', text: '21 December 2026' };

/** Byline: the owner's name and LinkedIn profile; footer only (owner, 2026-12-22). */
export const byline: { name: string | null; href: string | null } = {
  name: 'Richard Gonzales',
  href: 'https://www.linkedin.com/in/chardgonzales/',
};
