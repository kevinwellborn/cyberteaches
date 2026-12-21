#!/bin/bash
# Usage: pipeline.sh <id>   (e.g. 1.2) -> /tmp/aifjob/done/<id>/ mp4 + srt, and tar parts in /mnt/project-files/aifound-videos/out/<id>/
set -e
L=$1; V=/home/user/cyberteaches/tools/digcit/video; J=/tmp/aifjob; PW=/opt/node22/lib/node_modules/playwright; export PW
cd $V
python3 make.py aif-$L --cast E --lines >/dev/null
KID_SPEED=1.08 BIT_SPEED=1.03 python3 -I $J/free_voice.py aif-$L $J/free2/aif-$L >/dev/null
rm -rf $J/x/$L $J/fr/$L; python3 make.py aif-$L --cast E --audio $J/free2/aif-$L --export3d $J/x/$L --out $J/out >/dev/null
TITLE=$(python3 -c "import json;print(json.load(open('$V/scripts/aif-$L.json'))['title'])")
COLOR=$(python3 -c "import json;print(json.load(open('$J/x/$L/timeline.json'))['unit_color'])")
N=$(python3 -c "import json;T=json.load(open('$J/x/$L/timeline.json'));print(int(T['total']*T['fps']))"); H=$((N/2))
FRAMES_DIR=$J/fr/$L START=0 END=$H node 3d/render.js $J/x/$L x > $J/log-$L-a.txt 2>&1 &
FRAMES_DIR=$J/fr/$L START=$H END=$N node 3d/render.js $J/x/$L x > $J/log-$L-b.txt 2>&1 &
NOCAP=1 STILLS=3 node 3d/render.js $J/x/$L $J/x/$L/still >/dev/null 2>&1
python3 -I $J/tools/card.py $J/x/$L/still-3.jpg $J/x/$L/card.jpg $L "$TITLE" "AI Foundations" "$COLOR"
wait
NAME="Lesson $L $(echo "$TITLE" | tr -d '?:,!')"
mkdir -p "$J/done/$L"; OUT="$J/done/$L/$NAME.mp4"
ffmpeg -y -loglevel error -loop 1 -framerate 30 -t 2.3 -i $J/x/$L/card.jpg -framerate 30 -i $J/fr/$L/%05d.jpg -i $J/x/$L/audio.wav -filter_complex "[0:v]format=yuv420p,settb=AVTB[a];[1:v]format=yuv420p,settb=AVTB[b];[a][b]xfade=transition=fade:duration=0.3:offset=2.0[v];[2:a]adelay=2000|2000[au]" -map "[v]" -map "[au]" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 160k -ar 48000 -movflags +faststart "$OUT"
python3 - "$J/x/$L/captions.srt" "$J/done/$L/$NAME.srt" <<'P'
import re,sys
s=open(sys.argv[1]).read()
def sh(m):
    h,mi,se,ms=map(int,m.groups()); t=h*3600+mi*60+se+ms/1000+2.0
    return f'{int(t//3600):02d}:{int(t%3600//60):02d}:{int(t%60):02d},{int(round(t%1*1000)):03d}'
open(sys.argv[2],'w').write(re.sub(r'(\d\d):(\d\d):(\d\d),(\d\d\d)',sh,s))
P
cp $J/x/$L/card.jpg "$J/done/$L/card.jpg"; rm -rf $J/fr/$L
D=/mnt/project-files/aifound-videos/out/$L; mkdir -p $D; (cd "$J/done/$L" && tar cf $J/done/$L.tar *.mp4 *.srt) && rm -rf $J/done/$L-p && mkdir $J/done/$L-p && split -b 20m -d $J/done/$L.tar $J/done/$L-p/t- && cp $J/done/$L-p/t-* $D/
echo "DONE $L $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")"
