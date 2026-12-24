# mastandsail.org

This is the live Mast & Sail website. Whatever is on the `main` branch is what visitors see at https://mastandsail.org.

**To change the site:** clone this repo in GitHub Desktop, edit `index.html`, commit, then click **Push origin**. The change is live in a minute or two.

Everything here is public, so keep leads, keys and private notes in The-Brain, never in this repo.

- `index.html`: the whole page
- `globe.js`: the two interactive globes, a small one in the top right corner and a big one in the contact section. Every link to `#talk`, such as "Get in touch", sets the big one spinning. After changing this file, raise the number in `globe.js?v=2` near the bottom of `index.html`, so browsers fetch the new one
- `fonts/`: the three typefaces
- `preview.png`: the picture shown when someone shares the link
- `CNAME`: tells GitHub which domain this is. Don't delete it.
