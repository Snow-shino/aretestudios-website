import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://plugins.snocrest.com',
  base: process.env.ASTRO_BASE || '/',
  output: 'static',
  integrations: [
    starlight({
      title: 'Arête Plugins',
      logo: {
        src: './src/assets/ase2ue-mark.svg',
        alt: 'Arête Plugins',
      },
      customCss: ['./src/styles/starlight.css'],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/Snow-shino',
        },
      ],
      sidebar: [
        {
          label: 'Ase2UE',
          items: [
            { label: 'Overview', slug: 'docs/ase2ue' },
            { label: 'Getting Started', slug: 'docs/ase2ue/getting-started' },
            { label: 'Importing', slug: 'docs/ase2ue/importing' },
            { label: 'Hitboxes, Hurtboxes & Sockets', slug: 'docs/ase2ue/hitboxes-hurtboxes-sockets' },
            { label: 'FAQ', slug: 'docs/ase2ue/faq' },
            { label: 'Changelog', slug: 'docs/ase2ue/changelog' },
          ],
        },
        {
          label: 'Arete DiaQuest',
          items: [
            { label: 'Overview', slug: 'docs/aretediaquest' },
            { label: 'Installation & Setup', slug: 'docs/aretediaquest/installation' },
            { label: 'Quick Start', slug: 'docs/aretediaquest/quick-start' },
            {
              label: 'How-to Guides',
              items: [
                { label: 'Make Dialogue', slug: 'docs/aretediaquest/how-to/dialogue-editor' },
                { label: 'Build a Quest', slug: 'docs/aretediaquest/how-to/quest-editor' },
                { label: 'Quest Explorer', slug: 'docs/aretediaquest/how-to/quest-explorer' },
                { label: 'Conditions & Events', slug: 'docs/aretediaquest/how-to/conditions-events' },
                { label: 'Level Setup Without Code', slug: 'docs/aretediaquest/how-to/no-code-components' },
                { label: 'Prototype HUD', slug: 'docs/aretediaquest/how-to/prototype-hud' },
                { label: 'Text Effects & Portraits', slug: 'docs/aretediaquest/how-to/rich-text-portraits' },
                { label: 'Saving & Translations', slug: 'docs/aretediaquest/how-to/saving-localization' },
                { label: 'GAS & AI Movement', slug: 'docs/aretediaquest/how-to/gas-ai' },
                { label: 'Connect Your Inventory', slug: 'docs/aretediaquest/how-to/connect-inventory' },
                { label: 'Multiplayer', slug: 'docs/aretediaquest/how-to/multiplayer' },
                { label: 'AI Assistants (MCP)', slug: 'docs/aretediaquest/how-to/ai-assistants' },
              ],
            },
            { label: 'Dialogue System', slug: 'docs/aretediaquest/dialogue-system' },
            { label: 'Quest System', slug: 'docs/aretediaquest/quest-system' },
            { label: 'Node Reference', slug: 'docs/aretediaquest/node-reference' },
            { label: 'Blueprint & C++', slug: 'docs/aretediaquest/blueprint-cpp' },
            { label: 'Quest Reporter', slug: 'docs/aretediaquest/quest-reporter' },
            { label: 'Event IDs & Reporting', slug: 'docs/aretediaquest/event-ids' },
            { label: 'Example Quests', slug: 'docs/aretediaquest/example-quests' },
            { label: 'Best Practices', slug: 'docs/aretediaquest/best-practices' },
            { label: 'Support', slug: 'docs/aretediaquest/support' },
            { label: 'Changelog', slug: 'docs/aretediaquest/changelog' },
          ],
        },
        // TileForge2D is hidden for now (pages still build; restore this group to show it again).
        // {
        //   label: 'TileForge2D',
        //   items: [
        //     { label: 'Overview', slug: 'docs/tileforge2d' },
        //     { label: 'Quick Start', slug: 'docs/tileforge2d/quick-start' },
        //     { label: 'Tile Actors & Smart Tiles', slug: 'docs/tileforge2d/tile-actors' },
        //     { label: 'Projection Modes', slug: 'docs/tileforge2d/projection-modes' },
        //     { label: 'QA Checklist', slug: 'docs/tileforge2d/post-push-qa-pages' },
        //   ],
        // },
        {
          label: 'DayNight2D',
          items: [
            { label: 'Overview', slug: 'docs/daynight2d' },
            { label: 'Getting Started', slug: 'docs/daynight2d/getting-started' },
            { label: 'Blueprint API', slug: 'docs/daynight2d/blueprint-api' },
            { label: 'Systems', slug: 'docs/daynight2d/systems' },
            { label: 'QA Checklist', slug: 'docs/daynight2d/qa-checklist' },
          ],
        },
      ],
      head: [
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            content: '#ff7a1a',
          },
        },
      ],
    }),
  ],
});
