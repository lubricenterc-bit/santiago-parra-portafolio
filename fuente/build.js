const fs=require('fs');const d=__dirname;const b=f=>fs.readFileSync(d+'/fonts/'+f).toString('base64');
const F={'{{F_INTER}}':b('inter.woff2'),'{{F_SERIF}}':b('serif.woff2'),'{{F_SERIFI}}':b('serif-i.woff2'),'/*{{SCENES}}*/':fs.readFileSync(d+'/scenes.js','utf8')};
const out=process.argv[2]||d+'/..';fs.mkdirSync(out,{recursive:true});
for(const [src,dst] of [['src.html','index.html'],['cv-src.html','cv.html']]){let s=fs.readFileSync(d+'/'+src,'utf8');for(const k in F)s=s.split(k).join(F[k]);fs.writeFileSync(out+'/'+dst,s);console.log('ok',dst,s.length)}
