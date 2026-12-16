<script setup lang="ts">
const sanitize = `// Preferred: an allow-list sanitizer on the server.
import bleach

ALLOWED_TAGS = ['p', 'br', 'strong', 'em', 'u', 's', 'a', 'ul', 'ol', 'li',
                'blockquote', 'code', 'pre', 'h1', 'h2', 'h3', 'img', 'table',
                'thead', 'tbody', 'tr', 'th', 'td', 'sup', 'sub', 'span']
ALLOWED_ATTRS = {
    'a': ['href', 'title', 'target', 'rel', 'id'],
    'img': ['src', 'alt', 'width', 'height', 'id'],
    'sup': ['id'],
    'li': ['id'],
    'span': ['class'],
}

clean = bleach.clean(submitted_html, tags=ALLOWED_TAGS, attributes=ALLOWED_ATTRS)`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Reference</p>
    <h1>Security &amp; sanitizing</h1>
    <p class="docs-lead">
      What the editor filters, what it does not, and the server-side steps that keep user-submitted
      HTML safe.
    </p>
  </header>

  <section>
    <h2>The editor is not a security boundary</h2>
    <div class="docs-callout is-danger">
      <i class="fa-solid fa-shield-halved" aria-hidden="true"></i>
      <div>
        <strong>Sanitize on the server before storing or rendering</strong>
        <p>
          Visual Weaver's <code>sanitize</code> option filters pasted and typed HTML in the browser.
          It can be bypassed, disabled, or never run at all — content submitted by HTTP is just a
          string. Treat every submission as untrusted.
        </p>
      </div>
    </div>
    <p>
      The built-in filtering is a convenience for editing, not a guarantee. Whatever the editor
      produces, validate it again on the server before it reaches a database or another user's
      browser.
    </p>
  </section>

  <section>
    <h2>What the editor does</h2>
    <ul>
      <li><code>sanitize: true</code> (default) strips disallowed tags on paste and input.</li>
      <li>
        <code>pasteHTML: true</code> (default) routes rich paste through that filter. Setting it to
        <code>false</code> leaves paste to the browser — it does <strong>not</strong> force plain
        text.
      </li>
      <li>Dialogs for links, images, videos and uploads are separate from the HTML filter.</li>
    </ul>
  </section>

  <section>
    <h2>Server-side plan</h2>
    <ol>
      <li>
        <strong>Allow-list, don't block-list.</strong> Decide which tags and attributes you support
        and drop everything else.
      </li>
      <li>
        <strong>Neutralize links and images.</strong> Only allow <code>http</code>,
        <code>https</code> and <code>mailto</code> schemes; reject <code>javascript:</code> and
        <code>data:</code> URLs you did not create.
      </li>
      <li>
        <strong>Keep ids and fragments</strong> if you use
        <RouterLink :to="{ name: 'vw-citations' }">citations</RouterLink>, or the two-way jumps
        break.
      </li>
      <li>
        <strong>Allow MathML</strong> only if you enabled
        <RouterLink :to="{ name: 'vw-math' }">math</RouterLink>, and never inside arbitrary HTML.
      </li>
      <li>
        <strong>Never trust the filename</strong> on uploads. Check file signatures, cap the size,
        and store files outside the app's executable path.
      </li>
      <li>
        <strong>Keep provider keys on the server.</strong> Use <code>imageUploadUrl</code> with your
        own endpoint rather than embedding a key in client code.
      </li>
    </ol>
    <pre><code>{{ sanitize }}</code></pre>
  </section>

  <section>
    <h2>Rendering saved HTML</h2>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Situation</th>
            <th scope="col">Do this</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Showing the published article</td>
            <td>Render the sanitized HTML from your database.</td>
          </tr>
          <tr>
            <td>Showing raw source to a user</td>
            <td>
              Use <code>textContent</code> (or your template's escape filter), never
              <code>innerHTML</code>.
            </td>
          </tr>
          <tr>
            <td>Loading a draft into the editor</td>
            <td>Pass sanitized HTML to <code>value</code> or <code>setValue()</code>.</td>
          </tr>
          <tr>
            <td>Running untrusted HTML in a preview</td>
            <td>
              Use a sandboxed iframe with <code>sandbox="allow-scripts"</code> and no same-origin
              access.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <section>
    <h2>Uploads</h2>
    <ul>
      <li>Require authentication and rate limiting on the upload route.</li>
      <li>
        Limit the accepted types by file signature — PNG, JPEG, GIF and WebP, for example — not by
        extension.
      </li>
      <li>Cap the request size on the server as well as in the client.</li>
      <li>Return only the URL your client needs; do not echo internal errors.</li>
      <li>Prefer <code>onImageUpload</code> when you need to attach CSRF or auth headers.</li>
    </ul>
  </section>

  <section>
    <h2>Browser caveats</h2>
    <p>
      The editor relies on native <code>contenteditable</code> and <code>execCommand</code>, which
      vary between browsers. Test selection, paste and undo in the browsers you support, and on
      mobile. See <RouterLink :to="{ name: 'vw-troubleshooting' }">Troubleshooting</RouterLink> for
      the common cases.
    </p>
  </section>
</template>
