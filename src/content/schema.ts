import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const contentText = text.refine(value => !/<\/?[a-z][^>]*>/i.test(value), 'Передавайте текст без HTML; оформление принадлежит компоненту.');
const href = text.refine(value => value !== '#' && /^(?:\/(?!\/)|#[a-zA-Z]|https?:\/\/|mailto:|tel:)/.test(value), 'Укажите существующую страницу, якорь или канал связи вместо «#».');
const link = z.strictObject({ label: contentText, href });
const photo = z.strictObject({ src: text, alt: contentText });
const common = { aliases: z.array(text.regex(/^[a-zA-Z][\w-]*$/)).optional(), id: text.regex(/^[a-zA-Z][\w-]*$/, 'Якорь должен начинаться с буквы и содержать только буквы, цифры, _ и -.').optional(), navLabel: contentText.nullable().optional() };
const heading = { heading: contentText, accent: contentText.optional(), description: contentText.optional(), descriptionLinks: z.array(link).optional() };
const item = z.strictObject({ title: contentText, description: contentText });
const task = item.extend({ note: contentText.optional(), noteLabel: contentText.optional() });
const direction = item.extend({ href: href.optional(), tags: contentText.optional(), badge: contentText.optional() });
const price = item.extend({ label: contentText });
const processItem = item.extend({ duration: contentText, label: contentText, detail: contentText });
const stage = item.extend({ short: contentText, phase: contentText, image: text, duration: contentText.optional(), label: contentText.optional(), detail: contentText.optional() });
const card = item.extend({ label: contentText.optional(), detail: contentText.optional(), note: contentText.optional(), cta: link.optional() });
const featured = z.strictObject({ title: contentText, description: contentText, label: contentText.optional(), cta: link.optional() });

export const caseSchema = z.strictObject({
  title: text, description: text, image: text, placeholder: text, slotId: text,
  label: text, sector: text, value: z.number(), metric: text, href: href.optional(),
});
export type CaseCard = z.infer<typeof caseSchema>;

export const blockSchema = z.discriminatedUnion('type', [
  z.strictObject({ type: z.literal('hero'), ...common, ...heading, description: contentText, accentPrefix: contentText.optional(),
    additionalLabel: contentText.optional(), additionalAccent: contentText.optional(), breadcrumbLabel: contentText.optional(), breadcrumbs: z.array(link).optional(),
    primaryCTA: link.optional(), secondaryCTA: link.optional(),
    visualPreset: z.enum(['performance', 'static']).default('performance'),
    particleShape: z.enum(['pyramid', 'direct', 'target', 'spiral', 'avito', 'hourglass']).default('pyramid'),
  }),
  z.strictObject({ type: z.literal('seo-hub'), ...common,
    approach: z.array(item).min(1), work: z.array(stage).min(1),
    metrics: z.array(item.extend({ required: contentText })).min(1),
    pricing: z.array(z.strictObject({ name: contentText, budget: contentText, price: contentText, description: contentText })).min(1),
    directions: z.array(item.extend({ label: contentText, href })).min(1), notFor: contentText,
  }),
  z.strictObject({ type: z.literal('blog'), ...common, heading: contentText,
    posts: z.array(z.strictObject({ image: text, date: contentText, title: contentText, description: contentText, section: contentText, href: href.optional() })).min(1).max(3, 'BlogArticles показывает максимум три публикации; разделите подборку на блоки.'),
    allHref: href.optional(), allLabel: contentText.optional(),
  }),
  z.strictObject({ type: z.literal('cases'), ...common, heading: contentText, accent: contentText.optional(), caseIds: z.array(text).min(1), cardCTA: link.optional(), cta: link.optional(), note: contentText.optional() }),
  z.strictObject({ type: z.literal('faq'), ...common, ...heading, cta: link.optional(), items: z.array(z.strictObject({ question: contentText, answer: contentText })).min(1) }),
  z.strictObject({ type: z.literal('tasks'), ...common, ...heading, photo,
    lead: contentText.optional(), reverse: z.boolean().optional(), caption: contentText.optional(), cta: link.optional(), items: z.array(task).min(1) }),
  z.strictObject({ type: z.literal('expert'), ...common, heading: contentText, accent: contentText.optional() }),
  z.strictObject({ type: z.literal('contacts'), ...common, ...heading, submitLabel: contentText.optional(),
    serviceRequest: z.boolean().default(false), scenarioOptions: z.array(contentText).min(1).default(['Не определились', 'Запуск', 'Улучшение текущего продвижения']),
    brief: z.strictObject({ heading: contentText, description: contentText, secondLine: contentText.optional(), cta: link.optional() }).optional(),
  }),
  z.strictObject({ type: z.literal('matrix'), ...common, ...heading, items: z.array(item).min(1), note: contentText.optional(), ariaLabel: contentText.optional() }),
  z.strictObject({ type: z.literal('process'), ...common, ...heading, items: z.array(processItem).min(1), carousel: z.boolean().optional(), note: contentText.optional() }),
  z.strictObject({ type: z.literal('directions'), ...common, ...heading, items: z.array(direction).min(1), featured: featured.optional() }),
  z.strictObject({ type: z.literal('budget'), ...common, ...heading, principle: contentText, principleDescription: contentText,
    items: z.array(item.extend({ label: contentText, featured: z.boolean().optional(), href: href.optional() })).min(1) }),
  z.strictObject({ type: z.literal('cards'), ...common, ...heading, items: z.array(card).min(1), featured: featured.optional(), note: contentText.optional() }),
  z.strictObject({ type: z.literal('channel-fit'), ...common, ...heading, kicker: contentText.optional(), paragraphs: z.array(contentText).min(1), cta: link.optional() }),
  z.strictObject({ type: z.literal('metrics'), ...common, ...heading, items: z.array(item).min(1), note: contentText.optional() }),
  z.strictObject({ type: z.literal('timeline'), ...common, ...heading, items: z.array(stage).min(1), note: contentText.optional() }),
  z.strictObject({ type: z.literal('pricing'), ...common, ...heading, items: z.array(price).min(1), extra: price.extend({ href: href.optional(), cta: contentText.optional() }).optional() }),
  z.strictObject({ type: z.literal('packages'), ...common, ...heading, items: z.array(z.strictObject({ name: contentText, budget: contentText, price: contentText, detail: contentText })).min(1), note: contentText.optional(), cta: link.optional() }),
  z.strictObject({ type: z.literal('analytics'), ...common, ...heading, image: text, imageAlt: contentText }),
  z.strictObject({ type: z.literal('certificates'), ...common, items: z.array(photo).min(1) }),
  z.strictObject({ type: z.literal('team'), ...common }),
]);
export type ContentBlock = z.infer<typeof blockSchema>;

const metadata = { title: text, description: text, noindex: z.boolean().default(false) };
const blocks = z.array(blockSchema).superRefine((items, ctx) => {
  for (const type of ['hero', 'contacts', 'team', 'seo-hub']) {
    if (items.filter(item => item.type === type).length > 1) ctx.addIssue({ code: 'custom', message: `Блок «${type}» может появиться на странице один раз.` });
  }
  const counts = new Map<string, number>(), ids = new Set<string>();
  for (const [index, block] of items.entries()) {
    const count = (counts.get(block.type) ?? 0) + 1; counts.set(block.type, count);
    const id = block.id ?? (count === 1 ? block.type : `${block.type}-${count}`);
    const nested = block.type === 'seo-hub' ? ['approach','work','measurement','pricing','directions','not-for'].map(key => block.id ? `${id}-${key}` : key) : [];
    for (const key of [id, ...(block.aliases ?? []), ...nested]) {
      if (ids.has(key)) ctx.addIssue({ code: 'custom', path: [index, 'id'], message: `Якорь «${key}» уже используется на странице, включая вложенные секции.` });
      ids.add(key);
    }
  }
});
export const seoSchema = z.strictObject({ ...metadata, blocks: blocks.refine(items => items.length > 0, 'Добавьте хотя бы один блок страницы.') });
export const serviceSchema = seoSchema;
export const articleSchema = z.strictObject({ ...metadata, cover: photo.optional(), blocks: blocks.refine(items => items.every(item => item.type !== 'hero'), 'Заголовок статьи задаётся полем title.').default([]) });
