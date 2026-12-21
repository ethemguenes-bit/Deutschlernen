import sys
from PIL import Image, ImageDraw
sys.path.insert(0, "/tmp/claude-0/s/176994638755/scratchpad")
from yardim import F
K = "/tmp/claude-0/s/176994638755/scratchpad/kart/"
OUT = "/home/user/Deutschlernen/prompt_kutuphanesi/"
CW, CH = 2000, 1250
CARDS = [
 ("a", "1", "BANTLI TARZ", (245, 200, 40), "Ciddi, sade, her hesapta güvenle kullanılır.",
  ["Üstte siyah bant: 2 satır başlık (beyaz + sarı)", "Başlık konuşma ilerledikçe değişir", "Ortada konuşmacı, sürekli isim bandı",
   "Altta siyah bantta büyük altyazı, kilit kelime sarı", "Kritik cümlede kırmızı damga (ör. İADE YOK)", "Kapanış: alıntı kartı + kaynak"],
  "Bantlı tarzda hazırla.\nVideo: [dosya]\nBaşlangıç: [ör. \"Teşekkürler Sayın Başkan\"dan sonra]\nKonuşmacı: [Ad Soyad – Parti, İl Milletvekili]\nSüre: [uzun / kısa / ikisi de]\nAçılış hook'u: [cümle veya boş]\nDamga kelimesi: [ör. UYGULANMIYOR]"),
 ("b", "2", "HABER TARZI", (215, 35, 40), "Sansasyonel, hızlı, televizyon haber kuşağı hissi.",
  ["Yanıp sönen kırmızı GÜNDEM + TBMM KAYDI etiketi", "Kırmızı etiketli beyaz manşet kutusu", "Kelime kelime yanan büyük altyazı",
   "Altta kayan haber bandı (isim + özet)", "Manşet değişiminde kırmızı çapraz geçiş + boom", "Eski kayıtta SON DAKİKA/CANLI yazılmaz; yüz kapatılmaz"],
  "Haber tarzında hazırla.\nVideo: [dosya]\nBaşlangıç: [...]\nKonuşmacı: [Ad Soyad – Parti, İl Milletvekili]\nSüre: [uzun / kısa / ikisi de]\nManşetler: [istediğin cümleler veya boş]\nTon: [tarafsız / muhalif hesap için sert]"),
 ("c", "3", "DOSYA TARZI", (190, 40, 40), "Belgesel, ağırbaşlı, düşündüren ton.",
  ["Gazete kâğıdı zemin, \"MECLİS KÜRSÜSÜ\" başlığı", "Serif manşet + kırmızı alt çizgi", "Beyaz çerçeveli video, çerçevede isim",
   "Daktilo altyazı, fosforlu kalem vurgusu", "Altta şema: süreç (İhraç → Beraat → İade?) veya yıl çizelgesi", "Kapanış: serif alıntı + kaynak"],
  "Dosya tarzında hazırla.\nVideo: [dosya]\nBaşlangıç: [...]\nKonuşmacı: [Ad Soyad – Parti, İl Milletvekili]\nSüre: [uzun / kısa / ikisi de]\nŞema: [süreç: A → B → C / yıllar: 1960 → 1980 → 2016]\nAçılış hook'u: [cümle veya boş]"),
 ("d", "4", "ÇEMBER TARZI", (245, 140, 30), "Duygusal, sinematik; görsellerle anlatım.",
  ["Açılış: dev dar harfli başlık (beyaz + turuncu)", "Konuşmacı daire içinde, turuncu-turkuaz halkalar", "Arkada kelimeye göre değişen atmosferik görseller",
   "Güçlü cümlede tam ekran konuşmacı", "Altyazı + turkuaz İngilizce çeviri; alıntıda mor etiket", "Soru cümlelerinde uçuşan soru işaretleri"],
  "Çember tarzında hazırla.\nVideo: [dosya]\nBaşlangıç: [...]\nKonuşmacı: [Ad Soyad – Parti, İl Milletvekili]\nAçılış başlığı: [ör. MAZLUMUN AHI / DEVİRİR ŞAHI]\nİngilizce altyazı: [evet / hayır]\nAlıntı etiketi: [\"… sözleri\" + cümleler]\nGörseller: [gönderiyorum / sahne listesi çıkar / görselsiz]"),
]
import os; os.makedirs(OUT, exist_ok=True)
def card(c):
    key, no, name, acc, tag, feats, tmpl = c
    im = Image.new("RGB", (CW, CH), (16, 16, 19)); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, CW, 14), fill=acc)
    for i in range(3):
        fr = Image.open(K + f"{key}{i+1}.png").resize((360, 640))
        x = 60 + i * 390; y = 150
        d.rectangle((x - 6, y - 6, x + 366, y + 646), fill=(60, 60, 66)); im.paste(fr, (x, y))
        d.text((x + 180, y + 680), ["Açılış (ilk kare)", "Akış", "Vurgu anı"][i], font=F("bold", 30), fill=(170, 170, 178), anchor="mm")
    d.text((60, 62), f"TASARIM {no}", font=F("bold", 34), fill=acc)
    X = 1260
    d.text((X, 70), name, font=F("black", 84), fill=(255, 255, 255))
    d.text((X, 180), tag, font=F("bold", 32), fill=acc)
    y = 250
    for f in feats:
        d.ellipse((X, y + 14, X + 14, y + 28), fill=acc); d.text((X + 30, y), f, font=F("bold", 26) if len(f) < 46 else F("bold", 23), fill=(225, 225, 230)); y += 52
    y += 20; d.rounded_rectangle((X - 20, y, CW - 40, CH - 150), 16, fill=(30, 30, 36), outline=acc, width=3)
    d.text((X, y + 22), "TALİMAT KALIBI", font=F("black", 30), fill=acc); yy = y + 72
    for ln in tmpl.split("\n"):
        d.text((X, yy), ln, font=F("bold", 25), fill=(235, 235, 240)); yy += 40
    d.text((60, CH - 110), "Her zaman: ilk karede hook · hızlı akış · 48 kHz ses · videoda hashtag yok · sürekli isim bandı · iddialar konuşmacıya atfedilir", font=F("bold", 26), fill=(150, 150, 158))
    d.text((60, CH - 66), "Önce görüş almak için talimatın sonuna ekle: \"Önce yorum yap, onayımı bekle\"", font=F("bold", 26), fill=(150, 150, 158))
    im.save(OUT + f"tasarim_{no}_{name.split()[0].lower().replace('ç','c').replace('ı','i')}.png")
for c in CARDS: card(c)
# overview
ov = Image.new("RGB", (2000, 1100), (16, 16, 19)); d = ImageDraw.Draw(ov)
d.text((1000, 70), "VİDEO TASARIM KÜTÜPHANESİ", font=F("black", 64), fill=(255, 255, 255), anchor="mm")
for i, c in enumerate(CARDS):
    x = 60 + i * 485; fr = Image.open(K + f"{c[0]}1.png").resize((405, 720)); d.rectangle((x - 6, 154, x + 411, 880), fill=c[3]); ov.paste(fr, (x, 160))
    d.text((x + 202, 930), c[2], font=F("black", 44), fill=(255, 255, 255), anchor="mm"); d.text((x + 202, 985), c[4].split(",")[0].rstrip("."), font=F("bold", 26), fill=c[3], anchor="mm")
d.text((1000, 1060), "Talimat: \"[Tarz adı] tarzında hazırla\" + video, başlangıç, konuşmacı, süre, hook", font=F("bold", 28), fill=(150, 150, 158), anchor="mm")
ov.save(OUT + "tasarim_0_genel_bakis.png")
print(sorted(os.listdir(OUT)))
