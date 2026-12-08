import { type SiteLocale } from '@/lib/site-copy'
import { type RichText, type RichTextMarkDef } from '@/types/content'

export type IntroContent = {
  body: RichText
  availabilityText?: string
  avatarSrc: string
  avatarAlt: string
}

function paragraphsToPortableText(paragraphs: string[]): RichText {
  return paragraphs.map((text, index) => ({
    _key: `intro-${index}`,
    _type: 'block',
    style: 'normal',
    children: [
      {
        _key: `intro-${index}-span`,
        _type: 'span',
        text,
        marks: [],
      },
    ],
    markDefs: [],
  }))
}

function createBlock(
  key: string,
  children: Array<{ text: string; marks?: string[] }>,
  markDefs: RichTextMarkDef[] = [],
): RichText[number] {
  return {
    _key: key,
    _type: 'block',
    style: 'normal',
    children: children.map((child, index) => ({
      _key: `${key}-span-${index}`,
      _type: 'span',
      text: child.text,
      marks: child.marks ?? [],
    })),
    markDefs,
  }
}

const introContent: Record<SiteLocale, IntroContent> = {
  en: {
    body: [
      ...paragraphsToPortableText([
        "I've done product design for 7 years. Now I ship products from zero to one with AI: I take a project from idea through development to its first organic traffic.",
        "I'm not just vibe coding. I understand the architecture and the whole cycle, from design to production.",
        "I've tested my organic traffic method on several of my own projects. Paid traffic is a different job: it needs marketing and gets scaled per project.",
        'Latest project: HireClover, an AI job aggregator, built solo and live with real users.',
      ]),
      createBlock(
        'intro-topnetics-en',
        [
          { text: "Right now I'm a product designer at " },
          { text: 'Topnetics', marks: ['topnetics-link'] },
          { text: ', where I design interfaces and build AI into products.' },
        ],
        [
          {
            _key: 'topnetics-link',
            _type: 'company',
            href: 'https://topnetics.com',
            name: 'Topnetics',
            favicon: 'https://topnetics.com/favicon-v2.png',
            description:
              'Technical co-founding team for AI, blockchain and fintech startups in the UAE and GCC: CTO as a Service, R&D sprints, venture building.',
          },
        ],
      ),
    ],
    availabilityText: 'Open to work',
    avatarSrc: '/logo.JPG',
    avatarAlt: 'Vadym Mirvald avatar',
  },
  ru: {
    body: [
      ...paragraphsToPortableText([
        'Семь лет занимаюсь продуктовым дизайном. Теперь запускаю продукты с нуля с помощью ИИ: веду проект от идеи через разработку до первого органического трафика.',
        'Это не просто vibe coding. Я понимаю архитектуру и весь цикл, от дизайна до продакшена.',
        'Свой метод органического трафика я проверил на нескольких своих проектов. Платный трафик это отдельная работа: нужен маркетинг, и масштабируется он под каждый проект.',
        'Последний проект: HireClover, ИИ-агрегатор вакансий. Сделал один, работает с реальными пользователями.',
      ]),
      createBlock(
        'intro-topnetics-ru',
        [
          { text: 'Сейчас работаю продуктовым дизайнером в ' },
          { text: 'Topnetics', marks: ['topnetics-link'] },
          { text: ', где проектирую интерфейсы и внедряю ИИ в продукты.' },
        ],
        [
          {
            _key: 'topnetics-link',
            _type: 'company',
            href: 'https://topnetics.com',
            name: 'Topnetics',
            favicon: 'https://topnetics.com/favicon-v2.png',
            description:
              'Техническая команда-соосновать для AI-, блокчейн- и fintech-стартапов в ОАЭ и странах Персидского залива: CTO as a Service, R&D-спринты, venture building.',
          },
        ],
      ),
    ],
    availabilityText: 'Open to work',
    avatarSrc: '/logo.JPG',
    avatarAlt: 'Аватар Vadym Mirvald',
  },
  ua: {
    body: [
      ...paragraphsToPortableText([
        'Сім років займаюся продуктовим дизайном. Тепер запускаю продукти з нуля за допомогою ШІ: веду проєкт від ідеї через розробку до перших органічних відвідувачів.',
        'Це не просто vibe coding. Я розумію архітектуру і весь цикл, від дизайну до продакшену.',
        'Свій метод органічного трафіку я перевірив на кількох власних проєктах. Платний трафік це окрема робота: він потребує маркетингу і масштабується під кожен проєкт.',
        'Останній проєкт: HireClover, ШІ-агрегатор вакансій. Зробив сам, працює з реальними користувачами.',
      ]),
      createBlock(
        'intro-topnetics-ua',
        [
          { text: 'Зараз працюю продуктовим дизайнером у ' },
          { text: 'Topnetics', marks: ['topnetics-link'] },
          { text: ', де проєктую інтерфейси та впроваджую ШІ у продукти.' },
        ],
        [
          {
            _key: 'topnetics-link',
            _type: 'company',
            href: 'https://topnetics.com',
            name: 'Topnetics',
            favicon: 'https://topnetics.com/favicon-v2.png',
            description:
              'Технічна команда-співзасновник для AI-, блокчейн- та fintech-стартапів в ОАЕ і країнах Перської затоки: CTO as a Service, R&D-спринти, venture building.',
          },
        ],
      ),
    ],
    availabilityText: 'Open to work',
    avatarSrc: '/logo.JPG',
    avatarAlt: 'Аватар Vadym Mirvald',
  },
}

export function getIntroContent(locale: SiteLocale): IntroContent {
  return introContent[locale]
}
