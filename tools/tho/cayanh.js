// Cây ảnh thật (PNG cắt nền của meye.dk) — dựng thành tấm luôn quay về phía người xem, không vẽ lại
import * as T from "three";
import { rnd } from "./chung.js";
import { MUA } from "./mua.js";

const LOAI = { phongCam: ["phong_cam", 860], phongXanh: ["phong_xanh", 833], bachDuong: ["lieu_bach_duong", 511], thanhLuong: ["thanh_luong", 766], co: ["co", 390] };

export function cayAnh({ S, R, u }) {
  const nap = new T.TextureLoader(), mat = {}, bong = {}, g = new T.PlaneGeometry(1, 1).translate(0, 0.5, 0);
  // sắc lá theo mùa
  const ngay = new T.Color(...{ xuan: [0.96, 1, 0.86], ha: [0.82, 0.93, 0.8], thu: [1, 0.82, 0.55], dong: [0.76, 0.75, 0.74] }[MUA]), chieu = new T.Color(1, 0.74, 0.52), dem = new T.Color(0.13, 0.17, 0.3), mau = new T.Color();
  for (const [k, [ten]] of Object.entries(LOAI)) {
    const t = nap.load("assets/tho/cay/" + ten + ".webp", () => (R.shadowMap.needsUpdate = true));
    t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
    mat[k] = new T.MeshBasicMaterial({ map: t, alphaTest: 0.4, side: T.DoubleSide });
    bong[k] = new T.MeshBasicMaterial({ map: t, alphaTest: 0.4, side: T.DoubleSide, colorWrite: false, depthWrite: false });
  }
  const trong = (k, x, z, h, coBong) => {
    const rong = (h * LOAI[k][1]) / 1024 * (rnd() < 0.5 ? -1 : 1), m = new T.Mesh(g, mat[k]);
    m.position.set(x, -0.05, z); m.scale.set(rong, h, 1);
    m.onBeforeRender = (r, s, cam) => {
      mau.copy(ngay).lerp(chieu, u.vang.value * 0.8).lerp(dem, u.night.value); mat[k].color.copy(mau).multiplyScalar(1 - u.may.value * 0.25 * (1 - u.night.value));
      m.rotation.y = Math.atan2(cam.position.x - x, cam.position.z - z); m.updateMatrixWorld();
    };
    S.add(m);
    if (coBong) { const b = new T.Mesh(g, bong[k]); b.position.copy(m.position); b.scale.copy(m.scale); b.castShadow = true; S.add(b); }
  };
  // hai cây phong lớn bên hồ bán nguyệt
  trong("phongCam", -11, 31.2, 9.5, true); trong("phongXanh", 11, 31.2, 9.5, true);
  // thanh lương quả đỏ hai bên sau trung đường
  for (const s of [-1, 1]) for (const z of [-12.8, -17.3, -21.8]) trong("thanhLuong", s * 10.4, z, 4.8 + rnd() * 0.8, true);
  // giữa tường bao và luỹ tre: bạch dương rủ xen cọ
  for (const s of [-1, 1]) {
    for (const z of [-19, -1, 18, 37]) trong("bachDuong", s * (15.2 + rnd() * 0.2), z + rnd() * 2, 7 + rnd() * 1.6, true);
    for (const z of [-10, 9, 27]) trong("co", s * (15.6 + rnd() * 0.4), z + rnd() * 2, 7.5 + rnd() * 2, true);
  }
  // rừng cây ngoài luỹ tre và phía sau
  const ds = ["phongXanh", "bachDuong", "phongXanh", "thanhLuong", "phongCam"];
  let i = 0;
  for (const s of [-1, 1]) for (let z = s > 0 ? 16 : -26; z <= 46; z += 7) trong(ds[i++ % 5], s * (23.5 + rnd() * 5), z + rnd() * 3, 6 + rnd() * 3.5);
  for (let x = -24; x <= 24; x += 6) trong(ds[i++ % 5], x + rnd() * 3, -34 - rnd() * 5, 7 + rnd() * 3.5);
}
