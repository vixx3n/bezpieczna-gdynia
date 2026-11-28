"use strict";
(() => {
  const select = document.getElementById('report-region');
  const button = document.getElementById('report-generate');
  const status = document.getElementById('report-status');
  const sourceURL = 'https://statystyka.policja.pl/download/20/473186/Wypadkidrogowew2025roku.pdf';
  const country = {accidents:20925, injured:24590, deaths:1660, rateAccidents:55.9, rateInjured:65.7, rateDeaths:4.4};
  let regions=[];
  const number=v=>Number(v).toLocaleString('pl-PL',{maximumFractionDigits:1});
  const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const percentage=(v)=>`${Number(v).toLocaleString('pl-PL',{minimumFractionDigits:1,maximumFractionDigits:1})}%`;
  const metrics=[['Wypadki','accidents','rateAccidents'],['Ranni','injured','rateInjured'],['Zabici','deaths','rateDeaths']];
  function renderBars(item) {
    return metrics.map(([label,,key],index)=>{
      const max=Math.max(item[key],country[key],1);
      const a=item[key]/max*100;
      const b=country[key]/max*100;
      return `<div class="bar-section"><div class="bar-label">${label} na 100 tys. mieszkańców</div><div class="bar-entry"><span>${escapeHTML(item.name)}</span><div class="track"><i style="width:${a.toFixed(2)}%;background:#1f81a9"></i></div><strong>${number(item[key])}</strong></div><div class="bar-entry"><span>Polska</span><div class="track"><i style="width:${b.toFixed(2)}%;background:#e0a03b"></i></div><strong>${number(country[key])}</strong></div></div>`;
    }).join('');
  }
  function page(item){
    const date=new Date().toLocaleDateString('pl-PL');
    const differences=metrics.map(([label,,key])=>{
      const d=(item[key]-country[key])/country[key]*100;
      return `<tr><td>${label} na 100 tys. mieszkańców</td><td>${number(item[key])}</td><td>${number(country[key])}</td><td>${d>0?'+':''}${percentage(d)}</td></tr>`;
    }).join('');
    const summary=(item.rateAccidents>=country.rateAccidents ? 'wyższy':'niższy');
    return `<!doctype html><html lang="pl"><head><meta charset="utf-8"><title>Raport 2025 – ${escapeHTML(item.name)}</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>
      @page{size:A4;margin:15mm 15mm}*{box-sizing:border-box}body{font-family:Arial,Helvetica,sans-serif;color:#152338;background:#f2f5f8;margin:0;line-height:1.4}
      .sheet{background:#fff;width:210mm;min-height:297mm;margin:16px auto;padding:17mm 16mm;box-shadow:0 5px 25px #0002}
      .top{display:flex;align-items:center;justify-content:space-between;border-bottom:3px solid #1f81a9;padding-bottom:14px}
      .eyebrow{font-size:11px;color:#497084;font-weight:bold;letter-spacing:1.2px;text-transform:uppercase}.year{background:#e9f4f7;padding:6px 11px;border-radius:5px;font-weight:bold;font-size:12px}
      h1{font-size:27px;line-height:1.2;margin:14px 0 8px}h2{font-size:16px;margin:28px 0 11px}p{font-size:12px;color:#45586b}
      .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.card{background:#edf5f8;border:1px solid #d5e5e9;border-radius:7px;padding:14px}
      .card .label{font-size:11px;color:#456778}.card strong{display:block;font-size:26px;margin-top:5px;color:#14364d}
      table{width:100%;border-collapse:collapse;font-size:11px}th,td{padding:9px 7px;text-align:right;border-bottom:1px solid #dae3e7}th:first-child,td:first-child{text-align:left}th{background:#eff4f6;color:#345062}
      .bar-section{break-inside:avoid;margin:16px 0}.bar-label{font-weight:bold;font-size:12px;margin-bottom:7px}
      .bar-entry{display:grid;grid-template-columns:125px 1fr 45px;gap:8px;align-items:center;margin:5px 0;font-size:11px}
      .bar-entry strong{text-align:right}.track{height:15px;background:#e7edf1;border-radius:3px;overflow:hidden}.track i{height:100%;display:block}
      .note{margin-top:24px;background:#f2f6f8;border-left:3px solid #e0a03b;padding:12px;font-size:11px;line-height:1.55}
      .source{border-top:1px solid #dce4e9;margin-top:20px;padding-top:12px;font-size:10px;overflow-wrap:anywhere}.source a{color:#15618a}
      .toolbar{max-width:210mm;margin:16px auto;display:flex;gap:8px;justify-content:flex-end}.toolbar button{border:none;background:#146d91;color:white;padding:12px 18px;border-radius:6px;font-weight:bold;cursor:pointer}
      @media print{body{background:white}.toolbar{display:none}.sheet{width:auto;min-height:0;margin:0;padding:0;box-shadow:none}thead{display:table-header-group}}
      @media screen and (max-width:800px){.sheet{width:auto;min-height:0;margin:8px;padding:25px}.toolbar{margin:12px}}
    </style></head><body><div class="toolbar"><button type="button" onclick="window.print()">Drukuj / Zapisz jako PDF</button></div>
    <main class="sheet"><div class="top"><span class="eyebrow">Bezpieczne Regiony · Raport indywidualny</span><span class="year">2025</span></div>
    <h1>${escapeHTML(item.name)}</h1><p>Dane o wypadkach drogowych i ich skutkach w 2025 roku. Data wygenerowania: ${date}.</p>
    <section class="cards">${metrics.map(([label,key])=>`<div class="card"><span class="label">${label}</span><strong>${number(item[key])}</strong></div>`).join('')}</section>
    <h2>Porównanie z Polską</h2><table><thead><tr><th>Wskaźnik</th><th>Region</th><th>Polska</th><th>Zmiana</th></tr></thead><tbody>${differences}</tbody></table>
    <h2>Wykresy porównawcze</h2>${renderBars(item)}
    <div class="note"><strong>Wniosek:</strong> Wskaźnik liczby wypadków na 100 tys. mieszkańców w tym regionie jest ${summary} od średniej ogólnopolskiej (${number(item.rateAccidents)} wobec ${number(country.rateAccidents)}).<br><br>
    Dane historyczne nie wskazują, które ulice są bezpieczne ani nie prognozują ryzyka konkretnej podróży. Wskaźniki nie uwzględniają natężenia ruchu. ${item.name.includes('bez KSP')?'Dane województwa mazowieckiego nie obejmują Warszawy i podległych KSP powiatów.':''}</div>
    <div class="source"><strong>Źródło:</strong> Komenda Główna Policji, „Wypadki drogowe w Polsce w 2025 roku”, s. 8 i 12. Wskaźniki ludnościowe: GUS, stan na 30.06.2025.<br><a href="${sourceURL}">${sourceURL}</a></div>
    </main></body></html>`;
  }
  fetch('./data/regions-2025.json').then(response=>{
    if(!response.ok) throw new Error('HTTP '+response.status);
    return response.json();
  }).then(data=>{
    if(data.year!==2025 || !Array.isArray(data.regions)||data.regions.length!==16) throw new Error('Nieprawidłowe dane');
    regions=data.regions;
    select.replaceChildren();
    regions.slice().sort((a,b)=>a.name.localeCompare(b.name,'pl')).forEach(r=>{
      const op=document.createElement('option');op.value=r.name;op.textContent=r.name;select.append(op);
    });
    select.value='Pomorskie';select.disabled=false;button.disabled=false;
    status.textContent='Dane 2025 gotowe. Wybierz województwo i otwórz raport.';
  }).catch(e=>{status.textContent='Nie udało się pobrać danych raportu. Uruchom aplikację przez lokalny serwer.';console.error(e);});
  button.addEventListener('click',()=>{
    const r=regions.find(x=>x.name===select.value);if(!r){status.textContent='Wybierz województwo.';return;}
    const win=window.open('','_blank');
    if(!win){status.textContent='Przeglądarka zablokowała otwarcie raportu. Zezwól na wyskakujące okna dla localhost.';return;}
    win.document.open();win.document.write(page(r));win.document.close();
    status.textContent='Raport otwarty w nowej karcie. Kliknij „Drukuj / Zapisz jako PDF”.';
  });
})();
