import React, { useEffect, useRef, useState } from 'react'
import {
  CalendarDays,
  Clock3,
  Copy,
  Download,
  Flame,
  RefreshCw,
  Share2,
  Users,
  X,
  Palette,
} from 'lucide-react'
import { Avatar, Pixel, crown } from './art'
import { challengeId, formatTime, streakCount } from './challenge'
import { playerToken } from './player'
import { saveDailyCard } from './share'
import { XLink, shareUrl } from './social'
import './daily.css'

const utcToday = () => new Date().toISOString().slice(0, 10)

export function useChallenge(t) {
  const params = new URLSearchParams(location.search)
  const [date, setDate] = useState(utcToday)
  const room = /^[0-9a-f]{8}$/.test(params.get('room')) ? params.get('room') : ''
  const size = params.get('size') === '5' ? 5 : 4
  const id = challengeId(date, size, room)
  const [theme, setTheme] = useState(() => localStorage.dailyTheme || 'mint')
  const [result, setResult] = useState(null)
  const [started, setStarted] = useState(0)
  const [refresh, setRefresh] = useState(0)
  useEffect(() => {
    if (room) return
    function update() {
      setDate(utcToday())
    }
    const next = Date.parse(date) + 86400000 - Date.now()
    const timer = setTimeout(update, Math.max(10, next + 50))
    document.addEventListener('visibilitychange', update)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [date, room])
  useEffect(() => {
    reset()
  }, [id])
  function begin() {
    if (!started && !result) setStarted(Date.now())
  }
  function reset() {
    setStarted(0)
    setResult(null)
  }
  function finish(game) {
    const milliseconds = Math.max(1, Date.now() - started)
    const best = Math.min(milliseconds, Number(localStorage['time:' + id] || Infinity))
    localStorage['time:' + id] = best
    if (!room) localStorage['cleared:' + date] = '1'
    const solution = {
      cuts: game.seams,
      positions: game.pieces.map((p) => (p.pos ? [p.pos.x, p.pos.y] : null)),
    }
    setResult({ milliseconds, solution, best })
  }
  return {
    t,
    room,
    id,
    size,
    date,
    theme,
    setTheme,
    started,
    result,
    begin,
    finish,
    reset,
    refresh,
    reload: () => setRefresh((n) => n + 1),
  }
}

function Clock({ start, done }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    if (!start || done) return
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(timer)
  }, [start, done])
  return (
    <span className="timer">
      <Clock3 size={18} />
      {formatTime(done?.milliseconds ?? (start ? Math.max(0, now - start) : 0))}
    </span>
  )
}

function ShareLink({ t, room, size, close }) {
  const dialog = useRef()
  const [key] = useState(
    () => room || crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8, '0'),
  )
  const [mode, setMode] = useState(size)
  const [copied, setCopied] = useState(false)
  const [manual, setManual] = useState(false)
  const link =
    location.origin +
    t('/daily?room=', '/zh/daily?room=', '/ja/daily?room=', '/ko/daily?room=') +
    key +
    '&size=' +
    mode
  useEffect(() => {
    dialog.current.showModal()
  }, [])
  return (
    <dialog className="invite" ref={dialog} onCancel={close}>
      <section>
        <button className="close" onClick={close} aria-label={t('Close', '关闭', '閉じる', '닫기')}>
          <X />
        </button>
        <h2>{t('Challenge friends', '挑战好友', '友達と対戦', '친구와 대결')}</h2>
        <p>
          {t(
            'Everyone who opens this link plays the same puzzle and shares a separate time board.',
            '打开同一链接的好友会拿到相同的题目，成绩只在这组挑战里排名。',
            'リンクを開いた人は同じパズルに挑戦し、この部屋だけの順位を競えます。',
            '이 링크를 열면 같은 퍼즐을 풀고 별도의 순위표에서 기록을 비교할 수 있어요.',
          )}
        </p>
        <div className="daily-modes">
          {[4, 5].map((n) => (
            <button
              key={n}
              aria-pressed={mode === n}
              onClick={() => {
                setCopied(false)
                setMode(n)
              }}
            >
              {n} × {n}
            </button>
          ))}
        </div>
        {['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) && (
          <p className="local-note">
            {t(
              'Local preview links only work on this device.',
              '本地预览链接只能在当前设备上打开。',
              'ローカルのリンクはこの端末でのみ使えます。',
              '로컬 링크는 이 기기에서만 사용할 수 있어요.',
            )}
          </p>
        )}
        <input
          aria-label={t('Challenge link', '挑战链接', '対戦リンク', '대결 링크')}
          readOnly
          value={link}
          onClick={(e) => e.target.select()}
        />
        <button
          className="primary"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(link)
              setCopied(true)
            } catch {
              dialog.current.querySelector('input').select()
              setManual(true)
            }
          }}
        >
          <Copy size={17} />
          {copied
            ? t('Copied!', '已复制', 'コピー済み', '복사 완료')
            : t('Copy link', '复制链接', 'リンクをコピー', '링크 복사')}
        </button>
        {manual && (
          <p>
            {t(
              'Select and copy the link above.',
              '请手动复制上方链接。',
              '上のリンクを選択してコピーしてください。',
              '위 링크를 선택해 복사하세요.',
            )}
          </p>
        )}
        <XLink
          url={link}
          t={t}
          text={t(
            `Race me on this ${mode}×${mode} block puzzle!`,
            `来挑战我的 ${mode}×${mode} 方块拼图！`,
            `${mode}×${mode} のパズルでタイムを競おう！`,
            `${mode}×${mode} 블록 퍼즐로 대결해요!`,
          )}
        />
        <a href={link}>{t('Play this challenge', '开始好友挑战', 'この対戦に参加', '대결 참가')}</a>
      </section>
    </dialog>
  )
}

export function DailyHeader({ daily }) {
  const { t, room, size, date, started, result } = daily
  const [invite, setInvite] = useState(false)
  const streak = streakCount(date, (d) => localStorage['cleared:' + d])
  return (
    <>
      <div className="daily-head">
        <div>
          <h1>
            <CalendarDays />
            {room
              ? t('Friend Challenge', '好友挑战', '友達対戦', '친구 대결')
              : t('Daily Challenge', '每日挑战', 'デイリー', '오늘의 도전')}
          </h1>
          {room ? (
            <a href={t('/daily', '/zh/daily', '/ja/daily', '/ko/daily')}>
              {t('Back to today’s puzzles', '返回每日挑战', '今日の問題に戻る', '오늘의 퍼즐로 돌아가기')}
            </a>
          ) : (
            <time>{date} UTC</time>
          )}
        </div>
        <button className="invite-link" onClick={() => setInvite(true)}>
          <Users size={18} />
          {room
            ? t('Invite friends', '邀请好友', '友達を招待', '친구 초대')
            : t('Challenge friends', '挑战好友', '友達と対戦', '친구와 대결')}
        </button>
      </div>
      <div className="daily-bar">
        <div className="daily-modes">
          {[4, 5].map((n) => (
            <a
              key={n}
              href={
                t('/daily?size=', '/zh/daily?size=', '/ja/daily?size=', '/ko/daily?size=') +
                n +
                (room ? '&room=' + room : '')
              }
              onClick={(e) => {
                if (n === size) e.preventDefault()
              }}
              aria-current={n === size ? 'page' : undefined}
            >
              {n} × {n}
              <small>
                {n === 4 ? t('Daily', '每日', '毎日', '기본') : t('Expert', '进阶', '上級', '고급')}
              </small>
            </a>
          ))}
        </div>
        <div className="daily-stats">
          {!room && (
            <span title={t('Daily streak', '连续通关天数', '連続クリア日数', '연속 성공 일수')}>
              <Flame size={18} />
              {streak} {t(streak === 1 ? 'day' : 'days', '天', '日', '일')}
            </span>
          )}
          <Clock start={started} done={result} />
        </div>
      </div>
      {invite && <ShareLink {...{ t, room, size }} close={() => setInvite(false)} />}
    </>
  )
}

export function Themes({ daily }) {
  const { t, theme, setTheme } = daily
  return (
    <div className="themes">
      <Palette size={17} />
      {t('Theme', '主题', 'テーマ', '테마')}
      {[
        ['mint', t('Mint', '薄荷', 'ミント', '민트')],
        ['berry', t('Berry', '莓果', 'ベリー', '베리')],
        ['sky', t('Sky', '天空', '空', '하늘')],
        ['lilac', t('Lilac', '丁香', 'ライラック', '라일락')],
      ].map(([key, name]) => (
        <button
          key={key}
          data-theme={key}
          aria-label={name}
          title={name}
          aria-pressed={theme === key}
          onClick={() => {
            setTheme(key)
            localStorage.dailyTheme = key
          }}
        />
      ))}
    </div>
  )
}

const endpoint = (id) => '/api/daily?id=' + encodeURIComponent(id)

export function DailyTimes({ daily }) {
  const { t, id, room, size, refresh, reload } = daily
  const [rows, setRows] = useState()
  const [error, setError] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    setError(false)
    setRows(null)
    fetch(endpoint(id), { signal: controller.signal })
      .then(async (r) => {
        if (!r.ok) throw Error()
        setRows((await r.json()).rows)
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true)
      })
    return () => controller.abort()
  }, [id, refresh])
  return (
    <section className="panel time-board">
      <div className="time-header">
        <h2>
          <Pixel rows={crown} size={30} />
          {room
            ? t('Friend rankings', '好友排行', '友達ランキング', '친구 순위')
            : t('Today’s fastest', '今日最快', '今日の最速タイム', '오늘의 최고 기록')}
        </h2>
        <b>
          {size} × {size}
        </b>
        <button
          onClick={reload}
          aria-label={t('Refresh times', '刷新用时榜', 'タイムを更新', '기록 새로고침')}
        >
          <RefreshCw size={18} />
        </button>
      </div>
      {error ? (
        <button onClick={reload}>
          {t(
            'Could not load times. Retry',
            '加载失败，点击重试',
            '読み込み失敗。再試行',
            '불러오기 실패. 다시 시도',
          )}
        </button>
      ) : !rows ? (
        <p>{t('Loading…', '加载中…', '読み込み中…', '불러오는 중…')}</p>
      ) : !rows.length ? (
        <p>
          {t(
            'No times yet. Clear the board to post the first one!',
            '还没有成绩，通关后就能提交第一个纪录！',
            '最初のクリアタイムを登録しよう！',
            '퍼즐을 풀고 첫 기록을 등록해 보세요!',
          )}
        </p>
      ) : (
        <ol>
          {rows.map(({ name, milliseconds }, i) => (
            <li key={i}>
              <b>#{i + 1}</b>
              <Avatar id={i} />
              <strong dir="auto">{name}</strong>
              <time>
                {formatTime(milliseconds)}.{String(milliseconds % 1000).padStart(3, '0')}
              </time>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

export function DailyResult({ daily, moves }) {
  const { t, id, result, room, size, date, reload } = daily
  const { milliseconds, best, solution } = result
  const [state, setState] = useState('')
  const [share, setShare] = useState('')
  const [manual, setManual] = useState('')
  const time = formatTime(milliseconds) + '.' + String(milliseconds % 1000).padStart(3, '0')
  const other = size === 4 ? 5 : 4
  async function submit(e) {
    e.preventDefault()
    const name = e.currentTarget.nickname.value.trim()
    if (!name) return
    setState('busy')
    try {
      const r = await fetch(endpoint(id), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: playerToken(), name, milliseconds, solution }),
      })
      if (!r.ok) throw Error()
      localStorage.dailyName = name
      setState('saved')
      reload()
    } catch {
      setState('failed')
    }
  }
  const title = room
    ? t('Friend Challenge', '好友挑战', '友達対戦', '친구 대결')
    : t('Daily Challenge', '每日挑战', 'デイリー', '오늘의 도전')
  const url = shareUrl(
    'daily',
    t('en', 'zh', 'ja', 'ko'),
    new URLSearchParams(location.search),
    location.origin,
  )
  const resultText = [
    title,
    room ? 'Puzzle Tower' : date + ' UTC',
    size + ' × ' + size,
    time,
    moves + t(' moves', ' 步', ' 手', '수'),
  ].join(' · ')
  const shareText = resultText + ' · ' + url
  return (
    <>
      <p>
        {time} · {moves} {t('moves', '步', '手', '수')}{' '}
        {best === milliseconds && t('· Best!', '· 个人最佳！', '· 自己ベスト！', '· 개인 최고!')}
      </p>
      {state === 'saved' ? (
        <p role="status">
          {t('Best time saved', '最佳用时已保存', 'ベストタイムを保存しました', '최고 기록 저장 완료')}
        </p>
      ) : (
        <form onSubmit={submit}>
          <input
            name="nickname"
            required
            maxLength={16}
            defaultValue={localStorage.dailyName || localStorage.nickname || ''}
            aria-label={t('Nickname', '昵称', 'ニックネーム', '닉네임')}
            placeholder={t('Nickname', '昵称', 'ニックネーム', '닉네임')}
          />
          <button className="primary" disabled={state === 'busy'}>
            {t('Post time', '提交用时', 'タイムを登録', '기록 등록')}
          </button>
          {state === 'failed' && (
            <p>
              {t(
                'Could not submit. Try again.',
                '提交失败，请重试。',
                '登録できませんでした。再試行してください。',
                '등록하지 못했어요. 다시 시도하세요.',
              )}
            </p>
          )}
        </form>
      )}
      <div className="result-tools">
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(shareText)
              setShare(t('Copied!', '已复制', 'コピー済み', '복사 완료'))
            } catch {
              setManual(shareText)
            }
          }}
        >
          <Share2 size={16} />
          {share || t('Copy result', '复制成绩', '結果をコピー', '결과 복사')}
        </button>
        <button
          onClick={() =>
            saveDailyCard({ title, size, time, moves, date: room ? '#' + room : date + ' UTC' }, t)
          }
        >
          <Download size={16} />
          {t('Save card', '保存成绩卡', 'カードを保存', '카드 저장')}
        </button>
        <XLink t={t} url={url} text={resultText} />
      </div>
      {manual && <input readOnly value={manual} onFocus={(e) => e.target.select()} />}
      <a
        href={
          t('/daily?size=', '/zh/daily?size=', '/ja/daily?size=', '/ko/daily?size=') +
          other +
          (room ? '&room=' + room : '')
        }
      >
        {t('Try', '挑战', '挑戦', '도전')} {other} × {other}
      </a>
    </>
  )
}
