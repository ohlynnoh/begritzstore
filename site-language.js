/* Full-page translation is a display layer; original editorial data stays intact. */
(()=>{
const languages=['zh-Hant','en','ko','ja'];let selected='zh-Hant';try{const saved=localStorage.getItem('begritz-language');if(languages.includes(saved))selected=saved;}catch{}
window.begritzLanguage=selected;
const notices={en:'Automatic translation · Google Translate',ko:'자동 번역 · Google 번역',ja:'自動翻訳 · Google 翻訳'};
const labels={'zh-Hant':'網站語言',en:'Site language',ko:'사이트 언어',ja:'サイトの言語'};
const control=document.createElement('div');control.className='site-language notranslate';control.setAttribute('translate','no');
control.innerHTML='<label class="sr-only" for="site-language">'+labels[selected]+'</label><select id="site-language" aria-label="'+labels[selected]+'">'+[['zh-Hant','繁體中文'],['en','English'],['ko','한국어'],['ja','日本語']].map(([code,name])=>'<option value="'+code+'"'+(code===selected?' selected':'')+'>'+name+'</option>').join('')+'</select>';
document.querySelector('header').append(control);
function cookie(value){document.cookie='googtrans='+value+';path=/;SameSite=Lax';}
control.querySelector('select').addEventListener('change',e=>{const value=e.target.value;if(!languages.includes(value))return;try{localStorage.setItem('begritz-language',value);}catch{}cookie(value==='zh-Hant'?'':'/zh-TW/'+value);if(value==='zh-Hant'){for(const domain of [location.hostname,'.'+location.hostname])document.cookie='googtrans=;max-age=0;path=/;domain='+domain;document.cookie='googtrans=;max-age=0;path=/';}location.reload();});
if(selected==='zh-Hant')return;
cookie('/zh-TW/'+selected);
const status=document.createElement('p');status.className='translation-status notranslate';status.setAttribute('translate','no');status.innerHTML='<a href="https://translate.google.com/" target="_blank" rel="noopener noreferrer">'+notices[selected]+'</a>';document.querySelector('header').after(status);
const host=document.createElement('div');host.id='site-translation-engine';host.className='notranslate';host.setAttribute('translate','no');document.body.append(host);
window.initializeBegritzTranslation=()=>{new google.translate.TranslateElement({pageLanguage:'zh-TW',includedLanguages:'en,ko,ja',autoDisplay:false},host.id);};
const script=document.createElement('script');script.src='https://translate.google.com/translate_a/element.js?cb=initializeBegritzTranslation';script.async=true;script.onerror=()=>{const errors={en:'Translation is unavailable. The original text is shown.',ko:'번역을 불러올 수 없어 원문을 표시합니다.',ja:'翻訳を読み込めないため、原文を表示しています。'};status.textContent=errors[selected];status.setAttribute('role','status');};document.body.append(script);
})();
