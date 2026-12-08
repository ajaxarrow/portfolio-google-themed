import {SearchItem} from "../interfaces/link.interface.ts";
import {getLogoImage, getThumbImage} from "./gallery.ts";

export const automations: SearchItem[] = [
  {
    name: 'Document Expiration Monitoring',
    title: 'Document Expiration Monitoring Automation using n8n',
    link: 'article',
    id: 'document-expiration-monitoring',
    description: 'Scans a Google Drive folder, reads expiry dates from PDFs and Word files, and emails reminders before anything lapses.',
    role: 'Sole builder',
    stack: ['n8n', 'Google Drive', 'Google Sheets', 'Gmail', 'LLM'],
    tags: ['n8n', 'automation', 'ai automation', 'google drive', 'google sheets', 'gmail', 'workflow', 'document monitoring', 'llm'],
    date: 'December 2026',
    icon: getLogoImage('document-expiration-monitoring'),
    image: getThumbImage('document-expiration-monitoring', 3),
    featured: true,
  },
];
