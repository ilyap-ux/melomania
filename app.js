(function () {
  var TG = "MelomaniA79";
  var T = {
    ru: {
      title: "MelomaniA | Вечеринки в Нячанге",
      lead: "Вечеринки на крыше с видом на ночной Нячанг", kicker: "The Balcony, 27 этаж, Boton Blue Hotel",
      ctaBook: "Забронировать стол", ctaTickets: "Купить билет",
      aboutH: "Музыка, крыша и город под ногами", about: "Диджеи, живые группы, стендап и тематические ночи в баре The Balcony.",
      eventsH: "Ближайшие события", galleryH: "Как у нас бывает",
      bookH: "Бронь стола", date: "Дата", pick: "Выбрать", prev: "Предыдущий месяц", next: "Следующий месяц", guests: "Сколько вас", sendBook: "Забронировать",
      ticketsH: "Билеты", event: "Мероприятие", type: "Билет", qty: "Количество", total: "Итого", sendTix: "Купить",
      place: "Boton Blue Hotel, 27 этаж, Phạm Văn Đồng, Нячанг (север)", chat: "Чат", buy: "Выбрать билет", at: "сбор в ", less: "Меньше", more: "Больше",
      alts: ["Диджей за пультом", "Гости танцуют на крыше", "Гости у бара", "Гости в масках", "Полный танцпол в красном свете", "Диджей играет сет"]
    },
    en: {
      title: "MelomaniA | Parties in Nha Trang",
      lead: "Rooftop parties above Nha Trang by night", kicker: "The Balcony, 27th floor, Boton Blue Hotel",
      ctaBook: "Book a table", ctaTickets: "Buy a ticket",
      aboutH: "Music, a rooftop and the city below", about: "DJs, live bands, stand-up and themed nights at The Balcony.",
      eventsH: "Upcoming events", galleryH: "What it's like",
      bookH: "Book a table", date: "Date", pick: "Choose", prev: "Previous month", next: "Next month", guests: "How many of you?", sendBook: "Book",
      ticketsH: "Tickets", event: "Event", type: "Ticket", qty: "Quantity", total: "Total", sendTix: "Buy",
      place: "Boton Blue Hotel, 27th floor, Phạm Văn Đồng, Nha Trang (north)", chat: "Chat", buy: "Choose a ticket", at: "doors ", less: "Less", more: "More",
      alts: ["DJ at the decks", "Guests dancing on the rooftop", "Guests at the bar", "Guests in masks", "Packed dance floor in red light", "DJ playing a set"]
    }
  };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var iso = function (d) { return d.toISOString().slice(0, 10); };
  var today = iso(new Date(Date.now() + 7 * 36e5)); // Нячанг, UTC+7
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
  // Календарь брони
  var cal = $("#cal"), dateBtn = $("#dateBtn"), chosen = null, month = today.slice(0, 7);
  function shift(m, n) { return iso(new Date(Date.UTC(+m.slice(0, 4), +m.slice(5) - 1 + n, 1))).slice(0, 7); }
  function drawCal() {
    var first = new Date(month + "-01T00:00:00Z"), lead = (first.getUTCDay() + 6) % 7, grid = $(".grid", cal), i, d, b;
    var name = fmt(month + "-01", { month: "long", year: "numeric" }).replace(" г.", "");
    $("strong", cal).textContent = name.charAt(0).toUpperCase() + name.slice(1);
    $('[data-m="-1"]', cal).disabled = month <= today.slice(0, 7);
    $('[data-m="-1"]', cal).setAttribute("aria-label", T[lang].prev);
    $('[data-m="1"]', cal).setAttribute("aria-label", T[lang].next);
    grid.textContent = "";
    for (i = 0; i < 7; i++) grid.append(el("span", "", fmt("2024-01-0" + (i + 1), { weekday: "short" }).slice(0, lang === "ru" ? 2 : 3)));
    for (i = 1; i <= 31; i++) {
      d = iso(new Date(first.getTime() + (i - 1) * 864e5));
      if (d.slice(0, 7) !== month) break;
      b = el("button", d === today ? "today" : "", String(i));
      b.type = "button"; b.dataset.d8 = d; b.disabled = d < today;
      b.setAttribute("aria-label", day(d, true)); b.setAttribute("aria-pressed", d === chosen);
      if (i === 1) b.style.gridColumnStart = lead + 1;
      grid.append(b);
    }
    $("b", dateBtn).textContent = chosen ? fmt(chosen, { weekday: "short", day: "numeric", month: "long" }) : T[lang].pick;
    dateBtn.classList.toggle("set", !!chosen);
  }
  function toggleCal(show) { cal.hidden = !show; dateBtn.setAttribute("aria-expanded", show); }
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
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lang === lang); });
    $$("[data-needs-event]").forEach(function (n) { n.hidden = !events.length; });
    drawCal();
    if (!events.length) return;
    var list = $("#eventList"), evs = $("#evOpts"), keepE = +picked(tix, "event") || 0, keepT = picked(tix, "type");
    list.textContent = ""; evs.textContent = "";
    events.forEach(function (e, i) {
      var a = el("article", "event");
      var pic = el("div", "pic"), im = el("img");
      if (e.image) { im.src = e.image; im.alt = ""; im.loading = "lazy"; pic.append(im); }
      var body = el("div", "body"), when = el("p", "when"), ul = el("ul"), b = el("a", "btn", T[lang].buy);
      when.append(el("span", "", day(e.date)), el("span", "", T[lang].at + e.time));
      e.tickets.forEach(function (t) { var li = el("li"); li.append(el("span", "", t.name[lang]), el("b", "", vnd(t.price))); ul.append(li); });
      b.href = "#tickets";
      b.onclick = function () { $$('[name="event"]', tix)[i].checked = true; fillTypes(0); };
      pic.append(el("h3", "", e.title[lang])); a.append(pic);
      body.append(when, el("p", "", e.text[lang]), ul);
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

  dateBtn.onclick = function () { toggleCal(cal.hidden); };
  cal.onclick = function (ev) {
    var b = ev.target.closest("button"); if (!b) return;
    if (b.dataset.m) { month = shift(month, +b.dataset.m); drawCal(); return; }
    chosen = b.dataset.d8; drawCal(); toggleCal(false); dateBtn.focus();
  };
  book.onsubmit = function (ev) {
    ev.preventDefault();
    if (!chosen) { toggleCal(true); dateBtn.focus(); return; }
    var d = day(chosen, true), n = book.n.value;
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
