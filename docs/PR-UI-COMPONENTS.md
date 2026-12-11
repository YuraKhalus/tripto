# feat(ui): додати компоненти рейтингу, обраного, картки житла та сортування

## Що зроблено

Додано набір перевикористовуваних UI-компонентів для відображення рейтингу, карток житла, кнопки «в обране» та випадаючого списку сортування. Компоненти стилізовані через CSS Modules і дизайн-токени з `tokens.css`.

### Нові компоненти

| Компонент | Шлях | Призначення |
|---|---|---|
| **RatingStars** | `client/src/components/ui/RatingStars` | Візуальний рейтинг у вигляді 5 зірок |
| **RatingScore** | `client/src/components/ui/RatingScore` | Бейдж із числовим рейтингом, підписом і кількістю відгуків |
| **FavoriteButton** (реалізовано як `ButtonLike`) | `client/src/components/ui/ButtonLike` | Кнопка-серце для додавання в обране |
| **PropertyCard** | `client/src/components/ui/PropertyCard` | Картка житла у горизонтальному та вертикальному варіантах |
| **SortDropdown** | `client/src/components/ui/SortDropdown` | Кастомний dropdown для сортування |

### Деталі по компонентах

**RatingStars**
- Пропси: `value`, `size` (`sm` / `md`), `starsFiling` (`classic` / `full`).
- Округлює рейтинг і рендерить 5 зірок; у режимі `full` показує й порожні зірки.
- Іконка `Star`, активний колір — токен `--color-star`.
- Додано `aria-label` з поточним рейтингом.

**RatingScore**
- Пропси: `score`, `reviewsCount`, `layout` (`inline`), `revert` (`default` / `reverse`), `ratingSize` (`md` / `sm`).
- Підпис рейтингу визначається утилітою `getRatingLabel` (`utils/rating.js`): Excellent / Very Good / Good / Fair / Poor.
- Для «Excellent» застосовується акцентний колір.
- Підтримує реверсне розташування та зменшений розмір бейджа для компактних карток.

**FavoriteButton / ButtonLike**
- Локальний стан `active`, ініціалізується з пропа `active`.
- Перемикання по кліку, `preventDefault()` — щоб кнопка всередині `<Link>` не переходила за посиланням.
- Стани доступності: `aria-pressed`, `aria-label`.
- Активний стан — заливка серця кольором `--color-error-500`.

**PropertyCard**
- Пропси: `listing`, `layout` (`horizontal` / `vertical`), `isFavorite`, `starType` (`full` / `abbreviated`), `imgType` (`default` / `miniImg`).
- Рендерить назву, рейтинг, локацію, тип кімнати, кількість гостей і ціну (форматування через `Intl.NumberFormat`, USD).
- Вертикальний і горизонтальний варіанти, мініатюрне зображення, скорочений рейтинг.
- Уся картка є посиланням на `/listings/:id` через `react-router-dom`.
- Всередині використовуються `RatingStars`, `RatingScore` і `ButtonLike`.

**SortDropdown**
- Приймає `options` у форматі `{ value, label }`, перший пункт — обраний за замовчуванням.
- Відкриття/закриття по кліку, закриття по кліку поза меню (`mousedown`) та по `Escape`.
- Підсвічування активного пункту з іконкою-галочкою, поворот шеврона у відкритому стані.
- Плавні переходи, стилізація через токени.

### Допоміжні зміни

- `client/src/utils/rating.js` — мапінг числового рейтингу в текстовий підпис.
- Нові іконки: `Star`, `Heart`, `ChevronDownSmall`.
- SVG-асети для картки: локація, метро, пляж, сніданок, кредитна картка, галочка.
- Демонстраційна сторінка `/ui` (`UiPage`) з усіма варіантами компонентів і тестовими даними.
