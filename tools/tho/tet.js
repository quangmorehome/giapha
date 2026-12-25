// Tự hiện từ 30 ngày trước Tết đến hết rằm tháng Giêng. ?tet=1 để xem thử, ?tet=0 để tắt.
const NGAY_TET = ["2026-02-17", "2027-02-06", "2028-01-26", "2029-02-13", "2030-02-02", "2031-01-23", "2032-02-11", "2033-01-31", "2034-02-19", "2035-02-08", "2036-01-28", "2037-02-15", "2038-02-04", "2039-01-24", "2040-02-12"];
export const TET = (() => {
  const q = new URLSearchParams(location.search).get("tet"); if (q === "1") return true; if (q === "0") return false;
  const n = Date.now(); return NGAY_TET.some((d) => { const k = (n - new Date(d + "T00:00:00+07:00")) / 864e5; return k >= -30 && k < 15; });
})();
