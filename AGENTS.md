<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project‑specific AI Agent Guidelines

### Общие правила
- Перед любыми изменениями внимательно изучать соответствующий код и `BRIEF.md`.
- Не переписывать существующие компоненты без необходимости; сохранять их публичный API.
- Уважать утверждённую цветовую палитру и дизайн‑концепцию; менять их только по явному указанию.
- Не добавлять новые зависимости без явного согласования.
- Не создавать дублирующие компоненты или функции.
- Не удалять уже реализованную функциональность.

### Разработка
- Использовать существующую архитектуру **Next.js App Router** (директория `src/app`).
- Писать код на **TypeScript**, соблюдать типизацию.
- При работе с клиентским состоянием учитывать **SSR**: доступ к `localStorage` только внутри `useEffect`/клиент‑компонентов.
- Делить логику (данные, бизнес‑логика) и UI: данные меню находятся в `src/data/menu.ts`, бизнес‑логика корзины – в `src/components/cart`.
- Сохранять адаптивность: использовать Tailwind‑утилиты (`sm:`, `md:`, `lg:`) и проверять работу на мобильных устройствах.

### Рабочий процесс
1. **Research** – изучить задачу, проектную структуру и `BRIEF.md` без изменения файлов.
2. **Plan** – составить план реализации (описать изменения, список файлов, критерии приёмки).
3. **Implement** – выполнять код только в рамках согласованного плана, изменяя минимум файлов.
4. **Verify** – запуск `npm run build`, проверка отсутствия ошибок и корректность работы (ручное тестирование, проверка UI‑элементов).
5. **Report** – в конце задачи создать отчёт с перечнём изменённых файлов, результатами проверок и открытыми ограничениями.

### Ограничения
- Не придумывать результаты тестов; указывать только те, которые действительно проверены.
- Не заявлять, что функция «работает», если она не проверена вручную или сборкой.
- Не менять файлы, не указанные в плане (например, `next.config.ts`, `package.json`).
- Не подключать реальные платёжные системы или автодоставку без отдельного согласования.
- Не отправлять автоматические сообщения пользователям (WhatsApp) без их действия.
- Не добавлять новые файлы за пределами `src/` без необходимости.

### Пример использования
> *“Перед тем как добавить кнопку «Оформить заказ», изучи `src/components/cart/CartDrawer.tsx`, `src/lib/whatsapp.ts` и текущий `BRIEF.md`. Затем составь план, реализуй, проверь сборку и подготовь отчёт.”*