$=require('fs')
i=$.readdirSync('/input')[0]
$.writeFileSync('/output/'+i.replace('in','out'),$.readFileSync('/input/'+i,'utf8').replace(/\d+\n/,'').replace(/(.)\1*/g,$=>$.length+$[0]))