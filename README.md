# ales496 — Pixel Art Portfolio (GitHub Pages)

Static portfolio site that displays pixel art by category with crisp, same-size previews and a fullscreen viewer.

## Structure

- `index.html`: page layout + contacts
- `styles.css`: styling
- `app.js`: gallery rendering, crisp canvas previews, fullscreen viewer
- `gallery-data.js`: the list of images in each category
- `pixelart/`: your art files (categories are folders)

## Run locally (recommended)

Opening `index.html` directly can be inconsistent across browsers when filenames have spaces. Run a local server:

```bash
node -e "const http=require('http'),fs=require('fs'),path=require('path');const root=process.cwd();const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.webp':'image/webp'};http.createServer((req,res)=>{const u=decodeURI((req.url||'/').split('?')[0]);let p=path.join(root,u==='/'?'/index.html':u);if(!p.startsWith(root)) return res.writeHead(403).end('Forbidden');fs.stat(p,(e,st)=>{if(e||!st.isFile()) return res.writeHead(404).end('Not found');res.writeHead(200,{'Content-Type':mime[path.extname(p).toLowerCase()]||'application/octet-stream'});fs.createReadStream(p).pipe(res);});}).listen(5173,()=>console.log('http://localhost:5173'));"
```

Then open `http://localhost:5173`.

## Deploy to GitHub Pages

1. Create a GitHub repo and push this folder contents.
2. In GitHub: **Settings → Pages**
3. Under **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` (or `master`)
   - Folder: `/ (root)`
4. Save, then wait for the Pages URL to appear.

## Updating the gallery

When you add/remove images, update `gallery-data.js` so the new files show up.

