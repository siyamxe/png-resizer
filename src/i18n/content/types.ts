/**
 * Page level copy for the localized (phase 1) pages: titles, meta
 * descriptions, headings, body sections, FAQ items and tool About text.
 * Authored per locale with native phrasing and the Ahrefs keyword targets
 * for each market. Site copy rule applies in every language: no hyphens
 * or dashes, ranges written out in words.
 */

export interface FaqItem {
  q: string;
  a: string;
}

export interface ToolContent {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  lede: string;
  howtoTitle: string;
  howtoSteps: string[];
  aboutTitle: string;
  aboutParas: string[];
  schemaName: string;
  schemaDesc: string;
  faqSub?: string;
  faqItems?: FaqItem[];
}

export interface HomeAboutSection {
  h: string;
  p: string;
}

export interface HomeContent {
  metaTitle: string;
  metaDesc: string;
  heroH1: string;
  heroSub: string;
  howtoTitle: string;
  howtoSteps: string[];
  faqSub: string;
  faqItems: FaqItem[];
  aboutHeading: string;
  aboutIntro: string[];
  aboutSections: HomeAboutSection[];
  schemaDesc: string;
}

export interface HubContent {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  lede: string;
  colImage: string;
  labelResizePng: string;
  labelCompressPng: string;
  labelResizeImage: string;
  labelConverter: string;
}

export interface BenefitItem {
  title: string;
  text: string;
}

export interface ChromeContent {
  groupResize: string;
  groupCompress: string;
  groupConvert: string;
  toolResizePng: string;
  toolResizeImage: string;
  toolCompressPng: string;
  toolCompressJpg: string;
  toolCompressWebp: string;
  toolConverter: string;
  footerGuidesHelp: string;
  footerEveryTool: string;
  footerPages: string;
  footerLegal: string;
  linkGuide: string;
  linkFormats: string;
  linkFaq: string;
  linkAbout: string;
  linkContact: string;
  linkPrivacy: string;
  linkTerms: string;
  footerNote: string;
  rightsReserved: string;
  faqHeading: string;
  benefits: BenefitItem[];
}

export interface GuideStep {
  n: string;
  t: string;
  p: string;
}

export interface GuideRec {
  t: string;
  p: string;
}

export interface GuideContent {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  lede: string;
  steps: GuideStep[];
  recTitle: string;
  recs: GuideRec[];
  lossyTitle: string;
  lossyP1: string;
  lossyP2: string;
  limitTitle: string;
  limitP: string;
  guideCta: string;
  dimTitle: string;
  dimP1: string;
  dimP2: string;
}

export interface FaqPageContent {
  metaTitle: string;
  metaDesc: string;
  sub: string;
  items: FaqItem[];
}

export interface AboutContent {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  intro: string;
  bodyP1: string;
  bodyP2: string;
  privacyTitle: string;
  privacyText: string;
  termsTitle: string;
  termsText: string;
}

export interface FormatEntry {
  name: string;
  sub: string;
  p: string;
  btn: string;
}

export interface FormatsContent {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  lede: string;
  formats: FormatEntry[];
  gifTitle: string;
  gifP: string;
}

export interface ContactContent {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  lede: string;
  body: string;
  emailBtn: string;
  githubBtn: string;
  note: string;
}

export interface PrivacyPoint {
  h: string;
  html: string;
}

export interface PrivacyContent {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  lede: string;
  points: PrivacyPoint[];
  storedTitle: string;
  storedP: string;
  prefsTitle: string;
  prefsP: string;
}

export interface TermsContent {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  terms: string[];
  note: string;
}

export interface LocaleContent {
  chrome: ChromeContent;
  home: HomeContent;
  hub: HubContent;
  tools: {
    resizePng: ToolContent;
    imageResizer: ToolContent;
    imageConverter: ToolContent;
    compressPng: ToolContent;
    compressJpeg: ToolContent;
    compressWebp: ToolContent;
  };
  /** Phase 2 content pages. Optional until every locale has them. */
  guide?: GuideContent;
  faqPage?: FaqPageContent;
  about?: AboutContent;
  formats?: FormatsContent;
  contact?: ContactContent;
  privacy?: PrivacyContent;
  terms?: TermsContent;
}

/** English chrome strings, identical to the original hardcoded markup. */
export const EN_CHROME: ChromeContent = {
  groupResize: 'Resize',
  groupCompress: 'Compress',
  groupConvert: 'Convert',
  toolResizePng: 'Resize PNG',
  toolResizeImage: 'Resize Image',
  toolCompressPng: 'Compress PNG',
  toolCompressJpg: 'Compress JPG',
  toolCompressWebp: 'Compress WebP',
  toolConverter: 'Image Converter',
  footerGuidesHelp: 'Guides & Help',
  footerEveryTool: 'Every tool, one page →',
  footerPages: 'Pages',
  footerLegal: 'Legal',
  linkGuide: 'Guide',
  linkFormats: 'Formats',
  linkFaq: 'FAQ',
  linkAbout: 'About',
  linkContact: 'Contact',
  linkPrivacy: 'Privacy Policy',
  linkTerms: 'Terms',
  footerNote: 'Everything runs locally in your browser, nothing is uploaded, stored or shared.',
  rightsReserved: 'Resize PNG. All rights reserved.',
  faqHeading: 'Frequently Asked Questions',
  benefits: [
    { title: 'Private by design', text: 'Nothing is uploaded, everything runs in your browser.' },
    { title: 'No sign up, no limits', text: 'Free to use, as many images as you need.' },
    { title: 'Works anywhere', text: 'Any device with a browser, Windows, Mac, Linux, mobile.' },
  ],
};
