# Arête Plugins Website

Static Astro + Starlight website for `plugins.snocrest.com`.

## Live Documentation

- [Ase2UE Documentation](https://snow-shino.github.io/aretestudios-website/docs/ase2ue/)
- [Arete DiaQuest Documentation](https://snow-shino.github.io/aretestudios-website/docs/aretediaquest/)

TileForge2D is hidden from the catalog, navigation, docs sidebar and search for now. Its pages still build at `/plugins/tileforge2d` and `/docs/tileforge2d`.

## Routes

- `/`
- `/plugins`
- `/plugins/ase2ue`
- `/plugins/aretediaquest`
- `/plugins/tileforge2d` (hidden)
- `/docs/ase2ue/getting-started`
- `/docs/ase2ue/importing`
- `/docs/ase2ue/hitboxes-hurtboxes-sockets`
- `/docs/ase2ue/faq`
- `/docs/ase2ue/changelog`
- `/docs/aretediaquest` (and its pages: installation, quick-start, dialogue-system, quest-system, node-reference, blueprint-cpp, quest-reporter, event-ids, example-quests, best-practices, support, changelog)
- `/docs/tileforge2d` (hidden)
- `/docs/tileforge2d/quick-start`
- `/docs/tileforge2d/tile-actors`
- `/docs/tileforge2d/projection-modes`

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

Astro 6 requires Node.js `22.12.0` or newer. The GitHub Actions workflow uses Node 22.

## DreamHost Deploy

The GitHub Actions workflow deploys `dist/` with rsync over SSH.

Required repository secrets:

- `DREAMHOST_HOST`
- `DREAMHOST_USER`
- `DREAMHOST_PATH`
- `DREAMHOST_SSH_KEY`

Set `DREAMHOST_PATH` to the folder DreamHost serves for `plugins.snocrest.com`.
