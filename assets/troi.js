/* Thời tiết và không khí TP.HCM theo thời gian thực (Open-Meteo), dùng chung cho app, nhà thờ, cây 3D, làng họ.
   Lưu tạm 15 phút trong máy; mất mạng thì dùng số cũ (tối đa 3 giờ) hoặc bỏ qua. */
(function (w) {
  if (w.TROI) return;
  var KEY = "gp.troi1", TTL = 9e5, OLD = 108e5, subs = [], busy = false;
  var Q = "latitude=10.7769&longitude=106.7009&timezone=Asia%2FHo_Chi_Minh&current=";
  var U1 = "https://api.open-meteo.com/v1/forecast?" + Q + "temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,cloud_cover,wind_speed_10m";
  var U2 = "https://air-quality-api.open-meteo.com/v1/air-quality?" + Q + "us_aqi,pm2_5,pm10";
  var T = w.TROI = { data: null };
  function load() { try { var d = JSON.parse(w.localStorage.getItem(KEY)); if (d && Date.now() - d.at < OLD) return d; } catch (e) {} return null; }
  function get(u) { return fetch(u, { cache: "no-store" }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { return j.current || null; }).catch(function () { return null; }); }
  function num(v) { return typeof v === "number" && isFinite(v) ? v : null; }
  function emit() { subs.forEach(function (f) { try { f(T.data); } catch (e) {} }); }
  // trời để vẽ cảnh: rain | fog | cloud | clear
  T.kind = function () {
    var f = /[?&]troi=(rain|fog|cloud|clear)/.exec(w.location.search); if (f) return f[1];
    var d = T.data; if (!d) return "clear"; var c = d.code;
    if ((c >= 51 && c !== null) || d.mua > 0.1) return "rain";
    if (c === 45 || c === 48 || d.aqi > 150) return "fog";
    return c === 3 || d.may >= 70 ? "cloud" : "clear";
  };
  T.ten = function (lang) {
    var d = T.data, i = lang === "en" ? 1 : lang === "zh" ? 2 : 0, c = d ? d.code : null;
    var a = c === null || c === undefined ? ["", "", ""] : c >= 95 ? ["Dông", "Thunderstorm", "雷雨"] : c >= 80 ? ["Mưa rào", "Showers", "阵雨"] : c >= 61 ? ["Mưa", "Rain", "雨"] : c >= 51 ? ["Mưa phùn", "Drizzle", "毛毛雨"] :
      c === 45 || c === 48 ? ["Sương mù", "Fog", "雾"] : c === 3 ? ["Nhiều mây", "Overcast", "阴"] : c === 2 ? ["Có mây", "Partly cloudy", "多云"] : c === 1 ? ["Ít mây", "Mostly clear", "少云"] : ["Trời quang", "Clear", "晴"];
    return a[i];
  };
  T.icon = function () { var d = T.data, c = d ? d.code : 0; return c >= 95 ? "⛈️" : c >= 51 ? "🌧️" : c === 45 || c === 48 ? "🌫️" : c === 3 ? "☁️" : c >= 1 ? "⛅" : "☀️"; };
  // thang US AQI
  T.muc = function (a, lang) {
    var i = lang === "en" ? 1 : lang === "zh" ? 2 : 0;
    var m = a <= 50 ? [["Tốt", "Good", "优"], "#2e9e4f", ["Không khí trong lành.", "Air is clean.", "空气清新。"]]
      : a <= 100 ? [["Trung bình", "Moderate", "良"], "#c8a200", ["Người nhạy cảm nên hạn chế ở ngoài lâu.", "Sensitive people should limit long outdoor stays.", "敏感人群减少长时间户外。"]]
      : a <= 150 ? [["Kém cho người nhạy cảm", "Unhealthy for sensitive groups", "敏感人群不健康"], "#e07b12", ["Người già, trẻ nhỏ nên đeo khẩu trang.", "Elderly and children should wear masks.", "老人儿童请戴口罩。"]]
      : a <= 200 ? [["Xấu", "Unhealthy", "不健康"], "#d0342c", ["Nên đeo khẩu trang khi ra ngoài.", "Wear a mask outdoors.", "外出请戴口罩。"]]
      : [["Rất xấu", "Very unhealthy", "很不健康"], "#7b3fa0", ["Hạn chế ra ngoài.", "Stay indoors.", "尽量不外出。"]];
    return { ten: m[0][i], mau: m[1], khuyen: m[2][i] };
  };
  T.refresh = function (force) {
    if (busy || !w.fetch || (!force && T.data && Date.now() - T.data.at < TTL)) return;
    busy = true;
    Promise.all([get(U1), get(U2)]).then(function (r) {
      busy = false; var a = r[0], b = r[1], o = T.data || {};
      if (!a && !b) return;
      T.data = {
        at: Date.now(), code: a ? num(a.weather_code) : o.code, nhiet: a ? num(a.temperature_2m) : o.nhiet, cam: a ? num(a.apparent_temperature) : o.cam,
        am: a ? num(a.relative_humidity_2m) : o.am, mua: a ? num(a.precipitation) : o.mua, may: a ? num(a.cloud_cover) : o.may, gio: a ? num(a.wind_speed_10m) : o.gio,
        aqi: b ? num(b.us_aqi) : o.aqi, pm25: b ? num(b.pm2_5) : o.pm25, pm10: b ? num(b.pm10) : o.pm10
      };
      try { w.localStorage.setItem(KEY, JSON.stringify(T.data)); } catch (e) {}
      emit();
    });
  };
  T.on = function (f) { subs.push(f); if (T.data) f(T.data); T.refresh(); };
  T.off = function (f) { subs = subs.filter(function (x) { return x !== f; }); };
  T.data = load();
  setInterval(function () { if (!w.document.hidden) T.refresh(); }, 6e4);
  w.document.addEventListener("visibilitychange", function () { if (!w.document.hidden) T.refresh(); });
  T.refresh();
})(window);
