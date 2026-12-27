/* SunPoint Academy presentation only. Existing course selectors remain the source of navigation and state. */
(function(root){
'use strict';
const copy={
 "en": [
  "Learn about financial markets, digital assets and world currencies at your own pace.",
  "Learning outcomes"
 ],
 "uk": [
  "Вивчайте фінансові ринки, цифрові активи та світові валюти у власному темпі.",
  "Результати навчання"
 ],
 "ru": [
  "Изучайте финансовые рынки, цифровые активы и мировые валюты в своём темпе.",
  "Результаты обучения"
 ],
 "pl": [
  "Poznawaj rynki finansowe, aktywa cyfrowe i waluty świata we własnym tempie.",
  "Efekty nauki"
 ],
 "ar": [
  "تعرّف على الأسواق المالية والأصول الرقمية وعملات العالم بالوتيرة التي تناسبك.",
  "نواتج التعلم"
 ],
 "de": [
  "Lerne Finanzmärkte, digitale Vermögenswerte und Weltwährungen in deinem eigenen Tempo kennen.",
  "Lernziele"
 ],
 "ka": [
  "შეისწავლეთ ფინანსური ბაზრები, ციფრული აქტივები და მსოფლიო ვალუტები საკუთარი ტემპით.",
  "სწავლის შედეგები"
 ],
 "hy": [
  "Ուսումնասիրեք ֆինանսական շուկաները, թվային ակտիվները և աշխարհի արժույթները ձեր սեփական տեմպով։",
  "Ուսուցման արդյունքները"
 ],
 "ro": [
  "Învață în ritmul tău despre piețele financiare, activele digitale și valutele lumii.",
  "Rezultatele învățării"
 ],
 "fr": [
  "Découvrez les marchés financiers, les actifs numériques et les monnaies du monde à votre rythme.",
  "Objectifs d’apprentissage"
 ],
 "es": [
  "Aprende a tu ritmo sobre los mercados financieros, los activos digitales y las monedas del mundo.",
  "Resultados de aprendizaje"
 ],
 "it": [
  "Scopri i mercati finanziari, gli asset digitali e le valute del mondo al tuo ritmo.",
  "Risultati di apprendimento"
 ],
 "pt": [
  "Aprenda sobre mercados financeiros, ativos digitais e moedas do mundo ao seu ritmo.",
  "Resultados da aprendizagem"
 ],
 "tr": [
  "Finansal piyasaları, dijital varlıkları ve dünya para birimlerini kendi hızınızda öğrenin.",
  "Öğrenme çıktıları"
 ],
 "el": [
  "Μάθετε για τις χρηματοπιστωτικές αγορές, τα ψηφιακά περιουσιακά στοιχεία και τα νομίσματα του κόσμου με τον δικό σας ρυθμό.",
  "Μαθησιακά αποτελέσματα"
 ],
 "bg": [
  "Изучавайте финансовите пазари, цифровите активи и световните валути със собствено темпо.",
  "Резултати от обучението"
 ],
 "cs": [
  "Poznávejte finanční trhy, digitální aktiva a světové měny vlastním tempem.",
  "Výsledky učení"
 ],
 "sk": [
  "Spoznávajte finančné trhy, digitálne aktíva a svetové meny vlastným tempom.",
  "Výsledky vzdelávania"
 ],
 "hu": [
  "Ismerkedj meg a pénzügyi piacokkal, a digitális eszközökkel és a világ valutáival a saját tempódban.",
  "Tanulási eredmények"
 ],
 "nl": [
  "Leer in je eigen tempo over financiële markten, digitale activa en wereldvaluta's.",
  "Leerresultaten"
 ],
 "sv": [
  "Lär dig om finansmarknader, digitala tillgångar och världens valutor i din egen takt.",
  "Läranderesultat"
 ],
 "nb": [
  "Lær om finansmarkeder, digitale eiendeler og verdens valutaer i ditt eget tempo.",
  "Læringsutbytte"
 ],
 "da": [
  "Lær om finansielle markeder, digitale aktiver og verdens valutaer i dit eget tempo.",
  "Læringsmål"
 ],
 "fi": [
  "Tutustu rahoitusmarkkinoihin, digitaalisiin varoihin ja maailman valuuttoihin omaan tahtiisi.",
  "Oppimistulokset"
 ],
 "et": [
  "Õpi omas tempos tundma finantsturge, digitaalseid varasid ja maailma valuutasid.",
  "Õpiväljundid"
 ],
 "lv": [
  "Iepazīsti finanšu tirgus, digitālos aktīvus un pasaules valūtas savā tempā.",
  "Mācību rezultāti"
 ],
 "lt": [
  "Savo tempu susipažink su finansų rinkomis, skaitmeniniu turtu ir pasaulio valiutomis.",
  "Mokymosi rezultatai"
 ],
 "hr": [
  "Uči o financijskim tržištima, digitalnoj imovini i svjetskim valutama vlastitim tempom.",
  "Ishodi učenja"
 ],
 "sr": [
  "Учите о финансијским тржиштима, дигиталној имовини и светским валутама сопственим темпом.",
  "Исходи учења"
 ],
 "sl": [
  "Spoznavaj finančne trge, digitalna sredstva in svetovne valute v svojem tempu.",
  "Učni izidi"
 ],
 "mk": [
  "Учи за финансиските пазари, дигиталните средства и светските валути со свое темпо.",
  "Резултати од учењето"
 ],
 "sq": [
  "Mëso për tregjet financiare, asetet digjitale dhe valutat e botës me ritmin tënd.",
  "Rezultatet e të nxënit"
 ],
 "az": [
  "Maliyyə bazarlarını, rəqəmsal aktivləri və dünya valyutalarını öz tempinizdə öyrənin.",
  "Təlim nəticələri"
 ],
 "kk": [
  "Қаржы нарықтарын, цифрлық активтерді және әлем валюталарын өз қарқыныңызбен зерттеңіз.",
  "Оқу нәтижелері"
 ],
 "uz": [
  "Moliyaviy bozorlar, raqamli aktivlar va jahon valyutalarini o‘z sur’atingizda o‘rganing.",
  "Ta’lim natijalari"
 ],
 "zh": [
  "按照自己的节奏学习金融市场、数字资产和世界货币知识。",
  "学习成果"
 ],
 "ja": [
  "金融市場、デジタル資産、世界の通貨について自分のペースで学びましょう。",
  "学習成果"
 ],
 "ko": [
  "금융 시장, 디지털 자산, 세계 통화를 자신의 속도에 맞춰 학습하세요.",
  "학습 성과"
 ],
 "hi": [
  "वित्तीय बाज़ार, डिजिटल परिसंपत्तियाँ और विश्व की मुद्राएँ अपनी गति से सीखें।",
  "सीखने के परिणाम"
 ],
 "id": [
  "Pelajari pasar keuangan, aset digital, dan mata uang dunia sesuai ritme Anda sendiri.",
  "Hasil pembelajaran"
 ]
};
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
const language=()=> (document.documentElement.lang||'en').toLowerCase().split('-')[0];
function hero(){
 const section=document.getElementById('academySection'),title=document.getElementById('academy-title'),intro=document.getElementById('academy-intro');
 if(!section||!title||!intro)return;
 let head=section.querySelector('.spa-hero');
 if(!head){
  head=el('div','spa-hero');const text=el('div','spa-hero-copy'),brand=el('span','spa-hero-brand','☀ Light of the Sun'),h=el('h2','spa-hero-title','Sun Finance Academy'),p=el('p','spa-hero-description');
  text.append(brand,h,p);
  const art=document.createElementNS('http://www.w3.org/2000/svg','svg');
  art.setAttribute('viewBox','0 0 340 220');art.setAttribute('class','spa-hero-art');art.setAttribute('aria-hidden','true');art.setAttribute('focusable','false');
  art.innerHTML='<defs><linearGradient id="spa-cap-top" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#cdb2ff"/><stop offset=".48" stop-color="#9874f1"/><stop offset="1" stop-color="#593eac"/></linearGradient><linearGradient id="spa-cap-band" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8e6bd8"/><stop offset="1" stop-color="#34285e"/></linearGradient><radialGradient id="spa-cap-glow"><stop stop-color="#7859d9" stop-opacity=".4"/><stop offset="1" stop-color="#7859d9" stop-opacity="0"/></radialGradient></defs><ellipse cx="178" cy="113" rx="143" ry="107" fill="url(#spa-cap-glow)"/><ellipse cx="177" cy="179" rx="104" ry="22" fill="#0b0a17" opacity=".4"/><g fill="none" stroke="#b49bf6" opacity=".5"><circle cx="178" cy="108" r="85" stroke-dasharray="3 8"/><path d="M49 111a128 53 0 01256-1M49 111a128 53 0 00256-1" opacity=".4"/></g><path d="M100 113v45q77 55 154 0v-45L177 88z" fill="url(#spa-cap-band)" stroke="#9b7bd8" stroke-width="1.5"/><path d="M40 88l137-65 138 65-138 65z" fill="#332757" stroke="#7455b9" stroke-width="2"/><path d="M40 80l137-65 138 65-138 65z" fill="url(#spa-cap-top)" stroke="#e2d5ff" stroke-width="1.3"/><path d="M40 80v8l137 65v-8z" fill="#694fb0"/><path d="M315 80v8l-138 65v-8z" fill="#4d3687"/><path d="M177 80l67 32q11 6 11 17v36" fill="none" stroke="#f6d47d" stroke-width="4" stroke-linecap="round"/><circle cx="177" cy="80" r="5" fill="#ffe3a0"/><path d="M255 160q-7 10-10 22l10-2 10 2q-3-12-10-22z" fill="#f6d47d"/><g fill="#f9d36c"><path d="M58 32l3 12 12 3-12 3-3 12-3-12-12-3 12-3z"/><path d="M291 141l2 8 8 2-8 2-2 8-2-8-8-2 8-2z"/><circle cx="93" cy="23" r="3"/><circle cx="304" cy="52" r="3"/><circle cx="66" cy="170" r="3"/></g>';
  head.append(text,art);section.insertBefore(head,title);title.hidden=true;intro.hidden=true;
 }
 const lang=language();head.dir=lang==='ar'?'rtl':'ltr';head.querySelector('.spa-hero-description').textContent=(copy[lang]||copy.en)[0];
}
function course(card,{modLabel,modSelect,label,select,module,intro,count,meter,completed,total,words,w,trackWords,lang}){
 if(!card||!modSelect||!select||!words||!w||!module||!meter)return;
 const modules=[...modSelect.options].map(o=>({value:o.value,text:o.textContent}));
 const lessons=[...select.options].map(o=>({value:o.value,text:o.textContent}));
 const oldTitle=card.firstElementChild;
 const layout=el('div','spa-course-layout'),sidebar=el('nav','spa-sidebar'),content=el('div','spa-course-body'),aside=el('aside','spa-course-aside');
 sidebar.setAttribute('aria-label',w[0]);
 const heading=el('h3','spa-side-heading',w[0]);sidebar.append(heading);
 const nav=el('div','spa-module-list');sidebar.append(nav);
 function switchTo(which,value){
  which.value=value;which.dispatchEvent(new Event('change',{bubbles:true}));
  const next=[...document.querySelectorAll('#sm-course [data-spa-select]')].find(b=>b.dataset.spaSelect===(which===modSelect?'module':'lesson')&&b.dataset.spaValue===value);
  next?.focus({preventScroll:true});
 }
 const numbered=(text,n)=>{const item=el('span','spa-step-number',String(n).padStart(2,'0'));const name=el('span','spa-nav-label',text);return [item,name];};
 modules.forEach((item,i)=>{
  const current=item.value===modSelect.value,group=el('div','spa-module-group'),b=el('button','spa-module-button');
  b.type='button';b.dataset.spaSelect='module';b.dataset.spaValue=item.value;b.setAttribute('aria-pressed',String(current));
  const records=root.SunMarketCourse?.lessons(lang,item.value)||[],finished=records.filter(x=>completed?.has(x.id)).length,complete=records.length>0&&finished===records.length,amount=el('span','spa-module-count',finished+' / '+records.length);amount.setAttribute('aria-hidden','true');if(complete){b.classList.add('spa-module-done');amount.textContent='✓ '+amount.textContent;}b.setAttribute('aria-label',item.text+' · '+words[3]+': '+finished+' / '+records.length);b.append(...numbered(item.text,i+1),amount,el('span','spa-module-indicator',current?'−':'+'));
  b.onclick=()=>{if(!current)switchTo(modSelect,item.value);};group.append(b);
  if(current){
   const list=el('div','spa-lesson-list');list.setAttribute('role','group');list.setAttribute('aria-label',words[4]);
   lessons.forEach((lesson,j)=>{const selected=lesson.value===select.value,done=lesson.text.startsWith('✓'),button=el('button','spa-lesson-button');button.type='button';button.dataset.spaSelect='lesson';button.dataset.spaValue=lesson.value;if(selected)button.setAttribute('aria-current','step');button.append(...numbered(lesson.text.replace(/^✓\s*/,'').replace(/^\d+\.\s*/,''),j+1));if(done)button.append(el('span','spa-check','✓'));button.onclick=()=>{if(!selected)switchTo(select,lesson.value);};list.append(button);});group.append(list);
  }nav.append(group);
 });
 // Transfer the existing interactive lesson nodes rather than cloning or adding alternative grading.
 const omit=new Set([oldTitle,modLabel,label,intro,count,meter]);
 for(const child of [...card.children])if(!omit.has(child))content.append(child);
 const progress=el('div','spa-progress-card'),headingProgress=el('h3','spa-side-heading',words[3]);progress.append(headingProgress);
 const n=completed?.size||0,overallMeter=el('progress','spa-overall-meter');overallMeter.max=total||1;overallMeter.value=n;overallMeter.setAttribute('aria-label',words[3]+' '+n+'/'+total);
 const overall=el('strong','spa-overall-value',Math.round(n/(total||1)*100)+'%');const totalLabel=el('span','spa-total-label',n+' / '+total);
 progress.append(overall,totalLabel,overallMeter,intro,count,meter);aside.append(progress);
 const outcomes=el('div','spa-outcomes-card');outcomes.append(el('h3','spa-side-heading',(copy[lang]||copy.en)[1]),el('p','spa-outcomes-path',trackWords[1]));
 const topics=el('ul','spa-outcomes-list');for(const item of modules){const li=el('li',null,item.text.replace(/^.*?·\s*/,''));topics.append(li);}outcomes.append(topics);aside.append(outcomes);
 // Native select elements are preserved as the underlying change handlers, but not duplicated visually.
 modLabel.hidden=true;label.hidden=true;sidebar.append(modLabel,label);
 card.classList.add('spa-course-enhanced');layout.append(sidebar,content,aside);card.replaceChildren(layout);
}
root.SunPointAcademyLayout=Object.freeze({course,copy});
hero();
new MutationObserver(hero).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})(window);
