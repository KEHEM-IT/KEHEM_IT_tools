<script setup lang="ts">
const simple = `new VisualWeaver('#article', { imageUploadUrl: '/api/images' })`

const customField = `new VisualWeaver('#article', {
  imageUploadUrl: '/api/images',
  imageUploadField: 'image'
})`

const callback = `const editor = new VisualWeaver('#article', {
  async onImageUpload(file) {
    const body = new FormData()
    body.append('file', file)

    const response = await fetch('/uploads', { method: 'POST', body })
    if (!response.ok) throw new Error('Image upload failed')

    const { url } = await response.json()
    if (typeof url !== 'string' || !url) throw new Error('Missing image URL')
    return url
  }
})`

const captionCss = `.visual-weaver {
  --visual-weaver-caption-color: #555;
  --visual-weaver-caption-size: 0.85rem;
  --visual-weaver-caption-align: left;
}`

const expressRoute = `// Server-side route — never expose the ImgBB key to the browser.
const key = process.env.IMGBB_API_KEY
if (!key) throw new Error('Set IMGBB_API_KEY on the server')

app.post('/api/images', protectUpload, (req, res) => {
  receive(req, res, async (error) => {
    if (error) {
      return res
        .status(error.code === 'LIMIT_FILE_SIZE' ? 413 : 400)
        .json({ error: 'Upload one image, up to 5 MiB.' })
    }

    const bytes = req.file?.buffer
    const type = bytes && imageType(bytes)
    if (!type) {
      return res.status(415).json({ error: 'Choose a PNG, JPEG, GIF, or WebP image.' })
    }

    const payload = new FormData()
    payload.append('key', key)
    payload.append('image', new Blob([bytes], { type }), \`upload.\${type.split('/')[1]}\`)

    try {
      const response = await fetch('https://api.imgbb.com/1/upload', {
        method: 'POST',
        body: payload,
        signal: AbortSignal.timeout(15000)
      })
      const result = response.ok ? await response.json() : null
      const url = result?.data?.url

      if (result?.success !== true || typeof url !== 'string' || !url.startsWith('https://')) {
        return res.status(502).json({ error: 'ImgBB did not return an image URL.' })
      }
      return res.json({ url })
    } catch {
      return res.status(502).json({ error: 'ImgBB is unavailable. Try again.' })
    }
  })
})`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Guides</p>
    <h1>Forms &amp; media</h1>
    <p class="docs-lead">
      Submitting a form, inserting images and videos, building tables, and controlling objects on
      the canvas.
    </p>
  </header>

  <section>
    <h2>Forms</h2>
    <p>
      Initialize a textarea inside your form to keep its <code>name</code>. If you offer the HTML
      source view, exit it before submitting so the textarea holds the latest source edits. For AJAX
      submissions, read <code>getValue()</code> at submit time.
    </p>
    <pre><code>&lt;form method="post"&gt;
  &lt;textarea id="article" name="article"&gt;&lt;/textarea&gt;
  &lt;button type="submit"&gt;Save&lt;/button&gt;
&lt;/form&gt;</code></pre>
  </section>

  <section>
    <h2>Tables</h2>
    <p>
      Open <strong>Insert table</strong> and type the row and column counts, or hover the visual
      grid to preview a size and click to select it. From the keyboard, <kbd>Tab</kbd> into the
      grid, use the arrow keys to preview and press <kbd>Enter</kbd> or <kbd>Space</kbd> to select.
    </p>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Input</th>
            <th scope="col">Limit</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Visual grid</td>
            <td>Up to 8 rows × 10 columns</td>
          </tr>
          <tr>
            <td>Numeric fields</td>
            <td>Up to 20 rows × 10 columns</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      Hover a cell, or place the caret inside it, to reveal the contextual controls. The small
      <strong>+</strong> beside a row inserts a row below it; the <strong>+</strong> at the bottom
      of a cell inserts a column after it. New cells are empty and the caret moves into them.
    </p>
    <p>
      With the keyboard, move the caret into a cell and press <kbd>Tab</kbd> to reach the contextual
      controls, or <kbd>Alt</kbd> + <kbd>Enter</kbd> to focus the selected table's resize handle.
    </p>
  </section>

  <section>
    <h2>Select, resize and delete</h2>
    <p>
      Click an image, table, iframe or video to reveal the width handle and the Delete button. Drag
      the handle, or focus it and use the <kbd>←</kbd> and <kbd>→</kbd> keys. Deleting a captioned
      image also removes its caption.
    </p>
    <p>
      Drag the editor's bottom grip to resize the editor height itself, or focus the grip and use
      the
      <kbd>↑</kbd> and <kbd>↓</kbd> keys.
    </p>
    <p>
      To centre a video or iframe, click the embed and choose
      <strong>Align → Align center</strong> in the top toolbar. If the embed fills the editor width,
      resize it first so the alignment is visible. The position is saved in the HTML.
    </p>
  </section>

  <section>
    <h2>Images</h2>
    <p>
      The image dialog requires a successful preview load before inserting. Enter alt text for
      accessibility and an optional visible caption. Style saved captions through the
      <code>.visual-weaver-image-caption</code> class or the editor's caption variables.
    </p>
    <pre><code>{{ captionCss }}</code></pre>
    <p>
      Without an upload endpoint or callback, the dialog can embed local images as data URLs, which
      increases the size of the document.
    </p>
  </section>

  <section>
    <h2>Image uploads</h2>
    <p>
      Set <code>imageUploadUrl</code> to POST a multipart file to your own endpoint. The default
      field name is <code>file</code>. The response may contain <code>url</code>, <code>src</code>,
      <code>path</code> or <code>data.url</code>. The returned image must load before it can be
      inserted.
    </p>
    <pre><code>{{ simple }}</code></pre>
    <p>If your endpoint expects a different field name:</p>
    <pre><code>{{ customField }}</code></pre>
    <p>
      For custom authentication, headers or response mapping, implement
      <code>onImageUpload(file, editor)</code>. It takes precedence over the endpoint option.
    </p>
    <pre><code>{{ callback }}</code></pre>
    <div class="docs-callout is-danger">
      <i class="fa-solid fa-shield-halved" aria-hidden="true"></i>
      <div>
        <strong>Protect the endpoint</strong>
        <p>
          Add authentication, any CSRF token you need, and server-side image validation to your own
          endpoint. Never put provider keys in client JavaScript.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>ImgBB</h2>
    <p>
      ImgBB hosts the file and returns a shareable URL. Use a server-side route so your API key
      never reaches the editor.
    </p>
    <ol>
      <li>
        Create an API key at
        <a href="https://api.imgbb.com/" target="_blank" rel="noreferrer">api.imgbb.com</a> and set
        <code>IMGBB_API_KEY</code> in your server environment or hosting secrets.
      </li>
      <li>
        In an existing Express app on Node.js 22 or newer, install Multer and save the route below
        as
        <code>imgbb-upload.mjs</code>.
      </li>
    </ol>
    <pre><code>npm install multer</code></pre>
    <pre><code>{{ expressRoute }}</code></pre>
    <p>
      The route validates the file signature for PNG, JPEG, GIF and WebP rather than trusting the
      filename. Register it before your 404 handler, and pass your authentication and rate-limiting
      middleware as <code>protectUpload</code>.
    </p>
    <pre><code>import { installImgBBUpload } from ${"'./imgbb-upload.mjs'"}
installImgBBUpload(app, protectUpload)</code></pre>
    <p>Then point the editor at the route and tell it the form field name used by your handler:</p>
    <pre><code>new VisualWeaver('#article', {
  imageUploadUrl: '/api/images',
  imageUploadField: 'image'
})</code></pre>
    <p>
      Open <strong>Insert image</strong>, choose a file and wait for the preview before inserting.
      If you host the route on another origin, configure CORS for your frontend origin, and use
      <code>onImageUpload</code> when you need to attach authentication or CSRF headers.
    </p>
  </section>

  <section>
    <h2>Video embeds</h2>
    <p>
      Paste a public YouTube, Vimeo or Facebook URL into <strong>Insert video</strong> and the
      preview loads automatically. <strong>Insert</strong> becomes available once the frame loads;
      there is no confirmation checkbox. A loaded frame does not guarantee playback — private videos
      and providers that block embedding may still show an error. The provider receives a request
      when its preview loads.
    </p>
  </section>
</template>
