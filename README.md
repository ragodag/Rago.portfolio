# RAGO — portfolio

Black-and-red portfolio site for music videos, cinematic pieces and short films. Plain HTML, CSS and JavaScript, so there's nothing to install.

## Files

| File | What it is |
|---|---|
| `index.html` | Page structure, About text, email and social links |
| `style.css` | Colours and layout (the colours are at the very top) |
| `script.js` | **Your video list** (top of the file) |
| `assets/portrait.jpg` | Your Polaroid, shown in the INFO panel |
| `assets/thumbs/` | Cover images for your videos (optional) |
| `assets/previews/` | Short silent loops that play when a video is in focus (optional) |

## How the site is organised

- **Work** (the main page): your director work, shown as the big scrolling reel.
- **Fun / Passion Projects** (`…/#passion`): its own page with two sections, **Storytelling** and **VFX**.

## Adding a video

Open `script.js`. At the top there are three lists: `DIRECTOR`, `STORYTELLING` and `VFX`. Each `{ ... }` block is one video:

```js
{
  title: "Venom",
  artist: "Maya Wasserman",
  link: "https://www.youtube.com/watch?v=XeZf6Ao2duw",
  thumb: "",
  date: "",
  place: "",
  credits: [["Director", "Rago"]],
},
```

`link` takes a YouTube, Vimeo, Google Drive ("Anyone with the link") or public Instagram link. Copy a block and paste it where you want the video to appear: the order in the list is the order on the site.

## Changing your details

Your Instagram (@ragodag1) is linked at the top and in the INFO panel. The CONTACT button opens your Instagram too; to make it open an email instead, change its link in `index.html` to `mailto:you@example.com`. Your bio is in the INFO section and on the intro screen.

**Fonts:** headings use Fluo Gums (`assets/fonts/fluo-gums.woff2`); everything else uses Helvetica Neue.

## Putting it online free (GitHub Pages)

1. Sign up at github.com.
2. Create a **new repository** called `yourusername.github.io` and set it to Public.
3. Click **"uploading an existing file"**. Drag in everything in this folder, including `assets`, then click **Commit changes**.
4. Go to **Settings → Pages**, choose branch `main` and folder `/ (root)`, then click **Save**.
5. After a minute or two the site is live at `https://yourusername.github.io`.

To update the site, edit a file on GitHub using the pencil icon and commit. The site refreshes on its own.

## Custom domain (optional, about £10/year)

Buy a domain (Cloudflare, Porkbun or Namecheap). In the repo, go to **Settings → Pages → Custom domain** and enter it. Then add the DNS records GitHub shows you at your domain provider, and tick **Enforce HTTPS**.
