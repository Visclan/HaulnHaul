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
- `components/vehicles`: every truck and trailer, drawn to one scale (one unit is one inch) from shared parts.
- `components/partnership`: section 02. It takes over the hero's arch and grows it into the sky-blue scene.
- `components/dispatch`: section 03. The sky closes into the headline's full stop, and a truck draws a road from there past the three services.
- `components/journey`: section 04. The road returns and runs around the photograph. `CREDITS.md` records the photograph's source and license.
- `components/carrier`: section 05, the carrier form. `details.ts` holds the questions and their checks, `sendDetails.ts` runs on the server, and `Rig.tsx` builds the truck from the answers.
- `components/route`: the road, its markers and the truck that draws it, shared by sections 03 and 04.
- `lib/site.ts`: shared facts and link targets. "Talk to dispatch" leads to the section with the id `carrier-form`.

## Before launch

The carrier form sends its details as JSON to the address in the environment variable `CARRIER_FORM_WEBHOOK`. Until that is set, nothing can be delivered and the form tells the carrier so.
