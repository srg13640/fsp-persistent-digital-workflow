# FSP Persistent Digital Workflow

Public-facing React/Vite architecture viewer for the Future Studies Program persistent digital workflow concept.

## What this is

This application presents the FSP concept as a solution-design board rather than a stack of cards. It preserves the seven swim lanes, the ontology backbone, the AAR redesign loop, the governance gate concept, and the executive framing from the original prototype while upgrading the product for deployment and leadership-facing use.

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Local development

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the local URL printed by Vite, typically [http://localhost:5173](http://localhost:5173).

## Production build

```bash
npm run build
```

The production output is generated in `dist/`.

## Deploy to Vercel

### Option 1: Vercel dashboard

1. Push this project to GitHub, GitLab, or Bitbucket.
2. In Vercel, choose **Add New Project**.
3. Import the repository.
4. Confirm the framework preset is **Vite**.
5. Use the default settings:
   - Build command: `npm run build`
   - Output directory: `dist`
6. Deploy.

### Option 2: Vercel CLI

1. Install the CLI if needed:

```bash
npm install -g vercel
```

2. From the project root, run:

```bash
vercel
```

3. For a production deployment:

```bash
vercel --prod
```

## File structure

```text
.
├── index.html
├── package.json
├── src
│   ├── App.tsx
│   ├── components
│   │   ├── ArchitectureBoard.tsx
│   │   ├── ArchitectureDetailView.tsx
│   │   ├── ConnectionLayer.tsx
│   │   ├── ControlBar.tsx
│   │   ├── GovernanceGateCard.tsx
│   │   ├── NodeDetailPanel.tsx
│   │   └── iconMap.tsx
│   ├── data
│   │   └── architecture.ts
│   ├── index.css
│   ├── main.tsx
│   └── types
│       └── architecture.ts
├── tsconfig.json
└── vite.config.ts
```

## Implementation notes

- `src/data/architecture.ts` is the central source of truth for lanes, nodes, anchors, and relationships.
- `ArchitectureBoard.tsx` renders the diagrammatic board layout with visible connectors.
- `ConnectionLayer.tsx` draws directional SVG paths across the board for operational, feedback, and governance flows.
- `ArchitectureDetailView.tsx` provides a secondary lane-by-lane briefing view.
- `NodeDetailPanel.tsx` gives users a readable side panel for node summaries, fields/functions, and connected flow.

## Interaction model

- Click any node to inspect it in the side panel.
- Search by title, type, lane, summary, aliases, or field detail.
- Focus a single lane or node type with filters.
- Recenter on the ontology core at any time.
- Toggle between diagram and detail views.
- Use print mode for briefing-friendly output.

## Validation

Verified locally with:

```bash
npm run build
```

