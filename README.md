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
- `lib/site.ts`: business facts. `dispatchHref` is empty, so the main button does nothing until it is set.
