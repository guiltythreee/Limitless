/* Mathstrainer teaching-content contract. Browser UMD + CommonJS test export. */
(function(root,factory){
  'use strict';
  var api=factory();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(root)root.MathTeachingContent=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';

  function addition(q){
    if(!q||q.skill!=='Addition'||typeof q.expr!=='string')return null;
    var match=q.expr.match(/^(\d+)\+(\d+)$/);
    if(!match)return null;
    var a=Number(match[1]),b=Number(match[2]);
    if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b))return null;
    var left=String(a),right=String(b),width=Math.max(left.length,right.length);
    left=left.padStart(width,'0');right=right.padStart(width,'0');
    var carry=0,steps=[];
    for(var offset=0;offset<width;offset++){
      var column=width-1-offset;
      var x=Number(left[column]),y=Number(right[column]),sum=x+y+carry;
      var digit=sum%10,nextCarry=Math.floor(sum/10);
      steps.push('Column '+(offset+1)+': '+x+' + '+y+(carry?' + carried 1':'')+' = '+sum+'; write '+digit+(nextCarry?' and carry 1': '')+'.');
      carry=nextCarry;
    }
    if(carry)steps.push('Write the final carried 1 in the next column.');
    steps.push('The total is '+(a+b)+'.');
    return {version:1,concept:'Place-value addition with carrying',hints:[
      'Line up the numbers by place value, with the ones digits on the right.',
      'Start in the ones column and add the digits in that column.',
      'If a column totals 10 or more, write its ones digit and carry the remaining 1 to the next column.'
    ],solution:steps};
  }

  function subtraction(q){
    if(!q||q.skill!=='Subtraction'||typeof q.expr!=='string')return null;
    var match=q.expr.match(/^(\d+)-(\d+)$/);
    if(!match)return null;
    var a=Number(match[1]),b=Number(match[2]);
    if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<b)return null;
    var top=String(a).split('').map(Number).reverse();
    var bottom=String(b).split('').map(Number).reverse();
    var width=Math.max(top.length,bottom.length);
    while(top.length<width)top.push(0);
    while(bottom.length<width)bottom.push(0);
    var steps=[];
    for(var column=0;column<width;column++){
      var lower=bottom[column]||0;
      if(top[column]<lower){
        var donor=column+1;
        while(donor<top.length&&top[donor]===0)donor++;
        if(donor>=top.length)return null;
        top[donor]--;
        for(var between=donor-1;between>column;between--)top[between]=9;
        top[column]+=10;
        var placeNames=['ones','tens','hundreds','thousands','ten-thousands','hundred-thousands','millions'];
        steps.push('Borrow 1 from the '+(placeNames[donor]||('10^'+donor+' place'))+' place. Any zero columns between become 9.');
      }
      var result=top[column]-lower;
      steps.push('Column '+(column+1)+': '+top[column]+' − '+lower+' = '+result+'.');
    }
    steps.push('The difference is '+(a-b)+'.');
    return {version:1,concept:'Place-value subtraction with borrowing',hints:[
      'Line up the numbers by place value, with the ones digits on the right.',
      'Work from the ones column towards the left, subtracting the lower digit from the upper digit.',
      'If the upper digit is smaller, regroup: borrow 1 from the next non-zero place; intervening zero places become 9.'
    ],solution:steps};
  }

  function multiplication(q){
    if(!q||q.skill!=='Multiplication'||typeof q.expr!=='string')return null;
    var match=q.expr.match(/^(\d+)\*(\d+)$/);
    if(!match)return null;
    var a=Number(match[1]),b=Number(match[2]);
    if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<2||b<2||a>12||b>12)return null;
    var multiplier=Math.min(a,b),factor=Math.max(a,b),base;
    if(factor>10)base=10;
    else if(factor>5)base=5;
    else base=2;
    if(base>=factor)base=factor-1;
    var remainder=factor-base,first=multiplier*base,second=multiplier*remainder,product=a*b;
    return {version:1,concept:'Multiplication facts using equal groups and distributive decomposition',hints:[
      'Think of multiplication as equal groups: the first factor tells how many groups, and the second tells how many are in each group.',
      'Break the larger factor into two easier parts, such as 8 = 5 + 3 or 12 = 10 + 2.',
      'Multiply the smaller factor by each part, then add the two partial products.'
    ],solution:[
      'Rewrite '+factor+' as '+base+' + '+remainder+'.',
      multiplier+' × '+factor+' = '+multiplier+' × ('+base+' + '+remainder+').',
      multiplier+' × '+base+' = '+first+'.',
      multiplier+' × '+remainder+' = '+second+'.',
      'Add the partial products: '+first+' + '+second+' = '+product+'.',
      'The product is '+product+'.'
    ]};
  }

  function division(q){
    if(!q||q.skill!=='Division'||typeof q.expr!=='string')return null;
    var match=q.expr.match(/^(\d+)\/(\d+)$/);
    if(!match)return null;
    var dividend=Number(match[1]),divisor=Number(match[2]);
    if(!Number.isSafeInteger(dividend)||!Number.isSafeInteger(divisor)||divisor<2||dividend<divisor||dividend%divisor!==0)return null;
    var digits=String(dividend),remainder=0,steps=[];
    for(var i=0;i<digits.length;i++){
      var brought=remainder*10+Number(digits[i]);
      var quotientDigit=Math.floor(brought/divisor);
      var product=quotientDigit*divisor;
      remainder=brought-product;
      steps.push('Bring down '+digits[i]+': '+(i===0?'start with ':'')+brought+'.');
      steps.push(divisor+' goes into '+brought+' '+quotientDigit+' time(s): '+quotientDigit+' × '+divisor+' = '+product+'.');
      steps.push('Subtract '+product+' from '+brought+'; the remainder is '+remainder+'.');
    }
    if(remainder!==0)return null;
    steps.push('The quotient is '+(dividend/divisor)+'.');
    return {version:1,concept:'Exact division using place-value long division',hints:[
      'Use long division from left to right, bringing down one dividend digit at a time.',
      'At each step, ask how many whole groups of the divisor fit into the current number.',
      'Multiply that quotient digit by the divisor, subtract, and carry the remainder into the next step.'
    ],solution:steps};
  }


  function gcd(a,b){
    a=Math.abs(a);b=Math.abs(b);
    while(b){var t=a%b;a=b;b=t;}
    return a||1;
  }

  function fraction(q){
    if(!q||q.skill!=='Fractions'||typeof q.expr!=='string')return null;
    var add=q.expr.match(/^(\d+)\/(\d+)([+-])(\d+)\/(\d+)$/);
    var mul=q.expr.match(/^(\d+)\/(\d+)\*(\d+)\/(\d+)$/);
    var div=q.expr.match(/^(\d+)\/(\d+)\/\((\d+)\/(\d+)\)$/);
    var a,b,c,d,kind;
    if(add){a=+add[1];b=+add[2];c=+add[4];d=+add[5];kind=add[3]==='+'?'add':'subtract';}
    else if(mul){a=+mul[1];b=+mul[2];c=+mul[3];d=+mul[4];kind='multiply';}
    else if(div){a=+div[1];b=+div[2];c=+div[3];d=+div[4];kind='divide';}
    else return null;
    if(![a,b,c,d].every(Number.isSafeInteger)||a<1||c<1||b<2||d<2||a>=b||c>=d)return null;
    if(kind==='divide'&&c===0)return null;
    var n,den,steps=[],concept,hints;
    if(kind==='add'||kind==='subtract'){
      var common=b/gcd(b,d)*d;
      var left=a*(common/b),right=c*(common/d);
      n=kind==='add'?left+right:left-right;den=common;
      if(n<=0)return null;
      steps.push('Find a common denominator. The least common denominator of '+b+' and '+d+' is '+common+'.');
      steps.push('Rewrite '+a+'/'+b+' as '+left+'/'+common+' and '+c+'/'+d+' as '+right+'/'+common+'.');
      steps.push((kind==='add'?'Add':'Subtract')+' the numerators: '+left+' '+(kind==='add'?'+':'−')+' '+right+' = '+n+'. Keep the denominator '+common+'.');
      concept=kind==='add'?'Adding fractions with unlike denominators':'Subtracting fractions with unlike denominators';
      hints=['The denominators tell you the size of the parts. Make the part sizes match first.','Find a common denominator and rewrite both fractions as equivalent fractions.','Combine the numerators and keep the common denominator; then simplify if possible.'];
    } else if(kind==='multiply'){
      n=a*c;den=b*d;
      steps.push('Multiply the numerators: '+a+' × '+c+' = '+n+'.');
      steps.push('Multiply the denominators: '+b+' × '+d+' = '+den+'.');
      concept='Multiplying fractions';
      hints=['For fraction multiplication, multiply the top numbers together and the bottom numbers together.','Calculate the numerator product and denominator product separately.','Write the two products as a fraction, then reduce it to simplest form.'];
    } else {
      n=a*d;den=b*c;
      steps.push('Keep the first fraction and take the reciprocal of the second: '+c+'/'+d+' becomes '+d+'/'+c+'.');
      steps.push('Turn division into multiplication: '+a+'/'+b+' × '+d+'/'+c+'.');
      steps.push('Multiply across: numerator '+a+' × '+d+' = '+n+'; denominator '+b+' × '+c+' = '+den+'.');
      concept='Dividing fractions using the reciprocal';
      hints=['To divide by a fraction, multiply by its reciprocal.','Keep the first fraction; flip the numerator and denominator of the second fraction.','Multiply the resulting fractions and simplify.'];
    }
    var factor=gcd(n,den),reducedN=n/factor,reducedD=den/factor;
    if(factor>1)steps.push('Simplify by dividing numerator and denominator by '+factor+': '+reducedN+'/'+reducedD+'.');
    steps.push('The result is '+reducedN+'/'+reducedD+'.');
    return {version:1,concept:concept,hints:hints,solution:steps};
  }

  /* ---------- worked methods for the remaining skills ---------- */
  function num(x){var v=Math.round(x*1e6)/1e6;return v<0?'−'+Math.abs(v):String(v);}
  function par(x){return x<0?'('+num(x)+')':num(x);}
  function frac(n,d){var g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d;}return d===1?num(n):num(n)+'/'+d;}
  function lesson(q,concept,hints,steps){
    return {version:1,concept:concept,hints:hints,solution:steps.concat('The answer is '+q.answerText+'.')};
  }

  /* one operation at a time: brackets first, then × and ÷, then + and − */
  var SYMBOL={'+':'+','-':'−','*':'×','/':'÷'};
  function stepwise(expr){
    var raw=expr.match(/\d+(\.\d+)?|[()+\-*\/]/g);
    if(!raw||raw.join('')!==expr)return null;
    var t=[];
    for(var i=0;i<raw.length;i++){
      var x=raw[i],prev=t.length?t[t.length-1]:null;
      if(x==='-'&&(prev===null||prev==='('||typeof prev==='string'&&prev!==')')){t.push(-Number(raw[++i]));continue;}
      t.push(/\d/.test(x)?Number(x):x);
    }
    function show(){return t.map(function(v,i){
      if(typeof v==='number')return v<0&&i>0?par(v):num(v);
      return SYMBOL[v]?' '+SYMBOL[v]+' ':v;}).join('');}
    var steps=[],guard=0;
    function unwrap(){for(var i=0;i+2<t.length;i++)if(t[i]==='('&&t[i+2]===')'){t.splice(i,3,t[i+1]);i=-1;}}
    unwrap();
    while(t.length>1&&guard++<30){
      var close=t.indexOf(')'),open=close<0?-1:t.lastIndexOf('(',close),from=open+1,to=close<0?t.length:close,at=-1,j;
      for(j=from;j<to;j++)if(t[j]==='*'||t[j]==='/'){at=j;break;}
      if(at<0)for(j=from;j<to;j++)if(t[j]==='+'||t[j]==='-'){at=j;break;}
      if(at<0)return null;
      var a=t[at-1],op=t[at],b=t[at+1];
      var r=op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:a/b;
      r=Math.round(r*1e6)/1e6;
      t.splice(at-1,3,r);unwrap();
      steps.push(num(a)+' '+SYMBOL[op]+' '+par(b)+' = '+num(r)+(t.length>1?'. Now: '+show()+'.':'.'));
    }
    return t.length===1?steps:null;
  }

  function bigMultiply(q,a,b){
    var steps=[],hints=['Do not stack the numbers. Make one of them easier first.',
      'Split one number into a round part and a small part (or round it up and take the extra away).',
      'Multiply each part separately, then add or subtract.'],concept;
    var big=Math.max(a,b),small=Math.min(a,b);
    if(a>=88&&a<=112&&b>=88&&b<=112){
      var x=a-100,y=b-100,left=a+y;
      concept='Multiplying numbers near 100';
      hints=['Both numbers are close to 100, so work with how far each is from 100.',
        'Take one number and add the other number’s distance from 100.',
        'That gives the hundreds. Then add the two distances multiplied together.'];
      steps=['Distances from 100: '+a+' is '+num(x)+', '+b+' is '+num(y)+'.',
        'Cross-add: '+a+' + '+par(y)+' = '+left+'. That is the number of hundreds: '+(left*100)+'.',
        'Multiply the distances: '+par(x)+' × '+par(y)+' = '+num(x*y)+'.',
        left*100+' + '+par(x*y)+' = '+(a*b)+'.'];
    } else {
      var other=small,split=big;
      /* split the number that leaves the easier parts */
      var cost=function(n){var u=n%10;return n<10?99:Math.min(u,10-u);};
      if(small>=10&&cost(small)<=cost(big)){split=small;other=big;}
      var unit=split%10;
      if(split>=10&&unit>=8){
        var up=split+10-unit,extra=10-unit;
        concept='Round up, then take the extra away';
        steps=[split+' is '+up+' − '+extra+'.',other+' × '+up+' = '+(other*up)+'.',
          other+' × '+extra+' = '+(other*extra)+'.',(other*up)+' − '+(other*extra)+' = '+(a*b)+'.'];
      } else {
        var size=split>=100?100:10,head=split-split%size,tail=split%size;
        if(!tail){head=split/10;concept='Multiply, then put the zero back';
          steps=[other+' × '+head+' = '+(other*head)+'.',(other*head)+' × 10 = '+(a*b)+'.'];}
        else{concept='Split into two easy parts';
          steps=[split+' = '+head+' + '+tail+'.',other+' × '+head+' = '+(other*head)+'.',
            other+' × '+tail+' = '+(other*tail)+'.',(other*head)+' + '+(other*tail)+' = '+(a*b)+'.'];}
      }
    }
    return lesson(q,concept,hints,steps);
  }

  function percentages(q){
    var m=q.expr.match(/^(\d+(?:\.\d+)?)\/100\*(\d+(?:\.\d+)?)$/);
    if(m){
      var p=+m[1],n=+m[2],tens=Math.floor(p/10),ones=Math.round((p-tens*10)*100)/100,steps=[],parts=[];
      if(tens){steps.push('10% of '+n+': '+n+' ÷ 10 = '+num(n/10)+'.');
        if(tens>1)steps.push((tens*10)+'% is '+tens+' of those: '+num(n/10)+' × '+tens+' = '+num(n/10*tens)+'.');
        parts.push(num(n/10*tens));}
      if(ones){steps.push('1% of '+n+': '+n+' ÷ 100 = '+num(n/100)+'.');
        steps.push(ones+'% is: '+num(n/100)+' × '+ones+' = '+num(n/100*ones)+'.');parts.push(num(n/100*ones));}
      if(parts.length>1)steps.push('Add the pieces: '+parts.join(' + ')+' = '+num(p*n/100)+'.');
      return lesson(q,'Building a percentage from 10% and 1%',[
        'Percent means “out of 100”. Start from a piece that is easy to find.',
        '10% is the number divided by 10. 1% is the number divided by 100.',
        'Build the percentage you need out of those pieces and add them.'],steps);
    }
    m=q.expr.match(/^\((\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)\)\/(\d+(?:\.\d+)?)\*100$/);
    if(m){
      var to=+m[1],from=+m[2],diff=Math.round((to-from)*1e6)/1e6;
      return lesson(q,'Percentage change',[
        'Ask two things: how much did it move, and compared with what?',
        'The “compared with” number is always the starting value.',
        'Divide the move by the start, then multiply by 100. A fall is negative.'],[
        'Change: '+to+' − '+from+' = '+num(diff)+'.',
        'Compare with the start: '+num(diff)+' ÷ '+from+' = '+num(diff/from)+'.',
        'As a percentage: '+num(diff/from)+' × 100 = '+num(diff/from*100)+'.']);
    }
    m=q.expr.match(/^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)\*100$/);
    if(m){
      var part=+m[1],whole=+m[2],g=gcd(part,whole);
      return lesson(q,'What percentage one number is of another',[
        '“A is what % of B” means: write A over B.',
        'Simplify the fraction before doing anything else.',
        'Turn it into a percentage by multiplying by 100.'],[
        'Write it as a fraction: '+part+'/'+whole+(g>1?', which simplifies to '+(part/g)+'/'+(whole/g):'')+'.',
        'Multiply by 100: '+(part/g)+' × 100 = '+(part/g*100)+'.',
        'Divide: '+(part/g*100)+' ÷ '+(whole/g)+' = '+num(part/whole*100)+'.']);
    }
    return null;
  }

  function decimals(q){
    var m=q.expr.match(/^(\d+(?:\.\d+)?)([*\/+\-])(\d+(?:\.\d+)?)$/);
    if(!m)return null;
    var a=+m[1],b=+m[3],op=m[2];
    var places=function(x){var t=String(x).split('.')[1];return t?t.length:0;};
    var pa=places(a),pb=places(b),p=Math.max(pa,pb),f=Math.pow(10,p);
    if(op==='*'){
      var wa=Math.round(a*Math.pow(10,pa)),wb=Math.round(b*Math.pow(10,pb)),total=pa+pb;
      return lesson(q,'Multiply whole numbers, then place the point',[
        'Ignore the decimal points at first.','Multiply the whole numbers.',
        'Count the decimal places in the question and put that many back.'],[
        'Without points: '+wa+' × '+wb+' = '+(wa*wb)+'.',
        'The question has '+total+' decimal place(s), so divide by '+Math.pow(10,total)+': '+num(a*b)+'.']);
    }
    if(op==='/'){
      var g=Math.pow(10,pb),top=num(a*g),bottom=num(b*g);
      return lesson(q,'Make the divisor a whole number',[
        'Dividing by a decimal is awkward, so remove the point from the divisor.',
        'Multiply both numbers by the same 10, 100 and so on; the answer does not change.',
        'Then divide normally.'],[
        'Multiply both by '+g+': '+top+' ÷ '+bottom+'.',
        top+' ÷ '+bottom+' = '+num(a/b)+'.']);
    }
    var x=Math.round(a*f),y=Math.round(b*f),r=op==='+'?x+y:x-y;
    return lesson(q,'Work in whole tenths or hundredths',[
      'Line up the decimal points.','Count in the smallest unit (tenths or hundredths) so both are whole numbers.',
      'Add or subtract, then put the point back.'],[
      'Multiply both by '+f+': '+x+' and '+y+'.',
      x+' '+SYMBOL[op]+' '+y+' = '+num(r)+'.',
      'Divide by '+f+': '+num(r/f)+'.']);
  }

  function fractionExtras(q){
    var m=q.expr.match(/^(\d+)\/(\d+)\*(\d+)$/);
    if(m){
      var a=+m[1],b=+m[2],n=+m[3],one=n/b;
      return lesson(q,'A fraction of a number',[
        'The bottom number says how many equal pieces to cut.',
        'Find the size of one piece.','Then take as many pieces as the top number says.'],[
        'One piece: '+n+' ÷ '+b+' = '+num(one)+'.',
        a+' piece(s): '+num(one)+' × '+a+' = '+num(one*a)+'.']);
    }
    m=q.expr.match(/^(\d+)\/(\d+)$/);
    if(m){
      var top=+m[1],den=+m[2],scale=0;
      [10,100,1000,10000].some(function(t){if(t%den===0){scale=t;return true;}return false;});
      return lesson(q,'Fraction to decimal',[
        'A decimal is a fraction over 10, 100 or 1000.',
        'Scale the bottom number up to one of those.','Do the same to the top, then read off the decimal.'],
        scale?['Multiply top and bottom by '+(scale/den)+': '+(top*scale/den)+'/'+scale+'.',
          (top*scale/den)+' ÷ '+scale+' = '+num(top/den)+'.']
        :['Divide: '+top+' ÷ '+den+' ≈ '+num(top/den)+'.']);
    }
    return null;
  }

  function square(n,steps){
    var near=Math.round(n/10)*10,d=Math.abs(n-near);
    if(n<=12||d===0){steps.push(n+' × '+n+' = '+(n*n)+'.');return n*n;}
    var lo=n-d,hi=n+d;
    steps.push('Move '+d+' each way: '+lo+' × '+hi+' = '+(lo*hi)+'.');
    steps.push('Add the square of the move: '+(lo*hi)+' + '+(d*d)+' = '+(n*n)+'.');
    return n*n;
  }

  function powers(q){
    var v=q.verify||{},m=q.expr.match(/^(\d+)\^(\d+)(?:\*(\d+))?$/),steps=[];
    if(m){
      var base=+m[1],e=+m[2],k=m[3]?+m[3]:null,value;
      if(e===2){value=square(base,steps);}
      else if(base===2&&e>=8){
        value=Math.pow(2,e);
        steps.push('Use 2¹⁰ = 1024 as a landmark.');
        if(e>=10)steps.push('1024 × '+Math.pow(2,e-10)+' = '+value+'.');
        else steps.push('1024 ÷ '+Math.pow(2,10-e)+' = '+value+'.');
      } else {
        value=base;
        for(var i=2;i<=e;i++){steps.push('Power '+i+': '+value+' × '+base+' = '+(value*base)+'.');value*=base;}
      }
      if(k!==null)steps.push('Finally: '+value+' × '+k+' = '+(value*k)+'.');
      return lesson(q,e===2?'Squaring with the near-round trick':'Powers, one step at a time',[
        'A power is repeated multiplication.',
        e===2?'Move the number to a round one, and move the other copy the opposite way.':'Build up one power at a time (or start from 2¹⁰ = 1024).',
        'Do the extra multiplication last.'],steps);
    }
    if(v.kind==='root'&&v.k===2){
      var r=v.root,t=Math.floor(r/10),x=v.radicand;
      if(r>=10){
        steps.push((t*10)+'² = '+(t*t*100)+' and '+((t+1)*10)+'² = '+((t+1)*(t+1)*100)+', so the root is between them.');
        var last=x%10,ends=[0,1,2,3,4,5,6,7,8,9].filter(function(d){return d*d%10===last;});
        steps.push(x+' ends in '+last+', so the root ends in '+ends.join(' or ')+'.');
      }
      steps.push('Check: '+r+' × '+r+' = '+x+'.');
      return lesson(q,'Square roots by narrowing down',['Which tens does it lie between?',
        'The last digit of the number limits the last digit of the root.','Check your candidate by squaring it.'],steps);
    }
    if(v.kind==='root'&&v.k===3){
      var c=v.root,y=v.radicand;
      if(c>=10){
        var h=Math.floor(y/1000),tens=Math.floor(c/10);
        steps.push('Look at the thousands: '+h+'. The biggest cube not above it is '+tens+'³ = '+(tens*tens*tens)+', so the tens digit is '+tens+'.');
        steps.push(y+' ends in '+(y%10)+', and only a root ending in '+(c%10)+' gives that last digit.');
      }
      steps.push('Check: '+c+' × '+c+' = '+(c*c)+', then '+(c*c)+' × '+c+' = '+y+'.');
      return lesson(q,'Cube roots from the first and last digits',['The thousands part fixes the tens digit.',
        'The last digit fixes the units digit: every digit has its own cube ending.','Check by cubing.'],steps);
    }
    if(v.kind==='sqrt2dp'){
      var z=v.radicand,f=Math.floor(Math.sqrt(z)),g1=f+(z-f*f)/(2*f),g2=g1-(g1*g1-z)/(2*g1);
      return lesson(q,'Estimating a square root',['Find the nearest whole square below.',
        'Add the leftover divided by twice that root.','If you need more accuracy, correct the guess once more.'],[
        f+'² = '+(f*f)+', leftover '+z+' − '+(f*f)+' = '+(z-f*f)+'.',
        'First guess: '+f+' + '+(z-f*f)+' ÷ '+(2*f)+' ≈ '+g1.toFixed(3)+'.',
        'Correct it: '+g1.toFixed(3)+' squared is about '+(g1*g1).toFixed(2)+', which gives '+g2.toFixed(3)+'.']);
    }
    return null;
  }

  function modular(q){
    var v=q.verify||{};
    if(v.kind!=='mod')return null;
    var m=v.m,steps=[],down=function(x){var r=((x%m)+m)%m;steps.push(x+' = '+Math.floor(x/m)+' × '+m+' + '+r+'.');return r;};
    if(v.op==='rem')down(v.a);
    else if(v.op==='mul'){var a=down(v.a),b=down(v.b);steps.push('Multiply the remainders: '+a+' × '+b+' = '+(a*b)+'.');down(a*b);}
    else if(v.op==='pow'){
      var r=1,base=v.a%m;
      if(base!==v.a)steps.push(v.a+' leaves remainder '+base+', so use '+base+'.');
      for(var i=1;i<=v.e;i++){var p=r*base;r=p%m;steps.push('Power '+i+': the product is '+p+', remainder '+r+'.');}
    } else return null;
    return lesson(q,'Remainders: keep the numbers small',['“mod m” means the remainder after dividing by m.',
      'Replace big numbers by their remainders before multiplying.','Reduce again after every multiplication.'],steps);
  }

  function logarithm(q){
    var v=q.verify||{};
    if(v.kind!=='log')return null;
    var steps=[],arg=v.argD===1?String(v.argN):v.argN+'/'+v.argD;
    if(/\+/.test(q.text))steps.push('Adding logs multiplies the numbers inside, giving '+arg+'.');
    else if(/−/.test(q.text))steps.push('Subtracting logs divides the numbers inside, giving '+arg+'.');
    steps.push('Ask: '+v.base+' to what power gives '+arg+'?');
    var power=v.q===1?String(v.p):v.p+'/'+v.q;
    if(v.q>1){var c=Math.round(Math.pow(v.base,1/v.q));
      steps.push('Both are powers of '+c+': '+v.base+' is '+c+' to the '+v.q+', and '+arg+' is '+c+' to the '+v.p+'.');}
    else if(v.p<0)steps.push('A number below 1 needs a negative power: '+v.base+' to the '+(-v.p)+' is '+v.argD+'.');
    steps.push(v.base+' to the power '+power+' equals '+arg+'.');
    return lesson(q,'A logarithm is the missing power',['log means “what power?”.',
      'Combine a sum or difference of logs into one number first.','Write both numbers as powers of the same small number if needed.'],steps);
  }

  function estimation(q){
    var m=q.expr.match(/^(\d+(?:\.\d+)?)([*\/])(\d+(?:\.\d+)?)$/);
    if(!m||!q.tol)return null;
    var a=+m[1],b=+m[3],op=m[2],limit=Math.abs(q.tol.center)*q.tol.rel;
    var unit=function(x,s){return Math.pow(10,Math.floor(Math.log10(Math.abs(x)))-s+1);};
    var round=function(x,s){var u=unit(x,s);return Math.round(Math.round(x/u)*u*1e6)/1e6;};
    var tries=[[1,1],[2,1],[1,2],[2,2],[3,2],[3,3]],pick=null,i;
    for(i=0;i<tries.length&&!pick;i++){
      var rb=round(b,tries[i][1]),ra=round(a,tries[i][0]);
      /* for division, move the top number to an easy multiple of the bottom one */
      if(op==='/')ra=Math.round(round(a/rb,tries[i][0]+1)*rb*1e6)/1e6;
      var est=op==='*'?ra*rb:ra/rb;
      if(Math.abs(est-q.tol.center)<=limit)pick=[ra,rb,Math.round(est*1e6)/1e6];
    }
    var steps=pick?['Round to friendly numbers: '+a+' → '+pick[0]+', '+b+' → '+pick[1]+'.',
      pick[0]+' '+SYMBOL[op]+' '+pick[1]+' = '+num(pick[2])+'.']:['Here rounding is too rough, so work it out in parts.'];
    steps.push('Anything within '+num(q.tol.rel*100)+'% counts. The exact value is about '+q.answerText+'.');
    return lesson(q,'Estimate with friendly numbers',['You do not need the exact value.',
      'Round each number to something easy, ideally one up and one down.',
      'For division, change the top number to an easy multiple of the bottom one.'],steps);
  }

  function ratio(q){
    var m=q.expr.match(/^(\d+)\/(\d+)\*(\d+)$/);
    if(!m)return null;
    var c=+m[1],a=+m[2],b=+m[3];
    return lesson(q,'Ratios: find the scale factor',['Both sides of a ratio grow by the same factor.',
      'Divide the pair of numbers you know to find that factor.','Apply it to the remaining number.'],[
      'Scale factor: '+c+' ÷ '+a+' = '+num(c/a)+'.',
      'Apply it: '+b+' × '+num(c/a)+' = '+num(b*c/a)+'.']);
  }

  function mean(q){
    var m=q.expr.match(/^\(([\d+]+)\)\/(\d+)$/);
    if(!m)return null;
    var list=m[1].split('+').map(Number),n=list.length,guess=Math.round(list[0]/10)*10;
    var gaps=list.map(function(x){return x-guess;}),sum=gaps.reduce(function(a,b){return a+b;},0);
    return lesson(q,'Averaging from a guess',['Pick a round number near the values.',
      'Add up only how far each value is above or below it.','Share that total equally and add it to your guess.'],[
      'Guess '+guess+'. Gaps: '+gaps.map(num).join(', ')+'.',
      'Total of the gaps: '+num(sum)+'.',
      'Share it: '+num(sum)+' ÷ '+n+' = '+num(sum/n)+'.',
      'Add back: '+guess+' + '+par(sum/n)+' = '+num(guess+sum/n)+'.']);
  }

  function choose(n,k){var r=1;for(var i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r);}

  function dieTest(text,x,y){
    return text.split(' or ').some(function(part){return part.split(' and ').every(function(atom){
      var m=atom.match(/^(.+?)(==|>=|<=|>|<)(\w+)$/);
      if(!m)return false;
      var values={'d1':x,'d2':y,'d1+d2':x+y,'abs(d1-d2)':Math.abs(x-y),'max(d1,d2)':Math.max(x,y),
        'min(d1,d2)':Math.min(x,y),'d1%2':x%2,'d2%2':y%2,'(d1*d2)%2':(x*y)%2};
      var left=values[m[1]],right=m[3]==='d2'?y:Number(m[3]);
      if(left===undefined||isNaN(right))return false;
      return m[2]==='=='?left===right:m[2]==='>='?left>=right:m[2]==='<='?left<=right:m[2]==='>'?left>right:left<right;
    });});
  }

  function probability(q){
    var v=q.verify||{},steps=[],hints=['Count, do not guess: probability is wanted outcomes over all equally likely outcomes.',
      'Work out the total first.','Then count the outcomes you want and simplify the fraction.'];
    if(v.kind==='coin'){
      var total=Math.pow(2,v.n),ways=[],sum=0;
      for(var k=v.k;k<=(v.atLeast?v.n:v.k);k++){var w=choose(v.n,k);ways.push(w);sum+=w;
        steps.push('Ways to get exactly '+k+' heads: '+v.n+' choose '+k+' = '+w+'.');}
      steps.unshift(v.n+' flips give '+total+' equally likely sequences.');
      if(ways.length>1)steps.push('Add them: '+ways.join(' + ')+' = '+sum+'.');
      steps.push('Probability: '+sum+'/'+total+' = '+frac(sum,total)+'.');
      return lesson(q,'Coin flips: count the sequences',hints,steps);
    }
    if(v.kind==='bag'){
      var r=v.red,b=v.blue,t=r+b,all=t*(t-1),got;
      if(v.mode==='red'){got=r*(r-1);steps.push('First red: '+r+'/'+t+'. Second red: '+(r-1)+'/'+(t-1)+'.');}
      else if(v.mode==='blue'){got=b*(b-1);steps.push('First blue: '+b+'/'+t+'. Second blue: '+(b-1)+'/'+(t-1)+'.');}
      else{got=2*r*b;steps.push('Red then blue: '+r+'/'+t+' × '+b+'/'+(t-1)+'. Blue then red is equally likely, so double it.');}
      steps.push('Probability: '+got+'/'+all+' = '+frac(got,all)+'.');
      return lesson(q,'Drawing without replacing',['After the first draw there is one item fewer.',
        'Multiply the chance of the first draw by the chance of the second.','“One of each” can happen in two orders.'],steps);
    }
    if(v.kind==='dice'){
      var space=[],x,y;
      for(x=1;x<=6;x++)for(y=1;y<=6;y++)if(!v.cond||dieTest(v.cond,x,y))space.push([x,y]);
      var good=space.filter(function(p){return dieTest(v.event,p[0],p[1]);});
      var list=function(a){return a.map(function(p){return '('+p[0]+','+p[1]+')';}).join(' ');};
      steps.push(v.cond?'“Given” shrinks the world: only '+space.length+' of the 36 rolls satisfy the condition'+(space.length<=15?': '+list(space):'')+'.':'Two dice give 36 equally likely rolls.');
      steps.push(good.length+' of those '+space.length+' are wanted'+(good.length<=15?': '+list(good):'')+'.');
      steps.push('Probability: '+good.length+'/'+space.length+' = '+frac(good.length,space.length)+'.');
      return lesson(q,v.cond?'Conditional probability: shrink the sample space':'Two dice: count the 36 rolls',hints,steps);
    }
    return null;
  }

  function expectedValue(q){
    var v=q.verify||{},m,expr=q.expr||'';
    var hints=['Expected value is the long-run average.','Multiply each result by how likely it is.','Add those pieces up (losses count as negative).'];
    if(v.kind==='ev2d6'){
      var fn={'d1+d2':function(a,b){return a+b;},'d1*d2':function(a,b){return a*b;},
        'max(d1,d2)':function(a,b){return Math.max(a,b);},'min(d1,d2)':function(a,b){return Math.min(a,b);},
        'abs(d1-d2)':function(a,b){return Math.abs(a-b);},'(d1==6)+(d2==6)':function(a,b){return (a===6)+(b===6);}}[v.value];
      if(!fn)return null;
      var count={},x,y,sum=0;
      for(x=1;x<=6;x++)for(y=1;y<=6;y++){var z=fn(x,y);count[z]=(count[z]||0)+1;sum+=z;}
      return lesson(q,'Expected value over two dice',hints,[
        'Count how often each result appears in the 36 rolls: '+Object.keys(count).map(function(k){return k+' appears '+count[k]+'×';}).join(', ')+'.',
        'Add result × count over all of them: the total is '+sum+'.',
        'Average: '+sum+'/36 = '+frac(sum,36)+'.']);
    }
    m=expr.match(/^\((-?\d+(?:[+\-]\d+)*)\)\/6$/);
    if(m){
      var values=m[1].match(/-?\d+/g).map(Number),total=values.reduce(function(a,b){return a+b;},0);
      return lesson(q,'Expected value of one die game',hints,[
        'Write the payout for faces 1 to 6: '+values.map(num).join(', ')+'.',
        'Add them: the total is '+num(total)+'.',
        'Each face has chance 1/6, so the average is '+num(total)+'/6 = '+frac(total,6)+'.']);
    }
    m=expr.match(/^(\d+)\*(\d+)\/(\d+)-(\d+)\*\((\d+)-(\d+)\)\/(\d+)$/);
    if(m){
      var win=+m[1],n=+m[2],d=+m[3],lose=+m[4],miss=d-n;
      return lesson(q,'Expected value of a win or lose bet',hints,[
        'You win '+win+' in '+n+' of '+d+' cases and lose '+lose+' in '+miss+' of '+d+'.',
        'Winning side: '+win+' × '+n+' = '+(win*n)+'.',
        'Losing side: '+lose+' × '+miss+' = '+(lose*miss)+'.',
        'Net per game: ('+(win*n)+' − '+(lose*miss)+')/'+d+' = '+frac(win*n-lose*miss,d)+'.']);
    }
    return null;
  }

  function combinatorics(q){
    var v=q.verify||{};
    if(v.kind!=='comb')return null;
    var n=v.n,k=v.k,i,top=[],down=[],p=1,f=1;
    for(i=0;i<k;i++){top.push(n-i);p*=n-i;down.push(k-i);f*=k-i;}
    var steps=['Fill the places one at a time: '+top.join(' × ')+' = '+p+'.'];
    if(!v.perm){steps.push('Order does not matter, and each group was counted '+down.join(' × ')+' = '+f+' times.');
      steps.push('So divide: '+p+' ÷ '+f+' = '+(p/f)+'.');}
    return lesson(q,v.perm?'Arrangements: order matters':'Choosing: order does not matter',[
      'First decide whether order matters.','Multiply the number of options for each place.',
      'If order does not matter, divide by the number of ways to reorder the chosen items.'],steps);
  }

  function remainderDivision(q){
    var m=q.expr.match(/^(\d+)%(\d+)$/);
    if(!m)return null;
    var a=+m[1],b=+m[2],k=Math.floor(a/b);
    return lesson(q,'Division with a remainder',['Find the biggest multiple of the divisor that fits.',
      'Subtract it from the number.','What is left over is the remainder.'],[
      'Biggest multiple: '+b+' × '+k+' = '+(b*k)+'.','Left over: '+a+' − '+(b*k)+' = '+(a-b*k)+'.']);
  }

  function signed(q,concept,hints){
    var steps=stepwise(q.expr);
    return steps?lesson(q,concept,hints,steps):null;
  }

  function extra(q){
    var expr=typeof q.expr==='string'?q.expr:'';
    switch(q.skill){
      case 'Multiplication':{
        var m=expr.match(/^(\d+)\*(\d+)$/);
        return m&&Math.min(+m[1],+m[2])>=2&&Math.max(+m[1],+m[2])>12?bigMultiply(q,+m[1],+m[2]):null;
      }
      case 'Division':return remainderDivision(q);
      case 'Negatives':return signed(q,'Signs first, then the arithmetic',[
        'Sort out multiplication before addition and subtraction.',
        'Two signs together: − − becomes +, and + − becomes −.',
        'When multiplying, same signs give a plus and different signs give a minus.']);
      case 'Mixed operations':return signed(q,'Order of operations',[
        'Brackets come first.','Then × and ÷, from left to right.','Then + and −, from left to right.']);
      case 'Percentages':return percentages(q);
      case 'Decimals':return decimals(q);
      case 'Fractions':return fractionExtras(q);
      case 'Squares & roots':case 'Powers':return powers(q);
      case 'Modular arithmetic':return modular(q);
      case 'Logarithms':return logarithm(q);
      case 'Estimation':return estimation(q);
      case 'Ratios':return ratio(q);
      case 'Averages':return mean(q);
      case 'Probability':return probability(q);
      case 'Expected value':return expectedValue(q);
      case 'Combinatorics':return combinatorics(q);
      default:return null;
    }
  }

  function classic(q){
    if(q.skill==='Addition')return addition(q);
    if(q.skill==='Subtraction')return subtraction(q);
    if(q.skill==='Multiplication')return multiplication(q);
    if(q.skill==='Division')return division(q);
    if(q.skill==='Fractions')return fraction(q);
    return null;
  }

  function build(q){
    if(!q)return null;
    return classic(q)||(q.answerText!==undefined?extra(q):null);
  }
  return {VERSION:1,build:build};
});