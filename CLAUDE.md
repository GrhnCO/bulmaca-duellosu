# Kurallar

Kuralların tek listesi ve denetleyen program: `/mnt/project-files/kural/`

- İşe başlarken: `python3 -I /mnt/project-files/kural/denetle.py`
- Ana adrese yayından önce, sürüm numarası verildikten sonra: `python3 -I /mnt/project-files/kural/denetle.py --yayin <depo> --not "K13: ..., K14: ..., K15: ..., K16: ..., K17: ..."`
- Program yayını engellemez. Çıkan her ⚠️ ya düzeltilir ya da nedeni `--not` içine yazılır; gece raporu buna bakar.
- Bilerek konmuş, zararsız satır: `istisna.json`'a nedeniyle ekle.
- Yeni kural: `denetle.py --kural-ekle "metin" --kaynak "kim, tarih" [--zaman basla|yayin|mesaj] [--yasak REGEX]`
