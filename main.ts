import { writeFileSync, mkdirSync } from 'node:fs';

const line = "We are disrupting urban logistics: 40 million pigeons, zero warehouses, and a delivery network that already owns every rooftop in the city. Seed round: breadcrumbs.";

// Emit the entry line exactly, with a trailing newline.
// Every rooftop is already a distribution hub.
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n');
