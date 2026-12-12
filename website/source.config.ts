import { rehypeCodeDefaultOptions } from 'fumadocs-core/mdx-plugins';
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins/remark-mdx-mermaid';
import { remarkNpm } from 'fumadocs-core/mdx-plugins/remark-npm';
import { remarkSteps } from 'fumadocs-core/mdx-plugins/remark-steps';
import { defineConfig } from 'fumadocs-mdx/config';
import { transformerTwoslash } from 'fumadocs-twoslash';
import { remarkAutoTypeTable } from 'fumadocs-typescript';

/**
 * Global MDX options only.
 *
 * Since Fumadocs MDX 16 the collections themselves are declared in app code
 * with the Macro API — see `src/lib/source.ts`. `defineDocs` is no longer
 * exported from `fumadocs-mdx/config`, and nothing generated is written to
 * `.source` anymore.
 */
export default defineConfig({
  mdxOptions: {
    // `remarkMdxMermaid` rewrites ```mermaid fences into `<Mermaid />`, which is
    // registered in `mdx-components.tsx`.
    remarkPlugins: [
      remarkAutoTypeTable,
      remarkSteps,
      remarkNpm,
      remarkMdxMermaid,
    ],
    rehypeCodeOptions: {
      ...rehypeCodeDefaultOptions,
      transformers: [
        ...(rehypeCodeDefaultOptions.transformers ?? []),
        transformerTwoslash({
          throws: false,
          twoslashOptions: {
            handbookOptions: {
              // The docs contain illustrative snippets that intentionally omit
              // required options and reference undefined placeholders.
              //
              // `noErrors` suppresses the red squiggle output entirely.
              // Note: `noErrorValidation` alone is NOT enough — it only skips
              // the "expected errors must be annotated" check and still
              // renders diagnostics.
              noErrors: true,
              noErrorValidation: true,
            },
          },
          onTwoslashError: (error, code, lang) => {
            console.warn(
              `\n[twoslash] ${lang} FAILED:\n${String(
                (error as Error)?.message ?? error
              ).slice(0, 600)}\n`
            );
            return undefined;
          },
        }),
      ],
    },
  },
});
