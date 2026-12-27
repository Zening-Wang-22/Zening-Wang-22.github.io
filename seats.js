// The two chairs by the lake. Sitting down starts the introduction in hello.js.
document.querySelector('#lake').insertAdjacentHTML('beforeend', `
    <svg id="seats" viewBox="0 0 836 470.5" preserveAspectRatio="xMidYMid slice">
      <defs><filter id="seatHalo" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter><filter id="seatCore" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="15"/></filter></defs>
      <g role="button" tabindex="0" aria-label="Take the lavender chair to meet Zening">
        <path class="reach" d="M341 212 Q339 203 355 203 L378 201 C407 199 409 259 430 270 C446 275 478 272 477 284 Q476 296 426 302 L368 296 Q350 293 349 270Z"/>
        <g class="glow"><path d="M341 212 Q339 203 355 203 L378 201 C407 199 409 259 430 270 C446 275 478 272 477 284 Q476 296 426 302 L368 296 Q350 293 349 270Z" fill="#ffcdb4" opacity=".5" filter="url(#seatHalo)"/><ellipse cx="384" cy="238" rx="30" ry="30" fill="#fff2d2" opacity=".38" filter="url(#seatCore)"/></g>
      </g>
      <g role="button" tabindex="0" aria-label="Take the pink chair to meet Zening">
        <path class="reach" d="M572 316 C574 293 631 308 648 295 C662 284 669 219 701 219 Q751 216 745 233 L729 307 Q726 331 700 334 L624 341 Q600 344 576 326Z"/>
        <g class="glow"><path d="M572 316 C574 293 631 308 648 295 C662 284 669 219 701 219 Q751 216 745 233 L729 307 Q726 331 700 334 L624 341 Q600 344 576 326Z" fill="#ffcdb4" opacity=".5" filter="url(#seatHalo)"/><ellipse cx="690" cy="268" rx="42" ry="38" fill="#fff2d2" opacity=".38" filter="url(#seatCore)"/></g>
      </g>
    </svg><div id="seatWords" aria-hidden="true"><span class="whisper">Have a seat.</span><span class="whisper">Have a seat.</span></div>`);
document.querySelectorAll('#seats [role=button]').forEach((seat,i)=>{const tip=document.querySelectorAll('#seatWords .whisper')[i],hush=()=>tip.classList.remove('visible');
 seat.onpointerenter=()=>tip.classList.add('visible');seat.onfocus=()=>{if(seat.matches(':focus-visible'))tip.classList.add('visible')};seat.onpointerleave=seat.onblur=seat.onpointercancel=hush});
