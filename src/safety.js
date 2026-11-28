"use strict";
// Komenda Główna Policji, raport 2025, strony 14–16 i 25–26.
// Przyczyny to wybrane, rozłączne kategorie z tabeli wypadków z winy kierujących.
const safetyData = {
  "months": [
    {
      "label": "Styczeń",
      "accidents": 1288,
      "deaths": 112,
      "injured": 1502
    },
    {
      "label": "Luty",
      "accidents": 1035,
      "deaths": 112,
      "injured": 1184
    },
    {
      "label": "Marzec",
      "accidents": 1400,
      "deaths": 114,
      "injured": 1648
    },
    {
      "label": "Kwiecień",
      "accidents": 1762,
      "deaths": 104,
      "injured": 2095
    },
    {
      "label": "Maj",
      "accidents": 1794,
      "deaths": 146,
      "injured": 2090
    },
    {
      "label": "Czerwiec",
      "accidents": 2104,
      "deaths": 138,
      "injured": 2461
    },
    {
      "label": "Lipiec",
      "accidents": 2118,
      "deaths": 158,
      "injured": 2535
    },
    {
      "label": "Sierpień",
      "accidents": 2247,
      "deaths": 189,
      "injured": 2657
    },
    {
      "label": "Wrzesień",
      "accidents": 2097,
      "deaths": 158,
      "injured": 2403
    },
    {
      "label": "Październik",
      "accidents": 1890,
      "deaths": 152,
      "injured": 2205
    },
    {
      "label": "Listopad",
      "accidents": 1563,
      "deaths": 123,
      "injured": 1890
    },
    {
      "label": "Grudzień",
      "accidents": 1627,
      "deaths": 154,
      "injured": 1920
    }
  ],
  "days": [
    {
      "label": "Poniedziałek",
      "accidents": 3027,
      "deaths": 254,
      "injured": 3444
    },
    {
      "label": "Wtorek",
      "accidents": 2970,
      "deaths": 206,
      "injured": 3444
    },
    {
      "label": "Środa",
      "accidents": 3062,
      "deaths": 197,
      "injured": 3511
    },
    {
      "label": "Czwartek",
      "accidents": 3182,
      "deaths": 256,
      "injured": 3588
    },
    {
      "label": "Piątek",
      "accidents": 3509,
      "deaths": 280,
      "injured": 4116
    },
    {
      "label": "Sobota",
      "accidents": 2830,
      "deaths": 251,
      "injured": 3489
    },
    {
      "label": "Niedziela",
      "accidents": 2345,
      "deaths": 216,
      "injured": 2998
    }
  ],
  "hours": [
    {
      "label": "00:00–00:59",
      "accidents": 199,
      "deaths": 28,
      "injured": 245
    },
    {
      "label": "01:00–01:59",
      "accidents": 144,
      "deaths": 26,
      "injured": 202
    },
    {
      "label": "02:00–02:59",
      "accidents": 140,
      "deaths": 21,
      "injured": 201
    },
    {
      "label": "03:00–03:59",
      "accidents": 130,
      "deaths": 30,
      "injured": 160
    },
    {
      "label": "04:00–04:59",
      "accidents": 153,
      "deaths": 38,
      "injured": 194
    },
    {
      "label": "05:00–05:59",
      "accidents": 431,
      "deaths": 54,
      "injured": 517
    },
    {
      "label": "06:00–06:59",
      "accidents": 737,
      "deaths": 85,
      "injured": 838
    },
    {
      "label": "07:00–07:59",
      "accidents": 982,
      "deaths": 67,
      "injured": 1133
    },
    {
      "label": "08:00–08:59",
      "accidents": 920,
      "deaths": 56,
      "injured": 1049
    },
    {
      "label": "09:00–09:59",
      "accidents": 929,
      "deaths": 71,
      "injured": 1057
    },
    {
      "label": "10:00–10:59",
      "accidents": 1067,
      "deaths": 71,
      "injured": 1232
    },
    {
      "label": "11:00–11:59",
      "accidents": 1227,
      "deaths": 73,
      "injured": 1401
    },
    {
      "label": "12:00–12:59",
      "accidents": 1277,
      "deaths": 87,
      "injured": 1505
    },
    {
      "label": "13:00–13:59",
      "accidents": 1480,
      "deaths": 105,
      "injured": 1741
    },
    {
      "label": "14:00–14:59",
      "accidents": 1582,
      "deaths": 105,
      "injured": 1892
    },
    {
      "label": "15:00–15:59",
      "accidents": 1720,
      "deaths": 86,
      "injured": 2041
    },
    {
      "label": "16:00–16:59",
      "accidents": 1793,
      "deaths": 109,
      "injured": 2097
    },
    {
      "label": "17:00–17:59",
      "accidents": 1582,
      "deaths": 115,
      "injured": 1853
    },
    {
      "label": "18:00–18:59",
      "accidents": 1320,
      "deaths": 92,
      "injured": 1518
    },
    {
      "label": "19:00–19:59",
      "accidents": 1046,
      "deaths": 105,
      "injured": 1185
    },
    {
      "label": "20:00–20:59",
      "accidents": 769,
      "deaths": 65,
      "injured": 903
    },
    {
      "label": "21:00–21:59",
      "accidents": 608,
      "deaths": 77,
      "injured": 735
    },
    {
      "label": "22:00–22:59",
      "accidents": 393,
      "deaths": 46,
      "injured": 499
    },
    {
      "label": "23:00–23:59",
      "accidents": 296,
      "deaths": 48,
      "injured": 392
    }
  ],
  "causes": [
    {
      "label": "Nieustąpienie pierwszeństwa przejazdu",
      "accidents": 5091,
      "deaths": 225,
      "injured": 6171
    },
    {
      "label": "Niedostosowanie prędkości",
      "accidents": 4278,
      "deaths": 536,
      "injured": 5427
    },
    {
      "label": "Nieustąpienie pierwszeństwa pieszemu na przejściu",
      "accidents": 2096,
      "deaths": 92,
      "injured": 2080
    },
    {
      "label": "Niezachowanie bezpiecznej odległości",
      "accidents": 1490,
      "deaths": 43,
      "injured": 1855
    },
    {
      "label": "Nieprawidłowe wyprzedzanie",
      "accidents": 892,
      "deaths": 128,
      "injured": 1036
    }
  ]
};
(() => {
  const category = document.getElementById('safety-category');
  const metric = document.getElementById('safety-metric');
  const chart = document.getElementById('safety-chart');
  const summary = document.getElementById('safety-spotlight');
  const scope = document.getElementById('safety-scope');
  const metricName = {accidents:'wypadków',injured:'rannych',deaths:'zabitych'};
  const period = {months:'w miesiącu',days:'w dniu tygodnia',hours:'w przedziale godzinowym',causes:'wśród wybranych przyczyn z winy kierujących'};
  const format = value => value.toLocaleString('pl-PL');
  function render(){
    const key=category.value, field=metric.value, rows=safetyData[key];
    const max=Math.max(...rows.map(row=>row[field]));
    const peak=rows.find(row=>row[field]===max);
    const total=rows.reduce((sum,row)=>sum+row[field],0);
    const isCauses=key==='causes';
    summary.replaceChildren();
    const title=document.createElement('strong');
    title.textContent=`Najwięcej ${metricName[field]} ${period[key]}: ${peak.label}`;
    const count=document.createElement('span');count.textContent=` · ${format(max)} ${metricName[field]}`;
    summary.append(title,count);
    chart.replaceChildren();
    for(const row of rows){
      const bar=document.createElement('div');bar.className='safety-row'+(row[field]===max?' is-highest':'');bar.setAttribute('role','listitem');
      const label=document.createElement('span');label.className='safety-label';label.textContent=row.label;
      const track=document.createElement('div');track.className='safety-track';
      const fill=document.createElement('div');fill.className='safety-fill';fill.style.width=`${100*row[field]/max}%`;
      track.append(fill);
      const value=document.createElement('span');value.className='safety-value';value.textContent=format(row[field]);
      bar.title=`${row.label}: ${format(row[field])} ${metricName[field]}`;
      bar.append(label,track,value);chart.append(bar);
    }
    scope.textContent = isCauses
      ? 'Wybrane przyczyny wypadków z winy kierujących (str. 25–26). Wykres nie obejmuje wszystkich przyczyn ani wszystkich wypadków w Polsce; nie należy sumować go jako wyniku krajowego.'
      : `Polska, 2025 r. Suma dla wszystkich kategorii: ${format(total)} ${metricName[field]}. Źródło: raport KGP, str. ${key==='months'?'14':key==='days'?'15':'16'}.`;
  }
  category.addEventListener('change',render);
  metric.addEventListener('change',render);
  render();
})();
