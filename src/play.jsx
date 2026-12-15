import React, { useState } from 'react'
import { ArrowRight, Lightbulb, RotateCcw, Trophy } from 'lucide-react'
import { Pixel, pad, trophy } from './art'
import { puzzle, toggle } from './puzzle'
import './play.css'

export function Game({ daily, t, chime }) {
  const [date] = useState(() => new Date().toISOString().slice(0, 10))
  const [level, setLevel] = useState(() =>
    daily ? Number(date.replaceAll('-', '')) : Math.min(500, Number(localStorage.best || 0) + 1),
  )
  const [game, setGame] = useState(() => puzzle(level))
  const [hint, setHint] = useState(null)
  const { size, board, moves, solution } = game
  const won = !board.some(Boolean)
  function start(next) {
    setLevel(next)
    setGame(puzzle(next))
    setHint(null)
  }
  function press(i) {
    if (won) return
    const next = toggle(board, i, size)
    const cleared = !next.some(Boolean)
    chime(cleared)
    setHint(null)
    setGame({
      size,
      board: next,
      moves: moves + 1,
      solution: solution.includes(i) ? solution.filter((v) => v !== i) : [...solution, i],
    })
    if (cleared) {
      if (daily)
        localStorage['daily-' + date] = Math.min(moves + 1, Number(localStorage['daily-' + date] || Infinity))
      else localStorage.best = Math.max(Number(localStorage.best || 0), level)
    }
  }
  return (
    <main className="solo">
      <div className="panel game">
        <Pixel rows={won ? trophy : pad} size={50} />
        <h1>
          {daily ? t('Daily Challenge', '每日挑战') : t('Tower Level ', '高塔第 ') + level + t('', ' 关')}
        </h1>
        <p>
          {daily
            ? date + ' UTC'
            : t('Highest cleared level: ', '已通过的最高关卡：') + (localStorage.best || 0)}
        </p>
        <p>
          {t(
            'Turn off every colored block. Tap to flip a block and its four neighbors.',
            '熄灭所有彩色方块。点击可翻转自身和上下左右的方块。',
          )}
        </p>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(' + size + ',1fr)' }}>
          {board.map((on, i) => (
            <button
              key={i}
              aria-label={t('Block ', '方块 ') + (i + 1)}
              aria-pressed={on}
              className={hint === i ? 'hint' : ''}
              disabled={won}
              onClick={() => press(i)}
            />
          ))}
          {won && (
            <div className="cleared">
              <h2>{t('Puzzle cleared!', '通关啦！')}</h2>
              {!daily && level < 500 && (
                <button className="primary" onClick={() => start(level + 1)}>
                  {t('Next level', '下一关')}
                  <ArrowRight size={19} />
                </button>
              )}
              {daily ? (
                <a href="/play">
                  {t('Play the tower', '挑战高塔')}
                  <ArrowRight size={18} />
                </a>
              ) : (
                <a href="/leaderboard">
                  <Trophy size={18} />
                  {t('Submit score', '提交成绩')}
                </a>
              )}
            </div>
          )}
        </div>
        <div className="actions">
          <button onClick={() => start(level)}>
            <RotateCcw size={17} />
            {t('Reset', '重置')}
          </button>
          <strong>
            {moves} {t('moves', '步')}
          </strong>
          <button disabled={won} onClick={() => setHint(solution[0])}>
            <Lightbulb size={18} />
            {t('Hint', '提示')}
          </button>
        </div>
        {daily && localStorage['daily-' + date] && (
          <p>
            {t('Today’s personal best: ', '今日个人最佳步数：')}
            {localStorage['daily-' + date]}
          </p>
        )}
      </div>
    </main>
  )
}
export function Guide({ t }) {
  return (
    <main className="solo">
      <section className="panel guide">
        <h1>{t('How to Play', '玩法说明')}</h1>
        <h2>{t('Clear the tower', '挑战高塔')}</h2>
        <p>
          {t(
            'Your goal is to turn every colored block gray. Tap any square to flip its color and the colors directly above, below, left and right. Diagonal blocks stay put.',
            '把所有彩色方块变成灰色即可过关。点击任意方块会翻转自身以及上下左右方块的颜色，斜角方块保持不变。',
          )}
        </p>
        <h2>{t('Find your next move', '找到下一步')}</h2>
        <p>
          {t(
            'A corner changes only three squares. Tap a block twice to undo its effect. Hint outlines a useful move in gold, and Reset restores the starting board.',
            '点击角落只会影响三个方块。重复点击两次即可抵消效果。点击提示查看金色标记，点击重置回到初始布局。',
          )}
        </p>
        <h2>{t('Climb and compare', '查看排名')}</h2>
        <p>
          {t(
            'Clear up to 500 tower levels. This browser remembers your progress and fills in your best level on the leaderboard. Daily gives everyone the same puzzle each UTC day and tracks your fewest moves separately.',
            '高塔共有 500 关，本浏览器会保存进度，并在排行榜中预填最高关卡。每日挑战按 UTC 日期更新，所有玩家题目相同，单独记录你的最少步数。',
          )}
        </p>
        <a className="primary" href="/play">
          {t('Start playing', '开始游戏')}
          <ArrowRight size={20} />
        </a>
      </section>
    </main>
  )
}
