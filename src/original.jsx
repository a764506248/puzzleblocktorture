import React, { useRef, useState, useEffect } from 'react'
import { ExternalLink, Maximize, RefreshCw, Trophy, Gamepad2 } from 'lucide-react'
import './original.css'

const url = 'https://aaffffffffff123-lang.github.io/block-puzzle/'

export function Original({ t }) {
  const frame = useRef()
  const [attempt, setAttempt] = useState(0)
  const [status, setStatus] = useState('loading')
  useEffect(() => {
    if (status !== 'loading') return
    const timer = setTimeout(() => setStatus('slow'), 15000)
    return () => clearTimeout(timer)
  }, [status, attempt])
  const reload = t('Reload original', '重新加载原版')
  const expand = t('Fullscreen', '全屏')
  async function full() {
    try {
      await frame.current.requestFullscreen()
    } catch {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }
  return (
    <main className="original">
      <section className="player-shell">
        <div className="player-bar">
          <div>
            <h1>Block Puzzle</h1>
            <a
              href="https://github.com/aaffffffffff123-lang/block-puzzle"
              target="_blank"
              rel="noopener noreferrer"
            >
              by @aaffffffffff123
            </a>
          </div>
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
            {document.fullscreenEnabled && (
              <button title={expand} aria-label={expand} onClick={full}>
                <Maximize size={19} />
              </button>
            )}
            <a href={url} target="_blank" rel="noopener noreferrer" title={t('Open original', '打开原版')}>
              <ExternalLink size={18} />
              {t('Open original', '打开原版')}
            </a>
          </div>
        </div>
        <div className="frame-wrap">
          {status !== 'ready' && (
            <div role="status" className="frame-loading">
              <img src="/blocks.svg" width="48" alt="" />
              <span>
                {status === 'loading'
                  ? t('Loading the original game…', '正在加载原版游戏…')
                  : t(
                      'Taking a while? Try opening the original directly.',
                      '加载时间较长，可以直接打开原版。',
                    )}
              </span>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {t('Open original', '打开原版')} <ExternalLink size={16} />
              </a>
            </div>
          )}
          <iframe
            key={attempt}
            ref={frame}
            src={url}
            title="Block Puzzle by @aaffffffffff123"
            sandbox="allow-scripts allow-same-origin"
            referrerPolicy="no-referrer"
            allowFullScreen
            onLoad={() => setStatus('ready')}
          />
        </div>
        <div className="player-bottom">
          <a href="/play?mode=practice">
            <Gamepad2 size={19} />
            {t('Practice mode', '练习模式')}
          </a>
          <a href="/leaderboard">
            <Trophy size={18} />
            {t('Submit score', '提交成绩')}
          </a>
        </div>
      </section>
      <p>
        {t(
          'The original game runs on the creator’s site. Enter your level manually on the leaderboard.',
          '原版游戏由作者的网站提供，通关后请在排行榜手动填写成绩。',
        )}
      </p>
    </main>
  )
}
