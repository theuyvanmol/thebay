/* Two-way bridge: bookings made on THE BAY website booking page (localStorage THE_BAY_OFFLINE_BOOKING_V3)
   appear in the portal's Website bookings view (pp.store.v3); swim lessons join the class register;
   cancelling in the portal frees the place on the website. Preview only: same browser. */
(function(){
const BK='THE_BAY_OFFLINE_BOOKING_V3',WK='pp.store.v3';
const ld=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
function bridge(){
  const d=ld(BK);if(!d)return;let w=ld(WK);if(!w||w.v!==3)w={v:3,bookings:[],waits:[],enquiries:[]};
  let cw=false,cd=false;
  d.bookings.forEach(b=>{
    const st=b.status==='cancelled'?'cancelled':'confirmed';let x=w.bookings.find(y=>y.bayId===b.id);
    if(!x){
      const dt=new Date(b.starts_at),date=dt.toLocaleDateString('en-CA',{timeZone:'Europe/London'}),time=dt.toLocaleTimeString('en-GB',{timeZone:'Europe/London',hour:'2-digit',minute:'2-digit'});
      const lesson=b.kind==='swim';
      w.bookings.unshift({id:'bay-'+b.id,bayId:b.id,ref:b.reference,kind:lesson?'lesson':b.kind,sessionId:lesson?b.session_id:undefined,
        title:b.title+(b.kind==='play'?' ('+b.quantity+' place'+(b.quantity>1?'s':'')+')':''),venue:'Whitley Bay',date,time,status:st,
        swimmers:lesson?Array.from({length:b.quantity},(_,i)=>({name:b.customer_name+' (child '+(i+1)+')',age:48})):[{name:b.customer_name+' · '+b.quantity+' place'+(b.quantity>1?'s':''),age:0}],
        parent:{name:b.customer_name,email:b.email,phone:b.phone},flags:[],total:b.total_pence});cw=true;
    }else if(x.status!==st&&st==='cancelled'){x.status='cancelled';cw=true}
  });
  w.bookings.forEach(x=>{if(x.bayId&&x.status==='cancelled'){const b=d.bookings.find(y=>y.id===x.bayId);if(b&&b.status!=='cancelled'){b.status='cancelled';cd=true}}});
  if(cw)localStorage.setItem(WK,JSON.stringify(w));if(cd)localStorage.setItem(BK,JSON.stringify(d));
  return cw||cd}
window.BAYBRIDGE=bridge;bridge();
setInterval(()=>{if(bridge()&&window.syncWebNow)window.syncWebNow()},1500);
window.addEventListener('focus',bridge);
})();
