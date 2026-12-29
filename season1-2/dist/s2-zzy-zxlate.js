

(()=>{if(window.TUS_STORY!==2||typeof seEndingCheck!=='function')return;
const late=()=>{const s=ST(),sv=s.s;if(s.ending||s.endingAt||sv.S2_X_EXPOSE_AT||!(sv.S2_X_WANT||sv.S2_X_CAN))return;
 if(!s.nodes['S2-SY-06']?.answeredAt)return;
 delete sv.S2_X_WANT;delete sv.S2_X_CAN;sv.S2_X_LATE=Date.now();save();};
const ec=seEndingCheck;seEndingCheck=function(){try{late();}catch(e){}return ec.apply(this,arguments);};
})();
