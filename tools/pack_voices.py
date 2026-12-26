# Joins each character's voice clips into one file (audio/vp/<who>.mp3) and writes where each clip sits into audio/vo.json under "_at".
import json,os
r=os.path.join(os.path.dirname(__file__),'..','audio'); v=json.load(open(r+'/vo.json')); v.pop('_at',None); at={}; os.makedirs(r+'/vp',exist_ok=True)
for c,m in v.items():
    b=b''; at[c]={}
    for f in sorted(set(m.values())): d=open(f'{r}/vo/{c}/{f}.mp3','rb').read(); at[c][f]=[len(b),len(d)]; b+=d
    open(f'{r}/vp/{c}.mp3','wb').write(b)
v['_at']=at; json.dump(v,open(r+'/vo.json','w'),ensure_ascii=False,separators=(',',':'))
