<script setup lang="ts">
import CodeTabs from '@/components/visual_weaver/CodeTabs.vue'

const flask = `"""
VisualWeaver with Flask.
Static files: copy dist/visual-weaver.css + dist/visual-weaver.umd.js into static/
"""
from flask import Flask, render_template_string, request

app = Flask(__name__)

EDITOR_TEMPLATE = """
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="{{ url_for('static', filename='visual-weaver.css') }}">
</head>
<body>
  <form method="post" action="/save">
    <div id="editor"></div>
    <input type="hidden" name="content" id="content">
    <button type="submit">Save</button>
  </form>

  <script src="{{ url_for('static', filename='visual-weaver.umd.js') }}"><\/script>
  <script>
    const editor = new VisualWeaver('#editor', {
      height: 320,
      mode: 'both',
      onChange: (html) => { document.getElementById('content').value = html; }
    });
  <\/script>
</body>
</html>
"""

@app.route('/')
def index():
    return render_template_string(EDITOR_TEMPLATE)

@app.route('/save', methods=['POST'])
def save():
    content = request.form.get('content', '')
    # Sanitize before storing or rendering.
    return content`

const django = `"""VisualWeaver with Django.
Static: copy dist/visual-weaver.css + dist/visual-weaver.umd.js into static/
"""
from django.shortcuts import render
from django.utils.html import strip_tags

def post_form(request):
    if request.method == 'POST':
        content = request.POST.get('content', '')
        # Post.objects.create(content=content)
        return render(request, 'post_form.html', {'saved': content})
    return render(request, 'post_form.html')`

const djangoTemplate = `{% load static %}
<!doctype html>
<html>
<head>
  <link rel="stylesheet" href="{% static 'visual-weaver.css' %}">
</head>
<body>
  <form method="post">{% csrf_token %}
    <div id="editor"></div>
    <input type="hidden" name="content" id="content">
    <button type="submit">Save</button>
  </form>

  <script src="{% static 'visual-weaver.umd.js' %}"><\/script>
  <script>
    const editor = new VisualWeaver('#editor', {
      height: 320,
      mode: 'both',
      onChange: (html) => { document.getElementById('content').value = html; }
    });
  <\/script>
</body>
</html>`

const assets = `# from the repository root
mkdir -p static
cp dist/visual-weaver.css     static/visual-weaver.css
cp dist/visual-weaver.umd.js  static/visual-weaver.umd.js`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Integrations</p>
    <h1>Python</h1>
    <p class="docs-lead">
      Server-rendered pages with Flask or Django. Serve the two built assets from your static folder
      and initialize the editor from a script tag.
    </p>
  </header>

  <section>
    <h2>Copy the static assets</h2>
    <p>Both frameworks serve the editor's CSS and JavaScript as static files.</p>
    <pre><code>{{ assets }}</code></pre>
    <div class="docs-callout is-info">
      <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
      <div>
        <strong>No bundler needed</strong>
        <p>
          Server-rendered pages use the browser bundle, which exposes <code>VisualWeaver</code>
          globally. The textarea or hidden input carries the HTML back to your view.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>Flask</h2>
    <p>
      A single-file example with a form post. The editor mirrors its HTML into a hidden field on
      every change, so the POST body contains the content.
    </p>
    <CodeTabs label="Flask" :tabs="[{ label: 'App', icon: 'python', code: flask }]" />
  </section>

  <section>
    <h2>Django</h2>
    <p>
      The view is ordinary Django; the work happens in the template, which uses
      <code>{% static %}</code> to resolve the assets.
    </p>
    <CodeTabs
      label="Django"
      :tabs="[
        { label: 'View', icon: 'python', code: django },
        { label: 'Template', icon: 'code', code: djangoTemplate },
      ]"
    />
  </section>

  <section>
    <h2>Handling the submitted HTML</h2>
    <div class="docs-callout is-danger">
      <i class="fa-solid fa-shield-halved" aria-hidden="true"></i>
      <div>
        <strong>Sanitize on the server</strong>
        <p>
          Never store or render submitted HTML unchecked. Visual Weaver's client-side filtering is
          not a security boundary. Strip or allow-list tags with a library such as
          <code>bleach</code> (Flask) or <code>nh3</code> (Django) before saving.
        </p>
      </div>
    </div>
    <ul>
      <li>Read the hidden field or the textarea value from the POST body.</li>
      <li>Sanitize with a strict allow-list of tags and attributes.</li>
      <li>Store the sanitized HTML in a text column.</li>
      <li>Escape with <code>textContent</code> when showing raw source in a template.</li>
    </ul>
  </section>

  <section>
    <h2>Optional math</h2>
    <p>
      To enable LaTeX formulas on a server-rendered page, load KaTeX before the editor and pass
      <code>math: true</code>:
    </p>
    <pre><code>&lt;script src="https://cdn.jsdelivr.net/npm/katex@0.16.33/dist/katex.min.js"&gt;&lt;/script&gt;
&lt;script src="static/visual-weaver.umd.js"&gt;&lt;/script&gt;
&lt;script&gt;
  new VisualWeaver('#editor', { math: true });
&lt;/script&gt;</code></pre>
    <p>Saved formulas are MathML, so the published page renders them without KaTeX.</p>
  </section>
</template>
