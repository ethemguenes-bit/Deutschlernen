"""Tuğba Tekerek – kısa versiyon: kaynak videodan cümle sınırlarında kesilmiş üç parça."""
import subprocess, os
D = os.path.dirname(os.path.abspath(__file__)); SRC = f'{D}/kaynak.mp4'; OUT = f'{D}/tugba_tekerek_kisa.mp4'
SEG = [(0.0, 12.08),      # Bir gece yarısı … sarıldı · 24 kişilik koğuşta 49 kişi · adım atılacak yer yok
       (19.72, 33.91),    # Evi polis tarafından basıldı … gazeteci Tuğba Tekerek … sıcak su şişeleri
       (71.27, 83.41)]    # adaletsizlik · yoksulluk · "Gerçek er ya da geç ortaya çıkacak"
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
