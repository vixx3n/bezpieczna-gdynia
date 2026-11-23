"use strict";
const $ = id => document.getElementById(id);
function option(value, text=value) { const element=document.createElement('option'); element.value=value;element.textContent=text;return element; }
function formatNumber(value) {return new Intl.NumberFormat('pl-PL').format(value);}
async function readJSON(path) {const response=await fetch(path);if(!response.ok)throw new Error(`${path}: HTTP ${response.status}`);return response.json();}

// Etap 3: dane wojewódzkie z oficjalnego raportu KGP za 2025 r.
let regionDataset = null;
const regionLabels = {
  rateAccidents: 'wypadków na 100 tys. mieszkańców',
  rateInjured: 'rannych na 100 tys. mieszkańców',
  rateDeaths: 'zabitych na 100 tys. mieszkańców',
  accidents: 'wypadków', injured: 'rannych', deaths: 'zabitych'
};
function renderRegions() {
  if (!regionDataset) return;
  const metric = $('region-metric').value;
  const ascending = $('region-sort').value === 'asc';
  const list = [...regionDataset.regions].sort((a, b) => {
    const delta = ascending ? a[metric] - b[metric] : b[metric] - a[metric];
    return delta || a.name.localeCompare(b.name, 'pl');
  });
  const max = Math.max(1, ...list.map(r => r[metric]));
  const chart = $('region-chart');
  chart.replaceChildren();
  for (const region of list) {
    const row = document.createElement('div');
    row.className = 'region-row' + (region.name.includes('bez KSP') ? ' is-partial' : '');
    const name = document.createElement('span');
    name.className = 'region-name';
    name.textContent = region.name;
    const track = document.createElement('div');
    track.className = 'region-track';
    const fill = document.createElement('div');
    fill.className = 'region-fill';
    fill.style.width = `${region[metric] / max * 100}%`;
    track.append(fill);
    const value = document.createElement('span');
    value.className = 'region-value';
    value.textContent = Number.isInteger(region[metric]) ? formatNumber(region[metric]) : region[metric].toLocaleString('pl-PL', {minimumFractionDigits:1, maximumFractionDigits:1});
    row.append(name, track, value);
    chart.append(row);
  }
  $('region-status').textContent = `Wyświetlono ${list.length} jednostek wojewódzkich za ${regionDataset.year} rok. * Mazowieckie bez obszaru KSP.`;
  const biggest = [...regionDataset.regions].sort((a, b) => b[metric] - a[metric])[0];
  const smallest = [...regionDataset.regions].sort((a, b) => a[metric] - b[metric])[0];
  $('region-insight').textContent = `Najwyższy wskaźnik (${regionLabels[metric]}): ${biggest.name} (${biggest[metric].toLocaleString('pl-PL')}). Najniższy: ${smallest.name} (${smallest[metric].toLocaleString('pl-PL')}). Porównanie dotyczy danych z 2025 r.; mazowieckie ma odrębny zakres terytorialny.`;
}
async function loadRegions() {
  try {
    const dataset = await readJSON('./data/regions-2025.json');
    if (dataset.year !== 2025 || !Array.isArray(dataset.regions) || dataset.regions.length !== 16 ||
        !dataset.regions.every(r => typeof r.name === 'string' && ['accidents','injured','deaths','rateAccidents','rateInjured','rateDeaths'].every(k => typeof r[k] === 'number' && Number.isFinite(r[k]) && r[k] >= 0))) {
      throw new Error('Nieprawidłowy format danych województw.');
    }
    regionDataset = dataset;
    renderRegions();
    populateOverview();
    renderOverview();
    renderRegionTable();
    populateRegionComparison();
    renderRegionComparison();
  } catch(error) {
    $('region-status').textContent = 'Nie można wczytać rankingu województw. Sprawdź plik src/data/regions-2025.json.';
    $('region-compare-status').textContent = 'Nie można wczytać danych do porównania województw.';
    $('overview-status').textContent = 'Brak danych. Sprawdź src/data/regions-2025.json.';
    console.error(error);
  }
}
$('region-metric').addEventListener('change', renderRegions);
$('region-sort').addEventListener('change', renderRegions);


// Etap 4: porównywarka województw, tylko wartości z raportu KGP.
const nationwide = {
  accidents: 20925, injured: 24590, deaths: 1660,
  rateAccidents: 55.9, rateInjured: 65.7, rateDeaths: 4.4
};
function formatRegionMetric(value, metric) {
  return metric.startsWith('rate')
    ? value.toLocaleString('pl-PL', {minimumFractionDigits: 1, maximumFractionDigits: 1})
    : formatNumber(value);
}
function populateRegionComparison() {
  const a = $('region-compare-a');
  const b = $('region-compare-b');
  const regions = [...regionDataset.regions].sort((x, y) => x.name.localeCompare(y.name, 'pl'));
  a.replaceChildren(); b.replaceChildren();
  for (const region of regions) {
    a.appendChild(option(region.name));
    b.appendChild(option(region.name));
  }
  a.value = 'Pomorskie';
  b.value = 'Małopolskie';
  a.disabled = false; b.disabled = false;
}
function renderRegionComparison() {
  if (!regionDataset) return;
  const metric = $('region-compare-metric').value;
  const a = regionDataset.regions.find(region => region.name === $('region-compare-a').value);
  const b = regionDataset.regions.find(region => region.name === $('region-compare-b').value);
  const result = $('region-compare-summary');
  const chart = $('region-compare-chart');
  chart.replaceChildren();
  if (!a || !b || a.name === b.name) {
    $('region-compare-status').textContent = 'Wybierz dwa różne województwa.';
    result.textContent = 'Zmień wybór jednego z województw.';
    return;
  }
  const avg = nationwide[metric];
  const items = [a, b, {name:'Polska (średnia / suma)', [metric]:avg, average:true}];
  const max = Math.max(1, ...items.map(row => row[metric]));
  for (const row of items) {
    const entry = document.createElement('div');
    entry.className = 'region-compare-row' + (row.average ? ' is-average' : '');
    const label = document.createElement('span'); label.className = 'region-compare-name';
    label.textContent = row.average ? (metric.startsWith('rate') ? 'Polska · średnia' : 'Polska · suma') : row.name;
    const track = document.createElement('div'); track.className = 'region-compare-track';
    const fill = document.createElement('div'); fill.className = 'region-compare-fill';
    fill.style.width = `${row[metric] / max * 100}%`;
    track.appendChild(fill);
    const value = document.createElement('span'); value.className = 'region-compare-value';
    value.textContent = formatRegionMetric(row[metric], metric);
    entry.append(label, track, value);
    chart.appendChild(entry);
  }
  const delta = b[metric] - a[metric];
  const relative = a[metric] === 0 ? 'brak podstawy procentowej' :
    `${delta > 0 ? '+' : ''}${(delta / a[metric] * 100).toLocaleString('pl-PL', {maximumFractionDigits:1})}%`;
  $('region-compare-status').textContent = `Dane za ${regionDataset.year} rok · ${regionLabels[metric]}.`;
  const fmtDelta = `${delta > 0 ? '+' : ''}${formatRegionMetric(delta, metric)}`;
  result.textContent = `${a.name}: ${formatRegionMetric(a[metric], metric)}; ${b.name}: ${formatRegionMetric(b[metric], metric)}. ` +
    `Różnica (${b.name} minus ${a.name}): ${fmtDelta} (${relative}). ` +
    (metric.startsWith('rate')
      ? `Średnia ogólnopolska wynosi ${formatRegionMetric(avg, metric)}. ${a.name} jest ${a[metric] > avg ? 'powyżej' : a[metric] < avg ? 'poniżej' : 'na poziomie'} średniej; ${b.name} jest ${b[metric] > avg ? 'powyżej' : b[metric] < avg ? 'poniżej' : 'na poziomie'} średniej.`
      : `Dla kontekstu pokazano sumę dla całej Polski: ${formatRegionMetric(avg, metric)}. Liczby bezwzględne zależą m.in. od wielkości populacji.`);
}
for (const id of ['region-compare-a', 'region-compare-b', 'region-compare-metric']) {
  $(id).addEventListener('change', renderRegionComparison);
}


// Etap 6: rzeczywista geometria województw pobrana jako GeoJSON.
// Plik mapy jest lokalny, dlatego dashboard działa bez połączenia z internetem.
let selectedMapRegion = 'Pomorskie';
let mapFeatures = null;
const NS = 'http://www.w3.org/2000/svg';
const canonicalRegions = [
  'Dolnośląskie','Kujawsko-pomorskie','Lubelskie','Lubuskie','Łódzkie',
  'Małopolskie','Mazowieckie (bez KSP)','Opolskie','Podkarpackie','Podlaskie',
  'Pomorskie','Śląskie','Świętokrzyskie','Warmińsko-mazurskie',
  'Wielkopolskie','Zachodniopomorskie'
];
function normalizeRegion(value) {
  return String(value || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/wojewodztwo|woj\.|bez ksp|[^a-z]/g, '');
}
const canonicalLookup = new Map(canonicalRegions.map(name => [normalizeRegion(name),name]));
function geoRegionName(feature) {
  const attrs = feature.properties || {};
  const candidates = ['nazwa','name','NAME_1','NAME','wojewodztwo','województwo',
    'JPT_NAZWA_','jpt_nazwa_','Wojewodztwo','NAZWA','teryt_name','label'];
  for (const key of candidates) {
    if (attrs[key] && canonicalLookup.has(normalizeRegion(attrs[key]))) {
      return canonicalLookup.get(normalizeRegion(attrs[key]));
    }
  }
  for (const value of Object.values(attrs)) {
    if (typeof value === 'string' && canonicalLookup.has(normalizeRegion(value))) {
      return canonicalLookup.get(normalizeRegion(value));
    }
  }
  return null;
}
function geometryRings(geometry) {
  if (!geometry) return [];
  if (geometry.type === 'Polygon') return geometry.coordinates;
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.flat();
  return [];
}
async function loadMapGeometry() {
  try {
    const geo = await readJSON('./data/wojewodztwa.geojson');
    if (geo.type !== 'FeatureCollection' || !Array.isArray(geo.features)) throw Error('Oczekiwano FeatureCollection.');
    const items = geo.features.map(f => ({name:geoRegionName(f), rings:geometryRings(f.geometry)}))
      .filter(f => f.name && f.rings.length);
    const found = new Set(items.map(f=>f.name));
    if (found.size !== 16) throw Error(`Znaleziono ${found.size} z 16 województw; sprawdź plik i nazwy regionów.`);
    // Przekształcamy WGS84 lon/lat do proporcji użytecznych dla mapy Polski.
    const pts = items.flatMap(f=>f.rings.flat()).filter(p=>Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]));
    if (!pts.length || pts.some(p=>p[0]<13 || p[0]>25 || p[1]<48 || p[1]>56)) {
      throw Error('GeoJSON musi zawierać współrzędne geograficzne WGS84 (lon/lat).');
    }
    mapFeatures = items;
    renderMap();
  } catch(error) {
    console.error('Nie udało się wczytać geometrii mapy:',error);
    $('region-map').replaceChildren();
    const info=document.createElement('p');info.className='map-error';
    info.textContent='Brakuje granic województw. Uruchom w CMD: python scripts\\download_map.py, a potem odśwież stronę (Ctrl+Shift+R).';
    $('region-map').append(info);
    renderMapDetails();
  }
}
function mapSVG(name, attrs={}) {
  const el=document.createElementNS(NS,name);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,String(value));
  return el;
}
function renderMap() {
  if (!regionDataset || !mapFeatures) return;
  const metric=$('map-metric').value;
  const regions=regionDataset.regions;
  const max=Math.max(...regions.map(r=>r[metric]));
  const min=Math.min(...regions.map(r=>r[metric]));
  const coordinateSets=mapFeatures.flatMap(f=>f.rings.flat());
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
  for(const p of coordinateSets){
    const x=p[0]*Math.cos(52*Math.PI/180), y=-p[1];
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  const width=720,height=670,pad=20;
  const scale=Math.min((width-2*pad)/(right-left),(height-2*pad)/(bottom-top));
  const xo=(width-(right-left)*scale)/2,yo=(height-(bottom-top)*scale)/2;
  function project(p) {return [(p[0]*Math.cos(52*Math.PI/180)-left)*scale+xo,(-p[1]-top)*scale+yo];}
  const svg=mapSVG('svg',{viewBox:`0 0 ${width} ${height}`,role:'group','aria-label':'Interaktywna mapa administracyjna Polski'});
  for(const feature of mapFeatures){
    const region=regions.find(r=>r.name===feature.name);
    if(!region)continue;
    const t=max===min?.5:(region[metric]-min)/(max-min);
    const d=feature.rings.map(ring=>ring.map((p,i)=>{
      const [x,y]=project(p);return `${i?'L':'M'}${x.toFixed(2)},${y.toFixed(2)}`;
    }).join(' ')+' Z').join(' ');
    const path=mapSVG('path',{d,fill:`hsl(${220-20*t} 58% ${26+29*t}%)`,class:'map-shape'+(selectedMapRegion===region.name?' is-selected':''),tabindex:'0',role:'button','aria-pressed':selectedMapRegion===region.name?'true':'false','aria-label':`${region.name}: ${formatRegionMetric(region[metric],metric)} ${regionLabels[metric]}`});
    const title=mapSVG('title');title.textContent=`${region.name}: ${formatRegionMetric(region[metric],metric)} ${regionLabels[metric]}`;
    path.append(title);
    path.addEventListener('click',()=>{selectedMapRegion=region.name;syncOverviewSelection(region.name);renderMap();});
    path.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectedMapRegion=region.name;syncOverviewSelection(region.name);renderMap();const active=Array.from($('region-map').querySelectorAll('.map-shape')).find(p=>p.getAttribute('aria-pressed')==='true');active?.focus();}});
    svg.append(path);
  }
  const container=$('region-map');container.replaceChildren(svg);
  renderMapDetails();
}
function renderMapDetails() {
  if(!regionDataset)return;
  const metric=$('map-metric').value;
  const region=regionDataset.regions.find(r=>r.name===selectedMapRegion)||regionDataset.regions[0];
  const baseline=nationwide[metric];
  const difference=region[metric]-baseline;
  const detail=$('map-details');detail.replaceChildren();
  const heading=document.createElement('h3');heading.textContent=region.name;
  const stats=document.createElement('div');stats.className='map-numbers';
  for(const [label,value] of [[regionLabels[metric],formatRegionMetric(region[metric],metric)],['Polska',formatRegionMetric(baseline,metric)]]) {
    const item=document.createElement('div');item.className='map-number';
    const title=document.createElement('span');title.textContent=label+': ';
    const bold=document.createElement('strong');bold.textContent=value;
    item.append(title,bold);stats.append(item);
  }
  const note=document.createElement('p');note.textContent=`Różnica względem wskaźnika ogólnopolskiego: ${difference>0?'+':''}${formatRegionMetric(difference,metric)}. ${difference>0?'Powyżej':difference<0?'Poniżej':'Na poziomie'} wartości dla Polski.`;
  const meta=document.createElement('p');meta.className='map-meta';
  meta.textContent='W 2025 r.: '+formatNumber(region.accidents)+' wypadków, '+formatNumber(region.injured)+' rannych, '+formatNumber(region.deaths)+' zabitych.';
  detail.append(heading,stats,note,meta);
}
function renderCommunityInsights() {
  if(!regionDataset)return;
  const container=$('community-insights');container.replaceChildren();
  const items=[
    ['Skala wypadków w Polsce','20 925','W 2025 roku odnotowano tyle wypadków drogowych w całym kraju. To punkt odniesienia dla analiz regionalnych.'],
    ['Najwięcej wypadków w miesiącu','Sierpień','W sierpniu odnotowano 2 247 wypadków (10,7% rocznej liczby). Liczby mogą zależeć m.in. od natężenia ruchu.'],
    ['Dzień z największą liczbą zdarzeń','Piątek','W piątki zarejestrowano 3 509 wypadków (16,8%). To liczby zdarzeń, nie prawdopodobieństwo wypadku podczas pojedynczego przejazdu.'],
    ['Godziny z dużą liczbą wypadków','13:00–19:00','Według raportu w tych godzinach miało miejsce 45,3% wypadków. Zachowanie uwagi jest ważne o każdej porze.'],
    ['Analiza porównawcza','Na 100 tys.','Wybieraj wskaźniki na 100 tys. mieszkańców przy porównywaniu regionów o różnej populacji. Warto też brać pod uwagę natężenie ruchu.'],
    ['Ważna granica danych','Bez prognoz','Statystyki dotyczą przeszłości. Nie identyfikują konkretnych ulic ani tras, których należy unikać.']
  ];
  for(const [title,kpi,description] of items){
    const card=document.createElement('article');card.className='insight-card';
    const h=document.createElement('h3');h.textContent=title;
    const big=document.createElement('p');big.className='insight-kpi';big.textContent=kpi;
    const p=document.createElement('p');p.textContent=description;
    card.append(h,big,p);container.append(card);
  }
}
$('map-metric').addEventListener('change',renderMap);
// Dodatek inicjalizowany po wczytaniu danych regionalnych.
const previousLoadRegions = loadRegions;
loadRegions = async function(){await previousLoadRegions();if(regionDataset){renderCommunityInsights();await loadMapGeometry();}};


// Strona główna skupiona na województwach: tylko dane roczne 2025.
function populateOverview() {
  const select=$('overview-region');
  const before=select.value;
  select.replaceChildren();
  const regions=[...regionDataset.regions].sort((a,b)=>a.name.localeCompare(b.name,'pl'));
  for(const region of regions) select.appendChild(option(region.name));
  select.value=regions.some(region=>region.name===before)?before:'Pomorskie';
  select.disabled=false;
  selectedMapRegion=select.value;
}
function syncOverviewSelection(name) {
  const select=$('overview-region');
  if([...select.options].some(opt=>opt.value===name)) {select.value=name;renderOverview();}
}
function renderOverview() {
  if(!regionDataset)return;
  const name=$('overview-region').value;
  const row=regionDataset.regions.find(r=>r.name===name);
  if(!row)return;
  const metric=$('overview-metric').value;
  const isRate=metric.startsWith('rate');
  const country=nationwide[metric];
  const diff=row[metric]-country;
  for(const key of ['accidents','injured','deaths']) $(`overview-${key}`).textContent=formatNumber(row[key]);
  $('overview-status').textContent=`${name} · ${regionDataset.year} rok · dane z raportu KGP`;
  const baseline=isRate?'Średnia Polski':'Suma w całej Polsce';
  $('overview-analysis').textContent=`${regionLabels[metric]}: ${formatRegionMetric(row[metric],metric)}. ${baseline}: ${formatRegionMetric(country,metric)}. `+
    (isRate?`${diff>0?'Powyżej':diff<0?'Poniżej':'Na poziomie'} średniej ogólnopolskiej o ${formatRegionMetric(Math.abs(diff),metric)}.`:
    'Wartości bezwzględne zależą także od wielkości regionu. Do porównywania regionów wybierz wskaźnik na 100 tys. mieszkańców.');
  const chart=$('overview-bars');chart.replaceChildren();
  const max=Math.max(1,row[metric],country);
  for(const [label,value,average] of [[row.name,row[metric],false],[isRate?'Polska · średnia':'Polska · suma',country,true]]) {
    const entry=document.createElement('div');entry.className='region-compare-row'+(average?' is-average':'');
    const text=document.createElement('span');text.className='region-compare-name';text.textContent=label;
    const track=document.createElement('div');track.className='region-compare-track';
    const fill=document.createElement('div');fill.className='region-compare-fill';fill.style.width=`${100*value/max}%`;track.append(fill);
    const number=document.createElement('span');number.className='region-compare-value';number.textContent=formatRegionMetric(value,metric);
    entry.append(text,track,number);chart.append(entry);
  }
  selectedMapRegion=row.name;
  renderMap();
}
function renderRegionTable() {
  if(!regionDataset)return;
  const body=$('regions-table');body.replaceChildren();
  for(const region of [...regionDataset.regions].sort((a,b)=>a.name.localeCompare(b.name,'pl'))) {
    const tr=body.insertRow();
    for(const value of [region.name,region.accidents,region.injured,region.deaths,region.rateAccidents])tr.insertCell().textContent=typeof value==='number'?formatNumber(value):value;
  }
  $('export-button').disabled=false;
}
function exportRegionCSV(){
  if(!regionDataset)return;
  const fields=['name','accidents','injured','deaths','rateAccidents','rateInjured','rateDeaths'];
  const rows=[['Wojewodztwo','Wypadki','Ranni','Zabici','Wypadki na 100 tys.','Ranni na 100 tys.','Zabici na 100 tys.'],
    ...regionDataset.regions.map(r=>fields.map(k=>String(r[k]).replace('.',',')))];
  const csv='\ufeff'+rows.map(row=>row.join(';')).join('\r\n');
  const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='bezpieczne-regiony-2025.csv';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('overview-region').addEventListener('change',renderOverview);
$('overview-metric').addEventListener('change',renderOverview);
$('export-button').addEventListener('click',exportRegionCSV);
$('overview-map-link').addEventListener('click',()=>{document.getElementById('tab-map').click();});

loadRegions();
