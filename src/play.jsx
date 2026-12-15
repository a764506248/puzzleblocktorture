import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Lightbulb,
  RotateCcw,
  Scissors,
  Trophy,
  X,
  Recycle,
  Flag,
  LayoutGrid,
  Undo2,
  Hand,
  Check,
} from 'lucide-react'
import { Pixel, trophy } from './art'
import { puzzle, boardOf, move, cut, split, complete, fits, hint } from './puzzle'
import { XLink } from './social'
import './play.css'
import { challengeBoard } from './challenge'
import { useChallenge, DailyHeader, DailyResult, DailyTimes, Themes } from './daily'

export const colors = [
  ['#ff9ba8', '#d5627b', '#ffd4c7'],
  ['#63dcb6', '#249d92', '#aaffd7'],
  ['#ffca5b', '#db8834', '#ffeb95'],
  ['#b497ff', '#8061d2', '#e4cdff'],
  ['#75bbff', '#427ed1', '#bef0ff'],
  ['#ffa578', '#d57756', '#ffd7ac'],
  ['#d3e971', '#91b353', '#efffbd'],
  ['#9aabff', '#6b78cc', '#c3d1ff'],
]
const unit = 60

// The outline is drawn before the centers and connecting bands, so neighboring
// squares share a continuous edge but disconnected pieces remain distinct.
function Patch({ piece: p, happy = false, focus = false, target = false, hover = false }) {
  const [fill, edge, light] = colors[p.color]
  const links = []
  for (const c of p.cells) {
    for (const b of p.cells) {
      if (b.x === c.x + 1 && b.y === c.y) links.push([c.x * unit + 40, c.y * unit + 4, 40, 52])
      if (b.x === c.x && b.y === c.y + 1) links.push([c.x * unit + 4, c.y * unit + 40, 52, 40])
    }
  }
  const face = p.cells.reduce((best, c) => {
    const score = (v) => Math.hypot(v.x - (p.w - 1) / 2, v.y - (p.h - 1) / 2)
    return score(c) < score(best) ? c : best
  })
  return (
    <g className={focus ? 'glowing' : ''} data-patch={p.id}>
      {p.cells.map(({ x, y }, i) => (
        <rect key={i} x={unit * x + 1} y={unit * y + 1} width="58" height="58" rx="12" fill={edge} />
      ))}
      {links.map(([x, y, w, h], i) => (
        <rect key={i} x={x - 3} y={y - 3} width={w + 6} height={h + 6} fill={edge} />
      ))}
      {p.cells.map(({ x, y }, i) => (
        <rect key={i} x={unit * x + 4} y={unit * y + 4} width="52" height="49" rx="9" fill={fill} />
      ))}
      {links.map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h - 3} fill={fill} />
      ))}
      {p.cells
        .filter((c) =>
          [
            [1, 1],
            [0, 1],
            [1, 0],
          ].every(([dx, dy]) => p.cells.some((b) => b.x === c.x + dx && b.y === c.y + dy)),
        )
        .map((c) => (
          <rect
            key={c.x + '-' + c.y}
            x={(c.x + 1) * unit - 12}
            y={(c.y + 1) * unit - 14}
            width="24"
            height="24"
            fill={fill}
          />
        ))}
      {p.cells.map(({ x, y }, i) => (
        <g key={i} transform={`translate(${x * unit} ${y * unit})`}>
          <rect
            x="6"
            y="6"
            width="48"
            height="45"
            rx="8"
            fill="none"
            stroke="#fff"
            strokeWidth="1.6"
            strokeDasharray="4 5"
            opacity=".53"
          />
          <path d="M11 19v-4q0-4 4-4h7" fill="none" stroke={light} strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
      <g
        transform={`translate(${face.x * unit + 30} ${face.y * unit + 29})`}
        stroke="#363454"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      >
        {happy ? <path d="M-16-2q4-7 8 0 M8-2q4-7 8 0" /> : <path d="M-11-5v5 M11-5v5" />}
        {hover ? (
          <circle cy="7" r="3" fill="#363454" />
        ) : (
          <path d={target ? 'M-5 8q5-6 10 0' : 'M-5 5q5 6 10 0'} strokeWidth="3" />
        )}
        <path d="M-18 5h5 M13 5h5" stroke="#ef6e80" strokeWidth="5" opacity=".8" />
      </g>
    </g>
  )
}
function Tile({ p, ...args }) {
  return (
    <svg viewBox={`0 0 ${unit * p.w} ${unit * p.h}`} aria-hidden="true">
      <Patch piece={p} {...args} />
    </svg>
  )
}

function Cutter({ p, t, close, onCut, guide }) {
  const dialog = useRef()
  const origin = useRef()
  const [seam, setSeam] = useState(guide)
  const [invalid, setInvalid] = useState(false)
  useEffect(() => {
    dialog.current.showModal()
  }, [])
  const point = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    return { x: ((e.clientX - box.left) * p.w) / box.width, y: ((e.clientY - box.top) * p.h) / box.height }
  }
  function lineAt(e) {
    const end = point(e),
      start = origin.current
    const dx = Math.abs(end.x - start.x),
      dy = Math.abs(end.y - start.y)
    if (Math.max(dx, dy) < 0.37) return null
    const axis = dx > dy ? 'y' : 'x'
    const line = Math.round((start[axis] + end[axis]) / 2)
    if (Math.abs(start[axis] - end[axis]) > 0.65 || !split(p, axis, line)) return null
    return { axis, line }
  }
  const vertical = seam?.axis === 'x'
  return (
    <dialog ref={dialog} className="cut-dialog" onCancel={close}>
      <section>
        <button className="close" onClick={close} aria-label={t('Close', '关闭', '閉じる', '닫기')}>
          <X />
        </button>
        <h2>
          <Scissors />
          {t('Cut a piece', '裁切拼块', 'ピースを切る', '조각 자르기')}
        </h2>
        <p>
          {t(
            'Drag along a seam to split the piece in two. Release to cut.',
            '沿格子间的缝隙横向或纵向划动，松手切成两块。',
            'マスの境目を縦か横になぞり、指を離すと二つに分かれます。',
            '칸 사이를 가로나 세로로 그은 뒤 손을 떼면 두 조각으로 나뉩니다.',
          )}
        </p>
        <svg
          className="cut-piece"
          style={{ width: Math.min(290, 80 * p.w, (260 * p.w) / p.h) }}
          viewBox={`0 0 ${unit * p.w} ${unit * p.h}`}
          onPointerDown={(e) => {
            if (!e.isPrimary) return
            origin.current = point(e)
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            if (e.isPrimary && origin.current) setSeam(lineAt(e))
          }}
          onPointerCancel={() => {
            origin.current = null
            setSeam(guide)
          }}
          onPointerUp={(e) => {
            if (!e.isPrimary || !origin.current) return
            const chosen = lineAt(e)
            origin.current = null
            if (chosen) onCut(chosen)
            else {
              setInvalid(true)
              setSeam(guide)
            }
          }}
        >
          <Patch piece={p} target />
          {seam && (
            <line
              stroke="#30335a"
              strokeWidth="4"
              strokeDasharray="8 4"
              x1={vertical ? seam.line * unit : 0}
              x2={vertical ? seam.line * unit : p.w * unit}
              y1={vertical ? 0 : seam.line * unit}
              y2={vertical ? p.h * unit : seam.line * unit}
            />
          )}
        </svg>
        {invalid && (
          <p role="status">
            {t(
              'Follow a straight seam that leaves two connected shapes.',
              '请沿直线裁切，切出的两块各自都要连成一片。',
              'まっすぐ切り、両側がそれぞれ一つにつながるようにしてください。',
              '직선으로 자르세요. 양쪽 조각은 각각 한 덩어리로 이어져야 해요.',
            )}
          </p>
        )}
        <button className="cancel-cut" onClick={close}>
          {t('Cancel', '取消', 'キャンセル', '취소')}
        </button>
      </section>
    </dialog>
  )
}

const onTable = (p) => !p.pos && !p.recycled
const inside = (el, x, y) => {
  const b = el.getBoundingClientRect()
  return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom
}

export function Daily({ t, chime }) {
  const daily = useChallenge(t)
  return <Game key={daily.id} t={t} chime={chime} daily={daily} />
}

export function Game({ daily, t, chime }) {
  const [game, setGame] = useState(() =>
    daily ? challengeBoard(daily.id) : puzzle(Math.min(500, Number(localStorage.patchBest || 0) + 1)),
  )
  const history = useRef([])
  const [advice, setAdvice] = useState(null)
  const [selected, setSelected] = useState(null)
  const [tool, setTool] = useState(false)
  const [cutting, setCutting] = useState(null)
  const [drag, setDrag] = useState(null)
  const [message, setMessage] = useState('')
  const grab = useRef()
  const board = useRef(),
    bench = useRef(),
    bin = useRef()
  const { size, level, pieces, moves, cuts } = game
  const slots = boardOf(game)
  const filled = slots.filter((v) => v !== null).length
  const full = filled === size * size
  const won = complete(game)
  const picked = pieces[selected]
  const loose = pieces.filter(onTable)
  function undo() {
    if (!history.current.length || won) return
    clear()
    setGame(history.current.pop())
    chime()
  }
  function clear() {
    setTool(false)
    setCutting(null)
    setAdvice(null)
    setMessage('')
    setSelected(null)
    setDrag(null)
    grab.current = null
  }
  function apply(next) {
    clear()
    if (game === next) return
    if (daily) history.current.push(game)
    setGame(next)
    const win = complete(next)
    chime(win)
    if (win) {
      if (daily) daily.finish(next)
      else localStorage.patchBest = Math.max(level, Number(localStorage.patchBest || 0))
    }
  }
  function start(n) {
    clear()
    history.current = []
    daily?.reset()
    setGame(daily ? challengeBoard(daily.id) : puzzle(n))
  }
  function select(p) {
    if (tool) {
      if (p.pos || p.cells.length === 1) {
        setMessage(
          t(
            'Choose a loose piece with at least two squares.',
            '请选择工作台上至少含两格的拼块。',
            '作業台から 2 マス以上のピースを選んでください。',
            '작업대에서 두 칸 이상인 조각을 고르세요.',
          ),
        )
        return
      }
      setCutting(p)
      return
    }
    setAdvice(null)
    setMessage('')
    setSelected(p.id === selected ? null : p.id)
  }
  function begin(e, p, box) {
    if (!e.isPrimary || e.button !== 0 || won || grab.current) return
    e.stopPropagation()
    daily?.begin()
    if (tool) {
      if (p.pos) select(p)
      return
    }
    const b = board.current.getBoundingClientRect()
    const cell = b.width / size
    const offsetX = p.pos ? (e.clientX - b.left) / cell - p.pos.x : ((e.clientX - box.left) * p.w) / box.width
    const offsetY = p.pos ? (e.clientY - b.top) / cell - p.pos.y : ((e.clientY - box.top) * p.h) / box.height
    grab.current = { id: p.id, x: e.clientX, y: e.clientY, offsetX, offsetY, cell, pointer: e.pointerId }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function track(e, final = false) {
    const g = grab.current
    if (!g || e.pointerId !== g.pointer) return
    const p = pieces[g.id]
    const x = e.clientX,
      y = e.clientY
    if (!g.started && Math.hypot(x - g.x, y - g.y) < 5) {
      if (final) {
        grab.current = null
        select(p)
      }
      return
    }
    g.started = true
    const b = board.current.getBoundingClientRect()
    const left = x - g.offsetX * g.cell,
      top = y - g.offsetY * g.cell
    const pos = { x: Math.round((left - b.left) / g.cell), y: Math.round((top - b.top) / g.cell) }
    const valid = fits(game, p, pos)
    const recycle = inside(bin.current, x, y)
    if (!final) {
      setDrag({ ...g, left, top, pos, valid, recycle })
      return
    }
    grab.current = null
    setDrag(null)
    if (recycle) apply(move(game, p.id, 'bin'))
    else if (valid) apply(move(game, p.id, pos))
    else if (p.pos && inside(bench.current, x, y)) apply(move(game, p.id, null))
    else if (inside(board.current, x, y))
      setMessage(
        t(
          'Try an empty space that fits the whole piece.',
          '这里放不下，请换个空位。',
          'ピース全体が収まる空きを探しましょう。',
          '조각 전체가 들어갈 빈자리를 찾으세요.',
        ),
      )
  }
  function tapBoard(e) {
    if (!picked || tool) return
    const b = board.current.getBoundingClientRect()
    const x = Math.floor(((e.clientX - b.left) * size) / b.width),
      y = Math.floor(((e.clientY - b.top) * size) / b.height)
    const pos = picked.cells.map((c) => ({ x: x - c.x, y: y - c.y })).find((pos) => fits(game, picked, pos))
    if (pos) apply(move(game, picked.id, pos))
    else
      setMessage(
        t(
          'No room here. Try another square.',
          '这里放不下，请换个位置。',
          'ここには置けません。別のマスを試しましょう。',
          '여기는 놓을 수 없어요. 다른 칸을 선택하세요.',
        ),
      )
  }
  function showHint() {
    daily?.begin()
    const h = hint(game)
    clear()
    setAdvice(h)
    if (h?.type === 'cut') setTool(true)
  }
  const tips = {
    place: t(
      'Fit the glowing piece into the marked squares.',
      '将发光的拼块放到标记处。',
      '光るピースを印の付いた場所に置きましょう。',
      '빛나는 조각을 표시된 칸에 놓으세요.',
    ),
    remove: t(
      'Move the glowing piece back to the workbench.',
      '把发光的拼块拖回工作台。',
      '光るピースを作業台に戻しましょう。',
      '빛나는 조각을 작업대로 옮기세요.',
    ),
    cut: t(
      'Tap the glowing piece, then slice along the dashed line.',
      '点击发光的拼块，再沿虚线划开。',
      '光るピースを選んで破線に沿って切りましょう。',
      '빛나는 조각을 누르고 점선을 따라 자르세요.',
    ),
    bin: t(
      'Recycle the glowing piece.',
      '请回收发光的余块。',
      '光るピースを回収しましょう。',
      '빛나는 조각을 수거하세요.',
    ),
    reset: t(
      'Restart to restore the pieces used by the suggested solution.',
      '提示所需的拼块已被裁切或回收，重开可恢复。',
      '必要なピースがありません。やり直すと元に戻ります。',
      '필요한 조각을 이미 자르거나 수거했어요. 처음부터 다시 시작하세요.',
    ),
  }
  const help =
    message ||
    tips[advice?.type] ||
    (tool
      ? t(
          'Choose a piece on the workbench to cut.',
          '选择工作台上的一块拼块进行裁切。',
          '作業台から切るピースを選びましょう。',
          '작업대에서 자를 조각을 고르세요.',
        )
      : full
        ? t(
            'The tray is full! Recycle the remaining pieces.',
            '棋盘已填满！把余块拖到回收区。',
            '全マス完成！余ったピースを回収しましょう。',
            '모든 칸을 채웠어요! 남은 조각을 수거하세요.',
          )
        : t(
            'Drag pieces into the tray, then recycle the leftovers.',
            '拖动拼块填满棋盘，再回收所有余块。',
            '枠を埋めて、余ったピースを回収しましょう。',
            '판을 채우고 남은 조각을 수거하세요.',
          ))
  const ghost = drag?.valid ? drag : !drag && advice?.type === 'place' ? advice : null
  return (
    <main className={daily ? 'workshop daily' : 'workshop'} data-theme={daily?.theme}>
      <section
        className="panel work-panel"
        onPointerMove={(e) => track(e)}
        onPointerUp={(e) => track(e, true)}
        onPointerCancel={() => {
          grab.current = null
          setDrag(null)
        }}
      >
        {daily ? (
          <DailyHeader daily={daily} />
        ) : (
          <div className="work-title">
            <h1>
              <Flag fill="#7887ff" size={26} />
              {t('Level ', '第 ', 'レベル ', '레벨 ') + level + t('', ' 关', '', '')}
            </h1>
            <span>
              <Trophy size={17} />
              {t('Best', '最高关卡', '最高レベル', '최고 레벨')} {localStorage.patchBest || 0}
            </span>
          </div>
        )}
        <div className="work-body">
          <div className="tray-area">
            <div className="part-title">
              <h2>
                <LayoutGrid size={19} />
                {t('Tray', '拼图盘', 'トレイ', '퍼즐판')}
              </h2>
              <b className={full ? 'filled' : ''}>
                {filled} / {slots.length}
              </b>
            </div>
            <div className="wood">
              <svg
                className="tray"
                ref={board}
                viewBox={`0 0 ${size * unit} ${size * unit}`}
                onPointerDown={(e) => {
                  const target = e.target.closest('[data-patch]')
                  if (target) begin(e, pieces[Number(target.dataset.patch)])
                  else tapBoard(e)
                }}
              >
                {slots.map((_, i) => (
                  <rect
                    key={i}
                    x={(i % size) * unit + 1}
                    y={Math.floor(i / size) * unit + 1}
                    width="58"
                    height="58"
                    rx="5"
                    fill={((i % size) + Math.floor(i / size)) % 2 ? '#ffebcb' : '#fff2db'}
                  />
                ))}
                {pieces
                  .filter((p) => p.pos)
                  .map((p) => (
                    <g
                      key={p.id}
                      transform={`translate(${p.pos.x * unit} ${p.pos.y * unit})`}
                      opacity={drag?.id === p.id ? 0.24 : 1}
                    >
                      <Patch piece={p} happy focus={advice?.id === p.id || selected === p.id} />
                    </g>
                  ))}
                {ghost &&
                  pieces[ghost.id].cells.map(({ x, y }, i) => (
                    <rect
                      key={i}
                      x={(ghost.pos.x + x) * unit + 3}
                      y={(ghost.pos.y + y) * unit + 3}
                      width="54"
                      height="54"
                      rx="8"
                      fill="#8580ff55"
                      stroke="#5f5cd9"
                      strokeDasharray="6 4"
                      strokeWidth="3"
                      pointerEvents="none"
                    />
                  ))}
              </svg>
            </div>
            <div className="game-tools">
              <button onClick={() => start(level)}>
                <RotateCcw />
                {t('Restart', '重开', 'やり直す', '다시')}
              </button>
              <button onClick={showHint}>
                <Lightbulb />
                {t('Hint', '提示', 'ヒント', '힌트')}
              </button>
              {daily && (
                <button disabled={!history.current.length} onClick={undo}>
                  <Undo2 />
                  {t('Undo', '撤销', '戻す', '취소')}
                </button>
              )}
              {level > 1 && (
                <button
                  aria-pressed={tool}
                  disabled={!cuts}
                  onClick={() => {
                    clear()
                    if (!tool) {
                      daily?.begin()
                      setTool(true)
                      if (picked && onTable(picked) && picked.cells.length > 1) setCutting(picked)
                    }
                  }}
                >
                  <Scissors />
                  {t('Cut', '裁切', '切る', '자르기')} ×{cuts}
                </button>
              )}
            </div>
          </div>
          <div className="parts-area">
            <div className="part-title">
              <h2>
                <Hand size={19} />
                {t('Workbench', '工作台', '作業台', '작업대')}
              </h2>
              <b>
                {loose.length} {t(loose.length === 1 ? 'piece' : 'pieces', '块', '個', '개')}
              </b>
            </div>
            <div
              className="bench"
              ref={bench}
              style={{ '--rows': Math.ceil(pieces.length / 3) }}
              onClick={(e) => {
                if (e.target === bench.current && picked?.pos) apply(move(game, selected, null))
              }}
            >
              {pieces.map((p) =>
                onTable(p) ? (
                  <button
                    key={p.id}
                    className={'piece' + (advice?.id === p.id || selected === p.id ? ' chosen' : '')}
                    aria-label={t('Piece ', '拼块 ', 'ピース ', '조각 ') + (p.id + 1)}
                    aria-pressed={selected === p.id}
                    style={{ opacity: drag?.id === p.id ? 0.22 : 1 }}
                    onPointerDown={(e) =>
                      begin(e, p, e.currentTarget.querySelector('svg').getBoundingClientRect())
                    }
                    onClick={(e) => {
                      if (tool || e.detail === 0) {
                        daily?.begin()
                        select(p)
                      }
                    }}
                  >
                    <div
                      style={{
                        aspectRatio: p.w + '/' + p.h,
                        width: 'min(92%, ' + p.w * 43 + 'px, ' + (p.w / p.h) * 90 + 'cqh)',
                      }}
                    >
                      <Tile p={p} target={tool} />
                    </div>
                  </button>
                ) : (
                  <button
                    key={'slot' + p.id}
                    className="empty-slot"
                    aria-label={
                      p.pos
                        ? t('Return piece ', '取回拼块 ', 'ピースを戻す ', '조각 되돌리기 ') + (p.id + 1)
                        : t('Recycled', '已回收', '回収済み', '수거 완료')
                    }
                    disabled={p.recycled}
                    onClick={() => apply(move(game, p.id, null))}
                  >
                    {p.pos ? (
                      <>
                        <Check className="slot-check" />
                        <Undo2 className="slot-undo" />
                      </>
                    ) : (
                      <Recycle />
                    )}
                  </button>
                ),
              )}
            </div>
            <button
              ref={bin}
              className={'recycler' + (drag?.recycle || full ? ' ready' : '')}
              onClick={() =>
                picked
                  ? apply(move(game, selected, 'bin'))
                  : setMessage(
                      t(
                        'Drag a spare piece here to recycle it.',
                        '将余块拖到这里回收。',
                        '余ったピースをここにドラッグしてください。',
                        '남은 조각을 여기로 끌어 놓으세요.',
                      ),
                    )
              }
            >
              <Recycle size={23} />
              {t('Recycle', '回收区', '回収', '수거함')}
            </button>
          </div>
        </div>
        <div className="work-foot" role="status">
          <span>{help}</span>
          <strong>
            {moves} {t('moves', '步', '手', '수')}
          </strong>
        </div>
        {daily && <Themes daily={daily} />}
        {cutting && (
          <Cutter
            t={t}
            p={cutting}
            close={clear}
            guide={advice?.id === cutting.id ? advice : null}
            onCut={(s) => apply(cut(game, cutting.id, s.axis, s.line))}
          />
        )}
        {drag && (
          <div
            className="moving"
            style={{ left: drag.left, top: drag.top, width: pieces[drag.id].w * drag.cell }}
          >
            <Tile p={pieces[drag.id]} hover={drag.recycle} />
          </div>
        )}
        {won && (
          <div className="win-cover">
            <div className="win" role="status">
              <Pixel rows={trophy} size={62} />
              <h2>{t('Perfect fit!', '挑战成功！', 'クリア！', '성공!')}</h2>
              {daily ? (
                <DailyResult daily={daily} moves={moves} />
              ) : (
                <>
                  <p>
                    {moves} {t('moves', '步', '手', '수')}
                  </p>
                  {level < 500 && (
                    <button className="primary" onClick={() => start(level + 1)}>
                      {t('Next level', '下一关', '次のレベル', '다음 레벨')}
                      <ArrowRight size={19} />
                    </button>
                  )}
                  <XLink
                    t={t}
                    text={t(
                      `I cleared Puzzle Tower Practice level ${level} in ${moves} moves!`,
                      `我用 ${moves} 步通过了方块拼图练习第 ${level} 关！`,
                      `Puzzle Tower の練習レベル ${level} を ${moves} 手でクリア！`,
                      `Puzzle Tower 연습 레벨 ${level}을 ${moves}수 만에 클리어!`,
                    )}
                    url={location.origin + t('/practice', '/zh/practice', '/ja/practice', '/ko/practice')}
                  />
                  <a
                    href={t(
                      '/leaderboard?mode=practice',
                      '/zh/leaderboard?mode=practice',
                      '/ja/leaderboard?mode=practice',
                      '/ko/leaderboard?mode=practice',
                    )}
                  >
                    <Trophy size={18} />
                    {t('Submit score', '提交成绩', 'スコアを登録', '기록 등록')}
                  </a>
                </>
              )}
              <button onClick={() => start(level)}>
                <RotateCcw size={15} />
                {t('Play again', '再玩一次', 'もう一度', '다시 하기')}
              </button>
            </div>
          </div>
        )}
      </section>
      {daily && <DailyTimes daily={daily} />}
    </main>
  )
}
export function Guide({ t }) {
  return (
    <main className="manual">
      <section className="panel">
        <h1>{t('How to Play', '玩法说明', '遊び方', '게임 방법')}</h1>
        <h2>{t('Fill the tray', '填满拼图盘', 'トレイを埋めよう', '퍼즐판 채우기')}</h2>
        <p>
          {t(
            'Drag pieces from the workbench onto the squares. Each piece keeps its orientation. Drag a piece back out to change the layout. In practice mode, you can also tap a piece and then an empty square.',
            '把拼块从工作台拖到棋盘上。拼块方向固定，拖回工作台即可取回。练习模式还可以先选中拼块再点空格放置。',
            '作業台からトレイへピースをドラッグします。向きは変えられません。外に戻せば置き直せます。練習ではピースを選んで空きマスをタップする方法も使えます。',
            '작업대의 조각을 퍼즐판에 끌어다 놓으세요. 조각은 회전할 수 없어요. 작업대로 옮겨 다시 놓을 수 있습니다. 연습 모드에서는 조각과 빈칸을 차례로 눌러도 됩니다.',
          )}
        </p>
        <h2>{t('Trim the edges', '裁掉多余部分', '余分な部分を切る', '튀어나온 부분 자르기')}</h2>
        <p>
          {t(
            'From level 2, choose Cut and pick a loose piece. Swipe along a horizontal or vertical seam to separate two connected shapes. You have one cut, or two on a 6 × 6 tray. Hint marks a suggested move. Restart restores cut or recycled pieces.',
            '从第 2 关起，点击裁切并选择工作台上的拼块，沿横缝或竖缝划动，把它分成两个连通的拼块。每关可裁切一次，6 × 6 棋盘可裁切两次。点击提示可以查看建议，重开能恢复已裁切或回收的拼块。',
            '練習レベル 2 からは「切る」で作業台のピースを選び、縦か横の境目をなぞります。切った後もそれぞれのマスがつながるようにします。通常は 1 回、6×6 では 2 回切れます。迷ったらヒントを使い、失敗したら最初からやり直しましょう。',
            '연습 레벨 2부터 자르기를 누르고 작업대의 조각을 선택하세요. 가로나 세로 경계선을 따라 잘라 연결된 두 덩어리를 만드세요. 보통 한 번, 6×6에서는 두 번 자를 수 있어요. 힌트로 다음 수를 확인하고 다시 시작하면 조각이 복구됩니다.',
          )}
        </p>
        <h2>{t('Recycle every scrap', '回收全部余块', '切れ端も回収しよう', '자투리까지 수거하기')}</h2>
        <p>
          {t(
            'Fill every square, then drag all spare pieces and trimmings into the bin to complete the level. The original game and practice mode save progress separately. Daily boards reset at midnight UTC. Choose 4 × 4 for one cut or 5 × 5 for two. Timing starts with your first piece, hint or cut.',
            '填满每一格后，把所有余块和边角料拖入回收区即可过关。原版和练习模式分别保存进度。每日挑战在 UTC 零点更新，4 × 4 可裁切一次，5 × 5 可裁切两次。首次选块、提示或裁切时开始计时。',
            '全マスを埋めたら切れ端も含めて余ったピースを回収します。原作と練習の進捗は別々です。デイリーは毎日 UTC 0 時に更新。4×4 では 1 回、5×5 では 2 回切れます。ピース、ヒント、切る操作のどれかを選ぶと計測が始まります。',
            '모든 칸을 채운 뒤 자투리까지 수거하세요. 원작과 연습 진행도는 따로 저장됩니다. 매일 UTC 0시에 새 퍼즐이 열립니다. 4×4는 한 번, 5×5는 두 번 자를 수 있고 조각, 힌트, 자르기 중 하나를 누르면 시간이 흐릅니다.',
          )}
        </p>
        <a className="primary" href={t('/', '/zh/', '/ja/', '/ko/')}>
          {t('Start playing', '开始游戏', 'プレイする', '게임 시작')}
          <ArrowRight size={20} />
        </a>
      </section>
    </main>
  )
}
