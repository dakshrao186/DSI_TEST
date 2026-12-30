# DSI_TEST

# D.S. Industries website

For local testing, run `npx serve -s .` in this folder and open /products at the displayed address. Vercel uses vercel.json to serve index.html on direct page visits. The 3D viewer requires HTTP or HTTPS.

## Adding product photos and Blender models

Edit the P array in js/data.js. Each entry needs a unique lowercase id and a cat matching a name in CATS. The first part in each category supplies its cover image. Add category descriptions to CATDESC.

For the Turned Pin (ds-t-001), replace these files using the same names.

- images/ds-t-001.jpg — product photograph, ideally landscape 3:2 with the whole part visible.
- models/ds-t-001.glb — in Blender choose File → Export → glTF 2.0 and select glTF Binary (.glb). Export the part with its materials and textures.

Other parts follow the same filename pattern. To use custom paths, add fields such as `photo:"images/pin.webp", model:"models/pin.glb"` to the product entry. Set `model:null` to hide Open in 3D while a model is pending.

All six initial entries use illustrative renders and approximate geometry. Replace them and update the product details before removing sample:true. Company information in js/data.js, js/main.js and index.html also includes bracketed placeholders.

The site uses css/style.css for colours and layout, js/main.js for navigation and search, and a locally bundled Google model-viewer in js/vendor for interactive viewing.
