# design-flow-portfolio

Сайт-портфоліо UX/UI дизайнерки Наталії Рашевської (Design Flow) і його дизайн-система Warm Pearl Glass. Сайт допомагає малому бізнесу та стартапам зрозуміти, чим дизайнерка може бути корисна, переглянути роботи й надіслати заявку.

## Посилання

- Сайт (production): https://design-flow-portfolio-two.vercel.app
- Storybook (опублікований): https://design-flow-portfolio-two.vercel.app/storybook/
- Репозиторій: https://github.com/natali-stepanuk/design-flow-portfolio

## Технології

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4 (токени в `@theme`, `src/app/globals.css`)
- Storybook 10 (`@storybook/nextjs-vite`, addons `docs` і `a11y`)
- Resend (надсилання заявок з форми через Server Action)
- Keystatic (адмінка кейсів `/keystatic`, режим GitHub: вхід через GitHub App, збереження комітить у репозиторій)
- Публікація: Vercel

## Сторінки

| Сторінка | Адреса | Вміст |
|---|---|---|
| Головна | `/` | Hero, «Мої проєкти», «Послуги», «Процес роботи», «Про мене», «Контакти» (форма заявки) |
| Про мене | `/about` | Знайомство, досвід, творчість, навчання, інструменти, відкритість до проєктів |
| Контакти | `/contact` | Телефон, пошта з копіюванням, соцмережі, інтерактивний конверт із листом-заявкою, звичайна форма |

Шапка (з бургером на вузьких екранах) і футер спільні для всіх сторінок. Контрольні ширини: 375, 768, 1024, 1440.

## Локальний запуск

Потрібен Node.js 20 або новіший.

```bash
npm install
npm run dev
```

Сайт відкриється на http://localhost:3000.

Для надсилання заявок створіть `.env.local` зі змінною `RESEND_API_KEY` (файл не комітиться). Без ключа форма покаже повідомлення про збій і збереже введене.

## Команди

| Команда | Що робить |
|---|---|
| `npm run dev` | Dev-сервер Next.js |
| `npm run build` | Перевірка кейсів, збірка Storybook у `public/storybook`, потім production-збірка Next.js |
| `npm run start` | Запуск зібраного сайту |
| `npm run lint` | ESLint |
| `npm run check:content` | Перевірка кейсів (також перший крок `build`) |
| `npm run storybook` | Storybook локально на http://localhost:6006 |
| `npm run build-storybook` | Лише збірка Storybook |

## Документація

- План сайту й стан робіт: [docs/plan.html](docs/plan.html)
- Дизайн-система Warm Pearl Glass: [docs/design-system.md](docs/design-system.md)
- Токени: [docs/tokens.md](docs/tokens.md)
- Головна: [docs/homepage.md](docs/homepage.md); «Про мене»: [docs/about.md](docs/about.md); «Контакти»: [docs/contact.md](docs/contact.md)
- Шапка й футер: [docs/layout.md](docs/layout.md)
- Адмінка й кейси: [docs/content.md](docs/content.md)
- Рішення щодо анімації, перламутру й доступності: [docs/design-decisions.md](docs/design-decisions.md)

`ProjectFolder` (прототип папки проєкту) — локальний архівний прототип авторки, у репозиторій не входить.
