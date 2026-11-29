import { defineConfig, defineDocs } from 'fumadocs-mdx/config';

export const docs = defineDocs({
  dir: 'content/docs',
});

/**
 * Lazy loading only ever loads the bundled languages; the list names every language the content uses, so one it
 * lacks fails the build with "Language `x` not found", which is the cue to add it here. `text` needs no grammar.
 */
export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      lazy: false,
      langs: [
        'cpp',
        'powershell',
        'bash',
        'ini',
        'json',
        'python',
        'ts',
        'tsx',
        'js',
        'yaml',
      ],
    },
  },
});
