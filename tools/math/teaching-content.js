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
    var match=q.expr.match(/^(\\d+)\\+(\\d+)$/);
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
      steps.push('Column '+(offset+1)+': '+x+' + '+y+(carry?' + carried 1':'')+' = '+sum+'; write '+digit+(nextCarry?' and carry 1':'')+'.');
      carry=nextCarry;
    }
    if(carry)steps.push('Write the final carried 1 in the next column.');
    steps.push('The total is '+(a+b)+'.');
    return {
      version:1,
      concept:'Place-value addition with carrying',
      hints:[
        'Line up the numbers by place value, with the ones digits on the right.',
        'Start in the ones column and add the digits in that column.',
        'If a column totals 10 or more, write its ones digit and carry the remaining 1 to the next column.'
      ],
      solution:steps
    };
  }

  function subtraction(q){
    if(!q||q.skill!=='Subtraction'||typeof q.expr!=='string')return null;
    var match=q.expr.match(/^(\\d+)-(\\d+)$/);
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
    return {
      version:1,
      concept:'Place-value subtraction with borrowing',
      hints:[
        'Line up the numbers by place value, with the ones digits on the right.',
        'Work from the ones column towards the left, subtracting the lower digit from the upper digit.',
        'If the upper digit is smaller, regroup: borrow 1 from the next non-zero place; intervening zero places become 9.'
      ],
      solution:steps
    };
  }

  function build(q){
    if(!q)return null;
    if(q.skill==='Addition')return addition(q);
    if(q.skill==='Subtraction')return subtraction(q);
    return null;
  }
  return {VERSION:1,build:build};
});
