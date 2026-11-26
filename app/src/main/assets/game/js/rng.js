export function rng(seed){let s=(seed>>>0)||1;return()=>{s+=0x6D2B79F5;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
export const clamp=(n,min=0,max=100)=>Math.max(min,Math.min(max,n));
export const pick=(r,a)=>a[Math.floor(r()*a.length)];
export const id=()=>`${Date.now().toString(36)}${Math.floor(Math.random()*0xffffff).toString(36)}`;
