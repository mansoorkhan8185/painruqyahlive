(function () {
  var cfg = window.PRL || {};
  var lang = document.documentElement.lang || "ur";
  var URSIDE = ["دونوں", "دایاں", "بایاں"];
  var M = {
    ur: { hi: "السلام علیکم! آن لائن دم و دعا کے لیے بکنگ کی درخواست:", name: "نام", age: "عمر", city: "شہر", phone: "میرا واٹس ایپ", parts: "درد کے مقامات", other: "مزید تفصیل", since: "عرصہ", level: "شدت (5 میں سے)", doctor: "ڈاکٹر کو دکھایا", when: "پسندیدہ وقت", foot: "(پین رقیہ لائیو ویب سائٹ سے)", comma: "، ",
      eName: "براہ کرم اپنا نام لکھیں۔", ePart: "براہ کرم درد کا کم از کم ایک مقام چنیں یا تفصیل لکھیں۔", eConsent: "آگے بڑھنے کے لیے رضامندی کے خانے پر ٹک لگائیں۔", eNoWa: "واٹس ایپ نمبر ابھی سیٹ نہیں ہوا۔ نیچے سے پیغام کاپی کر کے عامل کو بھیج دیں۔", opening: "واٹس ایپ کھل رہا ہے۔ وہاں 'بھیجیں' دبانا نہ بھولیں۔", copied: "کاپی ہو گیا", hoursL: "بکنگ کے اوقات: ", minL1: "ایک نشست تقریباً ", minL2: " منٹ کی ہوتی ہے۔" },
    en: { hi: "Assalamu alaikum! Booking request for online ruqyah:", name: "Name", age: "Age", city: "City", phone: "My WhatsApp", parts: "Painful areas", other: "More details", since: "Duration", level: "Severity (out of 5)", doctor: "Seen a doctor", when: "Preferred time", foot: "(From the Pain Ruqyah Live website, English form)", comma: ", ",
      eName: "Please enter your name.", ePart: "Please tick at least one painful area or write the details.", eConsent: "Please tick the consent box to continue.", eNoWa: "The WhatsApp number is not set yet. Copy the message below and send it to the practitioner.", opening: "Opening WhatsApp. Do not forget to press Send there.", copied: "Copied", hoursL: "Booking hours: ", minL1: "One session is about ", minL2: " minutes." },
    ar: { hi: "السلام عليكم! طلب حجز للرقية أونلاين:", name: "الاسم", age: "العمر", city: "المدينة", phone: "واتساب الخاص بي", parts: "مواضع الألم", other: "تفاصيل أخرى", since: "المدة", level: "الشدة (من 5)", doctor: "راجعت طبيبًا", when: "الوقت المناسب", foot: "(من موقع باين رقية لايف، النموذج العربي)", comma: "، ",
      eName: "من فضلك اكتب اسمك.", ePart: "من فضلك حدّد موضع ألم واحدًا على الأقل أو اكتب التفاصيل.", eConsent: "ضع علامة على خانة الموافقة للمتابعة.", eNoWa: "لم يُضبط رقم واتساب بعد. انسخ الرسالة أدناه وأرسلها إلى الراقي.", opening: "جارٍ فتح واتساب. لا تنسَ الضغط على إرسال هناك.", copied: "تم النسخ", hoursL: "أوقات الحجز: ", minL1: "مدة الجلسة نحو ", minL2: " دقيقة." }
  }[lang] || null;
  var T = M || {};
  var hrs = document.getElementById("hrs");
  if (hrs && T.hoursL && (cfg.hours || cfg.sessionMinutes)) {
    hrs.textContent = (cfg.hours ? T.hoursL + cfg.hours + ". " : "") + (cfg.sessionMinutes ? T.minL1 + cfg.sessionMinutes + T.minL2 : "");
  }
  var form = document.getElementById("bk");
  if (!form || !T.hi) return;
  var q = function (s, r) { return (r || document).querySelector(s); };
  form.addEventListener("change", function (e) {
    var t = e.target;
    if (t.name === "part") {
      var s = q('select[data-for="' + t.getAttribute("data-k") + '"]');
      if (s) s.hidden = !t.checked;
    }
  });
  function val(n) { var el = form.elements[n]; return el && el.value ? el.value.trim() : ""; }
  function build() {
    var parts = [];
    form.querySelectorAll('input[name="part"]:checked').forEach(function (c) {
      var s = q('select[data-for="' + c.getAttribute("data-k") + '"]');
      var txt = c.value + (s ? " (" + s.value + ")" : "");
      if (lang !== "ur") txt += " — " + c.getAttribute("data-ur") + (s ? " (" + URSIDE[s.selectedIndex] + ")" : "");
      parts.push(txt);
    });
    var lv = q('input[name="level"]:checked');
    var L = [T.hi, ""];
    L.push(T.name + ": " + val("name"));
    var ag = [val("age") ? T.age + " " + val("age") : "", val("gender")].filter(Boolean).join(T.comma);
    if (ag) L.push(ag);
    if (val("city")) L.push(T.city + ": " + val("city"));
    if (val("phone")) L.push(T.phone + ": " + val("phone"));
    L.push("");
    L.push(T.parts + ": " + (parts.length ? parts.join(lang === "ur" ? "، " : "; ") : "—"));
    if (val("other")) L.push(T.other + ": " + val("other"));
    if (val("since")) L.push(T.since + ": " + val("since"));
    if (lv) L.push(T.level + ": " + lv.value);
    if (val("doctor")) L.push(T.doctor + ": " + val("doctor"));
    var when = [val("date"), val("slot")].filter(Boolean).join(" - ");
    if (when) L.push(T.when + ": " + when);
    L.push("", T.foot);
    return L.join("\n");
  }
  var msg = document.getElementById("msg"), out = document.getElementById("out"), fb = document.getElementById("fallback");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    msg.textContent = "";
    if (!val("name")) { msg.textContent = T.eName; form.elements.name.focus(); return; }
    var hasPart = form.querySelector('input[name="part"]:checked') || val("other");
    if (!hasPart) { msg.textContent = T.ePart; return; }
    if (!document.getElementById("consent").checked) { msg.textContent = T.eConsent; return; }
    var text = build();
    out.value = text; fb.hidden = false;
    if (!cfg.whatsapp) { msg.textContent = T.eNoWa; fb.open = true; return; }
    var url = "https://wa.me/" + String(cfg.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(text);
    msg.textContent = T.opening;
    window.open(url, "_blank", "noopener");
  });
  var cp = document.getElementById("copy");
  if (cp) cp.addEventListener("click", function () {
    out.select();
    try { navigator.clipboard.writeText(out.value).then(function () { cp.textContent = T.copied; }, function () { document.execCommand("copy"); }); } catch (e) { document.execCommand("copy"); }
  });
})();
