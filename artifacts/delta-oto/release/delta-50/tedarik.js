export function bearing(){
  const race=[52,56,71,75,125,129,145,149,171].map(r=>'<circle r="'+r+'"/>').join("");
  const balls=Array.from({length:12},(_,i)=>
    '<g transform="rotate('+30*i+')"><circle cy="-100" r="24"/><path d="M-16 -100a16 16 0 0 1 16 -16"/><path d="M-7 -100H7M0-107v14" stroke-width=".65"/></g>').join("");
  return '<svg class="spart-drawing" aria-hidden="true" viewBox="-218 -218 436 436" fill="none" stroke="currentColor" stroke-width="1.3">'+
    '<g stroke-dasharray="17 6 3 6" stroke-width=".85"><circle r="100"/><circle r="188"/><path d="M-218 0H218M0-218V218M-160-160 160 160M-160 160 160-160"/></g>'+
    '<g transform="rotate(18)">'+race+balls+'</g></svg>';
}
