import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

// Rule of 07/11/2026 (replaces the rule of 29/10/2026), for ia-foi.fr only. PRAGMA is the sole
// proprietorship of Romain Girardi, the data controller: one person, so no processing agreement.
// The legal notice names Hetzner as host and PRAGMA as server operator; the privacy policy lists
// Hetzner as processor and does not list PRAGMA.
const read = (path: string) => readFileSync(resolve(process.cwd(), path), 'utf8');

describe('hosting disclosures', () => {
  it('legal notice names Hetzner as host and PRAGMA, sole proprietorship of the controller, as operator', () => {
    const legal = read('src/app/legal/page.tsx');
    expect(legal).toMatch(/Hébergeur\s:<\/strong> Hetzner Online/);
    expect(legal).toMatch(/Exploitation du serveur\s:<\/strong> PRAGMA, entreprise individuelle de Romain Girardi/);
  });

  it('privacy policy lists Hetzner as processor in both languages', () => {
    const privacy = read('src/app/[lang]/privacy/page.tsx');
    expect(privacy).toContain('{ name: "Hetzner Online", role: "Application hosting');
    expect(privacy).toContain('{ name: "Hetzner Online", role: "Hébergement de l\'application');
  });

  it('privacy policy does not list PRAGMA as processor nor claim an agreement with it', () => {
    const privacy = read('src/app/[lang]/privacy/page.tsx');
    expect(privacy).not.toContain('name: "PRAGMA');
    expect(privacy).not.toMatch(/data processing agreement|contrat de sous-traitance/);
    expect(privacy).not.toMatch(/server operator \(PRAGMA|exploitant du serveur \(PRAGMA/);
  });
});
