// Mức đồ hoạ: "cao" hoặc "nhe"
export const MUC = (() => {
  try {
    const q = new URLSearchParams(location.search).get("q");
    if (q === "cao" || q === "nhe") { localStorage.setItem("nt.q", q); return q; }
    const s = localStorage.getItem("nt.q"); if (s === "cao" || s === "nhe") return s;
  } catch (e) {}
  return matchMedia("(pointer: coarse)").matches || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 ? "nhe" : "cao";
})();
export const NHE = MUC === "nhe";
