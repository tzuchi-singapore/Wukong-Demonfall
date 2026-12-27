# Yama, King of Hell.
import dialogue3 as T
D={
'yama':('Yama the King of Hell, judge of all the dead, colossal deep dark thunderous adult male voice, slow, absolute authority, echoing in a vast hall',('堂下孙悟空！当年你撕了生死簿，今日，本王亲手，写回去！','Sun Wukong! You tore up my Book of Life and Death. Today I write you back in!'),('阎王老儿！俺的名字，早就勾掉啦！','Old Yama! I crossed out my name long ago!'),('阎王叫你三更死，谁敢留你，到五更！','When Yama says midnight, nobody lives till dawn!'),('这本破账簿，俺再替你，撕一遍！','Let me tear up this old ledger for you one more time!'),('生死簿……上……写的……竟是……本王……','The name... in the book... it was... my own...'),('画押，收监。下一个！','Signed and sealed. Next!'),('十殿阎罗',('十殿，阎罗！','Ten courts of Hell, pass judgement!'))),
}
def demon(k): v,i,a,o,w,d,l,s=D[k]; return [('intro','threatening',i[0]),('o2','angry answer',o[0]),('sk1','huge battle shout',s[1][0]),('lose','gloating in victory',l[0]),('die','weak, dying',d[0])]
def requests(): T.D=D; T.demon=demon; return T.requests()
if __name__=='__main__':
    import json; R=requests(); print(json.dumps(R[0] if isinstance(R,tuple) else R,ensure_ascii=False,indent=0))
