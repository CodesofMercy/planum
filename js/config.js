// Настройки сайта. Этот файл можно править руками: пересборка не нужна.
window.CONFIG = {
  brand: 'Planum',
  endpoint: 'https://script.google.com/macros/s/AKfycbwdA73g9P95XwN6YRPYW4Gm5dqSr3HK5dhGQQ1MID-IdqxMtCb3dUn8Wx9aIB6y3mz9/exec', // URL веб-приложения Apps Script
  metrikaId: null,         // номер счётчика Яндекс Метрики
  telegram: '@planumplatesbot',
  team: [                  // [{ name, role, photo }] — секция «Команда» появится, когда список не пустой
    { name: 'Rano', role: 'CEO' },
    { name: 'Illiana', role: 'CFO' },
    { name: 'Mansur', role: 'CMO' },
    { name: 'Iv', role: 'CTO' },
  ],
  price: { cover: 29.99, delivery: 10, total: 39.99 },
  usdUzs: 12017.7,         // курс ЦБ (cbu.uz) на usdUzsDate
  usdUzsDate: '28.11.2026',
  langs: ['ru', 'en', 'uz'],
  defaultLang: 'ru',
};
