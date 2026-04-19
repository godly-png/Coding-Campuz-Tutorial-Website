export const stripHtml = (html = '') =>
  html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim();

export const decodeEntities = (text = '') =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ');

export const boldCompilerTerms = (text = '') => {
  if (!text) return '';
  return text.replace(/(Compiler|Compilers|Editor|Sandbox)/gi, '<strong style="color: #4FAEFF;">$1</strong>');
};

export const normalizeSnippet = (text = '') =>
  text
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}();,:<>/=+-])\s*/g, '$1')
    .trim();

export const truncateText = (text = '', maxLength = 140) =>
  text.length > maxLength ? `${text.slice(0, maxLength - 3).trim()}...` : text;

export const slugify = (text = '') =>
  text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
