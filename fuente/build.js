const fs=require('fs');const d=__dirname;
let s=fs.readFileSync(d+'/src.html','utf8');
const b=f=>fs.readFileSync(d+'/fonts/'+f).toString('base64');
s=s.split('{{F_UNB}}').join(b('unbounded.woff2')).split('{{F_MAN}}').join(b('manrope.woff2')).split('{{F_JB}}').join(b('jbmono.woff2'));
fs.writeFileSync(d+'/../index.html',s);console.log('ok',s.length);
