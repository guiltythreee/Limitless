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

  function build(q){
    if(!q)return null;
    if(q.skill==='Addition')return addition(q);
    return null;
  }
  return {VERSION:1,build:build};
});
