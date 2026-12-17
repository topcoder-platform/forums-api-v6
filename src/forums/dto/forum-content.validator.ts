import { ValidateBy, ValidationOptions } from 'class-validator';

/**
 * Raw HTML the platform-ui forum editor toolbar emits (underline, alignment,
 * and text size). Everything else must be written as Markdown.
 */
const ALLOWED_EDITOR_TAGS: readonly RegExp[] = [
  /^<\/?u>$/i,
  /^<p(?: align="(?:left|center|right)")?>$/i,
  /^<\/p>$/i,
  /^<span data-forum-size="(?:12|14|16|18|20|24)">$/i,
  /^<\/span>$/i,
  /^<br ?\/?>$/i,
  // Markdown autolinks and pointy-bracket link destinations, e.g. attachments.
  /^<(?:https?:\/\/|mailto:)[^\s<>"'`]*>$/i,
  /^<[A-Za-z0-9.!#$%&*+=?^_{|}~-]+@[A-Za-z0-9.-]+>$/,
];

/** Complete tag-like tokens: elements, closing tags, comments, declarations, autolinks. */
const HTML_TOKEN = /<[A-Za-z/!?][^<>]*>/g;

/** Script-capable URL schemes, checked after entity decoding and whitespace removal. */
const UNSAFE_SCHEME = /^(?:javascript|vbscript|data|livescript):/i;

/**
 * Removes fenced code blocks and inline code spans, where markup is literal
 * text and is rendered escaped.
 */
function withoutCode(markdown: string): string {
  return markdown
    .replace(
      // An unclosed fence runs to the end of the document, as in CommonMark.
      /^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:\n {0,3}\1[`~]*[ \t]*(?=\n|$)|(?![\s\S]))/gm,
      '',
    )
    .replace(/(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/g, '');
}

/** Decodes numeric and named-colon entities that browsers accept in URLs. */
function decodeUrlEntities(value: string): string {
  return value
    .replace(/&#x([0-9a-f]+);?/gi, (_m, hex: string) =>
      String.fromCodePoint(Number.parseInt(hex, 16)),
    )
    .replace(/&#(\d+);?/g, (_m, dec: string) =>
      String.fromCodePoint(Number.parseInt(dec, 10)),
    )
    .replace(/&colon;?/gi, ':')
    .replace(/&(?:tab|newline);?/gi, '');
}

/** True when a Markdown link destination uses a script-capable scheme. */
function unsafeDestination(destination: string): boolean {
  const normalized = decodeUrlEntities(destination)
    // Browsers ignore ASCII whitespace and control characters inside schemes.
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000- \u007f]+/g, '');
  return UNSAFE_SCHEME.test(normalized.replace(/^<+/, ''));
}

/**
 * Describes why forum Markdown is unsafe, or returns undefined when it is
 * acceptable. Guards against stored HTML injection and XSS (VAPT 7.3/7.7).
 * @param markdown post content.
 * @returns rejection reason, or undefined for safe content.
 */
export function forumMarkdownViolation(markdown: string): string | undefined {
  const text = withoutCode(markdown);
  const tag = (text.match(HTML_TOKEN) ?? []).find(
    (token) => !ALLOWED_EDITOR_TAGS.some((pattern) => pattern.test(token)),
  );
  if (tag) {
    return `HTML is not allowed in forum posts (found "${tag.slice(0, 40)}"). Use Markdown formatting, or wrap code in backticks.`;
  }

  const destinations = [
    // Inline links and images: [label](destination "title")
    // Pointy-bracket destinations may contain spaces and tabs.
    ...Array.from(
      text.matchAll(/\]\(\s*(<[^>\n]*>?|[^\s)]+)/g),
      (match) => match[1],
    ),
    // Reference definitions: [label]: destination
    ...Array.from(
      text.matchAll(/^ {0,3}\[[^\]\n]+\]:\s*(\S+)/gm),
      (match) => match[1],
    ),
  ];
  if (destinations.some(unsafeDestination)) {
    return 'Links in forum posts must use http, https, or mailto URLs.';
  }

  return undefined;
}

/** True when a plain-text field (such as a topic title) contains HTML tags. */
export function containsHtmlTag(value: string): boolean {
  return new RegExp(HTML_TOKEN.source).test(value);
}

/** Rejects forum Markdown containing raw HTML or script-capable links. */
export function IsSafeForumMarkdown(
  options?: ValidationOptions,
): PropertyDecorator {
  return ValidateBy(
    {
      name: 'isSafeForumMarkdown',
      validator: {
        validate: (value: unknown) =>
          typeof value !== 'string' || !forumMarkdownViolation(value),
        defaultMessage: (args) =>
          typeof args?.value === 'string'
            ? (forumMarkdownViolation(args.value) ?? 'Invalid forum content.')
            : 'Invalid forum content.',
      },
    },
    options,
  );
}

/** Rejects plain-text forum fields containing HTML tags. */
export function IsPlainForumText(
  options?: ValidationOptions,
): PropertyDecorator {
  return ValidateBy(
    {
      name: 'isPlainForumText',
      validator: {
        validate: (value: unknown) =>
          typeof value !== 'string' || !containsHtmlTag(value),
        defaultMessage: (args) =>
          `${args?.property ?? 'Value'} must be plain text without HTML tags.`,
      },
    },
    options,
  );
}
