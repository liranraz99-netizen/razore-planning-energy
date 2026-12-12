(function(){
  // תפריט נייד
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('mainnav');
  if(btn&&nav){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');});}
  // תתי־תפריטים: נפתחים בלחיצה, נסגרים ב-Escape או בלחיצה בחוץ
  var subs=document.querySelectorAll('.has-sub');
  function closeAll(except){subs.forEach(function(li){if(li!==except){li.classList.remove('open');var b=li.querySelector('button');if(b){b.setAttribute('aria-expanded','false');}}});}
  subs.forEach(function(li){var b=li.querySelector('button');if(!b){return;}
    b.addEventListener('click',function(e){e.stopPropagation();var o=!li.classList.contains('open');closeAll(li);li.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');});});
  document.addEventListener('click',function(e){if(!e.target.closest('.has-sub')){closeAll(null);}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var open=document.querySelector('.has-sub.open');closeAll(null);if(open){var b=open.querySelector('button');if(b){b.focus();}}
    if(nav&&nav.classList.contains('open')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus();}}});
  // שליחת טפסים דרך FormSubmit. הודעת הצלחה מוצגת רק אחרי אישור מהשרת.
  var FS_URL='https://formsubmit.co/ajax/475b3f586f0f0b23b7e3ad938a823eb4';
  document.querySelectorAll('form[data-lead]').forEach(function(f){
    var err=f.querySelector('.form-err'),ok=f.parentNode.querySelector('.form-ok');
    f.addEventListener('submit',function(e){e.preventDefault();
      if(!f.checkValidity()){f.reportValidity();return;}
      var hp=f.querySelector('[name="_honey"]');if(hp&&hp.value){return;}
      var data={};new FormData(f).forEach(function(v,k){if(k!=='_honey'&&v!==''&&typeof v==='string'){data[k]=v;}});
      data._subject=f.getAttribute('data-subject')||'פנייה חדשה – סקר אנרגיה';
      data._cc='info@razore.co.il';data._template='table';data._captcha='false';data['עמוד']=location.href;
      var b=f.querySelector('button[type="submit"]');if(b){b.disabled=true;b.setAttribute('aria-busy','true');}
      if(err){err.hidden=true;}
      fetch(FS_URL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
        .then(function(r){if(!r.ok){throw new Error('HTTP '+r.status);}return r.json().catch(function(){return {};});})
        .then(function(j){if(j&&(j.success===false||j.success==='false')){throw new Error('rejected');}
          if(b){b.removeAttribute('aria-busy');}
          f.querySelectorAll('input,select,textarea,button').forEach(function(x){x.disabled=true;});
          if(ok){ok.classList.add('show');ok.focus();}})
        .catch(function(){if(b){b.disabled=false;b.removeAttribute('aria-busy');}if(err){err.hidden=false;err.focus();}});
    });
  });

  // מילוי שדה ההקשר מפרמטר ctx בכתובת
  try{var q=new URLSearchParams(location.search).get('ctx');if(q){document.querySelectorAll('[data-ctx]').forEach(function(i){i.value=q.slice(0,160);});}}catch(e){}
  var printBtns=document.querySelectorAll('[data-print]');printBtns.forEach(function(b){b.addEventListener('click',function(){window.print();});});
  // ===== סרטון יוטיוב: נטען רק אחרי לחיצה =====
  document.querySelectorAll('.yt-facade').forEach(function(w){var b=w.querySelector('.yt-play');if(!b){return;}
    b.addEventListener('click',function(){var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+w.getAttribute('data-yt')+'?autoplay=1&rel=0';
      f.title=w.getAttribute('data-title')||'סרטון';f.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
      f.setAttribute('allowfullscreen','');f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');f.width=1280;f.height=720;
      w.innerHTML='';w.appendChild(f);w.classList.add('on');f.focus();});});
  // ===== שאלון: האם נדרש סקר אנרגיה =====
  var quiz=document.getElementById('quiz');
  if(quiz){var out=document.getElementById('quiz-out');
    var CITY={'tel-aviv':'בתל אביב־יפו נדרש בתב״ע דוח ניהול אנרגיה לפי נספח 4 למדיניות, ובהיתר ייצור מתחדש של 60% לפחות מהפוטנציאל לפי הדוח.','ramat-gan':'ברמת גן המדיניות דורשת דירוג 5282 ברמה B לפחות והכנה לטעינה בכל החניות.','rishon-lezion':'בראשון לציון: הכנה לטעינה ב־100% מהחניות ו־30% מוכנות לקליטה מיידית; סקר אנרגיה נדרש לרוב בתיק המידע.'};
    quiz.addEventListener('submit',function(e){e.preventDefault();var v=function(n){var x=quiz.querySelector('[name="'+n+'"]:checked');return x?x.value:'';};
      var st=v('stage'),u=v('use'),r=v('roof'),p=v('parking'),inf=v('info'),c=quiz.querySelector('[name="city"]').value;
      if(!st||!u){out.hidden=false;out.innerHTML='<p>כדי להציג תוצאה, בחרו לפחות שלב ושימוש.</p>';out.focus();return;}
      var L=[],rel='../regulation/';
      if(inf==='y'){L.push('<b>סקר אנרגיה נדרש</b> לפי תיק המידע או הוועדה. זו הדרישה המחייבת, והתוכן שלה נקבע לפי הנחיות הרשות.');}
      else if(inf==='u'){L.push('הדרישה לסקר נקבעת בתיק המידע או בהנחיות הרשות. <a href="../cities/">בדקו את עמוד העיר</a>.');}
      if(st==='tba'||st==='design'){L.push('בשלב '+(st==='tba'?'התב״ע':'תוכנית העיצוב')+' כדאי לבדוק כבר עכשיו פוטנציאל PV והצללות, כי ההחלטות על הבינוי קובעות אותם.');}
      if(u!=='ground'){L.push('ייתכן שחלה חובת <a href="'+rel+'sustainable-building-regulations.html">בנייה בת־קיימה לפי ת״י 5281</a>, לפי שימוש ושטח.');}
      if(u==='nonres'||u==='mixed'){L.push(r==='l'?'גג מעל 250 מ״ר בבניין שאינו למגורים: ככל הנראה <b>חובת התקנת PV</b> בבקשות מ־11.12.2025. <a href="'+rel+'pv-obligation-2025.html">פרטים</a>.':'חובת ה־PV לבניין שאינו למגורים חלה כשהגג מעל 250 מ״ר. <a href="'+rel+'pv-obligation-2025.html">פרטים</a>.');}
      if(u==='res-high'||u==='res'){L.push(r==='l'?'בניין מגורים עם גג מעל 250 מ״ר: <b>הכנות ל־PV</b> לפי תקנה 8ה. <a href="'+rel+'pv-obligation-2025.html">פרטים</a>.':'הכנות ל־PV נדרשות בבניין מגורים כשהגג מעל 250 מ״ר.');L.push('<a href="'+rel+'regulation-24-hot-water.html">תקנה 24</a>: חימום מים ומערכת לייצור אנרגיה.');}
      if(u==='ground'){L.push(r==='l'||r==='m'?'צמוד קרקע עם גג מעל 100 מ״ר: ככל הנראה <b>חובת PV של 5 kVA</b>. <a href="'+rel+'pv-obligation-2025.html">פרטים</a>.':'בצמוד קרקע חובת ה־PV חלה כשהגג מעל 100 מ״ר.');L.push('<a href="'+rel+'regulation-24-hot-water.html">תקנה 24</a> לחימום מים.');}
      if(p==='y'){L.push('<a href="'+rel+'ev-charging.html">תשתית טעינה לרכב חשמלי</a> לפי תקנות החניה ומדיניות העיר.');}
      if(CITY[c]){L.push(CITY[c]+' <a href="../cities/'+c+'.html">לעמוד העיר</a>.');}
      L.push('מומלץ לשלב <a href="../future-ready.html">הכנות לעתיד</a>: שרוולים, מקום בלוחות ועומס בגג.');
      out.hidden=false;out.innerHTML='<h3>מה כנראה חל על הפרויקט</h3><ul class="checklist">'+L.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul><p class="fine">הכוונה כללית בלבד. הנוסח המחייב נמצא בתיק המידע ובמקורות הרשמיים.</p><p><a class="btn btn-primary" href="../contact.html?ctx='+encodeURIComponent('שאלון – האם נדרש סקר')+'#lead">בדיקה ראשונית חינם</a></p>';out.focus();});}
  // ===== צ׳קליסט לפי עיר =====
  var cs=document.getElementById('cl-sel');
  if(cs){cs.addEventListener('change',function(){var v=cs.value;document.querySelectorAll('.cl-city').forEach(function(s){s.hidden=!!v&&s.getAttribute('data-city')!==v;});});}
})();
