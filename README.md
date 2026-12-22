# matthewcuan.com

Personal portfolio. React and Vite, deployed by Netlify from `main`.

## Run it

```
npm install
npm run dev
```

`npm run dev` opens with a switcher for comparing the designs. `npm run build` ships only the live design, with no switcher.

## Where things are

- `src/content.js`: all the copy. Edit this to update any design.
- `src/versions/puzzle`: the live design, with a playable pattern puzzle.
- `src/versions/sentence`: a biography that expands as you click it.
- `src/versions/card`: a smart card you can flip.
- `src/preview`: the switcher, included in dev, branch and pull request builds only.

To ship a different design, change the import in `src/main.jsx`, then delete the folders you don't need.
