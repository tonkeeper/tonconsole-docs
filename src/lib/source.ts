import { llms, loader } from 'fumadocs-core/source';
import { icons } from 'lucide-react';
import { createElement } from 'react';
import { docsRoute } from './shared';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema.extend({
      seoTitle: pageSchema.shape.title.optional(),
      seoDescription: pageSchema.shape.description,
    }),
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  icon: resolveIcon,
});

// Lucide icon names from meta.json / frontmatter. TriangleAlert marks a
// discontinued section, so it is drawn in the warning color.
function resolveIcon(name: string | undefined) {
  if (!name) return;
  const Icon = icons[name as keyof typeof icons];
  if (!Icon) {
    console.warn(`Unknown icon: ${name}`);
    return;
  }
  return createElement(Icon, name === 'TriangleAlert' ? { className: 'text-amber-500' } : undefined);
}

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
});
