"""Tuğba Tekerek – kısa versiyon 2 (başka hayatlar): kaynak videodan cümle sınırlarında kesilmiş üç parça."""
import subprocess, os
D = os.path.dirname(os.path.abspath(__file__)); SRC = f'{D}/kaynak.mp4'; OUT = f'{D}/tugba_tekerek_kisa2.mp4'
SEG = [(0.0, 5.25),        # Bir gece yarısı yatağımın etrafı 8-10 kişi tarafından sarıldı.
       (46.13, 49.17),     # Ama bir şekilde bunların içerisinden çıkmayı başardım.
       (19.72, 29.01),     # Evi polis tarafından basıldı … gazeteci Tuğba Tekerek … gözlemlerini anlattı.
       (33.91, 39.40),     # Küçücük bir yere insanlar tıkıştırılmış … ufacık bir alanınız yok.
       (60.46, 71.27),     # Koğuşta yalnızca zorluklar değil başka hayatlar da vardı … hikâyelerini anlattılar.
       (79.20, 83.41)]     # "Gerçek er ya da geç ortaya çıkacak" kartı

fc = []; cat = ''
for i, (a, b) in enumerate(SEG):
    d = b - a
    fc.append(f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS,fps=30[v{i}]")
    fi = '' if i == 0 else 'afade=t=in:d=0.04,'
    fo = '' if i == len(SEG) - 1 else f'afade=t=out:st={d-0.05}:d=0.05,'
    fc.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,{fi}{fo}aresample=48000[a{i}]")
    cat += f'[v{i}][a{i}]'
fc.append(f"{cat}concat=n={len(SEG)}:v=1:a=1[v][a0]")
fc.append("[a0]loudnorm=I=-14:TP=-1.5,aresample=48000[a]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '[a]',
                '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', OUT], check=True)
print(OUT)
