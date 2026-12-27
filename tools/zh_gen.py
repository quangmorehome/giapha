# Sinh tools/mods/m9n_zh.js: bản tiếng Trung cho trang Chọn ngày và Việc tốt
import json
D = {}
def add(block):
    for line in block.strip().split("\n"):
        v, z = line.split("=", 1); D[v.strip()] = z.strip()
def pairs(vi, zh):
    a, b = vi.split(), zh.split() if " " in zh else list(zh); assert len(a) == len(b), (vi, zh); return list(zip(a, b))

CAN = pairs("Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý", "甲乙丙丁戊己庚辛壬癸")
CHI = pairs("Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi", "子丑寅卯辰巳午未申酉戌亥")
TERMS = dict(CAN + CHI)
for v, z in CAN:
    for v2, z2 in CHI: TERMS[v + " " + v2] = z + z2
TIET = dict(zip("Lập xuân|Vũ thủy|Kinh trập|Xuân phân|Thanh minh|Cốc vũ|Lập hạ|Tiểu mãn|Mang chủng|Hạ chí|Tiểu thử|Đại thử|Lập thu|Xử thử|Bạch lộ|Thu phân|Hàn lộ|Sương giáng|Lập đông|Tiểu tuyết|Đại tuyết|Đông chí|Tiểu hàn|Đại hàn".split("|"),
                "立春 雨水 惊蛰 春分 清明 谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至 小寒 大寒".split()))
for v, z in TIET.items(): D["Tiết " + v] = z; D["🍃 Tiết " + v] = "🍃 节气 · " + z
for v, z in pairs("Kiến Trừ Mãn Bình Định Chấp Phá Nguy Thành Thu Khai Bế", "建除满平定执破危成收开闭"):
    D["Trực " + v] = z + "日"
    for s, t in [("bình thường với việc này", "此事一般"), ("hợp việc này", "宜此事"), ("không hợp việc này", "不宜此事")]: D["Trực %s: %s" % (v, s)] = "%s日：%s" % (z, t)
    D["Trực %s (không hợp việc này)" % v] = z + "日（不宜此事）"
    D["Trực %s (hợp việc này)" % v] = z + "日（宜此事）"; D["Trực %s (bình thường với việc này)" % v] = z + "日（此事一般）"
GOD = {"Thanh Long": "青龙", "Minh Đường": "明堂", "Kim Quỹ": "金匮", "Thiên Đức": "天德", "Ngọc Đường": "玉堂", "Tư Mệnh": "司命", "Thiên Hình": "天刑", "Chu Tước": "朱雀", "Bạch Hổ": "白虎", "Thiên Lao": "天牢", "Huyền Vũ": "玄武", "Câu Trần": "勾陈"}
for v, z in GOD.items():
    D[v + ":"] = z + "："; D["Hắc đạo · sao " + v] = "黑道 · " + z; D["Hoàng đạo · sao " + v] = "黄道 · " + z
    for k, t in [("hoàng", "黄道"), ("hắc", "黑道")]:
        D["Ngày %s đạo (%s):" % (k, v)] = "%s日（%s）：" % (t, z); D["Ngày %s đạo (sao %s)" % (k, v)] = "%s日（%s）" % (t, z)
NAPAM = "Hải trung kim=海中金 Lư trung hỏa=炉中火 Đại lâm mộc=大林木 Lộ bàng thổ=路旁土 Kiếm phong kim=剑锋金 Sơn đầu hỏa=山头火 Giản hạ thủy=涧下水 Thành đầu thổ=城头土 Bạch lạp kim=白蜡金 Dương liễu mộc=杨柳木 Tuyền trung thủy=泉中水 Ốc thượng thổ=屋上土 Tích lịch hỏa=霹雳火 Tùng bách mộc=松柏木 Trường lưu thủy=长流水 Sa trung kim=沙中金 Sơn hạ hỏa=山下火 Bình địa mộc=平地木 Bích thượng thổ=壁上土 Kim bạch kim=金箔金 Phú đăng hỏa=覆灯火 Thiên hà thủy=天河水 Đại trạch thổ=大驿土 Thoa xuyến kim=钗钏金 Tang đố mộc=桑柘木 Đại khê thủy=大溪水 Sa trung thổ=沙中土 Thiên thượng hỏa=天上火 Thạch lựu mộc=石榴木 Đại hải thủy=大海水"
import re
for v, z in re.findall(r"([^=]+?)=(\S+)\s*", NAPAM): D["(%s)" % v.strip()] = "（%s）" % z
TU = {"Giác – Giao long": "角木蛟", "Cang – Long": "亢金龙", "Đê – Lạc": "氐土貉", "Phòng – Thố": "房日兔", "Tâm – Hồ": "心月狐", "Vĩ – Hổ": "尾火虎", "Cơ – Báo": "箕水豹", "Đẩu – Giải": "斗木獬", "Ngưu – Ngưu": "牛金牛", "Nữ – Bức": "女土蝠", "Hư – Thử": "虚日鼠", "Nguy – Yến": "危月燕", "Thất – Trư": "室火猪", "Bích – Dũ": "壁水貐", "Khuê – Lang": "奎木狼", "Lâu – Cẩu": "娄金狗", "Vị – Trĩ": "胃土雉", "Mão – Kê": "昴日鸡", "Tất – Ô": "毕月乌", "Chủy – Hầu": "觜火猴", "Sâm – Viên": "参水猿", "Tỉnh – Hãn": "井木犴", "Quỷ – Dương": "鬼金羊", "Liễu – Chương": "柳土獐", "Tinh – Mã": "星日马", "Trương – Lộc": "张月鹿", "Dực – Xà": "翼火蛇", "Chẩn – Dẫn": "轸水蚓"}
for el in ["Mộc", "Kim", "Thổ", "Nhật", "Nguyệt", "Hỏa", "Thủy"]:
    for k, z in TU.items(): D["%s tinh %s" % (el, k)] = z
add("""
Mộc=木
Kim=金
Thổ=土
Thủy=水
Hỏa=火
# Tháng #, Bính Ngọ={2}月{1}日 丙午年
# Tháng #, Mậu Thân={2}月{1}日 戊申年
# Tháng #, Đinh Mùi={2}月{1}日 丁未年
# Tháng #, Ất Tỵ={2}月{1}日 乙巳年
# ngày=#天
#/#: Bình thường=#/#：一般
#/#: Ngày tốt=#/#：吉日
#/#: Nên tránh=#/#：宜避
An táng, xuất hành, khởi công.=安葬、出行、开工。
An táng, đào huyệt.=安葬、破土。
Bình thường=一般
Bình thường · ☀️ Hoàng đạo=一般 · ☀️ 黄道
Bình thường · 🌑 Hắc đạo=一般 · 🌑 黑道
Bạc, vàng trắng=白银、白金
Bắc=北
Nam=南
Đông=东
Tây=西
Chính Nam=正南
Tây Bắc=西北
Tây Nam=西南
Đông Bắc=东北
Đông Nam=东南
Bắt đầu mùa hè, nắng ấm dần; giữ sức khỏe, tránh nóng đột ngột.=入夏，天气渐热；注意身体，防骤热。
Bắt đầu mùa thu, sáng chiều dịu dần dù ban ngày còn nóng.=入秋，早晚渐凉，白天仍热。
Bắt đầu mùa xuân, vạn vật nảy lộc; khởi đầu tốt cho dự định mới.=入春，万物萌发；适合开始新计划。
Bắt đầu mùa đông; thu hoạch xong, nghỉ ngơi, tẩm bổ.=入冬；收获完毕，宜休养进补。
CHỦ NHẬT=星期日
THỨ HAI=星期一
THỨ BA=星期二
THỨ TƯ=星期三
THỨ NĂM=星期四
THỨ SÁU=星期五
THỨ BẢY=星期六
CN=日
T#=周{w1}
Can Bính: không sửa bếp, dễ hỏa hoạn=丙不修灶，易招火灾
Can Canh: không dệt vải, kéo sợi (ngày xưa)=庚不经络（旧俗不织布纺线）
Can Giáp: không mở kho, xuất tiền của=甲不开仓，不出财物
Can Kỷ: không phá bỏ giấy tờ, khế ước=己不破券，不毁契约
Can Mậu: không nhận đất đai, nhà cửa=戊不受田，不置产业
Can Nhâm: không dẫn nước, tháo nước=壬不决水
Can Quý: không kiện tụng, tranh cãi=癸不词讼
Can Tân: không làm tương, muối dưa=辛不合酱，不腌菜
Can Đinh: không cắt tóc, dễ sinh bệnh ở đầu=丁不剃头，易生头疾
Can Ất: không gieo trồng, cây khó sống=乙不栽植，苗木难活
Chi Dần: không cúng tế (dễ không thành)=寅不祭祀（恐不受享）
Chi Dậu: không mời khách, tụ họp ồn ào=酉不会客，忌喧闹聚会
Chi Hợi: không cưới gả=亥不嫁娶
Chi Mão: không đào giếng=卯不穿井
Chi Mùi: không uống thuốc=未不服药
Chi Ngọ: không lợp mái, sửa mái=午不苫盖
Chi Sửu: không đội mũ, nhận chức=丑不冠带（不赴任）
Chi Thân: không kê giường=申不安床
Chi Thìn: không khóc lóc, việc tang=辰不哭泣，忌丧事
Chi Tuất: không ăn thịt chó (kiêng theo tục xưa)=戌不吃犬（旧俗）
Chi Tý: không xem bói, hỏi quẻ=子不问卜
Chi Tỵ: không đi xa=巳不远行
Cho việc:=用事：
Chung=通用
Chung (mọi việc)=通用（诸事）
Chấm điểm theo trực, hoàng/hắc đạo, sao tốt xấu và tương quan với tuổi (tam hợp, lục hợp, xung, ngũ hành). Đây là quan niệm dân gian để tham khảo, không thay cho kế hoạch thực tế.=按建除、黄黑道、吉凶星及与生肖的关系（三合、六合、相冲、五行）评分。属民间观念，仅供参考，不能代替实际安排。
Chỉ làm việc thường nhật, hoãn việc quan trọng, tránh tranh chấp.=只做日常事务，要事暂缓，避免争执。
Chỉ nên cân nhắc với việc an táng.=仅安葬之事可斟酌。
Chỉ nên làm việc nhỏ và gieo trồng.=只宜小事与种植。
Chỉ nên làm việc nhỏ, giữ hòa thuận trong gia đình.=只宜小事，保持家庭和睦。
Chỉ nên làm việc nhỏ, nhẹ nhàng, giữ tĩnh tại.=只宜轻小之事，宜静。
Chỉ số ngày tốt=吉日指数
Chỉ số ngày tốt # ngày tiếp theo=未来#天吉日指数
Chọn ngày=择日
Chủ nhật, #/#/#=#/#/# 星期日
Thứ Hai, #/#/#=#/#/# 星期一
Thứ Ba, #/#/#=#/#/# 星期二
Thứ Tư, #/#/#=#/#/# 星期三
Thứ Năm, #/#/#=#/#/# 星期四
Thứ Sáu, #/#/#=#/#/# 星期五
Thứ Bảy, #/#/#=#/#/# 星期六
Các mục=栏目
Cách tính theo tháng, ngày âm và từng giờ; “Đại an, Tốc hỷ, Tiểu cát” là giờ tốt.=按农历月、日与时辰推算；“大安、速喜、小吉”为吉时。
Cách tính: can chi ngày, # trực (theo tiết khí), # sao hoàng đạo/hắc đạo, tránh ngày Tam nương, Nguyệt kỵ và ngày xung tuổi. Mỗi trường phái có thể chấm khác nhau.=算法：日干支、#建除（依节气）、#黄黑道神，避开三娘煞、月忌及冲生肖之日。各流派评法可能不同。
Cái nóng dần lui; trời mát hơn về chiều tối.=暑气渐退，傍晚转凉。
Cát tú: Tốt=吉宿：吉
Hung tú: Xấu=凶宿：凶
Cúng bái, cầu phúc, thận trọng bắt đầu việc nhỏ.=祭拜祈福，小事可谨慎开始。
Cúng tế=祭祀
Cúng tế, tảo mộ, sửa mộ=祭祀、扫墓、修坟
Cưới hỏi=嫁娶
Cưới hỏi, dạm ngõ=嫁娶、提亲
Cưới hỏi, khai trương, xây dựng, nhập học, giao dịch, xuất hành.=嫁娶、开市、营建、入学、交易、出行。
Cưới hỏi, ký hợp đồng, nhập học, an giường, cầu tài, tế tự.=嫁娶、签约、入学、安床、求财、祭祀。
Cưới hỏi, xuất hành đi xa.=嫁娶、远行。
Cưới hỏi, xuất hành, khai trương, mở cửa hàng, khởi công.=嫁娶、出行、开市、开店、开工。
Cầu tài không lợi, hay bị trái ý; ra đi dễ gặp nạn, việc quan trọng nên tránh hoặc cúng lễ cho yên.=求财不利，事多违意；出行易遇险，要事宜避或祭拜以求安。
Cắt tóc=理发
Cắt tóc, tỉa tóc, nhuộm tóc=理发、修剪、染发
Dương công kỵ nhật:=杨公忌日：
Dọn dẹp, chuyển chỗ ở=清扫、迁居
Dọn dẹp, giải trừ, chữa bệnh, cúng tế, tảo mộ, sửa sang.=清扫、解除、治病、祭祀、扫墓、修整。
Dọn nhà, chuyển chỗ, sắp xếp lại=搬家、移位、整理
Giao dịch, ký hợp đồng=交易、签约
Giờ Lý Thuần Phong=李淳风时课
Giờ Nhâm Ngọ · #:#=壬午时 · #:#
Giờ hoàng đạo=黄道吉时
Giờ tốt=吉时
Gặp bạn bè, đối tác=会友、见伙伴
Hay cãi cọ, gây chuyện thị phi; nên hoãn việc đi xa, phòng tiểu nhân; nếu bắt buộc thì giữ miệng để hạn chế tranh cãi.=易起口舌是非；远行宜缓，防小人；不得已时慎言以免争执。
Hoàng đạo, rất tốt: cưới hỏi, khai trương, xuất hành, cầu tài.=黄道大吉：嫁娶、开市、出行、求财。
Hoàng đạo, tốt cho cưới hỏi, tài lộc, cất giữ.=黄道：利嫁娶、财运、收藏。
Hoàng đạo, tốt cho cầu phúc, giải hạn, thờ cúng.=黄道：利祈福、解厄、祭祀。
Hoàng đạo, tốt cho gặp quý nhân, cầu công danh, nhậm chức.=黄道：利见贵人、求功名、赴任。
Hoàng đạo, tốt mọi việc, nhất là xây dựng và cưới hỏi.=黄道：诸事吉，尤利营建与嫁娶。
Hoàng đạo, tốt mọi việc, đặc biệt giấy tờ, công văn, học hành khai bút.=黄道：诸事吉，尤利文书、公文、开笔求学。
Hoãn việc lớn sang ngày tốt, nhất là hôn sự.=大事改到吉日，尤其婚事。
Hoãn việc lớn, giữ gìn tài sản, tránh tranh chấp.=大事暂缓，守好财物，避免争执。
Hôm nay=今天
Hướng=方位
Hướng xuất hành=出行方位
Hạn chế khởi công, cưới hỏi, an táng, kiện tụng; dễ hao người tốn của.=少开工、嫁娶、安葬、诉讼；易损人耗财。
Hạt lúa bắt đầu chắc; thời tiết ẩm, dễ mưa rào.=稻粒渐饱满；天气潮湿，多阵雨。
Hầu hết việc quan trọng: cưới hỏi, khai trương, khởi công, ký kết.=多数要事：嫁娶、开市、开工、签约。
Hắc đạo: bế tắc, kiện tụng bất lợi; nên tránh việc lớn.=黑道：闭塞，诉讼不利；宜避大事。
Hắc đạo: dễ chậm trễ, vướng mắc, kiện cáo; nên giữ mình.=黑道：易拖延受阻、惹官非；宜自守。
Hắc đạo: dễ cãi vã, tranh chấp, miệng tiếng.=黑道：易生口角、纠纷、是非。
Hắc đạo: dễ kiện tụng, thị phi; chỉ hợp việc xử phạt, kỷ luật.=黑道：易惹官非是非；仅宜惩戒之事。
Hắc đạo: dễ mất mát, thị phi, bị lừa; giữ gìn tài sản.=黑道：易失财、惹是非、受骗；守好财物。
Hắc đạo: kỵ khởi công, an táng; dễ hao tổn, tai nạn.=黑道：忌开工、安葬；易损耗、遇事故。
Hẹn gặp, bàn việc, kết giao=约见、议事、结交
Họp mặt họ hàng, ăn cơm đoàn viên=家族聚会、团圆饭
Hổ phách, thạch anh vàng=琥珀、黄水晶
Hợp=相合
Rất hợp=很相合
Hợp cúng tế, an táng, cải táng.=宜祭祀、安葬、迁葬。
Hợp cưới hỏi, khởi công nhà cửa, mở hàng, trồng trọt, dựng kho, cầu tài.=宜嫁娶、建房、开市、种植、建仓、求财。
Hợp cưới hỏi, khởi công, khai trương, gieo trồng, cầu tài, tế tự.=宜嫁娶、开工、开市、种植、求财、祭祀。
Hợp cưới hỏi, khởi công, khai trương, gieo trồng, may mặc, xuất hành.=宜嫁娶、开工、开市、种植、裁衣、出行。
Hợp cưới hỏi, khởi công, khai trương, gieo trồng, mua bán.=宜嫁娶、开工、开市、种植、买卖。
Hợp cưới hỏi, khởi công, khai trương, mua xe cộ, gieo trồng, xuất hành.=宜嫁娶、开工、开市、购车、种植、出行。
Hợp cưới hỏi, khởi công, xây cất, may đo quần áo, gieo trồng.=宜嫁娶、开工、营建、裁衣、种植。
Hợp cưới hỏi, xây dựng, khai trương, gieo trồng, đào ao giếng.=宜嫁娶、营建、开市、种植、穿井开塘。
Hợp cưới hỏi, xây dựng, khai trương, đào giếng, gieo trồng.=宜嫁娶、营建、开市、穿井、种植。
Hợp gieo trồng, xây dựng, học hành, khai trương, cưới hỏi, thi cử.=宜种植、营建、求学、开市、嫁娶、考试。
Hợp hôn sự, xây dựng, khởi công, khai trương, trồng trọt, cúng tế.=宜婚事、营建、开工、开市、种植、祭祀。
Hợp khai trương, cầu tài, gieo trồng, đào giếng, mở mang ruộng vườn.=宜开市、求财、种植、穿井、拓田园。
Hợp mọi việc trọng đại: cưới hỏi, động thổ, xây dựng, khai trương, gieo trồng, xuất hành.=诸大事皆宜：嫁娶、动土、营建、开市、种植、出行。
Hợp mở hàng, cầu tài, khởi công xây dựng, gieo trồng, buôn bán đi lại.=宜开市、求财、动工、种植、经商往来。
Hợp tuổi=合生肖
Hợp xây dựng, đào giếng, khai trương, gieo trồng, cầu tài, thủy lợi.=宜营建、穿井、开市、种植、求财、水利。
Hỷ thần=喜神
Tài thần=财神
Khai trương=开市
Khai trương, di chuyển nhà, xuất hành xa.=开市、搬迁、远行。
Khai trương, ký kết=开市、签约
Khai trương, động thổ, xuất hành, cưới hỏi, cầu tài, nhập học.=开市、动土、出行、嫁娶、求财、入学。
Khám, chữa bệnh=求医治病
Không có sao nổi bật=无突出星曜
Không có sao xấu nổi bật=无突出凶星
Không có điều kiêng đặc biệt.=无特别禁忌。
Khởi công việc lớn, ký hợp đồng lớn.=兴办大事、签大合同。
Khởi tiết=交节
Kiêng an táng, ảnh hưởng hậu vận.=忌安葬，恐影响后运。
Kiêng chôn cất, mai táng.=忌下葬。
Kiêng cưới gả, an táng, khởi công xây dựng, cầu tài; tránh trộm cắp, kiện tụng.=忌嫁娶、安葬、动工、求财；防盗防讼。
Kiêng cưới gả, an táng, khởi công, xuất hành; dễ tai ương, hao tổn.=忌嫁娶、安葬、开工、出行；易招灾耗损。
Kiêng cưới gả, xây cất, an táng, khởi sự lớn, động thổ, đào đất.=忌嫁娶、营建、安葬、大事、动土、掘地。
Kiêng cưới hỏi, an táng, khởi công, kiện tụng; dễ tai họa, hao người tốn của.=忌嫁娶、安葬、开工、诉讼；易招灾祸、损人耗财。
Kiêng cưới hỏi, an táng, khởi công, kiện tụng; tránh quyết định và cam kết lớn.=忌嫁娶、安葬、开工、诉讼；避免重大决定与承诺。
Kiêng cưới hỏi, an táng, khởi công, đi xa; dễ chia ly, hao tài, trắc trở.=忌嫁娶、安葬、开工、远行；易分离、破财、受阻。
Kiêng cưới hỏi, an táng, kiện tụng, khởi sự quan trọng; dễ thị phi, bệnh tật.=忌嫁娶、安葬、诉讼、要事；易惹是非、生疾病。
Kiêng cưới hỏi, khởi công, an táng, cầu tài, đầu tư lớn, ký kết quan trọng.=忌嫁娶、开工、安葬、求财、大额投资、重要签约。
Kiêng cưới hỏi, khởi công, khai trương, xuất hành; dễ trở ngại, hao tổn.=忌嫁娶、开工、开市、出行；易受阻耗损。
Kiêng khởi công, cưới hỏi, an táng, kiện tụng; dễ tai vạ, tranh chấp, hao tài.=忌开工、嫁娶、安葬、诉讼；易招祸、起纷争、破财。
Kiêng leo cao, đi xa, đi sông nước, khởi công, cưới hỏi, an táng; dễ tai nạn.=忌登高、远行、涉水、开工、嫁娶、安葬；易出事故。
Kiện tụng, tranh chấp.=诉讼、纷争。
Ký kết, vay mượn, chuyển nhượng=签约、借贷、转让
Leo trèo, đi thuyền, khởi sự lớn, giao dịch lớn.=登高、乘船、兴大事、大宗交易。
Làm móng, spa, chăm sóc da=美甲、水疗、护肤
Làm việc thiện, cầu an; quyết định lớn nên hoãn sang ngày tốt hơn.=行善祈安；重大决定宜改期。
Làm đẹp, làm móng=美容、美甲
Lên quan lãnh chức, uống thuốc, vào làm hành chính, dâng nộp đơn từ.=赴任、服药、入职、递交文书。
Đại an=大安
Lưu niên=留连
Tốc hỷ=速喜
Xích khẩu=赤口
Tiểu cát=小吉
Tuyệt lộ=绝路
Lạnh sâu, ở vùng cao có thể có tuyết; giữ ấm kỹ, đề phòng cảm lạnh.=严寒，高山或降雪；注意保暖防感冒。
Lạnh tăng nhẹ, thời tiết khô; phù hợp giữ ấm, chăm sóc cơ thể, nghỉ ngơi nhiều hơn.=寒意渐增，气候干燥；宜保暖养身、多休息。
Lễ chùa, cầu an=礼佛、祈安
Lục hợp:=六合：
Tam hợp:=三合：
Tam nương:=三娘煞：
Tam nương: nên tránh=三娘煞：宜避
Nguyệt kỵ:=月忌：
Nguyệt kỵ: nên tránh=月忌：宜避
Nguyệt phá:=月破：
Nguyệt đức:=月德：
Thiên đức:=天德：
Mua sắm=购物
Mua xe, thiết bị, tài sản lớn=购车、设备、大件资产
Mua xe, đồ giá trị lớn=购车、贵重物品
Mua đồ dùng, quần áo, sắm Tết=买用品、衣物、办年货
Màu hợp=吉色
Xanh dương, đen=蓝、黑
Xanh lá, xanh lục=绿、青
Đỏ, hồng, cam=红、粉、橙
Vàng, nâu đất=黄、土褐
Trắng, ánh kim, vàng nhạt=白、金属色、浅黄
Trang sức=饰物
Ruby, hồng ngọc=红宝石
Ngọc bích, gỗ quý=碧玉、名木
Ngọc trai, sapphire=珍珠、蓝宝石
Số may mắn=幸运数字
Mưa nhiều nuôi lúa, cây trồng; nhà nông bắt đầu vụ mới.=雨水丰沛滋养庄稼；农家开始新一季。
Mưa xuân lất phất, đất ẩm; thuận cho gieo trồng.=春雨绵绵，土地湿润；利播种。
Mọi việc đều tốt lành, cầu tài đi hướng Tây Nam; nhà cửa yên ổn, người xuất hành bình an.=诸事吉利，求财往西南；家宅安宁，出行平安。
Mời cơm, liên hoan, tiệc tân gia=请客、聚餐、乔迁宴
Mời khách, đãi tiệc=宴请宾客
Một số nơi xem Sâm có yếu tố hung (thiên cát, pha hung).=部分地方认为参宿带凶（偏吉夹凶）。
Một trong # ngày đại kỵ của năm: tránh việc lớn.=一年#大忌日之一：避免大事。
Nghiệp khó thành, cầu tài mờ mịt, kiện cáo nên hoãn lại; người đi chưa có tin về. Nên phòng cãi cọ, miệng tiếng; việc làm chậm nhưng chắc chắn.=事难成，求财渺茫，诉讼宜缓；行人未有音信。防口舌；做事虽慢但稳。
Nghỉ dưỡng, đi chơi xa=度假、远游
Ngày=日
Ngày Bách kỵ=百忌日
Ngày dài nhất trong năm, nắng nóng cao điểm; nhớ uống đủ nước.=一年中白昼最长，酷热高峰；记得多喝水。
Ngày hợp với tháng: thuận cho hợp tác, cưới hỏi, ký kết.=日月相合：利合作、嫁娶、签约。
Ngày kỵ trong tháng: không nên khởi sự việc lớn, đi xa.=当月忌日：不宜兴大事、远行。
Ngày ngắn nhất, đêm dài nhất; nhiều nơi cúng, ăn đoàn viên.=昼最短夜最长；许多地方祭祖吃团圆饭。
Ngày này hợp việc gì?=这一天宜做什么？
Ngày sau=后一天
Ngày trước=前一天
Ngày tam hợp với tháng: thuận việc cần sự giúp đỡ.=日月三合：利需人相助之事。
Ngày tốt=吉日
Ngày tốt · ☀️ Hoàng đạo=吉日 · ☀️ 黄道
Ngày tốt gợi ý trong tháng=本月推荐吉日
Ngày xung với tháng: kỵ khởi công, cưới hỏi, khai trương.=日冲月建：忌开工、嫁娶、开市。
Ngày xấu theo tục: kỵ cưới hỏi, khai trương, khởi công, xuất hành.=俗忌之日：忌嫁娶、开市、开工、出行。
Ngày đêm dài bằng nhau, tiết trời ôn hòa; hợp gieo trồng, đi chơi xuân.=昼夜等长，气候温和；宜播种、踏青。
Ngày đêm dài bằng nhau; khí trời mát, khô ráo.=昼夜等长；天气凉爽干燥。
Ngũ hành & tuổi xung=五行与相冲
Ngũ hành ngày:=日五行：
Nhận việc, phỏng vấn=入职、面试
Nhập học, thi cử=入学、考试
Nhập học, thi, nộp hồ sơ=入学、应试、递交材料
Nhập năm sinh để xem việc hợp với tuổi bạn=输入出生年份，查看适合您生肖的事项
Nhập trạch=入宅
Nhập trạch, về nhà mới=入宅、迁新居
Nhị thập bát tú=二十八宿
Những tuổi xung với ngày:=与当日相冲的生肖：
Nên làm việc tĩnh, cầu an.=宜静不宜动，祈安。
Nên tránh=宜避
Nên tránh · ☀️ Hoàng đạo=宜避 · ☀️ 黄道
Nên tránh · 🌑 Hắc đạo=宜避 · 🌑 黑道
Nóng bắt đầu gay gắt, hay có mưa dông; giữ mát, ăn uống thanh đạm.=暑热渐盛，常有雷雨；注意降温，饮食清淡。
Nóng nhất trong năm; tránh làm việc nặng giữa trưa.=一年最热；避免正午重体力劳动。
Năm sinh=出生年份
Năm sinh của bạn=您的出生年份
Nếu buộc phải làm việc lớn, chọn ngày nhiều cát tinh và giờ hoàng đạo.=如必须办大事，选吉星多的日子和黄道时。
Nếu buộc phải làm việc lớn, chọn ngày nhiều sao tốt và giờ hoàng đạo.=如必须办大事，选吉星多的日子和黄道时。
Nếu buộc phải làm việc quan trọng, chọn ngày nhiều cát tinh và giờ hoàng đạo.=如必须办要事，选吉星多的日子和黄道时。
Nếu buộc phải làm, chọn ngày nhiều cát tinh và giờ hoàng đạo.=如必须办理，选吉星多的日子和黄道时。
Nếu bắt buộc, chọn ngày nhiều cát tinh và giờ hoàng đạo.=如不得已，选吉星多的日子和黄道时。
Nếu bắt buộc, chọn ngày nhiều cát tinh và giờ hoàng đạo; nên dời sang ngày cát tú.=如不得已，选吉星多的日子和黄道时；最好改到吉宿日。
Nếu ngày có nhiều cát tinh, phần hung có thể được hóa giải.=若当日吉星多，凶象可化解。
Nội dung tổng hợp theo lịch truyền thống (can chi, trực, sao, nhị thập bát tú), mang tính tham khảo văn hóa; việc hệ trọng nên hỏi thêm người am hiểu. Giờ tiết khí có thể lệch vài phút.=内容依传统历法（干支、建除、星神、二十八宿）整理，仅作文化参考；大事宜请教懂行者。节气时刻可能有几分钟误差。
Phá dỡ, dọn nhà cũ, trị bệnh, bỏ cái cũ.=拆旧、清旧屋、治病、除旧。
Phỏng vấn, nhận việc mới, nhậm chức=面试、入职、赴任
Rét bắt đầu đậm; chuẩn bị chống rét cho người già, trẻ nhỏ.=天气转冷加重；为老人儿童备好御寒。
Rét nhất trong năm; giữ ấm, chuẩn bị đón Tết.=一年最冷；保暖，准备过年。
Rất tốt lành, đi thường gặp may; buôn bán có lời, người đi sắp về, việc trong nhà hòa thuận.=大吉，出行多遇好运；经商获利，行人将归，家事和睦。
Sao cát: hóa giải điều xấu, thuận mọi việc.=吉星：化解不利，诸事顺。
Sao cát: người hiền phù trợ, thuận lợi mọi việc.=吉星：贵人扶助，诸事顺利。
Sao tốt=吉星
Sao tốt nhiều hơn sao xấu=吉星多于凶星
Sao tốt – xấu=吉凶星
Sao xấu=凶星
Sao xấu nhiều hơn sao tốt=凶星多于吉星
Sum họp gia đình=家庭团聚
Sương lạnh hơn, hanh khô; giữ ấm cổ, chân tay.=露寒干燥；颈部手脚保暖。
Sương muối bắt đầu xuống ở vùng núi; trời lạnh rõ rệt.=山区开始降霜；明显转冷。
Sương trắng xuất hiện buổi sớm; sáng se lạnh, nên mặc thêm áo.=清晨见白露；早上微凉，宜添衣。
Sấm xuân gọi côn trùng thức giấc; cây cối đâm chồi mạnh.=春雷惊醒蛰虫；草木勃发。
Sửa chữa nhỏ, nhập học, san nền, làm đường, việc thường nhật.=小修、入学、平整地基、修路、日常事务。
Thu hoạch, thu nợ, cất giữ, mua sắm, nhập kho.=收获、收账、收藏、购置、入库。
Tháng #, #=#年#月{swap}
Tháng #/#=#月/#
Tháng sau=下个月
Tháng trước=上个月
Thận trọng với cưới hỏi, an táng, kiện tụng; nên hoãn việc lớn.=嫁娶、安葬、诉讼须谨慎；大事宜缓。
Thận trọng đi lại, hoãn việc lớn, ưu tiên an toàn.=出行谨慎，大事暂缓，安全第一。
Thận trọng, hoãn việc lớn sang ngày cát tú.=谨慎，大事改到吉宿日。
Thập nhị trực=建除十二神
Tin vui sắp tới; cầu tài đi hướng Nam, đi việc quan nhiều may mắn; người xuất hành bình yên, chăn nuôi thuận lợi.=喜讯将至；求财往南，办公事多顺；出行平安，畜养顺利。
Tiết khí=节气
Tra ngày tốt, xấu theo lịch truyền thống để chọn ngày xuất hành, cưới hỏi, làm nhà, tảo mộ… Chỉ mang tính tham khảo văn hóa; việc trọng đại nên hỏi thêm người có hiểu biết trong họ.=按传统历法查吉凶日，用于出行、嫁娶、建房、扫墓等。仅作文化参考；大事宜请教族中懂行长辈。
Tránh cưới hỏi (Sâm và Thương khó gặp nhau).=忌嫁娶（参商难相见）。
Tránh cưới hỏi, khởi công, an táng, kiện tụng; dễ hao tài, gia đạo bất hòa.=忌嫁娶、开工、安葬、诉讼；易破财、家宅不和。
Tránh trùng các sao xấu khác.=避免与其他凶星同日。
Trồng cây, gieo hạt, chăm vườn=植树、播种、打理园子
Trồng cây, làm vườn=种植、园艺
Trời trong, cây cỏ xanh tươi; dịp tảo mộ, thăm viếng tổ tiên.=天清景明，草木青翠；扫墓祭祖之时。
Trực & Sao=建除与星宿
Tuổi (năm sinh, tùy chọn)=年龄（出生年份，可选）
Tuổi trùng hoặc xung với ngày nên cân nhắc khi làm việc hệ trọng.=生肖与当日相同或相冲者，办大事须斟酌。
Tốt=吉
VD: #=例：#
vd. #=例：#
Việc=事项
Việc cần chọn ngày=择日事项
Việc học hành và may vá nhỏ tạm ổn.=学习与小缝纫尚可。
Việc hợp=适宜事项
Việc hợp tuổi=合生肖事项
Việc nhỏ, gieo trồng, chăn nuôi tạm được; giữ an toàn.=小事、种植、畜养尚可；注意安全。
Về quê, thăm họ hàng=回乡探亲
Về quê, thăm ông bà, mộ tổ=回乡看望长辈、祭扫祖坟
Vụ gặt lúa sớm và gieo mạ; nắng gắt, nhiều việc đồng áng.=早稻收割与育秧；烈日当头，农事繁忙。
Xuất hành=出行
Xuất hành xa, kiện tụng, uống thuốc.=远行、诉讼、服药。
Xuất hành, cưới hỏi, nhậm chức, khai trương, gặp gỡ người quan trọng.=出行、嫁娶、赴任、开市、见要人。
Xuất hành, đi xa=出行、远行
Xuất hành, đi đường thủy, cho vay, thu nợ, mua bán, nhập kho, đặt táng, sửa chữa, lắp đặt máy, thuê thêm người, vào học kỹ nghệ.=出行、行船、放贷、收账、买卖、入库、安葬、修造、装机、雇人、学艺。
Xây dựng, gieo trồng, lập kho đôi khi vẫn được nhưng cần xem xét kỹ.=营建、种植、建仓有时可行，但须细审。
Xây dựng, sửa nhà, trồng trọt, bắt giữ, thu gom.=营建、修房、种植、捕捉、收敛。
khoảng #:#, #/#=约 #:#，#/#
· Tháng=· 月
· ngày thứ #/#=· 第#/#天
· âm lịch #/#=· 农历 #/#
Đi công tác=出差
Đi du lịch=旅游
Đi khám, tái khám, chữa trị=就诊、复诊、治疗
Đi làm việc xa, gặp khách hàng=外出办公、见客户
Đi lễ, cúng sao, cầu bình an=进香、拜星、祈平安
Đắp đê, lấp hố, tu bổ, tích trữ, đóng cửa nghỉ ngơi.=筑堤、填坑、修补、储藏、闭门休息。
Động thổ=动土
Động thổ, làm nhà=动土、建房
Động thổ, đào đất, an táng.=动土、掘地、安葬。
👍 Nên làm=👍 宜
👎 Không nên làm=👎 忌
👎 Kiêng cữ=👎 禁忌
📅 Về Lịch=📅 返回日历
""")

LE = json.load(open("tools/zh_le.json", encoding="utf-8"))
JS = """/*MOD:zhlich*/
// Tiếng Trung cho trang Chọn ngày và Việc tốt (sinh bởi tools/zh_gen.py, đừng sửa tay)
(function (root) {
  "use strict";
  var GP = root.GP, U = GP && GP.ui; if (!U || !U.pages || !root.document) return;
  var D = %s, T = %s, E = %s; // E: câu nguyên văn
  var CC = /(^|[^A-Za-zÀ-ỹ])((?:(?:%s) )?(?:%s))(?![A-Za-zÀ-ỹ])/g;
  function one(s) {
    if (E[s] !== undefined) return E[s];
    var g;
    if ((g = /^(\\d+) Tháng (\\d+)( nhuận)?, (.+)$/.exec(s)) && T[g[4]]) return T[g[4]] + "年 " + (g[3] ? "闰" : "") + g[2] + "月" + g[1] + "日";
    if ((g = /^Giờ (.+?) · (\\d+:\\d+)$/.exec(s)) && T[g[1]]) return T[g[1]] + "时 · " + g[2];
    var nums = s.match(/\\d+/g) || [], z = D[s.replace(/\\d+/g, "#")];
    if (z === undefined) return null;
    var i = 0;
    if (z.indexOf("{w1}") >= 0) return "周" + "?一二三四五六".charAt(+nums[0] - 1 || 0);
    if (z.indexOf("{swap}") >= 0) return nums[1] + "年" + nums[0] + "月";
    if (/\\{\\d\\}/.test(z)) return z.replace(/\\{(\\d)\\}/g, function (m, n) { return nums[n - 1]; });
    return z.replace(/#/g, function () { return i < nums.length ? nums[i++] : "#"; });
  }
  function tr(raw) {
    var s = raw.trim(); if (!s || !/[A-Za-zÀ-ỹ]/.test(s)) return raw;
    var z = one(s);
    if (z === null) { // chuỗi ghép: tách theo " · ", " & "; đổi can chi và giờ
      var parts = s.split(/( · | & )/);
      z = parts.map(function (x) { var y = one(x); return y !== null ? y : x.replace(CC, function (m, a, b) { return a + T[b]; }).replace(/\\((\\d+)h([-–])(\\d+)h\\)/g, "（$1$2$3时）"); }).join("");
    }
    return raw.replace(s, function () { return z; });
  }
  function zh(html) {
    var t = document.createElement("template"); t.innerHTML = html;
    var w = document.createTreeWalker(t.content, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) n.nodeValue = tr(n.nodeValue);
    Array.prototype.forEach.call(t.content.querySelectorAll("[aria-label],[placeholder],[title]"), function (e) {
      ["aria-label", "placeholder", "title"].forEach(function (a) { var v = e.getAttribute(a); if (v) e.setAttribute(a, tr(v)); });
    });
    return t.innerHTML;
  }
  function dom() { // phần được vẽ thêm sau khi trang đã hiện
    var w = document.createTreeWalker(document.querySelector("main") || document.body, NodeFilter.SHOW_TEXT), n, v;
    while ((n = w.nextNode())) { if (/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName)) continue; v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  }
  ["ngay", "cat-lanh", "ngay-le", "ngay-tet"].forEach(function (id) {
    var old = U.pages[id]; if (!old) return;
    U.pages[id] = function () {
      var o = old.apply(this, arguments); if (U.lang !== "zh" || !o || typeof o.html !== "string") return o;
      var r = {}; for (var k in o) r[k] = o[k]; r.html = zh(o.html);
      r.after = function () { if (o.after) o.after.apply(this, arguments); setTimeout(dom, 0); };
      return r;
    };
  });
  // Các trang nhiều chữ: chỉ đổi câu khớp nguyên văn (không đụng bài khấn và tên người)
  var V = %s, hen = 0;
  function khop() {
    hen = 0;
    var m = document.querySelector("main"); if (!m || U.lang !== "zh" || !/^(#\\/?)?($|(trang-chu|van-khan|gieo-que|dong-thoi-gian|anh-hung|gia-huan|bai-viet|phap-luat|thiep|ung-ho|gioi-thieu|lich|phong-thuy|phong-tuc|ngay|dao-mau|bia-mo|noi-guong|lang-ho|coi-nguon|hanh-trinh|cau-chuyen|tho-ca|ca-dao|tuc-ngu|hat-ru|dong-dao|truyen-co|sach-van-hoc|tim-ho-hang)(?![a-z]))/.test(location.hash)) return;\n    var so = /^#gia-huan/.test(location.hash) ? {"Một": "一", "Hai": "二", "Ba": "三", "Bốn": "四", "Năm": "五", "Sáu": "六", "Bảy": "七", "Tám": "八", "Chín": "九", "Mười": "十"} : {};
    var w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var s = n.nodeValue.trim(), p = n.parentNode, z = V.hasOwnProperty(s) ? V[s] : so.hasOwnProperty(s) ? so[s] : null;
      if (z !== null && !(p.closest && p.closest(".vk-text,script,style"))) n.nodeValue = n.nodeValue.replace(s, function () { return z; });
    }
    Array.prototype.forEach.call(m.querySelectorAll("[placeholder],[aria-label],[title]"), function (e) {
      ["placeholder", "aria-label", "title"].forEach(function (a) { var v = e.getAttribute(a); if (v && V.hasOwnProperty(v)) e.setAttribute(a, V[v]); });
    });
  }
  if (root.MutationObserver) new MutationObserver(function () { if (!hen) hen = setTimeout(khop, 30); }).observe(document.documentElement, { childList: true, subtree: true });
  GP.zhTr = tr;
})(typeof window !== "undefined" ? window : globalThis);
/*END:zhlich*/
"""
open("tools/mods/m9n_zh.js", "w", encoding="utf-8").write(JS % (json.dumps(D, ensure_ascii=False, separators=(",", ":")), json.dumps(TERMS, ensure_ascii=False, separators=(",", ":")), json.dumps(LE, ensure_ascii=False, separators=(",", ":")), "|".join(v for v, _ in CAN), "|".join(v for v, _ in CHI), json.dumps(json.load(open("tools/zh_vk.json", encoding="utf-8")), ensure_ascii=False, separators=(",", ":"))))
print(len(D))
