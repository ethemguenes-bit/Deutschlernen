# ChatGPT'ye yapıştırılacak 3×3'lük resim istemlerini üretir. Kaynak: araclar/resimprompt.txt
# Kullanım: python3 araclar/resim_prompt.py <cikti.json>
import sys, os, json
R = os.path.dirname(os.path.abspath(__file__))
L = [[x.strip() for x in l.split(' | ', 1)] for l in open(os.path.join(R, 'resimprompt.txt'), encoding='utf-8') if ' | ' in l and l[0] != '#']
POS = ['top left', 'top centre', 'top right', 'middle left', 'centre', 'middle right', 'bottom left', 'bottom centre', 'bottom right']
HEAD = ('Create one square image (1:1, highest resolution available): a 3×3 grid of 9 separate square pictures, all exactly the same size, '
        'separated by straight, plain white lines. Style for all 9: friendly 3D animated-cartoon illustration, warm natural light, rich colours, '
        'one clear subject per picture, simple background, easy to recognise at small size. Keep every subject fully inside its own square. '
        'Clothes, shoes, bags and devices are plain, without brand marks or brand-like shapes. Absolutely no text, letters, numbers, captions, logos or watermarks anywhere.\n\nThe 9 pictures, in this exact order:\n')
def prompt(b, n): return f'NEW IMAGE - SHEET {n} (do not write this in the image). Ignore all earlier sheets in this chat. Make ONE single image, not separate images.\n\n' + HEAD + '\n'.join(f'{i + 1}. ({POS[i]}) {s}' for i, (_, s) in enumerate(b))
S = [{'no': i // 9 + 1, 'kelimeler': [w for w, _ in L[i:i + 9]], 'prompt': prompt(L[i:i + 9], i // 9 + 1)} for i in range(0, len(L), 9)]
if __name__ == '__main__':
    json.dump(S, open(sys.argv[1], 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(len(L), 'kelime,', len(S), 'tablo')
