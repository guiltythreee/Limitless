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
    var add=q.expr.match(/^(\\d+)\\/(\\d+)([+-])(\\d+)\\/(\\d+)$/);
    var mul=q.expr.match(/^(\\d+)\\/(\\d+)\\*(\\d+)\\/(\\d+)$/);
    var div=q.expr.match(/^(\\d+)\\/(\\d+)\\/(?:\\()(\\d+)\\/(\\d+)(?:\\))$/);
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

  function build(q){
    if(!q)return null;
    if(q.skill==='Addition')return addition(q);
    if(q.skill==='Subtraction')return subtraction(q);
    if(q.skill==='Multiplication')return multiplication(q);
    if(q.skill==='Division')return division(q);\n    if(q.skill==='Fractions')return fraction(q);
    return null;
  }
  return {VERSION:1,build:build};
});