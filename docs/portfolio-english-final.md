# Тексти для англійської версії портфоліо (UA → EN)

Зібрано з коду й контенту сайту 2026-12-16. Архітектура двомовності: `docs/i18n-architecture.md`.

**Статус:** перекладено всі 295 рядків. Українські рядки й ключі збережено дослівно. Англійська — природна професійна мова портфоліо, з американським правописом. Сайт і код не змінювалися.

**Для реалізації:** написання імені `Natali Rashevska` та професії `UX/UI Designer` запропоновано на основі наявного профілю. Рівень англійської залишено відповідно до українського оригіналу. Для Alerio англійський текст описує дизайн-концепт, а не гарантує безпеку продукту. В англійському описі проєктів та підписі папки Prestige Time використано «product showcase» / «watch showcase website design»: це відповідає фактичному сайту-вітрині. Український підпис і наявний тег E-commerce не виправлено; якщо авторка захоче, можна окремо погодити заміну тега на Product Showcase та українського підпису на «Дизайн сайту-вітрини».

## Як заповнювати

- Пишіть переклад після `EN:`. Ідентифікатор (`nav.work`) не змінюйте.
- Слова у фігурних дужках (`{назва}`, `{n}`) лишайте: сайт підставить туди значення. Місце в реченні можна змінити.
- **Жирним** у H1 першого екрана позначено акцентні слова (колір Clay). Так само виділіть їх в англійському варіанті.
- Тексти з позначкою *(скрінрідер)* на екрані не видно, але перекладати їх обов'язково.
- Тексти кнопок і назв тримайте короткими: вони стоять у меню, картках і на папках.

## Рішення, потрібні до перекладу

- **name** Ім'я латиницею (у профілі LinkedIn: Natali Rashevska; можливо також Nataliia Rashevska)
  - UA: Наталія Рашевська
  - EN: Natali Rashevska
- **role** Професія поруч з іменем у назві сайту
  - UA: UX/UI дизайнерка
  - EN: UX/UI Designer

---

# 1. Спільне для всіх сторінок

## Шапка й навігація

- **nav.work**
  - UA: Роботи
  - EN: Work
- **nav.services**
  - UA: Послуги
  - EN: Services
- **nav.process**
  - UA: Процес роботи
  - EN: Process
- **nav.about**
  - UA: Про мене
  - EN: About me
- **nav.contacts**
  - UA: Контакти
  - EN: Contact
- **nav.label** *(скрінрідер)*
  - UA: Головне меню
  - EN: Main navigation
- **nav.open** *(скрінрідер, кнопка меню)*
  - UA: Меню
  - EN: Menu
- **nav.close** *(скрінрідер, кнопка меню)*
  - UA: Закрити
  - EN: Close
- **logo.name** (ім'я в шапці; підпис `UX/UI Designer` уже англійською)
  - UA: Наталія Рашевська
  - EN: Natali Rashevska

## Футер

Пункти меню (крім «Головна») і заголовок «Контакти» ті самі, що в шапці.

- **footer.home**
  - UA: Головна
  - EN: Home
- **footer.tagline**
  - UA: Створюю дизайн, що поєднує естетику, зручність та потреби бізнесу
  - EN: I create designs that bring together aesthetics, ease of use, and business needs
- **footer.navTitle**
  - UA: Навігація
  - EN: Navigation
- **footer.contactsTitle**
  - UA: Контакти
  - EN: Contact
- **footer.phone**
  - UA: Телефон
  - EN: Phone
- **footer.copyright** (`© 2026` лишається перед текстом)
  - UA: Наталія Рашевська. Усі права захищено
  - EN: Natali Rashevska. All rights reserved
- **social.listLabel** *(скрінрідер)*
  - UA: Соціальні мережі
  - EN: Social media
- **social.newTab** *(скрінрідер, після назви мережі; так само на картках проєктів)*
  - UA: (відкриється в новій вкладці)
  - EN: (opens in a new tab)

## Вікно заявки та форма

- **modal.title** (і напис усіх кнопок, що відкривають вікно)
  - UA: Обговорити проєкт
  - EN: Discuss your project
- **modal.close** *(скрінрідер)*
  - UA: Закрити вікно
  - EN: Close dialog
- **form.name**
  - UA: Ім’я
  - EN: Name
- **form.email**
  - UA: Ваша пошта
  - EN: Your email
- **form.message**
  - UA: Повідомлення
  - EN: Message
- **form.hint**
  - UA: До 1000 символів
  - EN: Up to 1,000 characters
- **form.submit**
  - UA: Надіслати заявку
  - EN: Send inquiry
- **form.submitLetter** (кнопка в паперовому листі на `/contact`)
  - UA: Надіслати лист
  - EN: Send letter
- **form.sending**
  - UA: Надсилаю…
  - EN: Sending…
- **form.replyTime**
  - UA: Відповідаю протягом одного робочого дня
  - EN: I reply within one business day
- **form.success**
  - UA: Дякую, заявку отримала! Відповім на вашу пошту протягом одного робочого дня.
  - EN: Thank you for your inquiry! I'll reply by email within one business day.
- **form.failed**
  - UA: Не вдалося надіслати заявку. Спробуйте ще раз або напишіть мені на електронну пошту
  - EN: Your inquiry could not be sent. Please try again or contact me by email.
- **form.checkTitle**
  - UA: Перевірте форму
  - EN: Please check the form
- **form.errorPrefix** *(скрінрідер, перед текстом помилки)*
  - UA: Помилка:
  - EN: Error:
- **form.error.name**
  - UA: Введіть ім’я
  - EN: Enter your name
- **form.error.emailEmpty**
  - UA: Введіть вашу пошту
  - EN: Enter your email address
- **form.error.emailFormat**
  - UA: Введіть пошту у форматі name@example.com
  - EN: Enter an email address in the format name@example.com
- **form.error.messageEmpty**
  - UA: Напишіть, із чим вам допомогти
  - EN: Tell me how I can help
- **form.error.messageLong**
  - UA: Повідомлення має бути не довшим за 1000 символів
  - EN: Your message must be no longer than 1,000 characters
- **form.honeypot** *(приховане поле проти ботів)*
  - UA: Не заповнюйте це поле
  - EN: Leave this field empty

## Перегляд зображень (Lightbox)

- **lightbox.open** *(скрінрідер)*
  - UA: Збільшити зображення
  - EN: Enlarge image
- **lightbox.fullSize** *(скрінрідер)*
  - UA: Повний розмір
  - EN: Full size
- **lightbox.close** *(скрінрідер)*
  - UA: Закрити
  - EN: Close

---

# 2. Головна (`/`)

## Метадані

- **home.meta.title** (також `og:site_name` і alt загальної OG-картинки)
  - UA: Наталія Рашевська — UX/UI дизайнерка
  - EN: Natali Rashevska — UX/UI Designer
- **home.meta.description**
  - UA: Допомагаю малому бізнесу та стартапам створювати й удосконалювати зручні сайти та застосунки.
  - EN: I help small businesses and startups create and improve user-friendly websites and apps.
- **site.meta.description** (запасний опис сайту)
  - UA: Портфоліо UX/UI дизайнерки Наталії Рашевської
  - EN: Portfolio of Natali Rashevska, UX/UI Designer

## Перший екран

- **home.hero.title**
  - UA: Створюю зручні **цифрові продукти** для людей і бізнесу
  - EN: I design user-friendly **digital products** for people and businesses
- **home.hero.lead**
  - UA: Допомагаю малому бізнесу та стартапам створювати й удосконалювати сайти та застосунки, щоб користувачам було простіше досягати своїх цілей, а бізнесу — ефективніше взаємодіяти з клієнтами
  - EN: I help small businesses and startups create and improve websites and apps, making it easier for users to achieve their goals and for businesses to connect with their customers
- **home.hero.photoAlt** *(скрінрідер)*
  - UA: Наталія Рашевська з ноутбуком
  - EN: Natali Rashevska with a laptop
- Кнопка: `modal.title`.

## Мої проєкти

- **home.projects.title**
  - UA: Мої проєкти
  - EN: My projects
- **home.projects.lead**
  - UA: Тут представлені мої роботи з дизайну мобільного застосунку, вебсайту та інтернет-магазину. Кожен проєкт демонструє мій підхід до вирішення дизайнерських завдань
  - EN: Explore my mobile app, website, and product showcase designs. Each project reflects my approach to solving design challenges
- **home.projects.hint**
  - UA: Відкрийте папку, щоб познайомитися з проєктом ближче
  - EN: Open a folder to explore the project

### Папка і вікно презентації (спільне)

- **folder.openLabel** *(скрінрідер)*
  - UA: {назва}: відкрити презентацію проєкту
  - EN: {назва}: open project presentation
- **folder.behanceLabel** *(скрінрідер)*
  - UA: {назва} на Behance (відкриється в новій вкладці)
  - EN: {назва} on Behance (opens in a new tab)
- **folder.close** *(скрінрідер)*
  - UA: Закрити презентацію
  - EN: Close presentation
- **carousel.role** *(скрінрідер)*
  - UA: карусель
  - EN: carousel
- **carousel.label** *(скрінрідер)*
  - UA: Екрани проєкту {назва}
  - EN: Screens from the {назва} project
- **carousel.slideRole** *(скрінрідер)*
  - UA: слайд
  - EN: slide
- **carousel.position** *(скрінрідер)*
  - UA: {n} з {усього}
  - EN: {n} of {усього}
- **carousel.prev** *(скрінрідер)*
  - UA: Попередній слайд
  - EN: Previous slide
- **carousel.next** *(скрінрідер)*
  - UA: Наступний слайд
  - EN: Next slide
- **carousel.dot** *(скрінрідер)*
  - UA: Слайд {n} з {усього}: {підпис}
  - EN: Slide {n} of {усього}: {підпис}
- **folder.fullCase**
  - UA: Переглянути повний кейс
  - EN: View full case study
- **folder.behanceButton**
  - UA: Дивитися кейс на Behance
  - EN: View on Behance

### Alerio

- **project.alerio.caption**
  - UA: UX/UI-дизайн мобільного застосунку
  - EN: Mobile app UX/UI design
- **project.alerio.description**
  - UA: Застосунок для людей з харчовими алергіями: сканує страву або штрих-код і одразу показує алергени.
  - EN: A mobile app concept for people with food allergies, designed to help identify potential allergens by scanning food or barcodes.
- **project.alerio.slide1.caption**
  - UA: Сканер: наведіть камеру на страву або штрих-код
  - EN: Scanner: point the camera at a meal or barcode
- **project.alerio.slide1.alt** *(скрінрідер)*
  - UA: Екран «Сканер» застосунку Alerio: камера націлена на бургер, внизу меню з вкладками
  - EN: Alerio scanner screen with the camera aimed at a burger and a tab bar at the bottom
- **project.alerio.slide2.caption**
  - UA: Результат: знайдено алерген, арахіс у салаті
  - EN: Scan result: an allergen detected — peanuts in a salad
- **project.alerio.slide2.alt** *(скрінрідер)*
  - UA: Екран «Результат сканування»: попередження «Знайдено алерген» і горіх арахіс у складі салату
  - EN: Example scan result showing an allergen warning and peanuts listed as an ingredient in a salad
- **project.alerio.slide3.caption**
  - UA: Результат: продукт безпечний, можна додати в щоденник
  - EN: Scan result: food marked as safe, with an option to add it to the diary
- **project.alerio.slide3.alt** *(скрінрідер)*
  - UA: Екран «Результат сканування»: крем-суп безпечний, кнопки «Додати в щоденник» і «На головну»
  - EN: Example scan result marking a cream soup as safe, with Add to diary and Home buttons

### Real Estate

- **project.realEstate.caption**
  - UA: UX/UI-дизайн вебсайту
  - EN: Website UX/UI design
- **project.realEstate.description**
  - UA: Вебсайт нерухомості «My Home» для покупців, ріелторів і модераторів: пошук, кабінет модератора й профілі агентів.
  - EN: MY HOME, a real estate platform concept for buyers, agents, and moderators, featuring property search, a moderator dashboard, and agent profiles.
- **project.realEstate.slide1.caption**
  - UA: Головна: велике фото, рядок пошуку нерухомості, вибір міста, розділи «Продаж», «Оренда», «Подобово» і вхід.
  - EN: Homepage: a large photo, property search, city selection, sale, rent and short-term rental categories, and sign-in.
- **project.realEstate.slide1.alt** *(скрінрідер)*
  - UA: Головна сторінка сайту нерухомості «My Home»: заголовок «Find your dream home», рядок пошуку на фото будинку
  - EN: MY HOME real estate homepage with the headline “Find your dream home” and a search bar over a photo of a house
- **project.realEstate.slide2.caption**
  - UA: Дашборд модератора: показники за типами нерухомості, графік доходів і витрат, меню розділів: агенції, ріелтори, власники, оголошення, скарги, чат.
  - EN: Moderator dashboard: property metrics, a revenue and expenses chart, and navigation for agencies, agents, owners, listings, complaints, and chat.
- **project.realEstate.slide2.alt** *(скрінрідер)*
  - UA: Дашборд модератора: чотири картки з показниками, графік «Real estate» і бічне меню
  - EN: Moderator dashboard with four metric cards, a Real estate chart, and a sidebar
- **project.realEstate.slide3.caption**
  - UA: Профіль ріелтора: фото, контакти, досвід і мови, форма звʼязку з агентом, карта та список його оголошень.
  - EN: Agent profile: photo, contact details, experience, languages, a contact form, a map, and property listings.
- **project.realEstate.slide3.alt** *(скрінрідер)*
  - UA: Профіль ріелтора Stepan Petrenko: контакти, форма звʼязку, карта Києва та три його оголошення про продаж квартир
  - EN: Profile of real estate agent Stepan Petrenko, with contact details, a contact form, a map of Kyiv, and three apartment listings for sale

### Prestige Time

- **project.prestige.caption**
  - UA: Дизайн інтернет-магазину
  - EN: Watch showcase website design
- **project.prestige.description**
  - UA: Сайт бренду годинників з колекцією The Six Hours: від першого враження до запису на консультацію.
  - EN: A watch brand website featuring The Six Hours collection, guiding visitors from their first impression to a consultation request.
- **project.prestige.slide1.caption**
  - UA: Головна: перший екран бренду з гаслом «Time worth keeping.», запис на консультацію і перехід до колекції.
  - EN: Homepage: the brand's opening screen with the tagline “Time worth keeping.”, a consultation button, and a link to the collection.
- **project.prestige.slide1.alt** *(скрінрідер)*
  - UA: Головна сторінка Prestige Time: золотий годинник на чорному тлі, заголовок «Time worth keeping.» і кнопки «Консультація» та «Переглянути колекцію»
  - EN: Prestige Time homepage showing a gold watch against a black background, the headline “Time worth keeping.”, and Consultation and View collection buttons
- **project.prestige.slide2.caption**
  - UA: Колекція: шість моделей The Six Hours, фільтр «Усі / Для нього / Для неї», картки з матеріалом і розміром.
  - EN: Collection: six models from The Six Hours, All / For him / For her filters, and cards describing materials and sizes.
- **project.prestige.slide2.alt** *(скрінрідер)*
  - UA: Сторінка колекції The Six Hours: фільтри та картки годинників Alba, Meridian і Aurea
  - EN: The Six Hours collection page with filters and cards for the Alba, Meridian, and Aurea watches
- **project.prestige.slide3.caption**
  - UA: Сторінка годинника Alba: галерея, опис, характеристики й кнопка запису на консультацію.
  - EN: Alba product page: image gallery, description, specifications, and a consultation button.
- **project.prestige.slide3.alt** *(скрінрідер)*
  - UA: Сторінка годинника Alba: велике фото, мініатюри галереї, характеристики та кнопка «Записатися на консультацію»
  - EN: Alba watch page with a large photo, gallery thumbnails, specifications, and a Book a consultation button

## Послуги

- **home.services.title**
  - UA: Чим можу допомогти вашому бізнесу
  - EN: How I can help your business
- **home.services.lead**
  - UA: Створюю дизайн, який поєднує естетику, зручність та потреби вашого бізнесу
  - EN: I create designs that balance aesthetics, ease of use, and the needs of your business
- **service.landing.title**
  - UA: Лендінги
  - EN: Landing pages
- **service.landing.text**
  - UA: Дизайн односторінкових сайтів для презентації продуктів, послуг і брендів.
  - EN: Single-page website design to showcase products, services, and brands.
- **service.websites.title**
  - UA: Дизайн сайтів
  - EN: Website design
- **service.websites.text**
  - UA: Сучасні адаптивні інтерфейси з продуманою структурою та зручною навігацією.
  - EN: Modern, responsive interfaces with a clear structure and intuitive navigation.
- **service.mobile.title**
  - UA: Мобільні застосунки
  - EN: Mobile apps
- **service.mobile.text**
  - UA: Зручні мобільні інтерфейси, орієнтовані на потреби користувачів.
  - EN: User-friendly mobile interfaces designed around people's needs.
- **service.redesign.title**
  - UA: Редизайн
  - EN: Redesign
- **service.redesign.text**
  - UA: Оновлення дизайну, структури та зручності наявних сайтів і застосунків.
  - EN: Refreshing the design, structure, and usability of existing websites and apps.
- **service.social.title**
  - UA: Дизайн для соцмереж
  - EN: Social media design
- **service.social.text**
  - UA: Рекламні банери, дописи, каруселі та Stories у стилі вашого бренду.
  - EN: Advertising banners, posts, carousels, and Stories aligned with your brand.
- **service.presentations.title**
  - UA: Дизайн презентацій
  - EN: Presentation design
- **service.presentations.text**
  - UA: Візуальне оформлення презентацій для бізнесу, продуктів та послуг.
  - EN: Visual design for business, product, and service presentations.
- **home.services.cta**
  - UA: Маєте ідею? Давайте обговоримо її!
  - EN: Have an idea? Let's discuss it!
- Кнопка: `modal.title`.

## Процес роботи

- **home.process.title**
  - UA: Як відбувається наша співпраця
  - EN: How we'll work together
- **home.process.lead**
  - UA: Від першої розмови до готового дизайну — зрозумілий процес, у якому ви залучені до кожного важливого рішення
  - EN: From our first conversation to the finished design, I follow a clear process that involves you in every important decision
- **process.1.title**
  - UA: Знайомство та обговорення
  - EN: Discovery and discussion
- **process.1.text**
  - UA: Обговорюємо вашу ідею, цілі, побажання та завдання проєкту.
  - EN: We discuss your idea, goals, preferences, and project requirements.
- **process.2.title**
  - UA: Аналіз та планування
  - EN: Research and planning
- **process.2.text**
  - UA: Досліджую аудиторію, конкурентів і визначаю структуру майбутнього продукту.
  - EN: I research the audience and competitors and define the structure of the future product.
- **process.3.title**
  - UA: Прототипування
  - EN: Prototyping
- **process.3.text**
  - UA: Створюю структуру екранів та продумую сценарії взаємодії користувачів.
  - EN: I structure the screens and plan how users will interact with the product.
- **process.4.title**
  - UA: UI-дизайн
  - EN: UI design
- **process.4.text**
  - UA: Розробляю візуальний стиль, кольори, типографіку та дизайн інтерфейсу.
  - EN: I develop the visual style, color palette, typography, and interface design.
- **process.5.title**
  - UA: Погодження та доопрацювання
  - EN: Review and refinement
- **process.5.text**
  - UA: Презентую дизайн, обговорюємо результат і вносимо погоджені зміни.
  - EN: I present the design, and together we review the result and agree on revisions.
- **process.6.title**
  - UA: Передача проєкту
  - EN: Project handoff
- **process.6.text**
  - UA: Передаю готові макети та матеріали для подальшої реалізації.
  - EN: I deliver the final designs and materials for implementation.

## Про мене (на головній)

- **home.about.title**
  - UA: Давайте познайомимося
  - EN: Let's get to know each other
- **home.about.p1**
  - UA: Я Наталія Рашевська — UX/UI дизайнерка, яка поєднує аналітичне мислення, творчість та увагу до деталей.
  - EN: I'm Natali Rashevska, a UX/UI designer who combines analytical thinking, creativity, and attention to detail.
- **home.about.p2**
  - UA: Мій управлінський досвід допомагає розуміти потреби бізнесу, а захоплення мистецтвом — створювати естетичні та продумані цифрові продукти.
  - EN: My management background helps me understand business needs, while my passion for art inspires me to create beautiful, thoughtfully designed digital products.
- **home.about.p3**
  - UA: Вірю, що хороший дизайн починається з розуміння людей.
  - EN: I believe good design begins with understanding people.
- **home.about.button**
  - UA: Більше про мене
  - EN: More about me
- **about.photoAlt** *(скрінрідер; те саме фото на `/about`)*
  - UA: Наталія в білій вишиванці з вишивкою на осінній лісовій алеї, усміхається й тримає жовтий кленовий лист
  - EN: Natali smiling on an autumn woodland path, wearing a white Ukrainian embroidered shirt and holding a yellow maple leaf

## Обговорімо ваш проєкт

- **home.contacts.title**
  - UA: Обговорімо ваш проєкт
  - EN: Let's discuss your project
- **home.contacts.lead**
  - UA: Розкажіть про ваш проєкт або ідею, і разом знайдемо рішення для вашого бізнесу
  - EN: Tell me about your project or idea, and together we'll find a solution for your business
- **home.contacts.more**
  - UA: Інші способи зв’язку
  - EN: More ways to get in touch

---

# 3. Про мене (`/about`)

## Метадані

- **about.meta.title**
  - UA: Про мене — Наталія Рашевська
  - EN: About me — Natali Rashevska
- **about.meta.description**
  - UA: Про Наталію Рашевську, UX/UI дизайнерку: досвід, навчання, творчість та робочі інструменти.
  - EN: Meet Natali Rashevska, UX/UI designer. Discover her background, education, creative interests, and design tools.

## Знайомство

- **about.intro.title**
  - UA: Давайте познайомимося ближче
  - EN: Let's get to know each other
- **about.intro.p1**
  - UA: Мене звати Наталія, я UX/UI дизайнерка. Люблю поєднувати творчість, естетику та логіку, створюючи зручні й зрозумілі цифрові продукти.
  - EN: My name is Natali, and I'm a UX/UI designer. I love combining creativity, aesthetics, and logic to create digital products that are intuitive and easy to use.
- **about.intro.p2**
  - UA: Мені важливо не просто зробити красиво, а зрозуміти потреби людей і завдання бізнесу. Вірю, що хороший дизайн починається з уміння слухати, спостерігати та ставити правильні запитання.
  - EN: For me, design is about more than making things look beautiful. It's about understanding people's needs and business goals. I believe good design starts with listening, observing, and asking the right questions.

## Новий напрям, цінний досвід

- **about.experience.title**
  - UA: Новий напрям, цінний досвід
  - EN: A new direction, valuable experience
- **about.experience.managementTitle**
  - UA: Управлінський досвід
  - EN: Management experience
- **about.experience.tag.people**
  - UA: Люди
  - EN: People
- **about.experience.tag.processes**
  - UA: Процеси
  - EN: Processes
- **about.experience.tag.responsibility**
  - UA: Відповідальність
  - EN: Responsibility
- **about.experience.tag.decisions**
  - UA: Рішення
  - EN: Decisions
- **about.experience.designTitle**
  - UA: UX/UI-дизайн
  - EN: UX/UI design
- **about.experience.tag.analytics**
  - UA: Аналітичне мислення
  - EN: Analytical thinking
- **about.experience.tag.creativity**
  - UA: Творчість
  - EN: Creativity
- **about.experience.tag.aesthetics**
  - UA: Естетика
  - EN: Aesthetics
- **about.experience.tag.detail**
  - UA: Увага до деталей
  - EN: Attention to detail
- **about.experience.p1**
  - UA: Мій шлях до дизайну почався після багатьох років управлінської діяльності. Цей досвід навчив мене працювати з людьми, організовувати процеси, брати відповідальність за рішення та знаходити вихід із різних ситуацій.
  - EN: My path to design began after many years in management. That experience taught me how to work with people, organize processes, take responsibility for decisions, and find solutions in a variety of situations.
- **about.experience.p2**
  - UA: З часом я вирішила відкрити для себе новий професійний напрям, у якому могла б поєднати аналітичне мислення, творчість і любов до естетики. Так у моєму житті з'явився UX/UI-дизайн.
  - EN: Over time, I decided to explore a new career path where I could combine analytical thinking, creativity, and my love of aesthetics. That's how I discovered UX/UI design.
- **about.experience.p3**
  - UA: Сьогодні свій управлінський досвід я застосовую в навчальних та власних дизайнерських проєктах. Він допомагає мені системно підходити до завдань, аналізувати інформацію, знаходити рішення та уважно ставитися до деталей.
  - EN: Today, I bring my management experience to personal and educational design projects. It helps me approach tasks systematically, analyze information, find solutions, and pay close attention to detail.
- **about.experience.p4**
  - UA: Я на початку свого професійного шляху в дизайні, відкрита до нового досвіду та готова застосовувати отримані знання в реальних бізнес-проєктах.
  - EN: I'm at the beginning of my professional design journey, open to new experiences and ready to apply my skills to real business projects.

## Творчість

- **about.creativity.title**
  - UA: Творчість — частина мого життя
  - EN: Creativity is part of my life
- **about.creativity.p1**
  - UA: Моя любов до творчості почалася задовго до знайомства з UX/UI-дизайном. Захоплююся іконописом, вишивкою, українською культурою та історією.
  - EN: My love of creativity began long before I discovered UX/UI design. I'm passionate about icon painting, embroidery, Ukrainian culture, and history.
- **about.creativity.p2**
  - UA: Мені подобається спостерігати, як із кольорів, ліній і маленьких деталей народжується щось цілісне й красиве. Творчість навчила мене терпіння, уважності та вміння бачити красу в деталях.
  - EN: I love seeing how colors, lines, and tiny details come together to form something beautiful. Creative work has taught me patience, attentiveness, and an appreciation for the beauty in small details.
- **about.creativity.p3**
  - UA: Сьогодні я відкриваю для себе нові можливості цифрового дизайну, у якому можу поєднувати естетику, логіку та користь для людей.
  - EN: Today, I'm exploring new possibilities in digital design, where I can combine aesthetics, logic, and a genuine benefit to people.
- **about.creativity.icon.caption**
  - UA: Іконопис
  - EN: Icon painting
- **about.creativity.icon.alt** *(скрінрідер)*
  - UA: Процес написання ікони: рука з пензлем працює над образом на золотому тлі, на авторці вишиванка
  - EN: Natali wearing a Ukrainian embroidered shirt and painting an icon with a brush against a gold background
- **about.creativity.embroidery.caption**
  - UA: Вишивання
  - EN: Embroidery
- **about.creativity.embroidery.alt** *(скрінрідер)*
  - UA: Процес вишивання хрестиком картини з конями на рамці, поруч схема, авторка в окулярах
  - EN: Natali wearing glasses and cross-stitching a picture of horses on an embroidery frame, with a pattern beside her

## Навчання

- **about.education.title**
  - UA: Навчання як частина професійного шляху
  - EN: Learning as part of my professional journey
- **about.education.p1**
  - UA: Продовжую вдосконалювати свої знання та навички UX/UI-дизайну в GoIT. Опановую сучасні технології, інструменти штучного інтелекту та автоматизацію дизайнерських процесів.
  - EN: I'm continuing to develop my UX/UI design knowledge and skills at GoIT, exploring modern technologies, AI tools, and design workflow automation.
- **about.education.p2**
  - UA: Мені цікаво не лише створювати дизайн, а й розуміти, як він перетворюється на справжній цифровий продукт. Отримані знання застосовую у власних проєктах.
  - EN: I'm interested not only in creating designs but also in understanding how they become real digital products. I apply what I learn to my own projects.
- **about.education.tag.tech**
  - UA: Сучасні технології
  - EN: Modern technology
- **about.education.tag.ai**
  - UA: Штучний інтелект
  - EN: Artificial intelligence
- **about.education.tag.automation**
  - UA: Автоматизація
  - EN: Automation
- **about.education.tag.product**
  - UA: Цифровий продукт
  - EN: Digital products

## Чим можу бути корисною

- **about.tools.title**
  - UA: Чим можу бути корисною
  - EN: How I can help
- **about.tools.can1**
  - UA: Розробити дизайн сайту для презентації вашого бізнесу, товарів або послуг.
  - EN: Design a website to showcase your business, products, or services.
- **about.tools.can2**
  - UA: Створити дизайн сторінки для реклами окремого продукту чи послуги.
  - EN: Design a landing page to promote a specific product or service.
- **about.tools.can3**
  - UA: Розробити зручний і зрозумілий інтерфейс мобільного застосунку.
  - EN: Design an intuitive, user-friendly mobile app interface.
- **about.tools.can4**
  - UA: Оновити дизайн наявного сайту, зробити його сучаснішим і зручнішим.
  - EN: Refresh an existing website to make it more modern and easier to use.
- **about.tools.can5**
  - UA: Адаптувати дизайн для телефонів, планшетів і комп'ютерів.
  - EN: Adapt designs for phones, tablets, and desktop computers.
- **about.tools.can6**
  - UA: Створити рекламні банери та візуальні матеріали.
  - EN: Create advertising banners and visual assets.
- **about.tools.toolsTitle**
  - UA: Мої робочі інструменти
  - EN: My design tools
- **about.tools.ai** (інші назви інструментів уже англійською)
  - UA: Інструменти штучного інтелекту
  - EN: AI tools
- **about.tools.languagesTitle**
  - UA: Мови
  - EN: Languages
- **about.tools.lang.uk**
  - UA: Українська
  - EN: Ukrainian
- **about.tools.lang.ukLevel**
  - UA: вільно
  - EN: Fluent
- **about.tools.lang.en**
  - UA: Англійська
  - EN: English
- **about.tools.lang.enLevel** (перевірте, чи рівень актуальний)
  - UA: початковий рівень, продовжую навчання
  - EN: Beginner, currently learning

## Відкрита до нових проєктів

- **about.collab.title**
  - UA: Відкрита до нових проєктів
  - EN: Open to new projects
- **about.collab.p1**
  - UA: Буду рада співпраці з малим бізнесом, стартапами, досвідченими дизайнерами та невеликими командами.
  - EN: I'd love to collaborate with small businesses, startups, experienced designers, and small teams.
- **about.collab.p2**
  - UA: Віддаю перевагу дистанційній проєктній роботі, відкритому спілкуванню та спільному пошуку рішень. Ціную взаємну повагу, відповідальність і можливість створювати щось корисне разом.
  - EN: I prefer remote, project-based work, open communication, and collaborative problem-solving. I value mutual respect, responsibility, and the opportunity to create something meaningful together.
- Кнопка: `modal.title`.

---

# 4. Контакти (`/contact`)

## Метадані

- **contact.meta.title**
  - UA: Контакти — Наталія Рашевська
  - EN: Contact — Natali Rashevska
- **contact.meta.description**
  - UA: Обговорімо ваш проєкт: форма заявки, телефон, email і соцмережі UX/UI дизайнерки Наталії Рашевської.
  - EN: Let's discuss your project. Contact UX/UI designer Natali Rashevska through the inquiry form, by phone, email, or social media.

## Вступ і канали зв'язку

- **contact.title**
  - UA: Контакти
  - EN: Contact
- **contact.lead**
  - UA: Маєте ідею для сайту чи застосунку або хочете оновити наявний дизайн? Розкажіть мені про свій проєкт, і ми обговоримо можливості співпраці
  - EN: Have an idea for a website or app, or looking to refresh an existing design? Tell me about your project, and let's explore how we can work together
- **contact.channelsTitle**
  - UA: Зручний для вас спосіб зв’язку
  - EN: Choose how to get in touch
- **copy.button**
  - UA: Скопіювати пошту
  - EN: Copy email address
- **copy.done**
  - UA: Скопійовано
  - EN: Copied
- **copy.failed**
  - UA: Не вдалося скопіювати пошту. Скопіюйте адресу вручну
  - EN: Could not copy the email address. Please copy it manually.

## Форма під конвертом

- **contact.form.title**
  - UA: Або залиште заявку
  - EN: Or send an inquiry
- **contact.form.lead**
  - UA: Достатньо коротко описати вашу ідею чи завдання, щоб ми могли розпочати розмову
  - EN: A brief description of your idea or requirements is all we need to start a conversation

## Конверт і лист

- **envelope.message** (напис на листівці й заголовок вікна листа)
  - UA: Почнімо з вашої ідеї
  - EN: Let's start with your idea
- **envelope.open** *(скрінрідер)*
  - UA: Відкрити конверт
  - EN: Open envelope
- **envelope.close** *(скрінрідер)*
  - UA: Закрити конверт
  - EN: Close envelope
- **letter.close** *(скрінрідер)*
  - UA: Закрити лист
  - EN: Close letter
- **letter.sent.title**
  - UA: Ваш лист відправлено!
  - EN: Your letter has been sent!
- **letter.sent.thanks**
  - UA: Дякую за вашу ідею!
  - EN: Thank you for sharing your idea!
- **letter.sent.reply**
  - UA: Відповім протягом одного робочого дня
  - EN: I'll reply within one business day

## Марки

- **stamps.title**
  - UA: Оберіть марку для свого листа
  - EN: Choose a stamp for your letter
- **stamps.hint**
  - UA: Торкніться конверта, щоб приклеїти марку, або перетягніть її. Esc — скасувати вибір
  - EN: Tap the envelope to place the stamp, or drag it into position. Press Esc to cancel
- **stamp.kamianets**
  - UA: Кам’янець-Подільська фортеця
  - EN: Kamianets-Podilskyi Castle
- **stamp.sophia**
  - UA: Софія Київська
  - EN: Saint Sophia Cathedral, Kyiv
- **stamp.sich**
  - UA: Запорозька Січ
  - EN: Zaporizhian Sich
- **stamp.mallows**
  - UA: Мальви — краса рідної землі
  - EN: Hollyhocks — the beauty of our homeland
- **stamps.pick** *(скрінрідер)*
  - UA: Марка «{назва}»: обрати для наклеювання
  - EN: Stamp “{назва}”: select to place on the envelope
- **stamps.placedFront** *(скрінрідер)*
  - UA: Марка «{назва}» на лицьовому боці. Enter — підняти, Delete — зняти
  - EN: Stamp “{назва}” on the front. Enter to pick up, Delete to remove
- **stamps.placedBack** *(скрінрідер)*
  - UA: Марка «{назва}» на зворотному боці. Enter — підняти, Delete — зняти
  - EN: Stamp “{назва}” on the back. Enter to pick up, Delete to remove
- **stamps.groupFront** *(скрінрідер)*
  - UA: Марки на лицьовому боці конверта
  - EN: Stamps on the front of the envelope
- **stamps.groupBack** *(скрінрідер)*
  - UA: Марки на зворотному боці конверта
  - EN: Stamps on the back of the envelope

### Оголошення для скрінрідера

- **announce.position**
  - UA: Зліва {x} %, зверху {y} %
  - EN: {x}% from the left, {y}% from the top
- **announce.place**
  - UA: Місце: зліва {x} %, зверху {y} %. Enter — приклеїти
  - EN: Position: {x}% from the left, {y}% from the top. Press Enter to place
- **announce.glued**
  - UA: Марку приклеєно
  - EN: Stamp placed
- **announce.gluedNamed**
  - UA: Марку «{назва}» приклеєно
  - EN: Stamp “{назва}” placed
- **announce.lifted**
  - UA: Марку піднято. Стрілки переміщують (Shift — більший крок), Enter приклеює, Escape скасовує
  - EN: Stamp picked up. Use arrow keys to move (Shift for larger steps), Enter to place, Escape to cancel
- **announce.moveCancelled**
  - UA: Переміщення скасовано
  - EN: Move canceled
- **announce.choiceCancelled**
  - UA: Вибір марки скасовано
  - EN: Stamp selection canceled
- **announce.removed**
  - UA: Марку знято
  - EN: Stamp removed
- **announce.removedNamed**
  - UA: Марку «{назва}» знято й повернуто до колекції
  - EN: Stamp “{назва}” removed and returned to the collection
- **announce.undone**
  - UA: Останню марку скасовано
  - EN: Last stamp placement undone
- **announce.cleared**
  - UA: Конверт очищено від марок
  - EN: All stamps removed from the envelope

## Інструменти конверта та звук

- **tools.label** *(скрінрідер)*
  - UA: Керування декором конверта
  - EN: Envelope decoration controls
- **tools.undo**
  - UA: Скасувати останню марку
  - EN: Undo last stamp placement
- **tools.clear**
  - UA: Очистити конверт від усіх марок
  - EN: Remove all stamps
- **tools.noStamps** (чому кнопка вимкнена)
  - UA: на конверті немає марок
  - EN: there are no stamps on the envelope
- **tools.flip**
  - UA: Перевернути конверт
  - EN: Flip envelope
- **tools.reset**
  - UA: Повернути конверт у початкове положення
  - EN: Return envelope to its original position
- **tools.alreadyReset** (чому кнопка вимкнена)
  - UA: конверт уже в початковому положенні
  - EN: the envelope is already in its original position
- **sound.label** *(скрінрідер)*
  - UA: Звук конверта
  - EN: Envelope sound
- **sound.on**
  - UA: Увімкнути звук
  - EN: Turn sound on
- **sound.off**
  - UA: Вимкнути звук
  - EN: Turn sound off

---

# 5. Роботи (`/work`) і сторінка кейсу (`/work/{slug}`)

## Метадані та інтерфейс

- **work.meta.title**
  - UA: Роботи — Наталія Рашевська
  - EN: Work — Natali Rashevska
- **work.meta.description**
  - UA: Кейси UX/UI дизайнерки Наталії Рашевської: дизайн мобільних застосунків і вебсайтів.
  - EN: UX/UI design case studies by Natali Rashevska, featuring mobile app and website design.
- **work.title**
  - UA: Роботи
  - EN: Work
- **work.lead**
  - UA: Кейси з дизайну мобільних застосунків і вебсайтів
  - EN: Mobile app and website design case studies
- **case.meta.title** (шаблон)
  - UA: {назва кейсу} — Наталія Рашевська
  - EN: {назва кейсу} — Natali Rashevska
- **case.back** (стрілка `←` лишається)
  - UA: Усі роботи
  - EN: All work
- **case.role**
  - UA: Роль
  - EN: Role
- **case.year**
  - UA: Рік
  - EN: Year
- **case.projectType**
  - UA: Тип проєкту
  - EN: Project type
- **case.liveSite**
  - UA: Відкрити сайт
  - EN: Visit website
- **case.behance**
  - UA: Переглянути на Behance
  - EN: View on Behance
- **case.otherWorks**
  - UA: Інші роботи
  - EN: Other projects

---

# 6. Тексти кейсів (Keystatic)

Переклад вноситься в адмінці після того, як з'являться англійські поля. Чернетка `prestige-time-draft` (Test Draft) не публічна й тут не врахована. Теги й ролі вже англійською та продубльовані в цьому документі для повноти; повторно зберігати їх у CMS не потрібно, якщо модель використовує спільне поле. Три опубліковані кейси перекладено; чернетку не змінювати.

## Alerio — редизайн мобільного застосунку

- **case.alerio.title**
  - UA: Alerio — редизайн мобільного застосунку
  - EN: Alerio — Mobile App Redesign
- **case.alerio.summary** (до 300 знаків, 1–2 речення; також meta description)
  - UA: Редизайн мобільного застосунку для людей із харчовими алергіями. Основна мета — спростити перевірку складу продуктів, виявлення алергенів та вибір безпечних продуктів.
  - EN: A mobile app redesign concept for people with food allergies, aimed at simplifying ingredient checks, identifying potential allergens, and supporting more informed food choices.
- **case.alerio.role**
  - UA: UX/UI Designer
  - EN: UX/UI Designer
- **case.alerio.projectType**
  - UA: Концептуальний редизайн
  - EN: Conceptual redesign
- **case.alerio.tags**
  - UA: Mobile App, UX/UI Design, HealthTech
  - EN: Mobile App, UX/UI Design, HealthTech
- **case.alerio.coverAlt** *(скрінрідер)*
  - UA: Презентація мобільного застосунку Alerio з екраном історії сканувань та зображенням продуктів.
  - EN: Alerio mobile app presentation featuring the scan history screen and images of food products.

### Текст кейсу

- **case.alerio.heading1** (заголовок)
  - UA: Про проєкт
  - EN: About the project
- **case.alerio.text1**
  - UA: Alerio — концептуальний мобільний застосунок для людей із харчовими алергіями та особливими дієтичними потребами. Його мета — спростити перевірку складу продуктів, виявлення потенційних алергенів та планування щоденного харчування.
  - EN: Alerio is a conceptual mobile app for people with food allergies and specific dietary needs. Its goal is to simplify ingredient checks, help identify potential allergens, and support everyday meal planning.
- **case.alerio.heading2** (заголовок)
  - UA: Проблема та завдання
  - EN: Problem and objectives
- **case.alerio.text2**
  - UA: Початкова версія дизайну мала низку недоліків: недостатньо виразну візуальну ієрархію, перевантажені інформацією екрани, складну навігацію та недостатню персоналізацію. Завданням редизайну стало створення сучасного, зрозумілого інтерфейсу, орієнтованого на потреби користувачів.
  - EN: The original design had several shortcomings: a weak visual hierarchy, information-heavy screens, complicated navigation, and limited personalization. The redesign aimed to create a modern, intuitive interface centered on users' needs.
- **case.alerio.image1.alt** *(alt, `before-after.webp`)*
  - UA: Порівняння початкового дизайну Alerio 2025 року та редизайну 2026 року.
  - EN: Comparison of the original 2025 Alerio design and the 2026 redesign.
- **case.alerio.heading3** (заголовок)
  - UA: Дослідження та підхід
  - EN: Research and approach
- **case.alerio.text3**
  - UA: У процесі роботи я проаналізувала конкурентів, сформувала персони користувачів, розробила User Flow та прототипи. Особливу увагу приділила сценаріям сканування продуктів, отримання результатів перевірки та налаштування персонального профілю алергенів.
  - EN: During the project, I analyzed competitors, developed user personas, and created user flows and prototypes. I focused particularly on food scanning, reviewing scan results, and setting up a personalized allergen profile.
- **case.alerio.heading4** (заголовок)
  - UA: Дизайнерські рішення
  - EN: Design solutions
- **case.alerio.text4**
  - UA: Я переосмислила структуру застосунку, зробила сканування центральною дією, розробила систему візуальних статусів та вдосконалила історію перевірок. Оновила кольорову палітру, типографіку, компоненти та загальний візуальний стиль.
  - EN: I rethought the app's structure, made scanning the central action, designed a system of visual status indicators, and improved the scan history. I also updated the color palette, typography, components, and overall visual style.
- **case.alerio.image2.alt** *(alt, `design-solution.webp`)*
  - UA: Оновлені сценарії сканування, перевірки продуктів та персоналізації Alerio.
  - EN: Updated food scanning, ingredient checking, and personalization flows in Alerio.
- **case.alerio.heading5** (заголовок)
  - UA: Результат
  - EN: Outcome
- **case.alerio.text5**
  - UA: Результатом роботи стала оновлена дизайн-концепція мобільного застосунку, яка поєднує зрозумілу навігацію, персоналізовані сценарії, сучасний візуальний стиль та зручне представлення інформації про потенційні алергени.
  - EN: The result was a refreshed mobile app design concept that combines intuitive navigation, personalized user flows, a modern visual style, and a clear presentation of information about potential allergens.
- **case.alerio.image3.alt** *(alt, `key-screens.webp`)*
  - UA: Ключові екрани мобільного застосунку Alerio: сканер, результати, історія, профіль, щоденник та рецепти.
  - EN: Key Alerio mobile app screens: scanner, results, history, profile, diary, and recipes.

## MY HOME — Real Estate Platform

- **case.real-estate.title**
  - UA: MY HOME — Real Estate Platform
  - EN: MY HOME — Real Estate Platform
- **case.real-estate.summary** (до 300 знаків, 1–2 речення; також meta description)
  - UA: Дизайн платформи нерухомості для покупців, рієлторів і модераторів з акцентом на зручність пошуку, керування оголошеннями та модерацію контенту.
  - EN: A real estate platform design for buyers, agents, and moderators, with a focus on intuitive property search, listing management, and content moderation.
- **case.real-estate.role**
  - UA: UX/UI Designer — Moderator Dashboard
  - EN: UX/UI Designer — Moderator Dashboard
- **case.real-estate.projectType**
  - UA: Командний навчальний проєкт
  - EN: Educational team project
- **case.real-estate.tags**
  - UA: Web Design, Real Estate, Dashboard
  - EN: Web Design, Real Estate, Dashboard
- **case.real-estate.coverAlt** *(скрінрідер)*
  - UA: Обкладинка проєкту MY HOME із демонстрацією вебсайту нерухомості на моніторі
  - EN: MY HOME project cover featuring the real estate website displayed on a monitor

### Текст кейсу

- **case.real-estate.heading1** (заголовок)
  - UA: Про проєкт
  - EN: About the project
- **case.real-estate.text1**
  - UA: MY HOME — концепція вебплатформи для пошуку, продажу та оренди нерухомості. Проєкт створено в команді з урахуванням потреб різних категорій користувачів: покупців, рієлторів і модераторів.
  - EN: MY HOME is a web platform concept for finding, selling, and renting real estate. It was created as a team project, taking into account the needs of different user groups: buyers, real estate agents, and moderators.
- **case.real-estate.heading2** (заголовок)
  - UA: Дослідження та завдання
  - EN: Research and objectives
- **case.real-estate.text2**
  - UA: На етапі дослідження команда проаналізувала конкурентів, сформувала персони користувачів, визначила їхні потреби за допомогою CJM та JTBD, розробила користувацькі сценарії та структуру платформи.
  - EN: During the research phase, the team analyzed competitors, developed user personas, identified their needs using customer journey mapping (CJM) and Jobs to Be Done (JTBD), and designed user flows and the platform structure.
- **case.real-estate.image1.alt** *(alt, `competitor-analysis.webp`)*
  - UA: Порівняльний аналіз конкурентів платформи нерухомості.
  - EN: Comparative analysis of competitors in the real estate platform market.
- **case.real-estate.heading3** (заголовок)
  - UA: Моя роль
  - EN: My role
- **case.real-estate.text3**
  - UA: У межах командного проєкту я відповідала за дизайн кабінету модератора. Основним завданням було створення зрозумілого робочого середовища для перевірки оголошень, керування контентом та взаємодії з інформацією про користувачів платформи.
  - EN: As part of the team project, I was responsible for designing the moderator dashboard. My main objective was to create an intuitive workspace for reviewing listings, managing content, and working with information about platform users.
- **case.real-estate.heading4** (заголовок)
  - UA: Візуальний стиль
  - EN: Visual style
- **case.real-estate.text4**
  - UA: Для забезпечення цілісності інтерфейсу команда використовувала спільну систему кольорів, типографіки, компонентів та інтерактивних елементів. Особливу увагу приділено візуальній ієрархії, читабельності та послідовності дизайнерських рішень.
  - EN: To ensure a cohesive interface, the team used a shared system of colors, typography, components, and interactive elements. Particular attention was paid to visual hierarchy, readability, and consistency across design decisions.
- **case.real-estate.image2.alt** *(alt, `design-system.webp`)*
  - UA: Кольорова палітра, типографіка та компоненти дизайн-системи MY HOME.
  - EN: Color palette, typography, and components of the MY HOME design system.
- **case.real-estate.heading5** (заголовок)
  - UA: Результат
  - EN: Outcome
- **case.real-estate.text5**
  - UA: Результатом командної роботи стала дизайн-концепція багатофункціональної платформи нерухомості з адаптивними інтерфейсами. Проєкт дав мені практичний досвід командної роботи, проєктування адміністративних інтерфейсів та використання спільної дизайн-системи.
  - EN: The team developed a design concept for a multifunctional real estate platform with responsive interfaces. This project gave me practical experience in teamwork, designing administrative interfaces, and working with a shared design system.
- **case.real-estate.image3.alt** *(alt, `responsive-design.webp`)*
  - UA: Демонстрація адаптивного дизайну платформи MY HOME на різних пристроях.
  - EN: MY HOME's responsive design displayed across different devices.

## Prestige Time

- **case.prestige-time.title**
  - UA: Prestige Time
  - EN: Prestige Time
- **case.prestige-time.summary** (до 300 знаків, 1–2 речення; також meta description)
  - UA: Концепт вітрини лімітованої колекції з шести годинників: бренд «Champagne», дизайн-система й адаптивний сайт українською та англійською із заявкою на консультацію, без цін, кошика й оплати.
  - EN: A showcase concept for a limited collection of six watches, featuring the Champagne brand identity, a design system, and a responsive bilingual website with consultation requests, but no prices, shopping cart, or checkout.
- **case.prestige-time.role**
  - UA: UX/UI Designer — AI-assisted development
  - EN: UX/UI Designer — AI-assisted development
- **case.prestige-time.projectType**
  - UA: Концептуальний проєкт
  - EN: Concept project
- **case.prestige-time.tags**
  - UA: Web Design, E-commerce, UX/UI Design
  - EN: Web Design, E-commerce, UX/UI Design
- **case.prestige-time.coverAlt** *(скрінрідер)*
  - UA: Обкладинка кейсу Prestige Time: слоган «Time worth keeping.», мобільна версія головної сторінки й годинник Alba з перламутровим циферблатом.
  - EN: Prestige Time case study cover showing the tagline “Time worth keeping.”, the mobile homepage, and the Alba watch with a mother-of-pearl dial.

### Текст кейсу

- **case.prestige-time.heading1** (заголовок)
  - UA: Про проєкт
  - EN: About the project
- **case.prestige-time.text1**
  - UA: Prestige Time — вигаданий навчальний бренд. Я взяла односторінковий концепт і перетворила його на спокійну вітрину: головна сторінка, каталог із фільтром, шість сторінок моделей, заявка на консультацію та сторінка 404, українською й англійською. Це не інтернет-магазин: сайт веде відвідувача до розмови, а не до оплати.
  - EN: Prestige Time is a fictional brand created for an educational project. I transformed a single-page concept into a refined online showcase: a homepage, a filterable catalog, six individual watch pages, a consultation form, and a 404 page, all in Ukrainian and English. It is not an online store; the website guides visitors toward a conversation rather than a purchase.
- **case.prestige-time.heading2** (заголовок)
  - UA: Проблема та завдання
  - EN: Problem and objectives
- **case.prestige-time.text2**
  - UA: Початковий дизайн мав настрій, але не мав продукту: текст лежав поверх циферблата, не було каталогу, мови й зрозумілої головної дії. Аудит показав 17 проблем: п'ять стосувалися сприйняття й використання, вісім — візуальної системи, чотири — самого концепту. Завдання — показати шість моделей так, щоб відвідувач без тиску дійшов до заявки на консультацію.
  - EN: The original design conveyed a mood but did not communicate the product clearly: text overlapped the watch face, and there was no catalog, language option, or clear primary action. My audit identified 17 issues: five related to perception and usability, eight to the visual system, and four to the concept itself. The goal was to present the six models and guide visitors toward requesting a consultation without sales pressure.
- **case.prestige-time.heading3** (заголовок)
  - UA: Дослідження та концепція
  - EN: Research and concept
- **case.prestige-time.text3**
  - UA: Я проаналізувала п'ять сайтів luxury-сегмента, сформулювала робочі гіпотези про двох відвідувачів (персони — гіпотези, а не результати інтерв'ю) і спроєктувала три типи сторінок та два сценарії: десктоп і смартфон. З цього виросла концепція «Champagne»: тепле золото на майже чорному тлі зі слоновою кісткою, цінності Рідкісність, Майстерність, Стриманість і Тепла увага, слоган «Time worth keeping.»
  - EN: I reviewed five luxury-segment websites, developed working hypotheses about two visitor types (the personas were hypothetical, not based on interviews), and designed three page types and two user journeys, for desktop and mobile. This led to the Champagne concept: warm gold and ivory against a near-black background, the values of Rarity, Craftsmanship, Restraint, and Warmth and Care, and the tagline “Time worth keeping.”
- **case.prestige-time.heading4** (заголовок)
  - UA: Дизайн-система та інтерфейс
  - EN: Design system and interface
- **case.prestige-time.text4**
  - UA: Кольори, шрифти (Noto Serif Display і Onest), розміри, відступи й стани описані семантичними токенами; кнопки, поля, фільтр і бейдж мають стани наведення, фокусу, натискання й помилки. Інтерфейс спроєктовано за WCAG 2.2 AA (сертифікації немає): перевірені пари контрасту, видимий фокус, зони дотику від 44 px, мітки полів завжди видимі. Адаптивність будується від телефона: чотири діапазони ширини, довші українські тексти переносяться без поломки кнопок.
  - EN: Colors, typefaces (Noto Serif Display and Onest), sizes, spacing, and states are defined through semantic design tokens. Buttons, fields, filters, and badges have interaction states for hover, focus, press, and errors where applicable. The interface was designed with WCAG 2.2 AA in mind (not certified), with contrast pairs checked, visible focus indicators, touch targets of at least 44 px, and always-visible field labels. The responsive design follows a mobile-first approach with four viewport ranges and accommodates longer Ukrainian text without breaking buttons.
- **case.prestige-time.image1.alt** *(alt, `design-system.webp`)*
  - UA: Дизайн-система Prestige Time: палітра теплого золота на майже чорному, шрифти Noto Serif Display і Onest, компоненти кнопок, фільтра та полів зі станами.
  - EN: Prestige Time design system: warm gold on near-black, Noto Serif Display and Onest typefaces, and button, filter, and form field components with their states.
- **case.prestige-time.heading5** (заголовок)
  - UA: Реалізація та результат
  - EN: Implementation and outcome
- **case.prestige-time.text5**
  - UA: Реалізацію я вела як UX/UI дизайнерка, керуючи розробкою з Claude Code і затверджуючи кожен етап. Сайт — це 18 статичних сторінок без сторонніх запитів, збільшення фото з хотспотами, фільтр «Для нього / Для неї» і демо-форма, яка нічого не надсилає. На живому сайті Lighthouse (мобільний профіль, медіана п'яти прогонів) для п'яти основних сторінок дає Performance 98–100, Accessibility 100 і SEO 100. Усі зображення створені ШІ, а бренд і моделі вигадані.
  - EN: I led the implementation as the UX/UI designer, directing development with Claude Code and approving each stage. The website consists of 18 static pages with no third-party requests, image zoom with hotspots, For him / For her filters, and a demo form that does not submit data. Lighthouse measurements on the live site (mobile profile, median of five runs) for the five main pages reported Performance scores of 98–100, Accessibility 100, and SEO 100. All imagery is AI-generated, and the brand and watch models are fictional.
- **case.prestige-time.image2.alt** *(alt, `website-design.webp`)*
  - UA: Готовий інтерфейс Prestige Time: шість годинників колекції, головна сторінка та сторінки моделей.
  - EN: The finished Prestige Time interface featuring the six watches, the homepage, and individual watch pages.
- **case.prestige-time.image3.alt** *(alt, `responsive-design.webp`)*
  - UA: Адаптивний дизайн Prestige Time на ноутбуці, планшеті та двох екранах смартфона.
  - EN: Responsive Prestige Time design on a laptop, a tablet, and two smartphone screens.

---

# 7. Тексти всередині зображень

Це не рядки коду: для англійської версії потрібні окремі файли або рішення лишити український оригінал (alt і підпис тоді пояснюють зміст).

| Зображення | Де | Що українською | Рішення для EN |
|---|---|---|---|
| `src/assets/og-default.jpg` | прев'ю посилань у соцмережах | знімок першого екрана сайту | Створити окремий англійський JPG 1200×630 зі знімка готової англійської головної; український файл не змінювати. |
| `public/images/work/alerio/cover.webp` | картка й кейс | «Безпечна їжа», екрани застосунку | Залишити оригінал. Англійський alt; за потреби підпис: «Original Ukrainian app design». |
| `public/images/work/alerio/ogImage.jpg` | прев'ю кейсу | те саме | Залишити оригінал на першому етапі; використовувати англійські метадані. |
| `public/images/work/alerio/before-after.webp` | кейс | опис редизайну й екрани | Залишити оригінал з англійським alt; за потреби пояснити, що макети українською. |
| `public/images/work/alerio/design-solution.webp` | кейс | «Як це було вирішено?» та пояснення | Залишити оригінал з англійським alt і перекладеним поясненням у тексті кейсу. |
| `public/images/work/alerio/key-screens.webp` | кейс | «Ключові екрани застосунку» | Залишити оригінал з англійським alt. |
| `src/assets/projects/alerio-screen-1…3.webp` | папка Alerio | інтерфейс застосунку | Залишити оригінальні скриншоти з англійськими підписами й alt. |
| `src/assets/projects/prestige-time-*.webp` (3 файли) | папка Prestige Time | українська версія сайту (сайт має й англійську) | За замовчуванням залишити оригінал; якщо англійські скриншоти вже є, використати їх після перевірки. Сам сайт Prestige Time не змінювати. |

Решта зображень кейсів Real Estate і Prestige Time та макети Real Estate уже англійською.

---

# 8. Не для відвідувачів (переклад не обов'язковий)

Ці тексти бачить лише авторка.

- **preview.label** *(скрінрідер)*: «Режим Preview»
- **preview.banner**: «Режим Preview: чернетки видно лише вам.»
- **preview.exit**: «Вийти з Preview»
- Сторінка відмови `/preview/start`: «Preview доступний лише автору сайту. Увійдіть в адмінку й відкрийте Preview ще раз.»
- Лист про заявку: відправник «Портфоліо», тема «Заявка з сайту від {ім'я}», поля «Ім’я», «Пошта», «Повідомлення». Пропозиція: лишити українською й додати рядок із мовою сторінки, з якої надіслано заявку.

Сторінка 404 уже англійською («This page could not be found.»).


---

# 9. Додаткові рядки для двомовності (пропозиція)

Ці рядки не були в початковому аудиті. Використати лише для нового мовного перемикача та наявної 404, без додавання зайвих видимих текстів.

| Ключ / призначення | UA | EN |
|---|---|---|
| Назва перемикача англійської (видимо EN) | EN — англійська версія | EN — English version |
| Назва перемикача української (видимо UA) | UA — українська версія | UA — Ukrainian version |
| Мітка вибору мови (скрінрідер) | Мова сайту | Site language |
| Повідомлення 404 | Сторінку не знайдено. | This page could not be found. |

## Примітки для Claude Code

- Використовувати цей документ як джерело англійського тексту, не перекладати повторно.
- Зберігати українські тексти, назви маршрутів, існуючі ідентифікатори, посилання, зображення, анімації, порядок і статуси кейсів.
- Якщо технічно можливо, перенести готові переклади трьох уже опублікованих кейсів у нові поля Keystatic під час одноразової міграції після перевірки схеми. Не вимагати від авторки повторного ручного введення 3 кейсів. Не створювати дублікати записів і файлів зображень; перевірити підтримку спільних зображень у Markdoc. Зберегти структуру тексту та розташування зображень відповідно до українських кейсів.
- Чернетку Test Draft, адмінку Keystatic, Storybook і службові повідомлення для авторки залишити українською. Не змінювати права доступу, секрети чи функцію надсилання форм.
- Українська лишається основною: наявні адреси ті самі. Англійська — під /en; не запускати нові сайти чи проєкти на Vercel.
- Новий перемикач мови показати локально в стилі Warm Pearl Glass для погодження; перевірити обидві мови, кейси, 404, чернетки, форми, навігацію, SEO та адаптивність на 375, 768, 1024, 1440 px. Анімації не змінювати. Публікація після погодження.
- Зображення з українськими написами лишаються оригінальними, за винятком рекомендованої окремої загальної англійської OG-картинки. Не генерувати нові макети кейсів без окремого завдання.
