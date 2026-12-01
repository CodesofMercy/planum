// Настройки сайта. Этот файл можно править руками: пересборка не нужна.
window.CONFIG = {
  brand: 'Planum',
  endpoint: 'TODO',        // URL веб-приложения Apps Script. 'TODO' = демо: заявки никуда не уходят
  metrikaId: null,         // номер счётчика Яндекс Метрики
  telegram: '@TODO',
  team: [],                // [{ name, role, photo }] — секция «Команда» появится, когда список не пустой
  price: { cover: 15, delivery: 10, total: 25 },
  usdUzs: 12017.7,         // курс ЦБ (cbu.uz) на usdUzsDate
  usdUzsDate: '28.11.2026',
  langs: ['ru', 'en', 'uz'],
  defaultLang: 'ru',
};
