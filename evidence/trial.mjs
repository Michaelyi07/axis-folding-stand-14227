const rows=[-1,0,30,60,99].map(a=>{let t=Math.max(0,Math.min(a,60)),h=100*Math.sin(t*Math.PI/180);return {a,t,h,y:346-3*h}})
console.log(JSON.stringify(rows))
if(Math.abs(rows[2].y-196)>0.01||rows[4].t!==60||rows[0].t!==0)throw Error('geometry')
