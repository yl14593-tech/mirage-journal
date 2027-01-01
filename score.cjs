const fs=require('fs')
const palettes=[
 [66,[50,45,53,48],[0,7,14,15,19,12,7,14],[1,.23,.035,.12],.67],
 [94,[53,48,50,46],[12,16,19,24,16,19,12,7],[1,.11,.03,.29],.25],
 [60,[42,45,40,47],[0,12,19,26,22,24,14,19],[1,.32,.18,.06],1.35],
 [98,[45,41,48,43],[12,19,22,15,14,10,7,19],[1,.42,.22,.16],.37],
 [84,[50,55,52,45],[7,12,15,19,24,15,14,12],[1,.58,.18,.07],.44],
 [72,[48,53,46,51],[19,24,26,31,24,19,14,12],[1,.13,.06,.02],.87]
]
for(let j=0;j<6;j++){
 const [bpm,roots,pattern,color,decay]=palettes[j],rate=22050,beat=60/bpm,N=Math.round(rate*beat*32),buf=new Float32Array(N),tau=2*Math.PI
 function note(time,key,amp,d,voice,soft=.014){
 let freq=440*2**((key-69)/12),idx=Math.round(time*rate*beat)
 for(let i=0;i<Math.ceil(d*rate*5);i++){
 let t=i/rate,u=tau*freq*t+.011*Math.sin(31*t),v=0
 for(let h=0;h<voice.length;h++)v+=voice[h]*Math.sin(u*(h+1)+h*.011*Math.sin(4*t))
 buf[(idx+i)%N]+=amp*v*(1-Math.exp(-t/soft))*Math.exp(-t/d)
 }}
 for(let bar=0;bar<8;bar++){
 let base=roots[bar%4],q=bar*4
 note(q,base-12,.16,1,[1,.28,.08],.04)
 for(let h of [0,7,14])note(q+h*.005,base+h,.045,j===2?2:1,[1,.08],.32)
 for(let k=0;k<8;k++){
 let pick=(k+(bar>=4?3:0)+bar%2)%8
 if([0,2,5].includes(j)&&k%2&&k!==5)continue
 if(j===4&&k===7)continue
 note(q+k/2,base+pattern[pick],.096,decay,color,j===2||j===5?.1:.009)
 if(j===3&&(k==0||k==4||k==3))note(q+k/2,base-12,.12,.21,[1,.5,.18])
 }
 if(j===1||j===3||j===4)for(let i=0;i<4;i++){
 let u=Math.round((q+i)*beat*rate)
 for(let k=0;k<rate*.25;k++){let t=k/rate;buf[(u+k)%N]+=(i%2?.047*Math.sin(88743*t*t+8591*t)*Math.exp(-36*t):.16*Math.sin(tau*(53*t-1.55*Math.exp(-35*t)))*Math.exp(-19*t))}
 }}
 const out=Buffer.alloc(N*2+44);out.write('RIFF');out.writeUInt32LE(36+2*N,4);out.write('WAVEfmt ',8);out.writeUInt32LE(16,16);out.writeUInt16LE(1,20);out.writeUInt16LE(1,22);out.writeUInt32LE(rate,24);out.writeUInt32LE(rate*2,28);out.writeUInt16LE(2,32);out.writeUInt16LE(16,34);out.write('data',36);out.writeUInt32LE(2*N,40)
 let power=0
 for(let i=0;i<N;i++){
 let v=buf[i]+.24*buf[(i+N-Math.round(rate*beat*.75))%N]+.12*buf[(i+N-Math.round(rate*beat*1.5))%N]
 let s=Math.tanh(v*1.24);power+=s*s;out.writeInt16LE(Math.round(s*32766),44+2*i)
 }
 fs.writeFileSync('theme'+j+'.wav',out);console.log(j,Math.round(N/rate),Math.sqrt(power/N).toFixed(3))
}

