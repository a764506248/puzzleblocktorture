import React, { useRef, useState, useEffect } from 'react'
import { Maximize, RefreshCw, Trophy, Gamepad2 } from 'lucide-react'
import './original.css'

import { gameUrl as url } from './site'

export function Original({ t }) {
  const frame = useRef()
  const [attempt, setAttempt] = useState(0)
  const [status, setStatus] = useState('idle')
  useEffect(() => {
    if (status !== 'loading') return
    const timer = setTimeout(() => setStatus('slow'), 15000)
    return () => clearTimeout(timer)
  }, [status, attempt])
  const [canExpand, setCanExpand] = useState(false)
  useEffect(() => {
    setCanExpand(document.fullscreenEnabled)
    setStatus('loading')
  }, [])
  const reload = t('Reload game', '重新加载游戏')
  const expand = t('Fullscreen', '全屏')
  async function full() {
    try {
      await frame.current.requestFullscreen()
    } catch {
      setCanExpand(false)
    }
  }
  return (
    <main className="original">
      <section className="player-shell">
        <div className="player-bar">
          <h1>Block Puzzle</h1>
          <div className="player-tools">
            <button
              title={reload}
              aria-label={reload}
              onClick={() => {
                setStatus('loading')
                setAttempt((n) => n + 1)
              }}
            >
              <RefreshCw size={18} />
            </button>
            {canExpand && (
              <button title={expand} aria-label={expand} onClick={full}>
                <Maximize size={19} />
              </button>
            )}
          </div>
        </div>
        <div className="frame-wrap">
          {status !== 'ready' && (
            <div role="status" className="frame-loading">
              <img src="/blocks.svg" width="48" alt="" />
              <span>
                {status !== 'slow'
                  ? t('Loading the original game…', '正在加载原版游戏…')
                  : t(
                      'Still loading? Refresh the game or try practice mode.',
                      '加载较慢？可以刷新游戏或先玩练习模式。',
                    )}
              </span>
            </div>
          )}
          {status !== 'idle' && (
            <iframe
              key={attempt}
              ref={frame}
              src={url}
              title={t('Block Puzzle game', '方块拼图游戏')}
              sandbox="allow-scripts allow-same-origin"
              referrerPolicy="no-referrer"
              allowFullScreen
              onLoad={() => setStatus('ready')}
            />
          )}
        </div>
        <div className="player-bottom">
          <a href={t('/practice', '/zh/practice')}>
            <Gamepad2 size={19} />
            {t('Practice mode', '练习模式')}
          </a>
          <a href={t('/leaderboard', '/zh/leaderboard')}>
            <Trophy size={18} />
            {t('Submit score', '提交成绩')}
          </a>
        </div>
      </section>
    </main>
  )
}
