import { FIGURE_EXTENSIONS } from "./figures-extension.mjs";
import { LIMITS_FIGURES } from "./figures-limits.mjs";
/** Standard textbook graphs, drawn as inline SVG. */
const { sin, abs, floor } = Math;
function plot(cap, [a,b,c,d], curves, { dots = [], holes = [] } = {}) {
  const X = x => ((x-a)/(b-a)*320).toFixed(1);
  const Y = y => ((d-y)/(d-c)*200).toFixed(1);
  let svg = '<path d="M0 '+Y(0)+'H320M'+X(0)+' 0V200" stroke="currentColor" opacity=".4"/>';
  curves.forEach(([fn,color="#4c8dff"]) => {
    let path="", pen=false, last;
    for(let i=0;i<=800;i++){
      const x=a+(b-a)*i/800, y=fn(x);
      if(!Number.isFinite(y)||y<c-1||y>d+1||abs(y-last)>(d-c)/3) pen=false;
      if(Number.isFinite(y)&&y>=c-1&&y<=d+1){path+=(pen?"L":"M")+X(x)+" "+Y(y);pen=true;}
      last=y;
    }
    svg += '<path d="'+path+'" fill="none" stroke="'+color+'" stroke-width="2"/>';
  });
  for(const [points,fill] of [[dots,"currentColor"],[holes,"#fff"]]){
    for(const [x,y] of points) svg += '<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="4" fill="'+fill+'" stroke="currentColor"/>';
  }
  return '<figure><svg viewBox="0 0 320 200" role="img" aria-label="'+cap+'">'+svg+'</svg><figcaption>'+cap+'</figcaption></figure>';
}
const O="#e8833a", G="#3aa76d";
export const FIGURES = {
limits: [
  plot("(x² − 1)/(x − 1): a hole at (1, 2), yet the limit is 2.",[-2,3,-1,4],[[x=>x+1]],{holes:[[1,2]]}),
  plot("|x|/x: left side −1, right side 1, so no limit at 0.",[-3,3,-2,2],[[x=>x<0?-1:NaN],[x=>x>0?1:NaN]],{holes:[[0,1],[0,-1]]}),
  plot("sin x / x heads to 1 as x → 0.",[-12,12,-.4,1.3],[[x=>sin(x)/x]],{holes:[[0,1]]}),
  plot("Squeeze: x² sin(1/x) trapped between x² and −x².",[-.4,.4,-.16,.16],[[x=>x*x*sin(1/x)],[x=>x*x,O],[x=>-x*x,O]]),
  plot("sin(1/x) oscillates endlessly near 0: no limit.",[-.5,.5,-1.3,1.3],[[x=>sin(1/x)]]),
  plot("1/x² grows without bound near 0.",[-3,3,-1,8],[[x=>1/(x*x)]])
],
continuity: [
  plot("Removable discontinuity: the value sits away from the hole.",[-2,3,-1,4],[[x=>x+1]],{holes:[[1,2]],dots:[[1,3.3]]}),
  plot("Jump: the floor function.",[-2,4,-3,4],[-2,-1,0,1,2,3].map(n=>[x=>floor(x)===n?n:NaN]),{dots:[-1,0,1,2,3].map(n=>[n,n]),holes:[-1,0,1,2,3].map(n=>[n,n-1])}),
  plot("Infinite discontinuity: 1/x.",[-4,4,-6,6],[[x=>1/x]]),
  plot("Intermediate value theorem: x³ + x − 1 must cross zero between 0 and 1.",[-.3,1.3,-1.5,2],[[x=>x**3+x-1]],{dots:[[0,-1],[1,1],[.682,0]]})
],
derivatives: [
  plot("Secants approach the tangent to x² at x = 1.",[-1,3,-2,7],[[x=>x*x,"currentColor"],[x=>4*x-3,O],[x=>3*x-2,G],[x=>2*x-1]],{dots:[[1,1]]}),
  plot("|x|: continuous at 0, but the corner has no tangent.",[-3,3,-1,3],[[abs]]),
  plot("Cube root of x: vertical tangent at 0.",[-2,2,-1.5,1.5],[[Math.cbrt]])
],
applications: [
  plot("x³ − 3x: maximum at x = −1, minimum at x = 1.",[-2.5,2.5,-4,4],[[x=>x**3-3*x]],{dots:[[-1,2],[1,-2]]}),
  plot("x³: f′(0) = 0 but neither maximum nor minimum.",[-2,2,-4,4],[[x=>x**3]],{dots:[[0,0]]}),
  plot("Mean value theorem on x²: tangent at 2 is parallel to the chord from 0 to 4.",[-.5,4.5,-5,18],[[x=>x*x],[x=>4*x,O],[x=>4*x-4,G]],{dots:[[0,0],[4,16],[2,4]]}),
  plot("Rectangle area x(10 − x) peaks at x = 5.",[-1,11,-3,30],[[x=>x*(10-x)]],{dots:[[5,25]]})
]};

Object.assign(FIGURES, FIGURE_EXTENSIONS);

// Annotated figures (labels, text alternative and a "what to notice" explanation) replace the bare plots.
FIGURES.limits = LIMITS_FIGURES;
