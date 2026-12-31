# nataliamalone.com — static site

A hand-built, framework-free recreation of the Wix site, ready to host for free on GitHub Pages instead of paying for Wix.

## Structure

- `index.html`, `bio.html`, `music.html`, `contact.html`, `visual-works.html`, `chairs.html`, `seneca-village.html`, `hospital-gowns.html`, `spring-after-sorrow.html` — one plain HTML file per page, no build step.
- `css/style.css` — all styling.
- `js/main.js` — mobile nav toggle + the Bio page's tab switcher.
- `assets/` — images, organized by section.

## Publish it on GitHub Pages (free)

1. Create a new **public** GitHub repository (e.g. `nataliamalone.github.io` if you want it at the root of your GitHub Pages domain, or any name like `website`).
2. Upload every file in this folder to the repo, keeping the folder structure (`assets/`, `css/`, `js/` must stay as subfolders). **Important:** this folder now contains two video files over 40MB. GitHub's drag-and-drop web uploader only accepts files up to 25MB each, so for this upload use either:
   - **GitHub Desktop** (free app, no command line) — clone the empty repo, drag all these files into the Desktop app's folder on your computer, then commit & push, or
   - the `git` command line (`git add . && git commit -m "site" && git push`).
   Both handle files up to GitHub's 100MB-per-file hard limit, which everything here is under. If you ever add a video larger than 100MB, you'd need Git LFS (GitHub's large-file storage) — ask if you get there.
3. In the repo, go to **Settings → Pages**.
4. Under "Build and deployment", set **Source** to "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
5. GitHub will give you a URL like `https://yourusername.github.io/reponame/` (or `https://yourusername.github.io/` if the repo is named `yourusername.github.io`). It can take a minute or two to go live.
6. To use your own domain (nataliamalone.com) instead of the github.io address:
   - Add a file named `CNAME` at the root of the repo containing just: `www.nataliamalone.com`
   - In Settings → Pages, enter the same custom domain and enable "Enforce HTTPS" once it's available.
   - At your domain registrar (wherever nataliamalone.com is registered — check if you can transfer DNS away from Wix), point the domain at GitHub Pages:
     - `www` subdomain: CNAME record → `yourusername.github.io`
     - Root domain (`nataliamalone.com` with no `www`): four A records pointing at
       `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`

## Videos

| What | Status |
|---|---|
| Calor y Cari&ntilde;o performance video | ✅ Added — now the very top of `music.html` itself, in place of the old banner photo (autoplays muted/looped like a banner, with sound and full controls available). (Your file was HEVC-encoded and 1080p ~99MB; re-encoded to standard H.264 at 720p so every browser can actually play it and the file stays comfortably under GitHub's limits.) |
| House Forest video | ✅ Added — plays on `seneca-village.html` ("If ___ Could Talk"), now the first piece on the page, in place of the static photo, with the photo as its poster/thumbnail frame. |
| The series intro video for "If ___ Could Talk" | Still needed — drop it in at `assets/visual-works/if-couldtalk.mp4` and it will autoplay, muted and looped, as that page's top banner (already wired up, just waiting on the file). |
| The "105th" stop-motion piece | Not yet placed — send it over and tell me where you'd like it (its own page? a section on Visual Works?) and I'll build that out. |

A placeholder `.txt` note sits in `assets/visual-works/` marking where the still-missing intro video goes; delete it once the real file is there.

## Notes on what changed from the Wix original

- **Email:** every inquiry on the site — general contact and music booking — now points to a single address, `natalia.malonehernandez@gmail.com`. The separate `music@nahiaorla.com` booking address was removed.
- **Social links:** the Instagram and Facebook icons/links have been removed from the homepage and Music page.
- **Homepage hero:** uses a clean supplied photo (no more double/overlapping title text), and the crop now always anchors to the top of the photo so your forehead isn't cut off at any screen size.
- **Artwork sizing:** gallery images (Chairs, If ___ Could Talk, Hospital Gowns, Spring After Sorrow) use `object-fit: contain` with a max-height, so every piece shows its full, un-cropped, correctly-proportioned image and fits within one screen's view instead of needing extra scrolling.
- **Music page — Discography:** Bandcamp-only (the large embeds with cover art + play button), one per track/album. These weren't actually rendering before — Bandcamp's embed URLs need the track/album's numeric ID, not its text slug, which is what I'd originally used; pulled the correct numeric IDs straight from each track's page and they now load correctly. Discography is now above Upcoming Shows.
- **Music page — Upcoming Shows:** the one-off "Songwriting Jam at My Little Magic Shop" flyer was replaced with a button carrying the Batal&aacute; New York logo and the label "Batal&aacute; New York Upcoming Shows," linking to https://www.batalanewyork.org/home#our-events
  - **On pulling those events in automatically:** I looked into it — Batal&aacute; New York's site is built on Squarespace, and its events block is rendered client-side with no public API or feed exposed. A plain static GitHub Pages site (no server) can't reliably fetch and parse another site's live page at request time — browsers block that kind of cross-site request (CORS), and even a workaround would be fetching rendered JavaScript, which static hosting can't execute. A small scheduled job (e.g. a GitHub Action that periodically visits the page with a headless browser and commits the extracted dates as a JSON file the site then displays) could approximate it, but that's real ongoing complexity and upkeep for a site whose whole point is to need none. The direct link + logo is the zero-maintenance option; say the word if you'd like the scheduled-scraper version built anyway.
- **Music page — Booking section removed:** the separate "Booking" contact block at the bottom of the Music page is gone — the Contact page (linked in the nav on every page) now covers all inquiries.
- The **contact form** has no backend here (Wix's form service isn't available on GitHub Pages). Submitting it now opens the visitor's email app, addressed to you, with their message filled in — the explanatory note under the button was removed per your request, but the behavior itself is unchanged. If you'd rather have a real inbox-delivered form, services like Formspree or Getform can be wired in with a couple of lines — ask if you'd like that set up.
- **If ___ Could Talk:** reordered to House Forest → Fruit Bowl → Are You There? → El Pino/The Pine Tree. Manhattan Schist, Status: Delivered, and the separate "Moss & Metal" piece have been removed — it turned out the images I'd filed as "Moss & Metal" were actually the Fruit Bowl channel photos, so Fruit Bowl now uses those (properly labeled) instead of its old screenshot-derived single image.
- **RGB-filter viewer:** Fruit Bowl, Are You There?, and El Pino/The Pine Tree each now show "Full Image / Red Filter / Green Filter / Blue Filter" buttons under the artwork — clicking one swaps in that channel's version instantly. I also found and trimmed off leftover white letterboxing that had been baked into several of the channel crops (visible as white bands above/below the image) — all clean now. (See "On the RGB-filter viewer" below for other interactive approaches I considered.)
- **Spring After Sorrow:** now dated June 2011 on both its own page and the Visual Works hub.
- A few photos were originally screenshot-recreations where I couldn't get the source files; most have now been swapped for your real originals (House Forest, and the Fruit Bowl / Are You There? / El Pino channel sets). Manhattan Schist and Status: Delivered were removed (see above), so there's nothing left to replace for those.

## On the RGB-filter viewer

You asked for interactive ideas for showing the red/green/blue channel layering on the "If ___ Could Talk" pieces. What's built now is **click-to-swap buttons** (Full / Red / Green / Blue) under each image — simple, works identically on phones and desktops, and needs no extra libraries. A few other directions, if you'd like to try a different feel instead:
- **Hover-to-reveal:** hovering over a region of the full image reveals the channel underneath (like a flashlight), rather than swapping the whole frame.
- **Crossfade slider:** a horizontal slider blends smoothly between the full image and a chosen channel, instead of a hard cut.
- **Side-by-side / lightbox:** all four versions shown at once (closer to how the physical grid photos themselves are laid out), with a click to enlarge.
Happy to build any of these instead of or alongside the current buttons — just say which.
