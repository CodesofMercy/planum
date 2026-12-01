// Настройки сайта. Этот файл можно править руками: пересборка не нужна.
window.CONFIG = {
  brand: 'Planum',
  endpoint: 'https://script.google.com/macros/s/AKfycbxTx2MWSWFg6rq-8cyipmHo7wwKGbtcdYAMUm-y8ZyNRXfEVMF3vk3t4MzD6AUuhnk/exec', // URL веб-приложения Apps Script
  metrikaId: null,         // номер счётчика Яндекс Метрики
  telegram: '@platoplatesbot',
  team: [],                // [{ name, role, photo }] — секция «Команда» появится, когда список не пустой
  price: { cover: 15, delivery: 10, total: 25 },
  usdUzs: 12017.7,         // курс ЦБ (cbu.uz) на usdUzsDate
  usdUzsDate: '28.11.2026',
  langs: ['ru', 'en', 'uz'],
  defaultLang: 'ru',
};
