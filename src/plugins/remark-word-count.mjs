import { toString } from 'mdast-util-to-string';

export function remarkWordCount() {
  return function (tree, file) {
    let inWritingSection = false;
    let writingText = '';

    for (const node of tree.children) {
      if (node.type === 'html') {
        if (/<section\b[^>]*\bclass=["'][^"']*\bwriting-section\b[^"']*["'][^>]*>/i.test(node.value)) {
          inWritingSection = true;
          const inner = node.value
            .replace(/^<section\b[^>]*>/i, '')
            .replace(/<\/section>\s*$/i, '');
          writingText += ` ${inner}`;
          if (/<\/section>\s*$/i.test(node.value)) {
            inWritingSection = false;
          }
          continue;
        }

        if (/<\/section\s*>/i.test(node.value)) {
          inWritingSection = false;
          continue;
        }
      }

      if (inWritingSection) {
        writingText += ` ${toString(node)}`;
      }
    }

    const plainText = writingText
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const words = plainText ? plainText.split(' ') : [];

    file.data.astro ??= {};
    file.data.astro.frontmatter ??= {};
    file.data.astro.frontmatter.wordCount = words.length;
  };
}