import {SearchItem} from "../interfaces/link.interface.ts";
import {getLogoImage, getThumbImage} from "./gallery.ts";

/**
 * Each gallery/<id>/ folder holds real (landscape) screenshots plus a `<id>-logo.*`
 * brand mark. The first screenshot works as the result-row thumbnail; the logo works
 * as the small icon next to the title. The logo itself is excluded from getGalleryImages
 * so it never shows up in the Images tab's photo grid.
 */
function thumbnail(id: string): string | undefined {
  return getThumbImage(id);
}

function badge(id: string): string | undefined {
  return getLogoImage(id);
}

export const buzzerboyProjects: SearchItem[] = [
  {
    name: 'StraightLine',
    title: 'StraightLine: from SaaS to AWS Marketplace',
    link: 'article',
    id: 'straightline',
    date: 'February 2026',
    description: 'A customer acquisition platform that started as a CRM: website forms become leads, automations qualify them, and Twilio handles SMS campaigns and calls. I led the initial development at Buzzerboy Inc.; other developers added features since.',
    role: 'Led the initial development, Django backend and Twilio',
    stack: ['Django', 'CRM', 'Twilio'],
    tags: ['python', 'backend', 'saas', 'crm', 'lead capture', 'twilio', 'sms', 'automation', 'architecture'],
    icon: badge('straightline'),
    image: thumbnail('straightline'),
    visible: true,
    featured: true,
  },
  {
    name: 'Iron Fort',
    title: 'IronFort: continuous compliance, no spreadsheets',
    link: 'article',
    id: 'goironfort',
    date: 'July 2024',
    description: 'A continuous compliance platform for Canadian government, healthcare and SaaS teams. I am part of the Buzzerboy Inc. team behind it, as product designer, full-stack developer and QA.',
    role: 'Product designer, full-stack developer and QA',
    stack: ['Product design', 'Full-stack', 'QA'],
    tags: ['compliance', 'continuous compliance', 'saas', 'product design', 'qa'],
    icon: badge('goironfort'),
    image: thumbnail('goironfort'),
    visible: true,
    featured: true,
  },
  {
    name: 'SocBridge',
    title: 'SocBridge: SOC 2, done for you',
    link: 'article',
    id: 'socbridge',
    date: 'April 2026',
    description: 'A done-for-you SOC 2 compliance service. I worked on its website as a frontend developer at Buzzerboy Inc., with some SEO management.',
    role: 'Frontend developer and SEO',
    stack: ['Frontend', 'Technical SEO'],
    tags: ['frontend', 'seo', 'compliance', 'soc 2', 'saas'],
    icon: badge('socbridge'),
    image: thumbnail('socbridge'),
    visible: true,
  },
  {
    name: 'TechRepNetwork',
    title: 'TechRepNetwork: a marketplace for sales reps',
    link: 'article',
    id: 'techrepnetwork',
    date: 'April 2026',
    description: 'A marketplace that connects independent sales reps with high-growth tech companies on commission. I led the initial development at Buzzerboy Inc., and another team maintains it now. I also managed its SEO.',
    role: 'Led the initial development, full-stack',
    stack: ['Laravel', 'React', 'REST API'],
    tags: ['php', 'marketplace', 'two-sided', 'backend', 'frontend', 'saas', 'seo', 'sales reps'],
    icon: badge('techrepnetwork'),
    image: thumbnail('techrepnetwork'),
    visible: true,
  },
  {
    name: 'Visage',
    title: 'Visage: creators meet startups',
    link: 'article',
    id: 'visage',
    date: 'September 2026',
    description: 'A UGC creator marketplace that connects creators with tech startups needing authentic short-form video, without the agency in between. I led the initial web and mobile development at Buzzerboy Inc.',
    role: 'Led the initial web and mobile development',
    stack: ['Laravel', 'React', 'Flutter'],
    tags: ['marketplace', 'two-sided', 'backend', 'frontend', 'saas', 'video', 'ugc', 'flutter', 'mobile'],
    icon: badge('visage'),
    image: thumbnail('visage'),
    visible: true,
  },
];
