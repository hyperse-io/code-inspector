import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/plugins/lucide-icons';
import { defineDocs } from 'fumadocs-mdx/macro';

/**
 * The docs collection.
 *
 * Fumadocs MDX 16 declares collections here with the Macro API instead of in
 * `source.config.ts`; the bundler plugin rewrites this call into imports of the
 * content files, so nothing is generated into `.source` anymore.
 *
 * The call has to be assigned to a top-level `const` with an inline options
 * object — the plugin reads it statically.
 */
const docs = defineDocs({
  dir: 'content/docs',
});

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  // Resolves the `icon` frontmatter field into a Lucide React element for the
  // sidebar. Without this the value stays a string and renders as nothing.
  plugins: [lucideIconsPlugin()],
});
