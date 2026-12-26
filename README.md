# Sollwing website

This export includes the complete static site and its Node.js page generator. No npm dependencies are needed to rebuild it.

## Run locally

Open this folder in VS Code. With Node.js and npm installed, run the following in the terminal.

```sh
node build.cjs
npx serve dist
```

Open the local URL printed in the terminal. The first run of npx may ask to install serve. With Python installed, you can also run `python3 -m http.server 8000 --directory dist` and visit http://localhost:8000. Serve dist as the web root because the links use absolute paths.

## Edit

- Edit build.cjs for navigation, founders, footer, projects, client names and page sections. The gallery uses numbered image files and client IDs.
- Edit template.html for the base markup, hero copy and project brief form. The generator replaces parts of this template, including the hero image.
- Run node build.cjs from this folder after editing either file. It overwrites the four HTML pages and dist/data.js.
- Edit dist/style.css and dist/app.js directly for styling, gallery behaviour and the WhatsApp draft.
- Keep dist/media and dist/sollwing.png in place. All founder cards currently use media/founder.webp. Update the team section in build.cjs to assign separate photos.

## Deploy

Publish the contents of dist at the root of a static host. The exported site can run independently of ChatGPT. Choose access controls on the new host before uploading client material or personal photos. The WhatsApp form opens a draft and has no server-side database.
