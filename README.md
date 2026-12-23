# Sahil Dhull portfolio

Plain HTML, CSS and JavaScript. There is no build step and nothing to install.

## Deploy
1. Create a new GitHub repository and upload everything in this folder, with `index.html` at the top level.
2. In Vercel choose Add New, Project, and import the repository.
3. Framework preset: Other. Leave the build command and output directory empty. Deploy.

## Edit
- `index.html`: all text and links
- `style.css`: colors are at the top, under `:root`
- `script.js`: movement of the glasses in the hero
- `assets/`: the photos. `sahil.jpg` is the hero, `speedrun.jpg` sits under Sonatic, `sahil-bw.jpg` is in the contact section. Replace a file under the same name to swap it.

## Before moving it to sahildhull.com
The writing section links to the posts on the current site (`www.sahildhull.com/blog/1` to `/5`).
Copy those posts into this project before pointing the domain here, or those links will stop working.
For link previews, change `og:image` in `index.html` to the full address of the live site.

## Preview locally
`npx serve` in this folder, then open the address it prints.
