import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import {
  containsHtmlTag,
  forumMarkdownViolation,
} from './forum-content.validator';
import {
  CreatePostDto,
  CreateTopicDto,
  UpdatePostDto,
  UpdateTopicDto,
} from './forums-command.dto';

describe('forum content validation (VAPT 7.3 / 7.7)', () => {
  it.each([
    // HTML injection proof of concept
    '<a href="javascript:alert(1)">Click Here</a>\n<button onclick="alert(1)">Click Me</button>\n<div onmouseover="alert(1)">Hover Here</div>',
    // Stored XSS proof of concept
    '<img src=x onerror=alert(1)>\n"-eval("window[\'pro\'%2B\'mpt\'](8)")-"',
    '<svg onload=setInterval(function(){d=document;z=d.createElement("script")})>',
    '<iframe srcdoc="<svg/onload=alert(1)>"></iframe>',
    '<script src=//brutelogic.com.br/1.js></script>',
    '<!-- hidden -->',
    '<div\nonmouseover="alert(1)">split tag</div>',
    '<u onclick="alert(1)">editor tag with handler</u>',
    '<span data-forum-size="16" style="position:fixed">overlay</span>',
    '<p align="center" onmouseover="alert(1)">x</p>',
  ])('rejects raw HTML: %s', (content) => {
    expect(forumMarkdownViolation(content)).toMatch(/HTML is not allowed/);
  });

  it.each([
    '[Click](javascript:alert(1))',
    '[Click]( JaVaScRiPt:alert(1))',
    '[Click](<javascript:alert(1)>)',
    '[Click](jav&#x61;script:alert(1))',
    '[Click](<java\tscript:alert(1)>)',
    '![x](data:text/html;base64,PHNjcmlwdD4=)',
    '[ref]\n\n[ref]: javascript:alert(1)',
  ])('rejects script-capable links: %s', (content) => {
    expect(forumMarkdownViolation(content)).toBeDefined();
  });

  it.each([
    'Plain **Markdown** with _emphasis_ and a [link](https://www.topcoder.com).',
    'Editor formatting: <u>under</u>, <span data-forum-size="20">big</span>',
    '<p align="center">centered</p>\n<p align="right">right</p>',
    'Line<br>break and <br/> and <br />',
    'Attachment ![shot.png](<https://api.topcoder-dev.com/v6/uploads/files/abcdefghijklmnopqrstuvwxyz012345>)',
    'Autolinks <https://www.topcoder.com> and <support@topcoder.com> and [mail](mailto:a@b.co)',
    'Inline code `<img src=x onerror=alert(1)>` is literal',
    '```html\n<script>alert(1)</script>\n<div onclick="x">code</div>\n```',
    '~~~\n<iframe></iframe>\n~~~',
    'Comparisons a < b and c > d are fine, as is x<3 and 5>y.',
    '@member mentions and #hashtags',
  ])('accepts safe content: %s', (content) => {
    expect(forumMarkdownViolation(content)).toBeUndefined();
  });

  it('detects HTML tags in plain-text titles', () => {
    expect(containsHtmlTag('<script>alert(123)</script>')).toBe(true);
    expect(containsHtmlTag('<img src=x onerror=alert(1)>')).toBe(true);
    expect(containsHtmlTag('Question about a < b > c')).toBe(false);
    expect(containsHtmlTag('Why does List<String> fail?')).toBe(true);
  });

  it('applies the policy to topic and post command DTOs', async () => {
    const errors = async (cls: new () => object, body: object) =>
      (await validate(plainToInstance(cls, body))).flatMap((error) =>
        Object.keys(error.constraints ?? {}),
      );

    expect(
      await errors(CreateTopicDto, {
        title: '<script>alert(123)</script>',
        content: '<img src=x onerror=alert(1)>',
      }),
    ).toEqual(
      expect.arrayContaining(['isPlainForumText', 'isSafeForumMarkdown']),
    );
    expect(
      await errors(UpdateTopicDto, { title: '<b>bold title</b>' }),
    ).toEqual(['isPlainForumText']);
    expect(
      await errors(CreatePostDto, {
        content: '<a href="javascript:alert(1)">Click Here</a>',
      }),
    ).toEqual(['isSafeForumMarkdown']);
    expect(
      await errors(UpdatePostDto, { content: '<div onmouseover="x">' }),
    ).toEqual(['isSafeForumMarkdown']);
    expect(
      await errors(CreateTopicDto, {
        title: 'Clarification on scoring',
        content: 'Is <u>this</u> in scope? See `<div>` usage.',
      }),
    ).toEqual([]);
  });

  it('explains the rejection in the validation message', async () => {
    const [error] = await validate(
      plainToInstance(CreatePostDto, { content: 'Hi <img src=x>' }),
    );
    expect(error.constraints?.isSafeForumMarkdown).toBe(
      'HTML is not allowed in forum posts (found "<img src=x>"). Use Markdown formatting, or wrap code in backticks.',
    );
  });
});
