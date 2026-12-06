const OZ_TO_GRAM = 31.1034768;
const GRAMS_PER_TOLA = 11.6638;
const VAT_RATE = 0.15;
const NISAB_24K_GRAMS = 85;
const SILVER_NISAB_GRAMS = 595;
const ZAKAT_RATE = 0.025;
const ALERT_MIN = 10;
const ALERT_MAX = 100000;

const KARATS = [
  { karat: 24, purity: 0.999 },
  { karat: 21, purity: 0.875 },
  { karat: 18, purity: 0.75 },
  { karat: 14, purity: 0.585 },
];

const UNITS = { gram: 1, tola: GRAMS_PER_TOLA, oz: OZ_TO_GRAM };

const TONES = { 24: "#c99a2e", 21: "#ddb457", 18: "#e9cf8d", 14: "#f2e0b8" };

const LS = {
  spot: "gg:spot",
  history: "gg:history",
  basket: "gg:basket",
  alert: "gg:alert",
  lang: "gg:lang",
  unit: "gg:unit",
};

const STRINGS = {
  en: {
    title: "Gold Gram - Live Gold Price in Saudi Riyals",
    metaDesc:
      "Live gold price per gram in Saudi Riyals for 24K, 21K, 18K and 14K, a buy calculator, a zakat calculator, a gold value tool and price history.",
    brand: "Gold Gram",
    tagline: "the gold price, without the runaround",
    makerNote:
      "I got tired of clicking through dealer pages to answer one question: what is gold today? So I built this. No account, no ads, nothing to sign up for.",
    spotNote: "spot price - before the shop adds a riyal",
    stampTop: "Today’s rate",
    chartNote: "one line, one year of daily closes",
    colophon: "One page. No account, no ads, no tracking.",
    signature: "with a goldsmith's care - Muhammad Saleh",
    langLabel: "العربية",
    showIn: "Show prices in",
    unitPerGram: "per gram",
    unitPerTola: "per tola",
    unitPerOz: "per ounce",
    unitShortGram: "g",
    unitShortTola: "tola",
    unitShortOz: "oz",
    sarShort: "SAR",
    spotEyebrow: "Spot price · 24K {unit}",
    fetching: "Fetching live price…",
    factOz: "Gold spot / oz",
    factFx: "USD → SAR",
    factKilo: "Per kilo (24K)",
    badgeConnecting: "Connecting…",
    badgeLive: "Live",
    badgeStale: "Delayed",
    badgeClosed: "Market closed",
    badgeCached: "Offline",
    badgeError: "Price unavailable",
    updated: "Updated {ago}",
    updatedSaved: "Saved price · {ago}",
    updatedQuiet: "No change · {ago}",
    backupFeed: "backup feed",
    lastClose: "Last close",
    lastCloseAt: "Last close · {when}",
    inHoursMinutes: "in {h} h {m} min",
    inMinutes: "in {m} min",
    agoSeconds: "{n}s ago",
    agoMinutes: "{n} min ago",
    agoHours: "{n} h ago",
    feedError: "Couldn’t reach the price feed. Retrying shortly.",
    marketClosed: "Gold market is closed. Reopens {when} ({countdown}).",
    marketWeekend: "Weekend close. Gold reopens {when} ({countdown}).",
    marketBreak: "Daily settlement break. Reopens {when} ({countdown}).",
    deltaVs: "{arrow} {amount} ({pct}%) vs previous close",
    karatLabel: "Karat",
    karatName: "{n}K",
    karatOption: "{n}K - {code}",
    shareLead: "{karat}K is {price} {unit} right now",
    shareWa: "Share on WhatsApp",
    shareCopy: "Copy price",
    shareCopied: "Copied",
    shareText: "Gold in Saudi Arabia today - {date}\n{lines}\n\n{url}",
    shareLine: "{karat}K per gram: {price}",
    calcTitle: "What it’ll cost you",
    calcHint: "Gold value, then the shop’s making charge and 15% VAT.",
    weightGrams: "Weight (grams)",
    weightUnit: "Unit",
    makingLabel: "Making charge (SAR per gram)",
    vatLabel: "Add 15% VAT",
    goldValue: "Gold value",
    makingCharge: "Making charge",
    vatRow: "VAT (15%)",
    totalToPay: "Total to pay",
    buyback: "Sell-back price (indicative)",
    spreadLabel: "Shop's spread when it buys back (%)",
    spreadHint: "Shops pay under spot. Ten percent is a common starting point, not a promise.",
    spreadRow: "Spread kept by the shop ({pct}%)",
    notAdded: "Not added",
    chartTitle: "The price, drawn out",
    chartHint: "24K per gram in SAR - hover any day.",
    chartAria: "Gold price per gram in Saudi Riyals over the selected period",
    statHigh: "Range high / gram",
    statLow: "Range low / gram",
    statChange: "Range change",
    whatIf: "10 g of 21K bought a year ago would be {then} - {pct} since.",
    quoteTitle: "Is the quote fair?",
    quoteHint:
      "Type what the shop asked and see how much of it is gold and how much is everything else.",
    quoteTotal: "Shop's total (SAR)",
    quoteVat: "VAT in the total",
    quoteVatWith: "Included",
    quoteVatWithout: "Not included",
    quoteMaking: "Implied making charge / gram",
    quotePremium: "Over the gold value",
    quotePerGram: "You pay per gram",
    quoteBelow:
      "At or under spot for the gold alone. Check the weight and karat - that is unusual.",
    quoteFair: "Close to spot. Normal for a plain piece.",
    quoteNormal: "Within the usual range for worked gold.",
    quoteHigh: "A design premium. Normal for intricate or branded work, high for a plain piece.",
    zakatTitle: "Zakat on gold",
    zakatHint:
      "Zakat is 2.5% once your holdings pass the nisab. The gold nisab is 85 g of 24K, the silver nisab is 595 g of silver, and many scholars use whichever is lower.",
    zakatEquiv: "24K equivalent",
    zakatNisabGold: "Nisab value (85 g gold)",
    zakatNisabSilver: "Nisab value (595 g silver)",
    zakatValue: "Gold is worth",
    zakatBase: "Gold plus cash",
    zakatBasis: "Nisab basis",
    zakatBasisGold: "Gold (85 g of 24K)",
    zakatBasisSilver: "Silver (595 g)",
    zakatCash: "Cash and savings (SAR)",
    zakatHawlLabel: "Start of your lunar year",
    zakatHawl: "Due date (one lunar year)",
    zakatHawlHint:
      "Zakat falls due once a full lunar year, about 354 days, has passed on wealth above the nisab.",
    zakatDue: "Zakat due (2.5%)",
    zakatBelow: "Below the nisab - no zakat due.",
    basketTitle: "What’s my gold worth?",
    basketHint: "Add what you own to see its worth at today’s price.",
    basketAdd: "+ Add item",
    basketEmpty: "Nothing added yet.",
    basketTotal: "Total value",
    basketGrams: "Total weight",
    basketEquiv: "24K equivalent",
    basketRemove: "Remove item",
    alertTitle: "Nudge me when…",
    alertHint: "Get a notification when 21K crosses your target.",
    alertTarget: "Target (SAR per gram)",
    alertDirAbove: "Goes above",
    alertDirBelow: "Drops below",
    wordAbove: "above",
    wordBelow: "below",
    alertSave: "Set alert",
    alertSaved: "Alert set. It checks while this page is open.",
    alertActive: "Watching {karat} {dir} {price}",
    alertRemove: "Remove",
    alertFired: "{karat} is {price} per gram now - your alert was {dir} {target}.",
    alertInvalid: "Enter a target between 10 and 100,000 SAR per gram.",
    alertBlocked: "Notifications are blocked, so the alert shows here instead.",
    footerNote:
      "Prices are live spot conversions to riyals, refreshed about once a minute. Gold shops add making charges and 15% VAT, so the counter price is always a little higher than this.",
    footerCredit: "Market data by",
    footerCredit2: "· Not investment advice.",
  },
  ar: {
    title: "جرام الذهب - سعر الذهب اليوم بالريال السعودي",
    metaDesc:
      "سعر جرام الذهب اليوم بالريال السعودي لعيارات 24 و21 و18 و14، مع حاسبة شراء وحاسبة زكاة وأداة لتقييم الذهب وسجل للأسعار.",
    brand: "جرام الذهب",
    tagline: "سعر الذهب بلا لفّ ودوران",
    makerNote:
      "تعبت من التنقل بين مواقع التجار لأعرف شيئاً واحداً: كم يساوي الذهب اليوم؟ فبنيت هذه الصفحة. بلا حساب، بلا إعلانات، وبلا تسجيل.",
    spotNote: "السعر الفوري - قبل أن يضيف المحل ريالاً",
    stampTop: "سعر اليوم",
    chartNote: "خط واحد، سنة من الإغلاقات اليومية",
    colophon: "صفحة واحدة. بلا حساب، بلا إعلانات، بلا تتبّع.",
    signature: "بعناية صائغ - محمد صالح",
    langLabel: "English",
    showIn: "اعرض السعر",
    unitPerGram: "للجرام",
    unitPerTola: "للتولة",
    unitPerOz: "للأونصة",
    unitShortGram: "غ",
    unitShortTola: "تولة",
    unitShortOz: "أونصة",
    sarShort: "ر.س",
    spotEyebrow: "السعر الفوري · عيار 24 {unit}",
    fetching: "جارٍ جلب السعر…",
    factOz: "الأونصة عالمياً",
    factFx: "دولار ← ريال",
    factKilo: "سعر الكيلو (عيار 24)",
    badgeConnecting: "جارٍ الاتصال…",
    badgeLive: "مباشر",
    badgeStale: "سعر متأخر",
    badgeClosed: "السوق مغلق",
    badgeCached: "بدون اتصال",
    badgeError: "السعر غير متاح",
    updated: "آخر تحديث {ago}",
    updatedSaved: "سعر محفوظ · {ago}",
    updatedQuiet: "بدون تغيير · {ago}",
    backupFeed: "مصدر احتياطي",
    lastClose: "آخر إغلاق",
    lastCloseAt: "آخر إغلاق · {when}",
    inHoursMinutes: "بعد {h} س {m} د",
    inMinutes: "بعد {m} د",
    agoSeconds: "قبل {n} ثانية",
    agoMinutes: "قبل {n} دقيقة",
    agoHours: "قبل {n} ساعة",
    feedError: "تعذّر الوصول إلى مصدر السعر، وسنعيد المحاولة.",
    marketClosed: "سوق الذهب مغلق. يفتح {when} ({countdown}).",
    marketWeekend: "إغلاق نهاية الأسبوع. يفتح السوق {when} ({countdown}).",
    marketBreak: "استراحة التسوية اليومية. يفتح {when} ({countdown}).",
    deltaVs: "{arrow} {amount} ({pct}%) عن الإغلاق السابق",
    karatLabel: "العيار",
    karatName: "عيار {n}",
    karatOption: "عيار {n} - {code}",
    shareLead: "سعر عيار {karat} الآن {price} {unit}",
    shareWa: "شارك على واتساب",
    shareCopy: "انسخ السعر",
    shareCopied: "تم النسخ",
    shareText: "سعر الذهب في السعودية اليوم - {date}\n{lines}\n\n{url}",
    shareLine: "عيار {karat} للجرام: {price}",
    calcTitle: "كم سيكلّفك؟",
    calcHint: "قيمة الذهب، ثم مصنعية المحل وضريبة 15%.",
    weightGrams: "الوزن (جرام)",
    weightUnit: "الوحدة",
    makingLabel: "المصنعية (ريال لكل جرام)",
    vatLabel: "إضافة ضريبة 15%",
    goldValue: "قيمة الذهب",
    makingCharge: "المصنعية",
    vatRow: "ضريبة القيمة المضافة (15%)",
    totalToPay: "الإجمالي المستحق",
    buyback: "سعر إعادة البيع التقريبي",
    spreadLabel: "هامش المحل عند إعادة الشراء (%)",
    spreadHint: "المحلات تشتري بأقل من السعر الفوري. عشرة بالمئة نقطة بداية شائعة وليست وعداً.",
    spreadRow: "ما يقتطعه المحل ({pct}%)",
    notAdded: "غير مضافة",
    chartTitle: "السعر في رسمة",
    chartHint: "عيار 24 للجرام بالريال - مرّر على أي يوم.",
    chartAria: "سعر جرام الذهب بالريال السعودي خلال الفترة المحددة",
    statHigh: "أعلى سعر / جرام",
    statLow: "أدنى سعر / جرام",
    statChange: "التغير",
    whatIf: "شراء 10 جرام عيار 21 قبل سنة يساوي الآن {then} - {pct}.",
    quoteTitle: "هل السعر عادل؟",
    quoteHint: "أدخل ما طلبه المحل لتعرف كم منه ذهب وكم منه غيره.",
    quoteTotal: "إجمالي سعر المحل (ريال)",
    quoteVat: "الضريبة داخل الإجمالي",
    quoteVatWith: "مضافة",
    quoteVatWithout: "غير مضافة",
    quoteMaking: "المصنعية المستنتجة / جرام",
    quotePremium: "الزيادة عن قيمة الذهب",
    quotePerGram: "تدفع للجرام",
    quoteBelow: "السعر عند الفوري أو أقل منه للذهب وحده. تحقّق من الوزن والعيار، فهذا غير معتاد.",
    quoteFair: "قريب من السعر الفوري، وهو معتاد للقطع البسيطة.",
    quoteNormal: "داخل المدى المعتاد للذهب المشغول.",
    quoteHigh: "علاوة تصميم. معتادة للمشغولات الدقيقة أو الماركات، ومرتفعة للقطعة البسيطة.",
    zakatTitle: "زكاة الذهب",
    zakatHint: "تجب الزكاة بنسبة 2.5% عند بلوغ النصاب. نصاب الذهب 85 جراماً من عيار 24، ونصاب الفضة 595 جراماً، وكثير من أهل العلم يأخذون بالأقل.",
    zakatEquiv: "ما يعادل عيار 24",
    zakatNisabGold: "قيمة النصاب (85 غ ذهب)",
    zakatNisabSilver: "قيمة النصاب (595 غ فضة)",
    zakatValue: "قيمة ذهبك",
    zakatBase: "الذهب مع النقد",
    zakatBasis: "أساس النصاب",
    zakatBasisGold: "الذهب (85 غ عيار 24)",
    zakatBasisSilver: "الفضة (595 غ)",
    zakatCash: "النقد والمدخرات (ريال)",
    zakatHawlLabel: "بداية حولك",
    zakatHawl: "تاريخ الاستحقاق (حول قمري)",
    zakatHawlHint: "تستحق الزكاة بعد مرور حول قمري كامل، نحو 354 يوماً، على مال بلغ النصاب.",
    zakatDue: "الزكاة المستحقة (2.5%)",
    zakatBelow: "أقل من النصاب - لا زكاة.",
    basketTitle: "كم يساوي ذهبي؟",
    basketHint: "أضف ما تملكه لتعرف قيمته بسعر اليوم.",
    basketAdd: "+ إضافة قطعة",
    basketEmpty: "لم تُضف أي قطعة بعد.",
    basketTotal: "القيمة الإجمالية",
    basketGrams: "الوزن الإجمالي",
    basketEquiv: "ما يعادل عيار 24",
    basketRemove: "حذف القطعة",
    alertTitle: "نبّهني عندما…",
    alertHint: "احصل على تنبيه عند وصول عيار 21 إلى سعرك المستهدف.",
    alertTarget: "السعر المستهدف (ريال/جرام)",
    alertDirAbove: "يصعد فوق",
    alertDirBelow: "ينزل تحت",
    wordAbove: "فوق",
    wordBelow: "تحت",
    alertSave: "تحديد التنبيه",
    alertSaved: "تم تحديد التنبيه، ويُفحص أثناء فتح الصفحة.",
    alertActive: "مراقبة {karat} {dir} {price}",
    alertRemove: "حذف",
    alertFired: "{karat} الآن {price} للجرام - تنبيهك كان {dir} {target}.",
    alertInvalid: "أدخل سعراً بين 10 و100,000 ريال للجرام.",
    alertBlocked: "الإشعارات محظورة، سيظهر التنبيه هنا بدلاً منها.",
    footerNote:
      "الأسعار تحويل مباشر للسعر الفوري إلى الريال وتُحدَّث كل دقيقة تقريباً. تُضيف محلات الذهب المصنعية وضريبة 15%، لذا يكون سعر الكاشير أعلى قليلاً من هذا دائماً.",
    footerCredit: "بيانات السوق من",
    footerCredit2: "· ليست نصيحة استثمارية.",
  },
};

const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* quota / private mode */
    }
  },
};

let lang = store.get(LS.lang, "en") === "ar" ? "ar" : "en";

const t = (key, vars) => {
  let text = (STRINGS[lang] && STRINGS[lang][key]) ?? STRINGS.en[key] ?? key;
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.split(`{${name}}`).join(String(value));
    }
  }
  return text;
};

const locale = () => (lang === "ar" ? "ar-SA-u-nu-latn" : "en-GB");

const state = {
  perGram24: null,
  usdPerOz: null,
  silverUsdOz: null,
  fx: 3.75,
  updatedAt: null,
  priceChangedAt: null,
  priceSource: "primary",
  status: "idle",
  history: [],
  rangeDays: 370,
  unit: store.get(LS.unit, "gram"),
  basket: store.get(LS.basket, [])
    .filter((item) => item && typeof item === "object")
    .map((item) => ({
      grams: Math.max(0, Number(item.grams) || 0),
      karat: Number(item.karat) || 21,
    })),
  alert: store.get(LS.alert, null),
};

if (!UNITS[state.unit]) state.unit = "gram";

// A saved alert from older builds could hold a nonsense target (a 1.00 SAR
// alert fires on the first tick and then never again). Drop anything outside
// the sane range instead of resurrecting it.
const savedThreshold = Number(state.alert?.threshold);
if (
  !state.alert ||
  typeof state.alert !== "object" ||
  !Number.isFinite(savedThreshold) ||
  savedThreshold < ALERT_MIN ||
  savedThreshold > ALERT_MAX
) {
  if (state.alert != null) store.set(LS.alert, null);
  state.alert = null;
} else {
  state.alert.threshold = savedThreshold;
  state.alert.karat = KARATS.some((k) => k.karat === Number(state.alert.karat))
    ? Number(state.alert.karat)
    : 21;
  state.alert.dir = state.alert.dir === "below" ? "below" : "above";
}

const $ = (id) => document.getElementById(id);

const el = {
  langBtn: $("langBtn"),
  liveBadge: $("liveBadge"),
  liveText: $("liveText"),
  spotEyebrow: $("spotEyebrow"),
  spotPrice: $("spotPrice"),
  stampDate: $("stampDate"),
  spotDelta: $("spotDelta"),
  spotUpdated: $("spotUpdated"),
  marketNote: $("marketNote"),
  ounceUsd: $("ounceUsd"),
  fxRate: $("fxRate"),
  kiloSar: $("kiloSar"),
  karatGrid: $("karatGrid"),
  shareLead: $("shareLead"),
  waShare: $("waShare"),
  copyBtn: $("copyBtn"),
  copyLabel: $("copyLabel"),
  weight: $("weight"),
  weightUnit: $("weightUnit"),
  karatSelect: $("karatSelect"),
  making: $("making"),
  spread: $("spread"),
  vat: $("vat"),
  outGold: $("outGold"),
  outMaking: $("outMaking"),
  outVat: $("outVat"),
  outTotal: $("outTotal"),
  outBuyback: $("outBuyback"),
  outSpread: $("outSpread"),
  spreadRowLabel: $("spreadRowLabel"),
  qTotal: $("qTotal"),
  qWeight: $("qWeight"),
  qKarat: $("qKarat"),
  qVat: $("qVat"),
  qGold: $("qGold"),
  qMaking: $("qMaking"),
  qPremium: $("qPremium"),
  qPerGram: $("qPerGram"),
  qVerdict: $("qVerdict"),
  chartHost: $("chartHost"),
  chartTip: $("chartTip"),
  tipDate: $("tipDate"),
  tipValue: $("tipValue"),
  statHigh: $("statHigh"),
  statLow: $("statLow"),
  statReturn: $("statReturn"),
  whatIf: $("whatIf"),
  zWeight: $("zWeight"),
  zKarat: $("zKarat"),
  zCash: $("zCash"),
  zNisabBasis: $("zNisabBasis"),
  zEquiv: $("zEquiv"),
  zNisabLabel: $("zNisabLabel"),
  zNisab: $("zNisab"),
  zValue: $("zValue"),
  zBase: $("zBase"),
  zHawl: $("zHawl"),
  zHawlDue: $("zHawlDue"),
  zDue: $("zDue"),
  zNote: $("zNote"),
  basketList: $("basketList"),
  basketAdd: $("basketAdd"),
  basketTotal: $("basketTotal"),
  basketGrams: $("basketGrams"),
  basketEquiv: $("basketEquiv"),
  alertPrice: $("alertPrice"),
  alertKarat: $("alertKarat"),
  alertDir: $("alertDir"),
  alertSave: $("alertSave"),
  alertStatus: $("alertStatus"),
  alertActive: $("alertActive"),
  alertActiveText: $("alertActiveText"),
  alertCancel: $("alertCancel"),
  alertBanner: $("alertBanner"),
};

/* ---------- formatting ---------- */

const fmt = (n, digits = 2) =>
  n.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

const money = (n, digits = 2) =>
  lang === "ar" ? `${fmt(n, digits)} ${t("sarShort")}` : `${t("sarShort")} ${fmt(n, digits)}`;

const purityOf = (karat) =>
  (KARATS.find((k) => k.karat === Number(karat)) ?? KARATS[0]).purity;

const perGramFor = (karat) =>
  state.perGram24 == null ? null : state.perGram24 * purityOf(karat);

const silverPerGram = () =>
  state.silverUsdOz == null ? null : (state.silverUsdOz * state.fx) / OZ_TO_GRAM;

const unitGrams = () => UNITS[state.unit];

const perUnitFor = (karat) => {
  const perGram = perGramFor(karat);
  return perGram == null ? null : perGram * unitGrams();
};

const unitWord = () =>
  t({ gram: "unitPerGram", tola: "unitPerTola", oz: "unitPerOz" }[state.unit]);

const unitShort = () =>
  t({ gram: "unitShortGram", tola: "unitShortTola", oz: "unitShortOz" }[state.unit]);

const karatName = (n) => t("karatName", { n });

const dateLabel = (value, options) =>
  new Intl.DateTimeFormat(locale(), options).format(value);

/* ---------- market hours ---------- */

// Spot gold runs from Sunday 23:00 UTC to Friday 22:00 UTC, with a one hour
// settlement break at 22:00 UTC on the weekdays in between.
function isMarketOpen(now = new Date()) {
  const day = now.getUTCDay();
  const hours = now.getUTCHours() + now.getUTCMinutes() / 60;
  if (day === 6) return false;
  if (day === 5) return hours < 22;
  if (day === 0) return hours >= 23;
  return hours >= 23 || hours < 22;
}

function nextMarketOpen(now = new Date()) {
  for (let i = 0; i <= 9; i += 1) {
    const candidate = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + i, 23, 0),
    );
    const day = candidate.getUTCDay();
    if (day === 5 || day === 6) continue;
    if (candidate > now) return candidate;
  }
  return null;
}

function reopenLabel(now = new Date()) {
  const next = nextMarketOpen(now);
  if (!next) return "";
  return dateLabel(next, {
    timeZone: "Asia/Riyadh",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

// The feed re-stamps updated_at and price_as_of every few seconds even while
// the market is shut, so neither field can say when the price last traded.
// Work the most recent close out from the schedule instead.
function lastCloseAt(now = new Date()) {
  const day = now.getUTCDay();
  const back = day === 0 ? 2 : day === 6 ? 1 : 0;
  return new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - back, 22, 0),
  );
}

function closeLabel(now = new Date()) {
  return dateLabel(lastCloseAt(now), {
    timeZone: "Asia/Riyadh",
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function reopenCountdown(now = new Date()) {
  const next = nextMarketOpen(now);
  if (!next) return "";
  const mins = Math.max(1, Math.round((next - now) / 60000));
  if (mins < 60) return t("inMinutes", { m: mins });
  return t("inHoursMinutes", { h: Math.floor(mins / 60), m: mins % 60 });
}

/* ---------- karat cards ---------- */

function buildKarats() {
  el.karatGrid.innerHTML = KARATS.map(
    (k) => `
      <article class="karat">
        <header class="karat-head">
          <span class="karat-swatch" style="--sw:${TONES[k.karat] ?? "#d4a017"}"></span>
          <span class="karat-name">${karatName(k.karat)}</span>
          <span class="karat-purity">${Math.round(k.purity * 1000)}</span>
        </header>
        <p class="karat-price">
          <span class="val" data-price="${k.karat}">—</span>
          <span class="unit">${t("sarShort")} / ${unitShort()}</span>
        </p>
        <p class="karat-delta" data-delta="${k.karat}"></p>
        <div class="karat-bar"><span style="width:${k.purity * 100}%"></span></div>
      </article>`,
  ).join("");
}

function renderKarats() {
  const prev = previousClose();
  for (const k of KARATS) {
    const node = el.karatGrid.querySelector(`[data-price="${k.karat}"]`);
    const delta = el.karatGrid.querySelector(`[data-delta="${k.karat}"]`);
    const value = perUnitFor(k.karat);
    if (node) node.textContent = value == null ? "—" : money(value);
    if (delta) {
      delta.textContent = prev == null ? "" : `${prev >= 0 ? "▲" : "▼"} ${Math.abs(prev).toFixed(2)}%`;
      delta.className = `karat-delta ${prev == null ? "" : prev >= 0 ? "is-up" : "is-down"}`;
    }
  }
}

function previousClose() {
  if (state.history.length < 2) return null;
  const last = state.history[state.history.length - 1].closeUsd;
  const prev = state.history[state.history.length - 2].closeUsd;
  if (!prev) return null;
  return ((last - prev) / prev) * 100;
}

/* ---------- spot ---------- */

function saveSpotCache() {
  store.set(LS.spot, {
    perGram24: state.perGram24,
    usdPerOz: state.usdPerOz,
    silverUsdOz: state.silverUsdOz,
    fx: state.fx,
    at: Date.now(),
  });
}

function applySpotCache() {
  const cached = store.get(LS.spot, null);
  if (!cached || typeof cached.perGram24 !== "number") return false;
  state.perGram24 = cached.perGram24;
  state.usdPerOz = typeof cached.usdPerOz === "number" ? cached.usdPerOz : null;
  state.silverUsdOz = typeof cached.silverUsdOz === "number" ? cached.silverUsdOz : null;
  if (typeof cached.fx === "number" && cached.fx > 0) state.fx = cached.fx;
  state.updatedAt = cached.at ? new Date(cached.at) : null;
  return true;
}

async function loadSpot() {
  try {
    const res = await fetch("/data/spot", {
      headers: { accept: "application/json" },
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const perGram = data?.xau?.price ?? data?.price ?? data?.per_gram;
    if (typeof perGram !== "number" || !Number.isFinite(perGram)) {
      throw new Error("unexpected payload");
    }

    if (state.perGram24 == null || Math.abs(perGram - state.perGram24) > 0.0001) {
      state.priceChangedAt = new Date();
    } else if (state.priceChangedAt == null) {
      state.priceChangedAt = new Date();
    }

    state.perGram24 = perGram;
    state.usdPerOz = typeof data.spot_usd_oz === "number" ? data.spot_usd_oz : null;
    state.silverUsdOz = typeof data.silver_usd_oz === "number" ? data.silver_usd_oz : null;
    if (typeof data.fx_rate === "number" && data.fx_rate > 0) state.fx = data.fx_rate;
    state.updatedAt = data.updated_at ? new Date(data.updated_at) : new Date();
    state.status = data?.data_state?.status === "stale" ? "stale" : "fresh";
    state.priceSource = data?.price_source === "gold-api.com" ? "backup" : "primary";
    saveSpotCache();
    renderAll();
    checkAlert();
  } catch {
    if (state.perGram24 == null && !applySpotCache()) {
      state.status = "error";
      renderUpdated();
      return;
    }
    state.status = "cached";
    renderAll();
  }
}

function renderSpot() {
  const perUnit = perUnitFor(24);
  el.spotEyebrow.textContent = t("spotEyebrow", { unit: unitWord() });
  el.spotPrice.textContent = perUnit == null ? "—" : money(perUnit);
  el.ounceUsd.textContent = state.usdPerOz == null ? "—" : `$${state.usdPerOz.toFixed(2)}`;
  el.fxRate.textContent = state.fx.toFixed(4);
  el.kiloSar.textContent = state.perGram24 == null ? "—" : money(state.perGram24 * 1000, 0);
  if (el.stampDate) {
    el.stampDate.textContent = dateLabel(new Date(), {
      timeZone: "Asia/Riyadh",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }
  renderDelta();
  renderUpdated();
}

function renderDelta() {
  const pct = previousClose();
  if (pct == null || state.perGram24 == null) {
    el.spotDelta.className = "delta";
    el.spotDelta.textContent = "";
    return;
  }
  const prevUsd = state.history[state.history.length - 2].closeUsd;
  const lastUsd = state.history[state.history.length - 1].closeUsd;
  const changeSar = ((lastUsd - prevUsd) * state.fx) / OZ_TO_GRAM;
  el.spotDelta.className = `delta ${pct >= 0 ? "is-up" : "is-down"}`;
  el.spotDelta.textContent = t("deltaVs", {
    arrow: pct >= 0 ? "▲" : "▼",
    amount: money(Math.abs(changeSar)),
    pct: Math.abs(pct).toFixed(2),
  });
}

function renderUpdated() {
  const badge = el.liveBadge;
  badge.classList.remove("is-live", "is-warn", "is-error", "is-idle", "is-closed");

  const now = new Date();
  const open = isMarketOpen(now);
  const weekday = now.getUTCDay();
  const weekend = !open && (weekday === 0 || weekday === 5 || weekday === 6);
  const breakTime = !open && weekday >= 1 && weekday <= 4;

  if (state.status === "error") {
    badge.classList.add("is-error");
    el.liveText.textContent = t("badgeError");
    el.spotUpdated.textContent = t("feedError");
  } else if (!state.updatedAt) {
    badge.classList.add("is-idle");
    el.liveText.textContent = t("badgeConnecting");
    el.spotUpdated.textContent = t("fetching");
  } else {
    if (!open) {
      badge.classList.add("is-closed");
      el.liveText.textContent = t("badgeClosed");
    } else if (state.status === "cached") {
      badge.classList.add("is-warn");
      el.liveText.textContent = t("badgeCached");
    } else if (state.status === "stale") {
      badge.classList.add("is-warn");
      el.liveText.textContent = t("badgeStale");
    } else {
      badge.classList.add("is-live");
      el.liveText.textContent = t("badgeLive");
    }

    const agoFor = (ms) => {
      const secs = Math.max(0, Math.round(ms / 1000));
      if (secs < 90) return t("agoSeconds", { n: secs });
      if (secs < 5400) return t("agoMinutes", { n: Math.round(secs / 60) });
      return t("agoHours", { n: Math.round(secs / 3600) });
    };
    const checkedAgo = agoFor(Date.now() - state.updatedAt.getTime());
    const stillFor =
      state.priceChangedAt == null ? null : Date.now() - state.priceChangedAt.getTime();
    // A shut market cannot move, and the feed keeps handing back the same close
    // with a fresh timestamp. Say so instead of pretending the number refreshed.
    const quiet = stillFor != null && stillFor > 5 * 60_000;

    // If the main feed stalled and the backup is carrying the price, say so
    // rather than letting the number look like it came from the old source.
    const backupNote = state.priceSource === "backup" ? ` · ${t("backupFeed")}` : "";
    el.spotUpdated.textContent =
      (!open
        ? t("lastCloseAt", { when: closeLabel(now) })
        : state.status === "cached"
          ? t("updatedSaved", { ago: checkedAgo })
          : quiet
            ? t("updatedQuiet", { ago: agoFor(stillFor) })
            : t("updated", { ago: checkedAgo })) + backupNote;
  }

  if (!open) {
    el.marketNote.hidden = false;
    el.marketNote.textContent = t(
      weekend ? "marketWeekend" : breakTime ? "marketBreak" : "marketClosed",
      { when: reopenLabel(now), countdown: reopenCountdown(now) },
    );
  } else {
    el.marketNote.hidden = true;
    el.marketNote.textContent = "";
  }
}

/* ---------- history ---------- */

function saveHistoryCache() {
  store.set(LS.history, {
    at: Date.now(),
    points: state.history.map((p) => [p.date, p.closeUsd]),
  });
}

function applyHistoryCache() {
  const cached = store.get(LS.history, null);
  if (!cached || !Array.isArray(cached.points) || cached.points.length < 2) return false;
  state.history = cached.points
    .filter((p) => Array.isArray(p) && typeof p[1] === "number")
    .map((p) => ({ date: p[0], closeUsd: p[1] }));
  return state.history.length > 1;
}

async function loadHistory() {
  try {
    const res = await fetch("/data/history?days=1825", {
      headers: { accept: "application/json" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const points = Array.isArray(data?.points) ? data.points : [];
    const cleaned = points
      .filter((p) => {
        const close = p?.c ?? p?.close ?? p?.price;
        const date = p?.d ?? p?.date;
        return typeof close === "number" && typeof date === "string";
      })
      .map((p) => ({ date: p.d ?? p.date, closeUsd: p.c ?? p.close ?? p.price }))
      .sort((a, b) => (a.date < b.date ? -1 : 1));
    if (cleaned.length > 1) {
      state.history = cleaned;
      saveHistoryCache();
      renderChart();
      renderDelta();
      renderKarats();
    }
  } catch {
    if (applyHistoryCache()) {
      renderChart();
      renderDelta();
      renderKarats();
    } else {
      el.chartHost.querySelector("svg")?.remove();
      if (!el.chartHost.querySelector(".chart-empty")) {
        el.chartHost.insertAdjacentHTML(
          "afterbegin",
          `<p class="chart-empty">${t("feedError")}</p>`,
        );
      }
    }
  }
}

const chartValues = () =>
  state.history.map((p) => ({
    date: p.date,
    value: (p.closeUsd * state.fx) / OZ_TO_GRAM,
  }));

const formatAxisDate = (iso) =>
  dateLabel(new Date(`${iso}T00:00:00Z`), {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

function rangePoints() {
  const all = chartValues();
  if (!all.length) return { all, pts: all };
  const last = new Date(`${all[all.length - 1].date}T00:00:00Z`);
  const cutoff = new Date(last);
  cutoff.setUTCDate(cutoff.getUTCDate() - state.rangeDays);
  const pts = all.filter((p) => new Date(`${p.date}T00:00:00Z`) >= cutoff);
  return { all, pts: pts.length > 1 ? pts : all };
}

function renderChart() {
  const { all, pts } = rangePoints();
  el.chartHost.querySelector("svg")?.remove();
  el.chartHost.querySelector(".chart-empty")?.remove();
  el.chartTip.hidden = true;

  if (pts.length < 2) {
    el.chartHost.insertAdjacentHTML(
      "afterbegin",
      `<p class="chart-empty">${t("feedError")}</p>`,
    );
    return;
  }

  const hostWidth = Math.round(el.chartHost.clientWidth) || 820;
  const compact = hostWidth < 560;
  const W = Math.max(260, hostWidth);
  const H = compact ? 240 : 300;
  const L = compact ? 42 : 58;
  const R = compact ? 10 : 16;
  const T = compact ? 12 : 18;
  const B = compact ? 28 : 34;
  const innerW = W - L - R;
  const innerH = H - T - B;

  const values = pts.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const pad = (max - min) * 0.1;
  const lo = min - pad;
  const hi = max + pad;

  const x = (i) => L + (i / (pts.length - 1)) * innerW;
  const y = (v) => T + (1 - (v - lo) / (hi - lo)) * innerH;

  const line = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(2)},${y(p.value).toFixed(2)}`)
    .join(" ");
  const area = `${line} L${x(pts.length - 1).toFixed(2)},${(T + innerH).toFixed(2)} L${L},${(
    T + innerH
  ).toFixed(2)} Z`;

  let grid = "";
  for (let i = 0; i < 4; i += 1) {
    const v = lo + ((hi - lo) * i) / 3;
    const gy = y(v);
    grid += `<line class="grid-line" x1="${L}" y1="${gy.toFixed(2)}" x2="${W - R}" y2="${gy.toFixed(
      2,
    )}" />`;
    grid += `<text class="axis-text" x="${L - 10}" y="${(gy + 4).toFixed(2)}" text-anchor="end">${Math.round(
      v,
    )}</text>`;
  }

  const tickCount = compact ? 3 : 4;
  const tickIdx = Array.from({ length: tickCount }, (_, i) =>
    Math.round((i / (tickCount - 1)) * (pts.length - 1)),
  );
  // In Arabic the text runs right to left, so the first and last labels have
  // to anchor on the opposite side or they spill out of the plot.
  const tickAnchor = (i) => {
    const rtl = lang === "ar";
    if (i === 0) return rtl ? "end" : "start";
    if (i === pts.length - 1) return rtl ? "start" : "end";
    return "middle";
  };
  let ticks = "";
  for (const i of tickIdx) {
    ticks += `<text class="axis-text" x="${x(i).toFixed(2)}" y="${
      H - 12
    }" text-anchor="${tickAnchor(i)}">${formatAxisDate(pts[i].date)}</text>`;
  }

  const svg = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t("chartAria")}">
      <defs>
        <linearGradient id="goldArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a97716" stop-opacity="0.26" />
          <stop offset="100%" stop-color="#a97716" stop-opacity="0" />
        </linearGradient>
      </defs>
      ${grid}
      ${ticks}
      <path class="area-fill" d="${area}" />
      <path class="line-path" d="${line}" />
      <line class="cross-line" x1="0" y1="${T}" x2="0" y2="${T + innerH}" style="opacity:0" />
      <circle class="cross-dot" r="4" cx="0" cy="0" style="opacity:0" />
    </svg>`;

  el.chartHost.insertAdjacentHTML("afterbegin", svg);

  const svgNode = el.chartHost.querySelector("svg");
  const crossLine = svgNode.querySelector(".cross-line");
  const crossDot = svgNode.querySelector(".cross-dot");

  const move = (event) => {
    const rect = svgNode.getBoundingClientRect();
    if (!rect.width) return;
    const vx = ((event.clientX - rect.left) / rect.width) * W;
    const ratio = Math.min(1, Math.max(0, (vx - L) / innerW));
    const i = Math.round(ratio * (pts.length - 1));
    const point = pts[i];

    crossLine.setAttribute("x1", x(i).toFixed(2));
    crossLine.setAttribute("x2", x(i).toFixed(2));
    crossLine.style.opacity = "1";
    crossDot.setAttribute("cx", x(i).toFixed(2));
    crossDot.setAttribute("cy", y(point.value).toFixed(2));
    crossDot.style.opacity = "1";

    el.chartTip.hidden = false;
    el.chartTip.style.left = `${(x(i) / W) * 100}%`;
    el.chartTip.style.top = `${(y(point.value) / H) * 100}%`;
    el.tipDate.textContent = dateLabel(new Date(`${point.date}T00:00:00Z`), {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
    el.tipValue.textContent = money(point.value);
  };

  const leave = () => {
    crossLine.style.opacity = "0";
    crossDot.style.opacity = "0";
    el.chartTip.hidden = true;
  };

  svgNode.addEventListener("pointermove", move);
  svgNode.addEventListener("pointerleave", leave);

  renderChartStats(pts);
  renderWhatIf(all);
}

function renderChartStats(pts) {
  if (!pts.length) return;
  const values = pts.map((p) => p.value);
  el.statHigh.textContent = money(Math.max(...values));
  el.statLow.textContent = money(Math.min(...values));
  const first = values[0];
  const last = values[values.length - 1];
  if (first > 0) {
    const pct = ((last - first) / first) * 100;
    el.statReturn.textContent = `${pct >= 0 ? "+" : "−"}${Math.abs(pct).toFixed(1)}%`;
    el.statReturn.style.color = pct >= 0 ? "var(--up)" : "var(--down)";
  }
}

function renderWhatIf(all) {
  if (!el.whatIf) return;
  if (all.length < 30) {
    el.whatIf.textContent = "";
    return;
  }
  const last = all[all.length - 1];
  const target = new Date(`${last.date}T00:00:00Z`);
  target.setUTCDate(target.getUTCDate() - 365);
  let then = all[0];
  for (const point of all) {
    if (new Date(`${point.date}T00:00:00Z`) <= target) then = point;
  }
  if (!then || then.value === 0) {
    el.whatIf.textContent = "";
    return;
  }
  const perGram21 = (value) => (value * 0.875);
  const bought = perGram21(then.value) * 10;
  const now = perGram21(last.value) * 10;
  const pct = ((now - bought) / bought) * 100;
  el.whatIf.textContent = t("whatIf", {
    then: money(bought, 0),
    pct: `${pct >= 0 ? "+" : "−"}${Math.abs(pct).toFixed(1)}%`,
  });
  el.whatIf.style.color = pct >= 0 ? "var(--up)" : "var(--down)";
}

/* ---------- calculator ---------- */

function renderCalculator() {
  const unit = UNITS[el.weightUnit.value] ? el.weightUnit.value : "gram";
  const entered = Math.max(0, Number.parseFloat(el.weight.value) || 0);
  const grams = entered * UNITS[unit];
  const karat = Number(el.karatSelect.value);
  const making = Math.max(0, Number.parseFloat(el.making.value) || 0);
  const perGram = perGramFor(karat);
  const spreadPct = Math.min(30, Math.max(0, Number.parseFloat(el.spread.value) || 0));

  el.spreadRowLabel.textContent = t("spreadRow", {
    pct: fmt(spreadPct, spreadPct % 1 ? 1 : 0),
  });

  if (perGram == null) {
    for (const node of [
      el.outGold,
      el.outMaking,
      el.outVat,
      el.outTotal,
      el.outBuyback,
      el.outSpread,
    ]) {
      node.textContent = "—";
    }
    return;
  }

  const gold = grams * perGram;
  const makingTotal = grams * making;
  const vatAmount = el.vat.checked ? (gold + makingTotal) * VAT_RATE : 0;
  const total = gold + makingTotal + vatAmount;
  const sellBack = gold * (1 - spreadPct / 100);

  el.outGold.textContent = money(gold);
  el.outMaking.textContent = money(makingTotal);
  el.outVat.textContent = el.vat.checked ? money(vatAmount) : t("notAdded");
  el.outTotal.textContent = money(total);
  el.outBuyback.textContent = money(sellBack);
  el.outSpread.textContent = money(gold - sellBack);
}

/* ---------- zakat ---------- */

function hawlDueLabel() {
  const raw = el.zHawl.value;
  if (!raw) return "—";
  const start = new Date(`${raw}T00:00:00Z`);
  if (Number.isNaN(start.getTime())) return "—";
  start.setUTCDate(start.getUTCDate() + 354);
  return dateLabel(start, {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function renderZakat() {
  const grams = Math.max(0, Number.parseFloat(el.zWeight.value) || 0);
  const karat = Number(el.zKarat.value);
  const cash = Math.max(0, Number.parseFloat(el.zCash.value) || 0);
  const perGram24 = state.perGram24;

  el.zHawlDue.textContent = hawlDueLabel();

  if (perGram24 == null) {
    for (const node of [el.zEquiv, el.zNisab, el.zValue, el.zBase, el.zDue]) {
      node.textContent = "—";
    }
    el.zNote.hidden = true;
    return;
  }

  const equivalent = grams * purityOf(karat);
  const value = equivalent * perGram24;
  const goldNisab = NISAB_24K_GRAMS * perGram24;
  const silverGram = silverPerGram();
  const silverNisab = silverGram == null ? null : SILVER_NISAB_GRAMS * silverGram;
  const useSilver = el.zNisabBasis.value === "silver" && silverNisab != null;
  const nisab = useSilver ? silverNisab : goldNisab;
  const base = value + cash;
  const due = base >= nisab;

  el.zEquiv.textContent = `${fmt(equivalent, 2)} ${t("unitShortGram")}`;
  el.zNisabLabel.textContent = t(useSilver ? "zakatNisabSilver" : "zakatNisabGold");
  el.zNisab.textContent = money(nisab, 0);
  el.zValue.textContent = money(value);
  el.zBase.textContent = money(base);
  el.zDue.textContent = due ? money(base * ZAKAT_RATE) : "—";
  el.zNote.hidden = due;
  el.zNote.textContent = due ? "" : t("zakatBelow");
}

/* ---------- is the quote fair ---------- */

function renderQuote() {
  const total = Math.max(0, Number.parseFloat(el.qTotal.value) || 0);
  const grams = Math.max(0, Number.parseFloat(el.qWeight.value) || 0);
  const karat = Number(el.qKarat.value);
  const perGram = perGramFor(karat);

  el.qPerGram.textContent = grams > 0 && total > 0 ? money(total / grams) : "—";

  if (perGram == null || grams <= 0 || total <= 0) {
    el.qGold.textContent = "—";
    el.qMaking.textContent = "—";
    el.qPremium.textContent = "—";
    el.qVerdict.textContent = "";
    return;
  }

  const gold = grams * perGram;
  const net = el.qVat.value === "without" ? total : total / (1 + VAT_RATE);
  const makingPerGram = (net - gold) / grams;
  const premium = ((net - gold) / gold) * 100;

  el.qGold.textContent = money(gold);
  el.qMaking.textContent = money(makingPerGram);
  el.qPremium.textContent = `${premium >= 0 ? "+" : "−"}${Math.abs(premium).toFixed(1)}%`;
  el.qVerdict.textContent = t(
    premium <= 0
      ? "quoteBelow"
      : premium <= 8
        ? "quoteFair"
        : premium <= 20
          ? "quoteNormal"
          : "quoteHigh",
  );
}

/* ---------- gold value basket ---------- */

function saveBasket() {
  store.set(LS.basket, state.basket);
}

function buildBasket() {
  el.basketList.innerHTML = "";
  if (!state.basket.length) {
    const empty = document.createElement("p");
    empty.className = "basket-empty";
    empty.textContent = t("basketEmpty");
    el.basketList.append(empty);
    return;
  }

  state.basket.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "basket-item";
    row.innerHTML = `
      <input class="bi-weight" type="number" min="0" step="0.1" inputmode="decimal"
        value="${item.grams}" aria-label="${t("weightGrams")}" />
      <select class="bi-karat" aria-label="${t("karatLabel")}"></select>
      <span class="bi-value">—</span>
      <button class="bi-remove" type="button" aria-label="${t("basketRemove")}">×</button>`;

    const select = row.querySelector(".bi-karat");
    select.innerHTML = KARATS.map(
      (k) =>
        `<option value="${k.karat}"${k.karat === item.karat ? " selected" : ""}>${karatName(k.karat)}</option>`,
    ).join("");

    row.querySelector(".bi-weight").addEventListener("input", (event) => {
      state.basket[index].grams = Math.max(0, Number.parseFloat(event.target.value) || 0);
      saveBasket();
      renderBasketValues();
    });
    select.addEventListener("change", (event) => {
      state.basket[index].karat = Number(event.target.value) || 21;
      saveBasket();
      renderBasketValues();
    });
    row.querySelector(".bi-remove").addEventListener("click", () => {
      state.basket.splice(index, 1);
      saveBasket();
      buildBasket();
      renderBasketValues();
    });

    el.basketList.append(row);
  });
}

function renderBasketValues() {
  let grams = 0;
  let equivalent = 0;
  let value = 0;
  const rows = el.basketList.querySelectorAll(".basket-item");

  rows.forEach((row, index) => {
    const item = state.basket[index];
    const cell = row.querySelector(".bi-value");
    const perGram = perGramFor(item.karat);
    if (perGram == null) {
      cell.textContent = "—";
      return;
    }
    const rowValue = item.grams * perGram;
    cell.textContent = money(rowValue);
    grams += item.grams;
    equivalent += item.grams * purityOf(item.karat);
    value += rowValue;
  });

  el.basketGrams.textContent = `${fmt(grams, 2)} ${t("unitShortGram")}`;
  el.basketEquiv.textContent = `${fmt(equivalent, 2)} ${t("unitShortGram")}`;
  el.basketTotal.textContent = state.perGram24 == null ? "—" : money(value);
}

/* ---------- alert ---------- */

function saveAlert() {
  store.set(LS.alert, state.alert);
}

function renderAlert() {
  const active = state.alert;
  el.alertActive.hidden = !active;
  if (!active) {
    el.alertStatus.textContent = "";
    return;
  }
  el.alertActiveText.textContent = t("alertActive", {
    karat: karatName(active.karat),
    dir: t(active.dir === "above" ? "wordAbove" : "wordBelow"),
    price: money(active.threshold),
  });
}

function checkAlert() {
  const alert = state.alert;
  if (!alert || alert.fired) return;
  const price = perGramFor(alert.karat);
  if (price == null) return;
  const hit = alert.dir === "above" ? price >= alert.threshold : price <= alert.threshold;
  if (!hit) return;

  alert.fired = true;
  saveAlert();
  const message = t("alertFired", {
    karat: karatName(alert.karat),
    price: money(price),
    dir: t(alert.dir === "above" ? "wordAbove" : "wordBelow"),
    target: money(alert.threshold),
  });

  el.alertBanner.hidden = false;
  el.alertBanner.textContent = message;

  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification(t("alertTitle"), { body: message });
    } catch {
      /* notifications unavailable */
    }
  }
}

/* ---------- share ---------- */

function shareText() {
  if (state.perGram24 == null) return "";
  const lines = KARATS.map(({ karat }) => {
    const price = perGramFor(karat);
    return price == null ? "" : t("shareLine", { karat, price: money(price) });
  })
    .filter(Boolean)
    .join("\n");
  return t("shareText", {
    lines,
    date: dateLabel(new Date(), {
      timeZone: "Asia/Riyadh",
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    url: location.origin,
  });
}

let shareIndex = 0;
let shareRotator = null;

function shareLine(karat) {
  const price = perUnitFor(karat);
  if (price == null) return "";
  return t("shareLead", { karat, price: money(price), unit: unitWord() });
}

function paintShareLead() {
  el.shareLead.textContent = shareLine(KARATS[shareIndex % KARATS.length].karat);
}

function startShareRotation() {
  if (shareRotator || KARATS.length < 2) return;
  const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  shareRotator = window.setInterval(() => {
    shareIndex = (shareIndex + 1) % KARATS.length;
    if (calm) {
      paintShareLead();
      return;
    }
    el.shareLead.classList.add("is-swapping");
    window.setTimeout(() => {
      paintShareLead();
      el.shareLead.classList.remove("is-swapping");
    }, 280);
  }, 2600);
}

function renderShare() {
  paintShareLead();
  startShareRotation();
  const text = shareText() || t("brand");
  el.waShare.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/* ---------- language ---------- */

function fillKaratSelects() {
  const options = KARATS.map(
    (k) =>
      `<option value="${k.karat}">${t("karatOption", {
        n: k.karat,
        code: Math.round(k.purity * 1000),
      })}</option>`,
  ).join("");

  for (const select of [el.karatSelect, el.zKarat, el.alertKarat, el.qKarat]) {
    if (!select) continue;
    const current = select.value;
    select.innerHTML = options;
    if (current) select.value = current;
  }
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t("title");
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", t("metaDesc"));

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAria));
  });

  el.langBtn.textContent = t("langLabel");
}

function setLang(next) {
  lang = next === "ar" ? "ar" : "en";
  store.set(LS.lang, lang);
  applyLang();
  fillKaratSelects();
  buildKarats();
  buildBasket();
  renderAll();
  renderAlert();
  renderChart();
}

/* ---------- render everything ---------- */

function renderAll() {
  renderSpot();
  renderKarats();
  renderCalculator();
  renderZakat();
  renderQuote();
  renderBasketValues();
  renderShare();
}

/* ---------- wiring ---------- */

applyLang();
fillKaratSelects();
el.karatSelect.value = "21";
el.zKarat.value = "21";
el.alertKarat.value = "21";
el.qKarat.value = "21";
if (!el.zHawl.value) el.zHawl.value = new Date().toISOString().slice(0, 10);
buildKarats();
if (state.basket.length === 0) state.basket = [{ grams: 10, karat: 21 }];
buildBasket();
renderAll();
renderAlert();

if (state.basket.length) saveBasket();

// The markup ships with grams marked active; a saved tola/oz choice has to
// win, or the switch lies about the unit the big number is in.
for (const button of document.querySelectorAll(".unit-opt")) {
  button.classList.toggle("is-active", button.dataset.unit === state.unit);
}

el.weightUnit.value = "gram";

for (const input of [el.weight, el.weightUnit, el.karatSelect, el.making, el.spread, el.vat]) {
  input.addEventListener("input", renderCalculator);
  input.addEventListener("change", renderCalculator);
}

for (const input of [el.zWeight, el.zKarat, el.zCash, el.zNisabBasis, el.zHawl]) {
  input.addEventListener("input", renderZakat);
  input.addEventListener("change", renderZakat);
}

for (const input of [el.qTotal, el.qWeight, el.qKarat, el.qVat]) {
  input.addEventListener("input", renderQuote);
  input.addEventListener("change", renderQuote);
}

el.basketAdd.addEventListener("click", () => {
  state.basket.push({ grams: 5, karat: 21 });
  saveBasket();
  buildBasket();
  renderBasketValues();
});

for (const button of document.querySelectorAll(".unit-opt")) {
  button.addEventListener("click", () => {
    state.unit = button.dataset.unit;
    store.set(LS.unit, state.unit);
    for (const b of document.querySelectorAll(".unit-opt")) {
      b.classList.toggle("is-active", b === button);
    }
    buildKarats();
    renderAll();
  });
}

for (const button of document.querySelectorAll(".range")) {
  button.addEventListener("click", () => {
    state.rangeDays = Number(button.dataset.days) || 370;
    for (const b of document.querySelectorAll(".range")) b.classList.toggle("is-active", b === button);
    renderChart();
  });
}

el.langBtn.addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar"));

el.alertSave.addEventListener("click", () => {
  const threshold = Number.parseFloat(el.alertPrice.value);
  if (!Number.isFinite(threshold) || threshold < ALERT_MIN || threshold > ALERT_MAX) {
    el.alertStatus.textContent = t("alertInvalid");
    return;
  }
  state.alert = {
    karat: Number(el.alertKarat.value) || 21,
    dir: el.alertDir.value === "below" ? "below" : "above",
    threshold,
    fired: false,
  };
  saveAlert();
  renderAlert();
  el.alertStatus.textContent = t("alertSaved");

  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission().then((permission) => {
      if (permission === "denied") el.alertStatus.textContent = t("alertBlocked");
    });
  }
  checkAlert();
});

el.alertCancel.addEventListener("click", () => {
  state.alert = null;
  saveAlert();
  renderAlert();
  el.alertStatus.textContent = "";
  el.alertBanner.hidden = true;
});

el.copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(shareText());
  } catch {
    const helper = document.createElement("textarea");
    helper.value = shareText();
    document.body.append(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
  }
  el.copyLabel.textContent = t("shareCopied");
  setTimeout(() => {
    el.copyLabel.textContent = t("shareCopy");
  }, 1600);
});

let chartWidth = el.chartHost.clientWidth;
const syncChartWidth = () => {
  const next = el.chartHost.clientWidth;
  if (!next || Math.abs(next - chartWidth) < 2) return;
  chartWidth = next;
  el.chartTip.hidden = true;
  if (state.history.length) renderChart();
};

if ("ResizeObserver" in window) {
  new ResizeObserver(syncChartWidth).observe(el.chartHost);
} else {
  window.addEventListener("resize", syncChartWidth);
}

loadSpot();
loadHistory();

setInterval(loadSpot, 60_000);
setInterval(renderUpdated, 15_000);
setInterval(loadHistory, 30 * 60_000);

// A tab that sat in the background (or a sleeping phone) resumes with an old
// number and a throttled timer, so pull a fresh quote the moment it is back.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  loadSpot();
  renderUpdated();
});
