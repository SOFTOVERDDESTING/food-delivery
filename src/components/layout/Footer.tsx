export default function Footer() {
  return (
    <footer className="bg-[var(--color-muted)] text-[var(--color-foreground)] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">&copy; 2026 Вкусный день – демо проект</p>
          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6 mt-4 md:mt-0 text-sm">
            <p>г. Москва, ул. Примерная, 1 (заглушка)</p>
            <p>Тел: +7 (999) 123‑45‑67</p>
            <p>Email: demo@vkusnyden.ru</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
