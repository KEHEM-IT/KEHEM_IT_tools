<script setup lang="ts">
const install = `# copy the built assets into the plugin folder
mkdir -p wp-content/plugins/visual-weaver/assets
cp dist/visual-weaver.css     wp-content/plugins/visual-weaver/assets/
cp dist/visual-weaver.umd.js  wp-content/plugins/visual-weaver/assets/
cp frameworks/wordpress/visual-weaver.php wp-content/plugins/visual-weaver/`

const shortcode = `[visual_weaver height="360" placeholder="Write your post…" mode="both"]`

const shortcodeAll = `[visual_weaver
  height="360"
  placeholder="Write your post…"
  mode="both"
  name="weave_content"
  value=""
  disabled_tools="video,table"]`

const plugin = `<?php
/**
 * Plugin Name:       Visual Weaver
 * Description:       Free open-source WYSIWYG rich text editor. Works anywhere.
 * Version:           1.2.0
 * Author:            Visual Weaver Contributors
 * License:           MIT
 * Text Domain:       visual-weaver
 */

if (!defined('ABSPATH')) exit;

define('VISUAL_WEAVER_VERSION', '1.2.0');
define('VISUAL_WEAVER_URL', plugin_dir_url(__FILE__));
define('VISUAL_WEAVER_PATH', plugin_dir_path(__FILE__));

/**
 * Shortcode: [visual_weaver height="300" placeholder="Write…"] — renders the editor anywhere.
 */
function visual_weaver_shortcode($atts) {
    $atts = shortcode_atts([
        'height' => '300',
        'placeholder' => 'Write something…',
        'mode' => 'both',
        'name' => 'weave_content',
        'value' => '',
        'disabled_tools' => '',
    ], $atts, 'visual_weaver');

    wp_enqueue_style('visual-weaver', VISUAL_WEAVER_URL . 'assets/visual-weaver.css', [], VISUAL_WEAVER_VERSION);
    wp_enqueue_script('visual-weaver', VISUAL_WEAVER_URL . 'assets/visual-weaver.umd.js', [], VISUAL_WEAVER_VERSION, true);

    $id = 'visual-weaver-' . wp_generate_password(6, false);
    $html  = '<textarea id="' . esc_attr($id) . '" name="' . esc_attr($atts['name']) . '">' . esc_textarea($atts['value']) . '</textarea>';
    $html .= '<div id="' . esc_attr($id) . '-mount"></div>';

    $disabled_tools = array_values(array_filter(array_map('sanitize_key', explode(',', $atts['disabled_tools']))));

    $options = wp_json_encode([
        'height' => intval($atts['height']),
        'placeholder' => $atts['placeholder'],
        'mode' => $atts['mode'],
        'disabledTools' => $disabled_tools,
    ], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);

    $html .= '<script>document.addEventListener("DOMContentLoaded",function(){new VisualWeaver("#' . esc_js($id) . '",' . $options . ');});<\/script>';
    return $html;
}
add_shortcode('visual_weaver', 'visual_weaver_shortcode');`

const themeUse = `<?php
// In a template, print the shortcode from PHP instead of the editor text.
echo do_shortcode('[visual_weaver height="420" name="weave_content"]');
?>

<?php
// Read it back on save.
$content = wp_kses_post( wp_unslash( $_POST['weave_content'] ?? '' ) );
update_post_meta( get_the_ID(), 'weave_content', $content );`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Integrations</p>
    <h1>WordPress</h1>
    <p class="docs-lead">
      A shortcode-based plugin file that enqueues the assets and renders an editor anywhere a
      shortcode is allowed.
    </p>
  </header>

  <section>
    <h2>Install the plugin file</h2>
    <p>
      Copy the built assets and the plugin file from the repository into
      <code>wp-content/plugins/visual-weaver/</code>.
    </p>
    <pre><code>{{ install }}</code></pre>
    <p>Then activate <strong>Visual Weaver</strong> on the Plugins screen.</p>
  </section>

  <section>
    <h2>Shortcode</h2>
    <p>Drop the shortcode into any post, page or widget that runs shortcodes:</p>
    <pre><code>{{ shortcode }}</code></pre>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Attribute</th>
            <th scope="col">Default</th>
            <th scope="col">Maps to</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>height</code></td>
            <td><code>300</code></td>
            <td><code>height</code> option</td>
          </tr>
          <tr>
            <td><code>placeholder</code></td>
            <td>Write something…</td>
            <td><code>placeholder</code> option</td>
          </tr>
          <tr>
            <td><code>mode</code></td>
            <td><code>both</code></td>
            <td><code>mode</code> option</td>
          </tr>
          <tr>
            <td><code>name</code></td>
            <td><code>weave_content</code></td>
            <td>Textarea <code>name</code> for form posts</td>
          </tr>
          <tr>
            <td><code>value</code></td>
            <td>Empty</td>
            <td>Initial HTML</td>
          </tr>
          <tr>
            <td><code>disabled_tools</code></td>
            <td>Empty</td>
            <td>Comma-separated <code>disabledTools</code></td>
          </tr>
        </tbody>
      </table>
    </div>
    <pre><code>{{ shortcodeAll }}</code></pre>
  </section>

  <section>
    <h2>The plugin file</h2>
    <p>
      The shortcode builds a textarea with your chosen <code>name</code>, enqueues the stylesheet
      and the browser bundle at the plugin version, and initializes the editor on
      <code>DOMContentLoaded</code>. Options are encoded with <code>wp_json_encode</code> and hex
      flags so the inline script stays safe.
    </p>
    <pre><code>{{ plugin }}</code></pre>
    <div class="docs-callout is-tip">
      <i class="fa-solid fa-lightbulb" aria-hidden="true"></i>
      <div>
        <strong>Multiple editors</strong>
        <p>
          Every shortcode instance receives its own generated id, so a page can hold more than one
          editor with independent options.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>Reading the content in a theme</h2>
    <p>
      The textarea carries the content into a form post. When you handle the save yourself, sanitize
      with <code>wp_kses_post</code> before storing.
    </p>
    <pre><code>{{ themeUse }}</code></pre>
    <div class="docs-callout is-warn">
      <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
      <div>
        <strong>Sanitize on save</strong>
        <p>
          Visual Weaver's own filtering is not a security boundary. Use
          <code>wp_kses_post()</code> (or a stricter allow-list) before writing the HTML to the
          database or rendering it.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>Notes</h2>
    <ul>
      <li>
        The plugin file is versioned separately from the npm package; both come from the same
        repository.
      </li>
      <li>Assets are enqueued only on pages where the shortcode is present.</li>
      <li>
        For a block-editor workflow, use the shortcode inside a Shortcode block or render it from
        PHP in your template.
      </li>
    </ul>
  </section>
</template>
