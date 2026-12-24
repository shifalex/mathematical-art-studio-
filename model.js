export const N=12;
export const empty=()=>Array(N*N).fill(0);
export const area=a=>a.filter(v=>v>=1&&v<=3).length;
export function rectangle(w,h){const a=empty();for(let y=0;y<h;y++)for(let x=0;x<w;x++)a[y*N+x]=1;return a;}
export function regions(a){const seen=new Set(),out=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,c=a[i];if(!c||seen.has(i))continue;let w=1,h=1;while(x+w<N&&a[i+w]===c&&!seen.has(i+w))w++;while(y+h<N&&Array.from({length:w},(_,j)=>(y+h)*N+x+j).every(k=>a[k]===c&&!seen.has(k)))h++;for(let dy=0;dy<h;dy++)for(let dx=0;dx<w;dx++)seen.add((y+dy)*N+x+dx);out.push({x,y,w,h,c});}return out;}
export function expression(a){return regions(a).filter(r=>r.c!==4).map(r=>r.h+' × '+r.w).join(' + ')||'0';}
export function completion(a){const occupied=a.map((v,i)=>v?i:-1).filter(i=>i>=0);if(!occupied.length||!a.includes(4))return '';const xs=occupied.map(i=>i%N),ys=occupied.map(i=>Math.floor(i/N));const w=Math.max(...xs)-Math.min(...xs)+1,h=Math.max(...ys)-Math.min(...ys)+1;if(w*h!==occupied.length)return '';return h+' × '+w+' − '+a.filter(v=>v===4).length+' = '+area(a);}
