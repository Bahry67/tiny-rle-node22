let{readdirSync:d,readFileSync:r,writeFileSync:w}=require('fs'),[f]=d('/input');w('/output/'+f.slice(0,-2)+'out',r('/input/'+f,'utf8').replace(/^\d+\n/,'').replace(/(.)\1*/g,s=>s.length+s[0]))
