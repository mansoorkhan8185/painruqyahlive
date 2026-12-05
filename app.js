(function () {
  var cfg = window.PRL || {};
  var hrs = document.getElementById("hrs");
  if (hrs && (cfg.hours || cfg.sessionMinutes)) {
    hrs.textContent = (cfg.hours ? "بکنگ کے اوقات: " + cfg.hours + "۔ " : "") + (cfg.sessionMinutes ? "ایک نشست تقریباً " + cfg.sessionMinutes + " منٹ کی ہوتی ہے۔" : "");
  }
  var form = document.getElementById("bk");
  if (!form) return;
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
      parts.push(c.value + (s ? " (" + s.value + ")" : ""));
    });
    var lv = q('input[name="level"]:checked');
    var L = ["السلام علیکم! آن لائن دم و دعا کے لیے بکنگ کی درخواست:", ""];
    L.push("نام: " + val("name"));
    var ag = [val("age") ? "عمر " + val("age") : "", val("gender")].filter(Boolean).join("، ");
    if (ag) L.push(ag);
    if (val("city")) L.push("شہر: " + val("city"));
    if (val("phone")) L.push("میرا واٹس ایپ: " + val("phone"));
    L.push("");
    L.push("درد کے مقامات: " + (parts.length ? parts.join("، ") : "—"));
    if (val("other")) L.push("مزید تفصیل: " + val("other"));
    if (val("since")) L.push("عرصہ: " + val("since"));
    if (lv) L.push("شدت (5 میں سے): " + lv.value);
    if (val("doctor")) L.push("ڈاکٹر کو دکھایا: " + val("doctor"));
    var when = [val("date"), val("slot")].filter(Boolean).join(" - ");
    if (when) L.push("پسندیدہ وقت: " + when);
    L.push("", "(پین رقیہ لائیو ویب سائٹ سے)");
    return L.join("\n");
  }
  var msg = document.getElementById("msg"), out = document.getElementById("out"), fb = document.getElementById("fallback");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    msg.textContent = "";
    if (!val("name")) { msg.textContent = "براہ کرم اپنا نام لکھیں۔"; form.elements.name.focus(); return; }
    var hasPart = form.querySelector('input[name="part"]:checked') || val("other");
    if (!hasPart) { msg.textContent = "براہ کرم درد کا کم از کم ایک مقام چنیں یا تفصیل لکھیں۔"; return; }
    if (!document.getElementById("consent").checked) { msg.textContent = "آگے بڑھنے کے لیے رضامندی کے خانے پر ٹک لگائیں۔"; return; }
    var text = build();
    out.value = text; fb.hidden = false;
    if (!cfg.whatsapp) { msg.textContent = "واٹس ایپ نمبر ابھی سیٹ نہیں ہوا۔ نیچے سے پیغام کاپی کر کے عامل کو بھیج دیں۔"; fb.open = true; return; }
    var url = "https://wa.me/" + String(cfg.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(text);
    msg.textContent = "واٹس ایپ کھل رہا ہے۔ وہاں 'بھیجیں' دبانا نہ بھولیں۔";
    window.open(url, "_blank", "noopener");
  });
  var cp = document.getElementById("copy");
  if (cp) cp.addEventListener("click", function () {
    out.select();
    try { navigator.clipboard.writeText(out.value).then(function () { cp.textContent = "کاپی ہو گیا"; }, function () { document.execCommand("copy"); }); } catch (e) { document.execCommand("copy"); }
  });
})();
