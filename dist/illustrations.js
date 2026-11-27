// Compact teaching diagrams used on the overview, system map and lesson pages.
const topicIllustrations = {
  cloud: {
    title: 'A laptop sends an answer to computers in the cloud and gets a reply.',
    paper: '#dceffd',
    drawing: `
      <path fill="#a6c8ed" stroke="none" d="M43 122h233l12 5H31z"/>
      <path fill="#f8fcff" d="M181 82q-20 1-23-14-3-16 14-21 1-22 24-23 16-22 39-9 12 6 14 18 23-3 29 16 16 5 13 19-3 15-20 15z"/>
      <path fill="#85b6df" d="M203 52h47v12h-47zm0 16h47v12h-47z"/>
      <path d="M210 58h12m-12 16h12"/><g fill="#fff" stroke="none"><circle cx="242" cy="58" r="2"/><circle cx="242" cy="74" r="2"/></g>
      <path fill="#668bb7" d="M42 62q0-5 5-5h75q5 0 5 5v48H42z"/>
      <path fill="#f6fcff" d="M49 64h71v40H49z"/>
      <path fill="#cbe8ff" d="M49 64h71v9H49z"/>
      <path d="M58 82h34m-34 8h20"/><path fill="#66ac9d" d="M91 84h20v11H91z"/>
      <path fill="#b9d8ee" d="M42 110h85l13 11q1 3-5 3H33q-5 0-3-3z"/>
      <path d="M72 115h22"/>
      <g stroke="#316d9c" fill="none"><path d="M110 46q18-21 47-16"/><path d="m150 24 9 6-8 5"/><path stroke-dasharray="4 5" d="M191 94q-15 20-48 12"/><path d="m150 101-9 5 5 8"/></g>`
  },
  events: {
    title: 'Numbered order tickets wait on a rail until a worker can pick one up.',
    paper: '#ffead7',
    drawing: `
      <path fill="#e0b89e" stroke="none" d="M39 122h236l-11 5H45z"/>
      <path fill="#7c8d9c" d="M32 40h237v8H32z"/><path d="M44 48v7m68-7v7m67-7v7"/>
      <g transform="rotate(-7 64 75)"><path fill="#f6c276" d="M42 47h48v63l-6-4-6 4-6-4-6 4-6-4-6 4-6-4-6 4z"/><path fill="#465468" d="M59 42h13v12H59z"/><text stroke="none" x="66" y="80">03</text><path d="M51 90h28m-28 7h17"/></g>
      <g><path fill="#ffe6a1" d="M111 47h47v65l-6-4-6 4-6-4-6 4-6-4-6 4-6-4-5 4z"/><path fill="#465468" d="M128 42h13v12h-13z"/><text stroke="none" x="135" y="80">02</text><path d="M120 90h28m-28 7h17"/></g>
      <g transform="rotate(11 210 78)"><path fill="#fff9ed" d="M190 59h49v60l-6-4-6 4-6-4-6 4-6-4-6 4-6-4-7 4z"/><text stroke="none" x="215" y="89">01</text><path d="M200 99h27"/></g>
      <path fill="#eda485" d="m264 115-20-3-10-10q-6-7-10-3-3 3 0 8l6 9-14-6q-5-2-7 1-2 4 3 8l19 12 25 1 10 6 12-16z"/>
      <path fill="#6987ad" d="m268 114 18 10-10 19-19-11z"/>
      <path fill="none" stroke="#98643e" d="m199 26 4 7m9-12 1 9m13-7-4 8"/>`
  },
  storage: {
    title: 'A labeled file folder slides into one drawer of a filing cabinet.',
    paper: '#f3e6c8',
    drawing: `
      <ellipse fill="#dbccab" stroke="none" cx="158" cy="129" rx="103" ry="7"/>
      <path fill="#729494" d="M104 28 207 25l15 10v84l-16 9-104-5z"/>
      <path fill="#abc2b2" d="M101 32h103v94H101z"/><path fill="#d5ddbd" d="M101 32l15-8h94l-6 8z"/>
      <path fill="#9fb7aa" d="M109 38h87v35h-87z"/><path fill="#fff0c8" d="M138 46h28v10h-28z"/><path d="M140 63h24"/>
      <path fill="#425b63" d="M108 79h90v35h-90z"/>
      <path fill="#c6a977" d="m108 84-19 16 78 14 31-30z"/>
      <path fill="#d5b16d" d="m89 94 14-24 22 3 6 6 42 5-7 24z"/>
      <path fill="#ffdd86" d="m83 99 12-22 24 2 5 6 45 5-10 23z"/><path fill="#faf2d5" d="m96 84 27 3-2 6-28-3z"/>
      <path fill="#abc5b8" d="m82 97 84 12v23l-84-13z"/><path fill="#f6e5bf" d="m111 106 28 4v8l-28-4z"/>
      <path fill="#789e90" d="m166 109 32-25v28l-32 20z"/>
      <path stroke="#8c6838" fill="none" d="M46 60q20-15 46 2m-5-10 7 11-13 1"/>`
  },
  security: {
    title: 'An ID badge identifies a person, and a matching key opens a particular lock.',
    paper: '#e0f2e9',
    drawing: `
      <ellipse fill="#bcd7ca" stroke="none" cx="159" cy="127" rx="112" ry="6"/>
      <g transform="rotate(-9 87 77)"><path fill="#e6f8e8" d="M43 48q0-5 6-5h72q6 0 6 5v67q0 6-6 6H49q-6 0-6-6z"/><path fill="#81b7aa" d="M43 49q0-6 6-6h72q6 0 6 6v13H43z"/><path fill="#75919b" d="M76 36h17v15H76z"/><path fill="none" d="m80 35-6-19m15 19 10-19"/><circle fill="#ddb892" cx="66" cy="80" r="8"/><path fill="#64849f" d="M52 104q1-15 14-15t15 15z"/><path d="M89 78h25m-25 9h18m-18 12h20"/></g>
      <path fill="none" stroke="#f1bd57" stroke-width="9" d="m139 93 25-18 5 6m-13 0 4 6"/><circle fill="#f7ce74" cx="135" cy="96" r="10"/><circle fill="#e0f2e9" cx="134" cy="97" r="3"/>
      <path fill="none" stroke="#304455" stroke-width="12" d="M207 72V55c0-27 39-27 39 0v17"/><path fill="none" stroke="#93aeb0" stroke-width="7" d="M207 72V55c0-27 39-27 39 0v17"/>
      <rect fill="#69a998" x="194" y="65" width="63" height="54" rx="9"/><path fill="#354d51" d="M222 89a6 6 0 1 1 8 0l2 12h-12z"/>
      <path stroke="#49857b" fill="none" d="M150 48q22-14 44-3m-5-9 7 10-12 1"/>`
  },
  infra: {
    title: 'A dimensioned blueprint specifies the building that is constructed from it.',
    paper: '#dfecef',
    drawing: `
      <ellipse fill="#b9ced2" stroke="none" cx="159" cy="127" rx="119" ry="7"/>
      <g transform="rotate(-7 92 76)"><path fill="#518aab" d="M36 37q-7-4-7 6v66q0 8 9 8h96V40z"/><path fill="#7aa9c6" d="M32 35q-6 0-6 6v65q2-5 10-3V40q0-5-4-5z"/>
      <g fill="none" stroke="#eef7ee" stroke-width="1.8"><path d="M48 91V68l26-18 26 18v23zm11 0V75h14v16m6-18h11v10H79zM45 99h61m-61-3v6m61-6v6m9-53v43m-3-43h6m-6 43h6"/></g></g>
      <path fill="none" stroke="#4b8193" d="M134 69h28m-8-7 9 7-9 7"/>
      <path fill="#f7db95" d="M181 67v54h72V66l-37-30z"/><path fill="#e4bb76" d="m253 67 16-9v54l-16 9z"/>
      <path fill="#d38068" d="m170 69 46-38 47 38-6 6-41-32-40 32z"/><path fill="#af655d" d="m216 31 19-6 45 34-17 10z"/>
      <path fill="#8eb1b9" d="M190 79h18v19h-18zm29 0h22v42h-22z"/><path d="M199 79v19m-9-10h18"/><circle cx="235" cy="101" r="1.8" fill="#253744"/>`
  },
  delivery: {
    title: 'A parcel travels along a conveyor belt and passes a quality check.',
    paper: '#f9e7d8',
    drawing: `
      <ellipse fill="#dfc8bb" stroke="none" cx="162" cy="128" rx="120" ry="6"/>
      <path fill="#8192a2" d="M66 104h10v21H66zm177 0h10v21h-10z"/><rect fill="#7b8796" x="42" y="83" width="230" height="26" rx="13"/><rect fill="#c3cbd0" x="48" y="88" width="218" height="16" rx="8"/>
      <g fill="#91a6aa"><circle cx="61" cy="96" r="4"/><circle cx="84" cy="96" r="4"/><circle cx="107" cy="96" r="4"/><circle cx="130" cy="96" r="4"/><circle cx="153" cy="96" r="4"/><circle cx="176" cy="96" r="4"/><circle cx="199" cy="96" r="4"/><circle cx="222" cy="96" r="4"/><circle cx="245" cy="96" r="4"/></g>
      <path fill="#e4a76c" d="m96 45 44 4 1 34-45-4z"/><path fill="#efc894" d="m96 45 17-11 45 5-18 10z"/><path fill="#bf865b" d="m140 49 18-10v33l-17 11z"/><path fill="#fcdf9f" d="m111 47 17-11 9 1-17 11v11l-9-1z"/>
      <path d="M103 68l15 1m-15 5 8 1"/><path fill="none" stroke="#9b6851" d="M61 56h21m-28 9h23"/>
      <path fill="#88a7aa" d="M223 82V42h10v40z"/><circle fill="#78ae8b" cx="228" cy="37" r="20"/><path fill="none" stroke="#f3fff1" stroke-width="5" d="m217 37 7 7 14-16"/>
      <path fill="none" stroke="#9b6851" d="M164 64h33m-7-6 8 6-8 6"/>`
  },
  reliability: {
    title: 'A monitor shows a pulse, a sudden spike and recovery to the normal range.',
    paper: '#e0ece8',
    drawing: `
      <ellipse fill="#c2d4cf" stroke="none" cx="162" cy="128" rx="95" ry="6"/>
      <path fill="#728b91" d="M147 96h23l4 21h-32z"/><path fill="#93a8a7" d="M128 118h61l7 7h-76z"/>
      <rect fill="#739592" x="65" y="25" width="181" height="81" rx="9"/><rect fill="#263e45" x="73" y="33" width="164" height="60" rx="5"/>
      <g stroke="#536d71" stroke-width=".9"><path d="M81 48h147M81 64h147M81 80h147M98 39v48m23-48v48m23-48v48m23-48v48m23-48v48m23-48v48"/></g>
      <path stroke="#c3edbb" stroke-width="3.5" fill="none" d="M82 72h24l6-11 7 16 8-36 9 44 8-17 5 4h22l6-13 6 23 8-28 5 18h31"/>
      <circle fill="#c4e3b9" cx="226" cy="100" r="2" stroke="none"/>
      <circle fill="#f1c368" cx="243" cy="34" r="16"/><path d="M243 25v10m0 5v1"/>`
  },
  data: {
    title: 'Mixed raw records pass through a funnel and emerge sorted in a table.',
    paper: '#e4eef8',
    drawing: `
      <ellipse fill="#c0d1de" stroke="none" cx="165" cy="130" rx="107" ry="5"/>
      <g fill="#a4c5e5"><circle cx="88" cy="33" r="7"/><circle cx="128" cy="48" r="5.5"/></g>
      <g fill="#edb679"><path d="m108 16 7 11h-14zm41 12 7 11h-14z"/></g>
      <g fill="#91bca4"><path d="m68 47 7-6 6 7-7 6zm46-13 7-5 5 7-7 5z"/></g>
      <path fill="#8aa9ba" d="M49 55h119l-46 43v21l-25 8V98z"/><path fill="#bdd9e2" d="M49 55q60-8 119 0-58 12-119 0z"/><path fill="none" stroke="#d5edf0" d="m67 67 29 24"/>
      <path fill="none" stroke="#47778e" d="M130 113q27 2 36-23m-11 5 12-7 2 13"/>
      <rect fill="#fcfaf0" x="183" y="51" width="82" height="65" rx="4"/><path fill="#b3c7dd" d="M183 51h82v15h-82z"/><path d="M183 83h82m-82 16h82m-61-32v48"/><g fill="#a4c5e5"><circle cx="193" cy="75" r="4"/></g><path fill="#edb679" d="m193 86 5 9h-10z"/><path fill="#91bca4" d="m193 103 5 4-5 5-5-5z"/><path d="M213 75h35m-35 16h27m-27 16h35"/>`
  },
  spark: {
    title: 'One stack of records is split across three workers that process their portions together.',
    paper: '#eee4fa',
    drawing: `
      <ellipse fill="#d4c5df" stroke="none" cx="154" cy="132" rx="111" ry="5"/>
      <g fill="#eec585"><path d="m111 18 44-7 46 9-43 9z"/><path d="m111 24 44-7 46 9-43 9z"/><path d="m111 30 44-7 46 9-43 9z"/></g>
      <g fill="none" stroke="#776292"><path d="M156 43v10H77v10m79-10h79v10m-79-10v10"/><path d="m72 58 5 6 5-6m69 0 5 6 5-6m69 0 5 6 5-6"/></g>
      ${[77,156,235].map((x,i)=>`<g transform="translate(${x} 0)">
        <path fill="${['#b3a7d9','#95bbb2','#dfad8e'][i]}" d="M-20 104q1-17 20-17t20 17v15h-40z"/>
        <circle fill="${['#d9ad84','#b9856b','#ebc9a2'][i]}" cx="0" cy="83" r="11"/>
        <path fill="#f3cd82" d="M-13 81q1-13 13-13t13 13z"/><path d="M-15 82h30"/>
        <path fill="#728493" d="m-24 105 43-1-4 20h-35z"/><path fill="#b9ced7" d="m-21 124 36 0 11 4h-55z"/><path stroke="#e9e7ee" d="m-6 113 4 3 5-6"/>
      </g>`).join('')}`
  },
  ml: {
    title: 'Past observations on a chart produce a forecast for a future day.',
    paper: '#f8e6de',
    drawing: `
      <ellipse fill="#ddc5b9" stroke="none" cx="154" cy="129" rx="107" ry="5"/>
      <rect fill="#fffbef" x="49" y="21" width="222" height="102" rx="7"/>
      <path fill="#f6e0bb" stroke="none" d="M189 30h73v83h-73z"/><path d="M69 35v68h177"/>
      <g stroke="#d3c9bb" stroke-width="1"><path d="M70 51h184M70 69h184M70 87h184"/></g>
      <path fill="none" stroke="#95727a" stroke-width="2.4" d="m81 91 21-15 19 5 26-19 20 2 16-13"/>
      <g fill="#c78f91"><circle cx="81" cy="91" r="4"/><circle cx="102" cy="76" r="4"/><circle cx="121" cy="81" r="4"/><circle cx="147" cy="62" r="4"/><circle cx="167" cy="64" r="4"/><circle cx="183" cy="51" r="4"/></g>
      <path stroke="#987b4e" stroke-dasharray="3 5" d="M189 31v80"/><path fill="none" stroke="#8d6745" stroke-width="2.6" stroke-dasharray="5 5" d="m184 51 53-17"/>
      <path fill="#ffd168" d="m239 26 3 6 7 1-5 5 1 7-6-3-7 3 1-7-5-5 7-1z"/>
      <path d="M80 105v4m22-4v4m20-4v4m25-4v4m20-4v4m71-4v4"/>`
  },
  rag: {
    title: 'A highlighted passage in an open book supports a cited sentence in an answer.',
    paper: '#e8e8fa',
    drawing: `
      <ellipse fill="#c8c9df" stroke="none" cx="156" cy="125" rx="120" ry="6"/>
      <path fill="#8185af" d="m31 65 51-16 19 5 19-12 49-3 5 67-51 7-19 10-21-5-48 10z"/>
      <path fill="#fff5db" d="M36 57q29-13 57-5l8 7 4 58q-14-11-32-9l-34 8z"/>
      <path fill="#fffbef" d="M101 59q13-17 58-17l7 59q-38-1-61 16z"/>
      <g stroke="#9a9694" stroke-width="1.6" fill="none"><path d="M46 64q22-9 40-3m-39 12q20-8 39-3m-38 12q19-7 39-3m-39 12q16-6 31-4m32-23q18-10 39-11m-38 19q18-10 39-11m-37 28q18-10 39-11"/></g>
      <path stroke="#f4ca70" stroke-width="7" d="M114 80q17-9 36-10"/><path stroke="#756348" stroke-width="1.5" d="M114 80q17-9 36-10"/>
      <path stroke="#746d97" fill="none" d="M149 39q20-18 44-9m-5-8 7 9-11 2"/>
      <path fill="#f4f0ff" d="M199 42h77q5 0 5 6v41q0 6-6 6h-46l-15 14 2-14h-17q-6 0-6-6V48q0-6 6-6z"/>
      <path d="M205 55h63m-63 10h54m-54 11h32"/><rect fill="#f4cf83" x="243" y="71" width="24" height="14" rx="3"/><text stroke="none" x="255" y="82" style="font-size:10px">[1]</text>`
  }
};

function illustration(id) {
  const scene = topicIllustrations[id];
  if (!scene) return '';
  return `<svg class="topic-illustration" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 150" role="img" aria-label="${scene.title}" style="background:${scene.paper}"><title>${scene.title}</title><g stroke="#344452" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><g fill="#344452" font-size="16" font-weight="700" font-family="ui-monospace,monospace" text-anchor="middle">${scene.drawing}</g></g></svg>`;
}
