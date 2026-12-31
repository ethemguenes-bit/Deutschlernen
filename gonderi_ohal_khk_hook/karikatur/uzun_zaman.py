"""Uzun versiyon zaman çizelgesi (kaynak saniyesi). Cümleler kaynak videodaki altyazıyla karşılaştırıldı."""
import os
K = os.path.dirname(os.path.abspath(__file__))
def has(n): return os.path.exists(f'{K}/{n}.png')
K7 = 'K7' if has('K7') else 'K4'; K9 = 'K9' if has('K9') else 'K10'
DOOR = (1.02, 1.12, 0.5, 0.25); DESK = (1.05, 1.15, 0.35, 0.85)
CLIPS = [
 dict(a=0.0, b=9.5, img='K2', box=('HAMİLE KADINLAR', 'CEZAEVİNDE DOĞUM YAPTI'), ph=[
   (0.0, 'Hamile kadınlar, lohusa kadınlar cezaevindeydi.', ['hamile', 'lohusa']), (2.9, 'Cezaevinde doğum yaptılar.', ['doğum']),
   (5.2, 'Utanç verici bir Türkiye Cumhuriyeti dönemi iktidarı, ittifakı oldunuz.', ['utanç'])]),
 dict(a=9.5, b=21.4, img='K3', box=('ERLER, ASKERÎ ÖĞRENCİLER', 'MÜEBBET HAPİS'), ph=[
   (9.5, 'Komutanlarının emrini dinleyen erleri, askerî öğrencileri, kursiyer teğmenleri', ['erleri', 'öğrencileri']),
   (16.0, 'acımasızca müebbet hapse mahkûm ettiniz;', ['müebbet']), (18.3, 'erleri, öğrencileri "darbeci" ilan ettiniz.', ['"darbeci"'])]),
 dict(a=21.4, b=26.9, img='K4', box=('GENÇLER', 'SAHTEKÂR MÜLAKATLAR'), ph=[
   (21.4, 'Gençleri, güvenlik soruşturmaları, sahtekâr mülakatlarla vurdunuz, susturdunuz.', ['sahtekâr', 'susturdunuz'])]),
 dict(a=26.9, b=40.9, img='K5', box=('YARGI', '"YÜRÜTMENİN KULU KÖLESİ"'), ph=[
   (26.9, 'En güveneceğimiz kurum olan yargıyı yürütmenin kulu kölesi yaptınız.', ['kulu', 'kölesi']),
   (31.2, 'İstemediğiniz kararı veren savcıları, yargıçları sürdünüz;', ['sürdünüz']),
   (35.2, 'coğrafi güvence palavrasını attınız, bir defa bile bunu yerine getirmediniz.', ['palavrasını'])]),
 dict(a=40.9, b=44.2, img='K6', box=('ÇIPLAK ARAMA', ''), ph=[(40.9, 'Çıplak arama rezaletine imza attınız.', ['çıplak', 'rezaletine'])]),
 dict(a=44.2, b=54.66, img=K7, box=('YÜZ BİNLERCE KİŞİ', 'İŞİNDEN ATILDI'), ph=[
   (44.2, 'KHK zulmüne imza attınız;', ['zulmüne']), (45.8, 'yüz binlerce kişiyi işinden attınız, aç susuz bıraktınız,', ['yüz', 'binlerce', 'susuz']),
   (50.4, 'özel sektörde çalıştırmadınız, pasaportlarını iptal ettiniz,', ['pasaportlarını'])]),
 dict(a=54.66, b=66.25, img='K8', box=("EN AZ 140 KHK'LI", 'İNTİHAR ETTİ'), ph=[
   (54.66, 'Süründüre süründüre öldürmeye çalıştınız.', ['öldürmeye']), (57.7, 'Depresyonlar, yoksulluklar, sosyal dışlamalar içinde bıraktınız.', ['yoksulluklar']),
   (62.2, "En az 140 KHK'lı intihar etti,", ['140', 'intihar']), (64.6, 'yine vicdanınız sızlamadı.', ['vicdanınız'])]),
 dict(a=66.25, b=72.0, img='K12', box=('"UMURUNUZDA DEĞİL"', ''), ph=[
   (66.25, 'Umurunuzda değil.', ['umurunuzda']), (67.6, 'Binlerce defa burada size anlattım,', ['binlerce']), (70.4, 'vicdanınız hiçbir defa sızlamadı.', ['hiçbir'])]),
 dict(a=72.0, b=78.7, img='K10', view=DOOR, box=('CEZAEVLERİ', 'AĞZINA KADAR DOLDU'), ph=[
   (72.0, 'Cezaevleri ağzına kadar, legal kriterlerin illegal kabul edildiği mahpuslarla doldu.', ['illegal', 'doldu'])]),
 dict(a=78.7, b=91.11, img='K10', view=DOOR, box=('İNSANLAR KAÇIRILDI', 'AYLARCA İŞKENCE'), ph=[
   (78.7, 'İnsanlar kaçırıldı.', ['kaçırıldı']), (80.0, 'En az 35 kişi kaçırıldı ve aylarca işkence edildi,', ['35', 'işkence']),
   (84.1, 've onlardan üçü yok şu anda.', ['üçü', 'yok']), (86.35, 'Bulunanlar ya cezaevlerinden ya Ankara Emniyet Müdürlüğü\'nden çıktı.', ['emniyet'])]),
 dict(a=91.11, b=100.3, img=K9, view=None if K9 == 'K9' else DESK, box=('ÜÇÜ HÂLÂ YOK', '"NE DİRİLERİ VAR, NE ÖLÜLERİ"'), ph=[
   (91.11, 'Sunay Elmas, Ayhan Oran, Yusuf Bilge Tunç…', ['sunay', 'ayhan', 'yusuf']), (93.7, 'Yok şu anda. Yok!', ['yok']),
   (95.7, 'Ne dirileri var, ne ölüleri var!', ['dirileri', 'ölüleri']), (97.72, "Memleketi 90'lara çevirdiniz, 90'lara.", ["90'lara"])]),
 dict(a=100.3, b=110.9, img='K10', view=DESK if K9 == 'K9' else DOOR, box=('EMNİYETTE İŞKENCE', 'BARO RAPORLARINDA'), ph=[
   (100.3, 'Emniyet müdürlüklerinde korkunç işkencelere imza attınız,', ['işkencelere']),
   (104.2, 'makata cop sokma işkencesi Ankara Barosunun raporlarına geçti,', ['raporlarına']), (110.0, 'resmî raporlara geçti.', ['resmî'])]),
 dict(a=110.9, b=118.4, img='K1', box=('ÇOCUĞUNA PANTOLON ALAMADI', 'İNTİHAR ETTİ'), ph=[
   (110.9, 'Nice intiharlar oldu, mazlumlar intihar etti,', ['intiharlar']), (114.4, 'çocuğuna pantolon alamadığı için intihar etti, mazlum insanlar.', ['pantolon', 'intihar'])]),
 dict(a=118.4, b=129.4, img='K11', box=('COVID ÖLÜMLERİ', '"ÖRTBAS EDİLDİ"'), ph=[
   (118.4, 'Döneminizde Covid de bir skandalla seyretti,', ['skandalla']), (122.0, 'ispatlarım size.', ['ispatlarım']),
   (123.3, 'Covid ölümlerini de örtbas ettiniz,', ['örtbas']), (126.0, 'yok şu anda kayıtta bunlar; bunu da tespit ettik.', ['kayıtta'])]),
]
