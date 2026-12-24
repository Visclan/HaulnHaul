# HaulnHaul website

Read [design.md](design.md) before changing anything visual.

```sh
npm install
npm run dev        # http://localhost:3000
npm run build
npm run typecheck
```

- `components/intro`: preloader and scroll blackout. It plays once per browser session. To see it again, open a new tab or clear session storage.
- `components/hero`: the first screen after the blackout.
- `components/partnership`: section 02. It takes over the hero's arch and grows it into the sky-blue scene.
- `lib/site.ts`: shared facts and link targets. "Talk to dispatch" leads to the section with the id `carrier-form`, which is not built yet.
