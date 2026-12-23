(function () {
  var TG = "MelomaniA79";
  var T = {
    ru: {
      title: "MelomaniA | Вечеринки в Нячанге",
      lead: "Вечеринки на крыше с видом на ночной Нячанг", kicker: "The Balcony, 27 этаж, Boton Blue Hotel",
      ctaBook: "Забронировать стол", ctaTickets: "Купить билет",
      aboutH: "О проекте", about: "MelomaniA собирает в Нячанге тех, кто любит музыку и не любит расходиться рано. Мы встречаемся на 27 этаже, в баре The Balcony на крыше отеля: диджеи играют хаус, инди и техно, а внизу светится ночной город. Бывают вечера со стендапом и живой музыкой, а бывают тематические вечеринки, на которые все приходят в образах.",
      eventsH: "Ближайшие события", galleryH: "Как у нас бывает",
      bookH: "Бронь стола", date: "Когда придёте", other: "Другая дата", guests: "Сколько вас", sendBook: "Забронировать в Telegram",
      ticketsH: "Билеты", event: "Мероприятие", type: "Билет", qty: "Количество", total: "Итого", sendTix: "Купить в Telegram",
      place: "Boton Blue Hotel, 27 этаж, Phạm Văn Đồng, Нячанг (север)", chat: "Чат", buy: "Выбрать билет", at: "сбор в ", less: "Меньше", more: "Больше",
      alts: ["Диджей за пультом", "Диджейский пульт и лазеры", "Гость на танцполе", "Фонтан искр", "Руки диджея и пульт", "Гостьи за столиком"]
    },
    en: {
      title: "MelomaniA | Parties in Nha Trang",
      lead: "Rooftop parties above Nha Trang by night", kicker: "The Balcony, 27th floor, Boton Blue Hotel",
      ctaBook: "Book a table", ctaTickets: "Buy a ticket",
      aboutH: "About", about: "MelomaniA brings together people in Nha Trang who love music and hate going home early. We meet on the 27th floor, at the rooftop bar The Balcony: DJs play house, indie and techno while the city glows below. Some nights open with stand-up or a live band, others are themed parties where everyone dresses up.",
      eventsH: "Upcoming events", galleryH: "What it's like",
      bookH: "Book a table", date: "When are you coming?", other: "Other date", guests: "How many of you?", sendBook: "Book on Telegram",
      ticketsH: "Tickets", event: "Event", type: "Ticket", qty: "Quantity", total: "Total", sendTix: "Buy on Telegram",
      place: "Boton Blue Hotel, 27th floor, Phạm Văn Đồng, Nha Trang (north)", chat: "Chat", buy: "Choose a ticket", at: "doors ", less: "Less", more: "More",
      alts: ["DJ at the decks", "DJ booth and lasers", "Guest on the dance floor", "Spark fountain", "DJ hands on the mixer", "Guests at a table"]
    }
  };
  var DAYS = 10; // сколько ближайших дней показывать кнопками
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var iso = function (shift) { return new Date(Date.now() + 7 * 36e5 + shift * 864e5).toISOString().slice(0, 10); }; // Нячанг, UTC+7
  var today = iso(0);
  var events = window.EVENTS.filter(function (e) { return e.date >= today; });
  var book = $("#book"), tix = $("#tickets"), lang;

  var fmt = function (d, o) { o.timeZone = "UTC"; return new Date(d + "T00:00:00Z").toLocaleDateString(lang === "ru" ? "ru-RU" : "en-GB", o); };
  var day = function (d, year) { return fmt(d, year ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "long" }); };
  var vnd = function (n) { return String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0VND"; };
  var picked = function (form, name) { var r = $('input[name="' + name + '"]:checked', form); return r ? r.value : null; };
  var current = function () { var e = events[picked(tix, "event")]; return { e: e, t: e.tickets[picked(tix, "type")] }; };

  // Кнопка-вариант: скрытый radio и подпись
  function option(name, value, checked, cls, a, b) {
    var l = el("label", cls), i = el("input");
    i.type = "radio"; i.name = name; i.value = value; i.checked = checked; i.required = true;
    l.append(i, el("span", "", a)); if (b) l.append(el("b", "", b));
    return l;
  }
  function fillDays() {
    var box = $(".days"), keep = picked(book, "day"), i, d;
    box.textContent = "";
    for (i = 0; i < DAYS; i++) { d = iso(i); box.append(option("day", d, keep === d, "day", fmt(d, { weekday: "short" }), fmt(d, { day: "numeric", month: "short" }).replace(".", ""))); }
    box.append(option("day", "other", keep === "other", "day other", T[lang].other));
  }
  function fillTypes(keep) {
    var box = $("#tyOpts"); box.textContent = "";
    events[picked(tix, "event")].tickets.forEach(function (t, i) { box.append(option("type", i, i === (+keep || 0), "opt", t.name[lang], vnd(t.price))); });
    sum();
  }
  function sum() { if (events.length) $("#total").textContent = vnd(current().t.price * (+tix.n.value || 0)); }

  function render() {
    document.documentElement.lang = lang;
    document.title = T[lang].title;
    $$("[data-t]").forEach(function (n) { n.textContent = T[lang][n.dataset.t]; });
    $$("[data-l]").forEach(function (n) { n.setAttribute("aria-label", T[lang][n.dataset.l]); });
    $$("[data-alt]").forEach(function (n) { n.alt = T[lang].alts[n.dataset.alt]; });
    book.date.setAttribute("aria-label", T[lang].other);
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lang === lang); });
    $$("[data-needs-event]").forEach(function (n) { n.hidden = !events.length; });
    fillDays();
    if (!events.length) return;
    var list = $("#eventList"), evs = $("#evOpts"), keepE = +picked(tix, "event") || 0, keepT = picked(tix, "type");
    list.textContent = ""; evs.textContent = "";
    events.forEach(function (e, i) {
      var a = el("article", "event");
      if (e.image) { var im = el("img"); im.src = e.image; im.alt = e.title[lang]; im.width = 1200; im.height = 675; im.loading = "lazy"; a.append(im); }
      var body = el("div", "body"), when = el("p", "when"), ul = el("ul"), b = el("a", "btn", T[lang].buy);
      when.append(el("span", "", day(e.date)), el("span", "", T[lang].at + e.time));
      e.tickets.forEach(function (t) { var li = el("li"); li.append(el("span", "", t.name[lang]), el("b", "", vnd(t.price))); ul.append(li); });
      b.href = "#tickets";
      b.onclick = function () { $$('[name="event"]', tix)[i].checked = true; fillTypes(0); };
      body.append(when, el("h3", "", e.title[lang]), el("p", "", e.text[lang]), ul);
      if (e.note) body.append(el("p", "note", e.note[lang]));
      body.append(b); a.append(body); list.append(a);
      evs.append(option("event", i, i === keepE, "opt", e.title[lang], day(e.date)));
    });
    fillTypes(keepT);
  }
  function setLang(l) { lang = l; try { localStorage.lang = l; } catch (_) {} render(); }
  function open(text) {
    var url = "https://t.me/" + TG + "?text=" + encodeURIComponent(text);
    if (window.top === window) { location.href = url; return; }
    var a = el("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; // внутри рамки превью: новая вкладка
    document.body.append(a); a.click(); a.remove();
  }

  book.date.min = today;
  book.onchange = function () { var o = picked(book, "day") === "other"; book.date.hidden = !o; book.date.required = o; };
  book.onsubmit = function (ev) {
    ev.preventDefault();
    var v = picked(book, "day"), d = day(v === "other" ? book.date.value : v, true), n = book.n.value;
    open(lang === "ru" ? "Здравствуйте! Хочу забронировать стол.\nДата: " + d + "\nКоличество человек: " + n
      : "Hello! I would like to book a table.\nDate: " + d + "\nGuests: " + n);
  };
  tix.onchange = function (ev) { if (ev.target.name === "event") fillTypes(0); else sum(); };
  tix.n.oninput = sum;
  tix.onsubmit = function (ev) {
    ev.preventDefault();
    var c = current(), n = tix.n.value, d = day(c.e.date, true), s = vnd(c.t.price * n);
    open(lang === "ru" ? "Здравствуйте! Хочу купить билеты.\nМероприятие: " + c.e.title.ru + ", " + d + "\nБилет: " + c.t.name.ru + "\nКоличество: " + n + "\nСумма: " + s
      : "Hello! I would like to buy tickets.\nEvent: " + c.e.title.en + ", " + d + "\nTicket: " + c.t.name.en + "\nQuantity: " + n + "\nTotal: " + s);
  };
  $$(".step button").forEach(function (b) {
    b.onclick = function () { var i = $("input", b.parentNode); i.value = Math.min(100, Math.max(1, (+i.value || 0) + +b.dataset.d)); sum(); };
  });
  $$("[data-lang]").forEach(function (b) { b.onclick = function () { setLang(b.dataset.lang); }; });
  var saved; try { saved = localStorage.lang; } catch (_) {}
  setLang(T[saved] ? saved : /^(ru|uk|be|kk)/.test(navigator.language) ? "ru" : "en");
})();
