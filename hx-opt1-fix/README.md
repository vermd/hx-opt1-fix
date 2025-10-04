
# HX Starter — Option 1 (fixed exports)

This build wires the demo to local packages via `file:` *and* sets proper `exports` in each package.

## Run
```bash
# install local packages first
cd packages/runtime && npm i && cd ../../..
cd packages/sdk && npm i && cd ../../..
cd packages/activities/mcq && npm i && cd ../../../..

# then run the demo
cd apps/demo
npm i
npm run dev
```
Node >= 18 is recommended.
