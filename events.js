// События. Чтобы добавить вечеринку, скопируйте блок { ... } и поменяйте данные.
// Прошедшие события скрываются сами на следующий день (по времени Нячанга).
window.EVENTS = [
  {
    date: "2026-12-31",
    time: "21:00",
    image: "img/masks.webp",
    title: { ru: "Новогодний маскарад", en: "New Year Masquerade" },
    text: {
      ru: "Два танцпола, шесть диджеев, кавер-группа, ведущий, Дед Мороз и Снегурочка. Новогодний фейерверк с 27 этажа.",
      en: "Two dance floors, six DJs, a cover band, a host, Ded Moroz and Snegurochka. New Year fireworks from the 27th floor."
    },
    tickets: [
      { price: 500000, name: { ru: "Входной билет", en: "Entry ticket" } },
      { price: 1000000, name: { ru: "Вход + фуршет и безлимитное разливное пиво 21:00–23:00", en: "Entry + canapé buffet and unlimited draft beer 21:00–23:00" } }
    ],
    note: {
      ru: "Это цена первой партии, 100 билетов. Всего их 300.",
      en: "Price for the first 100 tickets, 300 in total."
    }
  }
];
