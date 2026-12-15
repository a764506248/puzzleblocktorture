import React from 'react'

const palette = {
  d: '#4e3556',
  o: '#e57c24',
  f: '#ffa51f',
  y: '#ffda3a',
  l: '#fff697',
  w: '#fff',
  b: '#8f4b2f',
  p: '#364881',
  i: '#6263db',
  a: '#8390ff',
  h: '#c0cdff',
  r: '#f66b83',
  g: '#48dbbe',
  s: '#9eafcd',
  m: '#d2e2f9',
  c: '#effaff',
}

export function Pixel({ rows, colors, className, size = 40 }) {
  const paints = { ...palette, ...colors }
  const groups = {}
  rows.forEach((row, y) =>
    [...row].forEach((k, x) => {
      if (k !== '.') groups[k] = (groups[k] || '') + 'M' + x + ' ' + y + 'h1v1h-1z'
    }),
  )
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      viewBox={`0 0 ${Math.max(...rows.map((r) => r.length))} ${rows.length}`}
      shapeRendering="crispEdges"
    >
      {Object.entries(groups).map(([k, path]) => (
        <path key={k} fill={paints[k]} d={path} />
      ))}
    </svg>
  )
}

export const trophy = [
  '....dddddddddddddd....',
  '....dlllllllllllyd....',
  '.ddddoyyyyyyyyyfodddd.',
  'dlyydylwwyyyyyfyfdyyld',
  'dy..dylwyyyyyyfyfd..yd',
  'df..dylwyyyyyyfyfd..fd',
  'dyd.dylyyyyyyyfyfd.dyd',
  '.dyd.dylyyyyyfyfd.dyd.',
  '..dydyflyyyyyfyfddyd..',
  '...dddfylyyyfyfyddd...',
  '.....ddffyyyffodd.....',
  '.......doffffod.......',
  '........dddddd........',
  '.........dlfd.........',
  '.........dyfd.........',
  '........dlyyfd........',
  '......dddddddddd......',
  '......dbbbbbbbbd......',
  '.....dbblyyyyobbd.....',
  '.....dbboooooobbd.....',
  '.....dddddddddddd.....',
]
export const crown = [
  '........dd........',
  '.......dlyd.......',
  '.dd....dyfd....dd.',
  'dlyd..dyllyd..dlyd',
  'dylyddylwwlyddylfd',
  '.dyyyyyyyyyyyyyfd.',
  '.dyllyyyyryyylyfd.',
  '.dyyyyyyrrryyyffd.',
  '..dffyyyyryyffod..',
  '..dddddddddddddd..',
  '..dlyyyyyyyyyyfd..',
  '..dffffffffffood..',
  '..dddddddddddddd..',
]
export const pad = [
  '...ppppp....ppppp...',
  '..phhhhpppppphhhap..',
  '.phwaaaaaaaaaaaaiip.',
  '.phaaappaaaaaarraip.',
  '.phaappppaaaaarrapp.',
  'phapppppppaaaggaaaip',
  'phaaappppaaaaggaaaip',
  'phaaaappaaaaaaaaaiip',
  'paaaaiippppppiiaaaip',
  'paaiipp......ppiiaip',
  'piipp..........ppiip',
  '.pp..............pp.',
]
const medal = [
  '..ppp...ppp..',
  '..prrp.prrp..',
  '...prrprrp...',
  '...ppddddp...',
  '..ddllllldd..',
  '.dlyyyyyyyfd.',
  '.dyyylllyyfd.',
  '.dyylwwwlyfd.',
  '.dyyylllyyfd.',
  '.dfyyyyyyyod.',
  '..dofffffod..',
  '....ddddd....',
]
export function Medal({ rank }) {
  const colors = [
    {},
    { d: '#90612e', p: '#a74760' },
    { p: '#4c6cc4', r: '#79afff', d: '#637394', l: '#f5fbff', y: '#d6e2f7', f: '#abbcdc', o: '#8a9cbc' },
    { p: '#a44645', r: '#ff876a', d: '#a15835', l: '#ffdaae', y: '#ffae6a', f: '#eb884a', o: '#dc663a' },
  ]
  return <Pixel rows={medal} colors={colors[rank]} size={29} />
}

const faces = [
  [
    '..dd....dd..',
    '..dod..dod..',
    '..dooddoood.',
    '.doyooooyod.',
    '.dooooooood.',
    'doooooooooood',
    'doodoooodoood',
    'doodowwwdood',
    'drrwwddwwrrd',
    '.dwwwwwwwwd.',
    '..dddddddd..',
  ],
  [
    '....pppp....',
    '..ppahhapp..',
    '.pahhaaaaap.',
    'pahaaaaaaaap',
    'paaaappaaaap',
    'paapwwwwpaap',
    'papwpwwpwpap',
    'pipwpffpwpip',
    'pipwwffwwpip',
    '.ppwwwwwwpp.',
    '...pppppp...',
  ],
  [
    '.ddd....ddd.',
    'dgggddddgggd',
    'dgwggggggwgd',
    'dgdggggggdgd',
    '.dggggggggd.',
    'dggggggggggd',
    'dgrrgddgrrgd',
    'dgwwwwwwwwgd',
    '.dwwwwwwwwd.',
    '..dddddddd..',
  ],
  [
    '..dd....dd..',
    '.dwwd..dwwd.',
    '.dwrd..drwd.',
    '.dwrd..drwd.',
    '.dwwddddwwd.',
    '.dwwwwwwwwd.',
    'dwwwwwwwwwwd',
    'dwwdwwwwdwwd',
    'drrwwddwwrrd',
    '.dwwwwwwwwd.',
    '..dddddddd..',
  ],
  [
    '....dddd....',
    '..ddyyyydd..',
    '.dyllyyyyyd.',
    '.dyyyyyyyyd.',
    'dyyydyyydyyd',
    'dyyydyyydyyd',
    'dyrryffyrryd',
    'dyyyffffyyyd',
    '.dyyyyyyyyd.',
    '..dddddddd..',
  ],
  [
    '.ddd....ddd.',
    'dfffddddfffd',
    'dfdffffffdfd',
    '.dffffffffd.',
    'dffffffffffd',
    'dffdffffdffd',
    'dfffdwwdfffd',
    'drrwwddwwrrd',
    '.dfwwwwwwfd.',
    '..dddddddd..',
  ],
]
const tints = ['#ffead2', '#e2ebff', '#d1f6e8', '#ffe2f0', '#fff3c5', '#f7e6da', '#f1e3ff', '#d4f3ff']
export function Avatar({ id }) {
  const n = id % 8
  return (
    <span className="avatar" style={{ background: tints[n] }}>
      <Pixel
        size={25}
        rows={faces[n % 6]}
        colors={
          n === 6
            ? { o: '#bb92fa', y: '#edd2ff' }
            : n === 7
              ? { a: '#6bd1ea', i: '#4f97c8' }
              : n === 5
                ? { f: '#c98757' }
                : {}
        }
      />
    </span>
  )
}

export function Spark({ x, y, size = 20, white = false }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 10 10">
      <path fill={white ? 'white' : '#ffb83d'} d="M4 0h2v3h1v1h3v2H7v1H6v3H4V7H3V6H0V4h3V3h1z" />
      <path fill={white ? '#fff' : '#fff583'} d="M4 3h2v4H4z" />
    </svg>
  )
}

const sets = [
  ['#8c75de', '#b39aff', '#dacbff', '#a187f3'],
  ['#33b7ac', '#61dfc3', '#acffe2', '#4ecbb7'],
  ['#f59d49', '#ffbf54', '#ffe593', '#ffb241'],
  ['#ec7d99', '#ffa0b0', '#ffd2d5', '#ff8fa8'],
  ['#6094e2', '#83b8ff', '#c0e3ff', '#75a8f4'],
]
function Tiles({ grid, x, y, s = 24 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s / 24})`}>
      {grid.map((row, i) =>
        [...row].map((v, j) => {
          if (v === '.') return null
          const [edge, base, light, shade] = sets[+v]
          return (
            <g transform={`translate(${j * 23} ${i * 23})`} key={i + '-' + j}>
              <path fill={edge} d="M2 0h20v2h2v20h-2v2H2v-2H0V2h2z" />
              <path fill={base} d="M2 2h20v19H2z" />
              <path fill={light} d="M2 2h20v3H5v12H2z" />
              <path fill={shade} d="M19 5h3v16H2v-4h17z" />
              <path fill="white" opacity=".74" d="M5 5h4v3H5z" />
            </g>
          )
        }),
      )}
    </g>
  )
}
function Cloud({ x, y, s = 1 }) {
  const path = 'M0 40h8V29h18v-9h9V8h14V0h31v7h10v13h20v7h8v10h14v10H0Z'
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={path} fill="#b7dcff" transform="translate(0 5)" />
      <path d={path} fill="#fff" />
      <path d="M0 40h33v-5h12v6h32v-6h16V24h11v6h11v9h17v8H0z" fill="#e7f6ff" />
    </g>
  )
}
function Hills({ flip }) {
  return (
    <g transform={flip ? 'translate(1440 0) scale(-1 1)' : ''}>
      <path fill="#c1e3ff" d="M0 234h32v30h24v28h21v-15h26v-32h22v-20h30v31h18v30h39v16h42v-22h64v275H0z" />
      <path fill="#a4d1f9" d="M0 278h29v31h19v20h32v-15h25v-18h30v37h35v-17h24v-14h41v69h48v160H0z" />
      <path fill="#8ededa" d="M0 355h31v-16h15v-12h27v14h16v24h56v-13h29v20h49v-18h60v159H0z" />
      <path fill="#70cdca" d="M0 368h41v22h24v17h17v8h38v-15h27v-19h20v-11h22v18h65v145H0z" />
      <path fill="#acf1c7" d="M0 433h24v-15h16v-9h21v19h35v-5h12v-12h26v7h14v10h66v-9h55v80H0z" />
      <path fill="#71d5b1" d="M0 458h55v-14h19v-8h29v9h18v17h54v-14h46v-9h24v52H0z" />
    </g>
  )
}
export function Landscape() {
  return (
    <div className="landscape" aria-hidden="true">
      <svg className="sky" viewBox="0 0 1440 440" fill="none">
        <Cloud x={-60} y={56} s={1.68} />
        <Cloud x={186} y={150} s={0.9} />
        <Cloud x={402} y={42} s={0.48} />
        <Cloud x={973} y={64} s={0.66} />
        <Cloud x={1310} y={37} s={1.6} />
        <Cloud x={1116} y={164} s={1.04} />
        <Cloud x={-80} y={278} s={2.45} />
        <Cloud x={1250} y={269} s={2.6} />
        <Tiles grid={['000', '.0.']} x={293} y={62} s={26} />
        <Tiles grid={['.11', '11.']} x={1088} y={88} s={25} />
        <Tiles grid={['2.', '2.', '22']} x={76} y={181} s={22} />
        <Tiles grid={['33', '33']} x={1301} y={195} s={23} />
        {[
          [192, 55],
          [405, 159],
          [1025, 139],
          [1225, 90],
          [104, 310],
          [1360, 287],
          [629, 47],
          [794, 81],
          [220, 240],
          [1184, 246],
        ].map(([x, y], i) => (
          <Spark key={x} x={x} y={y} size={i % 3 === 0 ? 23 : 16} />
        ))}
        {[
          [54, 150],
          [262, 109],
          [364, 206],
          [489, 94],
          [938, 35],
          [1040, 203],
          [1248, 138],
          [1370, 128],
          [143, 230],
          [614, 83],
          [806, 32],
          [1140, 44],
        ].map(([x, y], i) => (
          <Spark key={x} x={x} y={y} size={i % 2 ? 13 : 21} white />
        ))}
      </svg>
      <svg className="tiny-sky" viewBox="0 0 390 200">
        <Cloud x={-22} y={49} s={0.55} />
        <Cloud x={341} y={44} s={0.65} />
        <Tiles grid={['000', '.0.']} x={65} y={24} s={14} />
        <Tiles grid={['.11', '11.']} x={289} y={36} s={14} />
        <Spark x={128} y={50} size={13} />
        <Spark x={243} y={24} size={18} />
        <Spark x={22} y={136} white />
        <Spark x={351} y={156} white />
      </svg>
      <svg className="hills" viewBox="0 0 1440 485" preserveAspectRatio="none">
        <Hills />
        <Hills flip />
        <path fill="#bbefd9" d="M0 474h190v-9h77v-10h80v9h73v9h590v-12h66v-8h78v12h76v7h210v13H0z" />
      </svg>
      <svg className="stack left" viewBox="0 0 200 240">
        <Tiles grid={['.22...', '.22...', '000.4.', '30..4.', '33114.', '311444']} x={-12} y={34} s={30} />
        <Shrub />
      </svg>
      <svg className="stack right" viewBox="0 0 200 240">
        <Tiles grid={['....1.', '...11.', '...130', '..3330', '.44220', '444220']} x={36} y={34} s={30} />
        <g transform="translate(200 0) scale(-1 1)">
          <Shrub />
        </g>
      </svg>
    </div>
  )
}
function Shrub() {
  return (
    <g>
      <path fill="#51c6a1" d="M0 183h24v9h9v10h19v-9h13v-6h19v8h8v17h19v-9h21v8h9v11h24v18H0z" />
      <path
        fill="#85e3af"
        d="M0 182h25v8h10v10H16v-5H0zm53 10h9v-7h22v7h10v7H80v-5H66v6H53zm57 10h24v8h-24z"
      />
      {[10, 64, 110].map((x, i) => (
        <g key={x} transform={`translate(${x} ${212 + i * 5})`}>
          <path fill="#279e87" d="M8 0h4v11H8zm-6 3h6v5H2z" />
          <path fill={i === 1 ? '#ff8592' : 'white'} d="M6-14h7v6h6v6h-6v6H6v-6H0v-6h6z" />
          <path fill="#ffbd43" d="M6-8h7v6H6z" />
        </g>
      ))}
    </g>
  )
}
