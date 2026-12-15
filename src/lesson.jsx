import React, { useState, useMemo } from 'react'
import { ArrowRight, ChevronRight, BookOpen, Grid2x2, CalendarDays } from 'lucide-react'
import { lessons, topics } from './lessons'
import { pathFor } from './site'
import { puzzle, move, cut, hint, boardOf, complete } from './puzzle'
import { colors } from './play'

function stepsFor(level, t) {
  let g = puzzle(level)
  const steps = []
  while (!complete(g)) {
    const h = hint(g)
    const p = g.pieces[h.id]
    const num = h.id + 1
    let instruction
    if (h.type === 'cut') {
      instruction =
        h.axis === 'x'
          ? t(
              `Cut piece ${num} just after column ${h.line}.`,
              `第 ${num} 块沿第 ${h.line} 列右边缘竖切。`,
              `ピース ${num} の ${h.line} 列目の右端で縦に切ります。`,
              `${num}번 조각의 ${h.line}열 오른쪽을 세로로 자르세요.`,
            )
          : t(
              `Cut piece ${num} below row ${h.line}.`,
              `第 ${num} 块沿第 ${h.line} 行下边缘横切。`,
              `ピース ${num} の ${h.line} 行目の下で横に切ります。`,
              `${num}번 조각의 ${h.line}행 아래를 가로로 자르세요.`,
            )
      g = cut(g, h.id, h.axis, h.line)
    } else if (h.type === 'bin') {
      instruction = t(
        `Recycle piece ${num} (${p.cells.length} ${p.cells.length === 1 ? 'square' : 'squares'}).`,
        `回收第 ${num} 块（${p.cells.length} 格）。`,
        `ピース ${num}（${p.cells.length} マス）を回収。`,
        `${num}번 조각(${p.cells.length}칸)을 수거하세요.`,
      )
      g = move(g, h.id, 'bin')
    } else {
      const cell = [...p.cells].sort((a, b) => a.y - b.y || a.x - b.x)[0]
      const y = h.pos.y + cell.y + 1,
        x = h.pos.x + cell.x + 1
      instruction = t(
        `Piece ${num} starts at row ${y}, column ${x}.`,
        `第 ${num} 块的首格放在第 ${y} 行第 ${x} 列。`,
        `ピース ${num} の先頭を ${y} 行 ${x} 列に置きます。`,
        `${num}번 조각의 첫 칸을 ${y}행 ${x}열에 놓으세요.`,
      )
      g = move(g, h.id, h.pos)
    }
    if (steps.length > 30) throw Error('Unsolved practice board')
    steps.push({ g, instruction, p, h })
  }
  return steps
}

function Diagram({ level, t }) {
  const steps = useMemo(() => stepsFor(level, t), [level, t])
  const [step, setStep] = useState(0)
  const { g, instruction, p, h } = steps[step]
  const slots = boardOf(g)
  const paint = (p) => ({ background: colors[p.color][0] })
  return (
    <section className="walk">
      <h2>{t('Step-by-step solution', '分步解法', '手順ごとの解き方', '단계별 풀이')}</h2>
      <p>
        {t(
          'Select a step to see the tray after that move. Start each piece at its top row’s leftmost square. Count rows from the top and columns from the left.',
          '点击步骤查看操作后的棋盘。首格指拼块最上面一行中最靠左的格子。行从上往下数，列从左往右数。',
          '手順を選ぶとその直後の盤面が表示されます。ピースの先頭は一番上の段の左端のマスです。行は上から、列は左から数えます。',
          '단계를 고르면 해당 수를 둔 뒤의 판을 볼 수 있어요. 조각의 첫 칸은 맨 윗줄에서 가장 왼쪽 칸입니다. 행은 위에서부터, 열은 왼쪽부터 세세요.',
        )}
      </p>
      <div className="walk-body">
        <div className="walk-demo">
          <div
            className="walk-grid"
            aria-hidden="true"
            style={{ gridTemplateColumns: 'repeat(' + g.size + ',1fr)' }}
          >
            {slots.map((id, i) => (
              <span
                key={i}
                className={id === p.id ? 'focus-cell' : ''}
                style={id === null ? {} : paint(g.pieces[id])}
              >
                {id === null ? '' : id + 1}
              </span>
            ))}
          </div>
          <div className="walk-caption" aria-live="polite">
            <svg
              aria-hidden="true"
              viewBox={[-0.12, -0.12, p.w + 0.24, p.h + 0.24].join(' ')}
              width="70"
              height="62"
            >
              {p.cells.map(({ x, y }, i) => (
                <rect
                  key={i}
                  x={x + 0.04}
                  y={y + 0.04}
                  width=".92"
                  height=".92"
                  rx=".12"
                  fill={colors[p.color][0]}
                  stroke={colors[p.color][1]}
                  strokeWidth=".06"
                />
              ))}
              {h.type === 'cut' && (
                <path
                  d={h.axis === 'x' ? 'M' + h.line + ' 0v' + p.h : 'M0 ' + h.line + 'h' + p.w}
                  stroke="#243465"
                  strokeWidth=".14"
                  strokeDasharray=".2 .08"
                />
              )}
            </svg>
            <div>
              <b>
                {step + 1} / {steps.length} · {slots.filter((id) => id !== null).length}/{slots.length}{' '}
                {t('filled', '已填', 'マス完成', '채움')}
              </b>
              {instruction}
            </div>
          </div>
        </div>
        <ol>
          {steps.map(({ instruction }, i) => (
            <li key={i}>
              <button aria-pressed={step === i} onClick={() => setStep(i)}>
                <b>{i + 1}</b>
                {instruction}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Lesson({ route, locale, t }) {
  const { title, sections, action, size, level } = lessons[route]
  const link = pathFor(action, locale) + (size ? '?size=' + size : '')
  return (
    <main className="lesson-page">
      <article className="lesson-card">
        <div className="crumb">
          <a href={pathFor('play', locale)}>Puzzle Tower</a>
          <ChevronRight size={14} />
          <a href={pathFor('guide', locale)}>{t('How to Play', '玩法说明', '遊び方', '게임 방법')}</a>
        </div>
        <h1>{t(...title)}</h1>
        {sections.map(([heading, body]) => (
          <section key={heading[0]}>
            <h2>{t(...heading)}</h2>
            <p>{t(...body)}</p>
          </section>
        ))}
        {level && <Diagram level={level} t={t} />}
        <a className="lesson-go" href={link}>
          {action === 'practice'
            ? t('Open Practice', '进入练习模式', '練習を開く', '연습 시작')
            : action === 'play'
              ? t('Play Block Puzzle', '开始游戏', 'プレイする', '게임 시작')
              : size
                ? t(
                    `Play today’s ${size}×${size}`,
                    `挑战今日 ${size}×${size}`,
                    `今日の ${size}×${size} に挑戦`,
                    `오늘의 ${size}×${size} 도전`,
                  )
                : t('Open Daily', '进入每日挑战', 'デイリーを開く', '오늘의 도전 열기')}
          <ArrowRight size={17} />
        </a>
      </article>
    </main>
  )
}

export function GuideLinks({ route, locale, t }) {
  const groups = [
    [
      BookOpen,
      t('Game help', '操作与过关', '操作とコツ', '조작과 팁'),
      ['stuck-at-16', 'how-to-cut-blocks', 'mobile-controls'],
    ],
    [
      CalendarDays,
      t('Daily challenges', '每日挑战', 'デイリー', '오늘의 도전'),
      ['daily-4x4', 'daily-5x5', 'challenge-friends'],
    ],
    [
      Grid2x2,
      t('Practice solutions', '练习关卡图解', '練習の解き方', '연습 풀이'),
      topics.filter((key) => lessons[key].level),
    ],
  ]
  return (
    <div className="guide-directory">
      {groups.map(([Icon, title, keys]) => (
        <section key={title}>
          <h3>
            <Icon size={18} />
            {title}
          </h3>
          {keys
            .filter((key) => key !== route)
            .map((key) => (
              <a key={key} href={pathFor(key, locale)}>
                {t(...lessons[key].label)}
                <ChevronRight size={15} />
              </a>
            ))}
        </section>
      ))}
    </div>
  )
}
