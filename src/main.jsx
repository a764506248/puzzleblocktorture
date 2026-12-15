import React, { useEffect, useRef, useState } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { readRoute, pathFor, translate, metadata, languages, localesFor } from './site'
import { Lesson } from './lesson'
import { topics } from './lessons'
import { PageDetails } from './info'
import {
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Download,
  Gamepad2,
  Globe,
  Laptop,
  Monitor,
  RefreshCw,
  Send,
  Share2,
  Smartphone,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import '@fontsource-variable/fredoka'
import '@fontsource-variable/nunito'
import './style.css'
import { Avatar, crown, Landscape, Medal, pad, Pixel, trophy } from './art'
import { Original } from './original'
import { playerToken } from './player'
import { Daily, Game, Guide } from './play'
import { XLink } from './social'
import { saveCard } from './share'

const current = readRoute(typeof location === 'undefined' ? '/' : location.pathname)
const t = translate(current.locale)
const devices = { Desktop: Monitor, Mobile: Smartphone, Chromebook: Laptop }
const deviceName = (d) => ({ Desktop: t('Desktop', '电脑'), Mobile: t('Mobile', '手机') })[d] ?? d
const userAgent = globalThis.navigator?.userAgent || ''
const defaultDevice = /CrOS/.test(userAgent)
  ? 'Chromebook'
  : /Mobile|Android/.test(userAgent)
    ? 'Mobile'
    : 'Desktop'
const title = t('Tower Leaderboard', '高塔排行榜')
let audio
export function chime(win = false) {
  if (localStorage.sound === 'off' || !window.AudioContext) return
  audio ??= new AudioContext()
  audio.resume()
  ;(win ? [523, 659, 784, 1046] : [660]).forEach((freq, i) => {
    const start = audio.currentTime + i * 0.085
    const osc = audio.createOscillator(),
      gain = audio.createGain()
    osc.type = 'triangle'
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0.09, start)
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18)
    osc.connect(gain).connect(audio.destination)
    osc.start(start)
    osc.stop(start + 0.19)
  })
}
function Header({ route, locale, t }) {
  const pages = [
    ['play', Gamepad2, t('Play', '开始游戏', 'プレイ', '플레이')],
    ['daily', CalendarDays, t('Daily', '每日挑战', 'デイリー', '오늘의 도전')],
    ['leaderboard', Trophy, t('Leaderboard', '排行榜', 'ランキング', '순위')],
    ['guide', BookOpen, t('How to Play', '玩法说明', '遊び方', '게임 방법')],
  ]
  const [sound, setSound] = useState(true)
  const [query, setQuery] = useState('')
  useEffect(() => {
    setSound(localStorage.sound !== 'off')
    setQuery(location.search)
  }, [])
  const [open, setOpen] = useState(false)
  const menu = useRef()
  useEffect(() => {
    const hide = (e) => {
      if (!menu.current.contains(e.target) || e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', hide)
    document.addEventListener('keydown', hide)
    return () => {
      document.removeEventListener('pointerdown', hide)
      document.removeEventListener('keydown', hide)
    }
  }, [])
  return (
    <header>
      <div className="bar">
        <a href={pathFor('play', locale)} className="logo">
          <img width="40" src="/blocks.svg" alt="" />
          <span>
            Puzzle <b>Tower</b>
          </span>
        </a>
        <nav>
          {pages.map(([key, Icon, label]) => (
            <a key={key} aria-current={route === key ? 'page' : undefined} href={pathFor(key, locale)}>
              <Icon size={20} />
              {label}
            </a>
          ))}
        </nav>
        <div className="tools">
          {route !== 'play' && (
            <button
              className="sound"
              aria-label={sound ? t('Mute', '静音') : t('Enable sound', '开启声音')}
              title={sound ? t('Mute', '静音') : t('Enable sound', '开启声音')}
              onClick={() => {
                localStorage.sound = sound ? 'off' : 'on'
                setSound(!sound)
                chime()
              }}
            >
              {sound ? <Volume2 /> : <VolumeX />}
            </button>
          )}
          <div className="lang" ref={menu}>
            <button aria-expanded={open} onClick={() => setOpen(!open)}>
              <Globe size={19} />
              {t('EN', '中文', '日本語', '한국어')}
              <ChevronDown size={16} />
            </button>
            {open && (
              <div className="languages">
                {localesFor(route).map((key) => (
                  <a
                    key={key}
                    href={pathFor(route, key) + query}
                    hrefLang={languages[key].code}
                    lang={languages[key].code}
                  >
                    {languages[key].name}
                    {key === locale && <Check size={16} />}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

function ScoreForm({ onSubmit, busy, notice }) {
  const [device, setDevice] = useState(localStorage.device || defaultDevice)
  const [note, setNote] = useState('')
  const best = location.search === '?mode=practice' ? Number(localStorage.patchBest || 0) : 0
  const [level, setLevel] = useState(best || '')
  return (
    <form
      className="panel score"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit({
          name: e.currentTarget.nickname.value.trim(),
          level: Number(level),
          device,
          note: note.trim(),
        })
      }}
    >
      <h2>
        <Pixel rows={pad} size={35} />
        {t('Submit Your Score', '提交成绩', 'スコアを登録', '기록 등록')}
      </h2>
      <label>
        {t('Nickname', '昵称', 'ニックネーム', '닉네임')}
        <input
          required
          name="nickname"
          autoComplete="nickname"
          defaultValue={localStorage.nickname || ''}
          pattern=".*\S.*"
          placeholder={t('Enter your nickname', '输入你的昵称')}
          maxLength={16}
        />
      </label>
      <label>
        {t('Highest Level', '最高关卡')} <span>(1–500)</span>
        <input
          type="number"
          inputMode="numeric"
          placeholder={t('Enter level', '输入关卡数')}
          min="1"
          max="500"
          required
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        />
      </label>
      <fieldset>
        <legend>{t('Device', '设备')}</legend>
        <div className="device-options">
          {Object.entries(devices).map(([key, Icon]) => (
            <button
              type="button"
              key={key}
              aria-pressed={device === key}
              onClick={() => {
                setDevice(key)
                chime()
              }}
            >
              <Icon size={21} />
              {deviceName(key)}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="note">
        {t('Short Note', '留言')} <span>({t('optional', '选填')})</span>
        <textarea
          value={note}
          maxLength={60}
          onChange={(e) => setNote(e.target.value)}
          placeholder={t('Say something…', '说点什么吧…')}
        />
        <small>{note.length}/60</small>
      </label>
      <button className="primary" disabled={busy}>
        <Send size={19} />
        {t('Submit Score', '提交成绩')}
      </button>
      {notice && (
        <div role="status" className={notice.error ? 'error' : 'success'}>
          {notice.text}
        </div>
      )}
    </form>
  )
}
function Share({ rows, close }) {
  const dialog = useRef()
  const [failed, setFailed] = useState(false)
  const [working, setWorking] = useState(false)
  useEffect(() => {
    dialog.current.showModal()
  }, [])
  return (
    <dialog
      ref={dialog}
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close()
      }}
    >
      <section>
        <button className="close" onClick={close} aria-label={t('Close', '关闭')}>
          <X />
        </button>
        <Pixel rows={trophy} size={53} />
        <h2>{t('Share Rankings', '分享排行榜')}</h2>
        <p>{t('Save this page of scores as a 9:16 story card.', '将本页成绩保存为 9:16 竖版图片。')}</p>
        <button
          className="primary"
          disabled={working}
          onClick={async () => {
            setWorking(true)
            try {
              await saveCard(rows, t)
              close()
            } catch {
              setFailed(true)
            } finally {
              setWorking(false)
            }
          }}
        >
          <Download size={20} />
          {t('Download PNG', '下载 PNG 图片')}
        </button>
        <XLink
          text={t('Can you beat the top level on Puzzle Tower?', '来挑战方块拼图高塔排行榜！')}
          url={location.origin + pathFor('leaderboard', current.locale)}
          t={t}
        />
        {failed && <p>{t('Unable to save the image. Please retry.', '保存失败，请重试。')}</p>}
      </section>
    </dialog>
  )
}
function RankingTable({ data, refresh, busy, failed, highlight }) {
  const [sharing, setSharing] = useState(false)
  const { page = 1, pages = 1, rows = [], total = 0 } = data || {}
  const start = Math.max(1, Math.min(pages - 4, page - 2))
  const reload = t('Refresh rankings', '刷新排名')
  return (
    <section className="panel rankings" aria-busy={busy}>
      <div className="ranking-heading">
        <h2>
          <Pixel rows={crown} size={32} />
          {t('Global Rankings', '全球排名')}
        </h2>
        <span className="count">
          <Users size={15} />
          {total} {t(total === 1 ? 'player' : 'players', '人')}
        </span>
        <button
          className="refresh"
          title={reload}
          aria-label={reload}
          disabled={busy}
          onClick={() => refresh(page)}
        >
          <RefreshCw size={18} />
        </button>
        <button
          className="share"
          disabled={!rows.length}
          onClick={() => setSharing(true)}
          aria-label={t('Share', '分享')}
        >
          <Share2 size={17} />
          <span>{t('Share', '分享')}</span>
        </button>
      </div>
      <table>
        <thead>
          <tr>
            {[
              t('Rank', '排名'),
              t('Player', '玩家'),
              t('Level', '关卡'),
              t('Device', '设备'),
              t('Note', '留言'),
            ].map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ rank, name, avatar, level, device, note, sample }) => {
            const Icon = devices[device]
            return (
              <tr key={name} className={highlight === name ? 'highlight' : ''}>
                <td>{rank <= 3 ? <Medal rank={rank} /> : rank}</td>
                <td>
                  <div className="player" title={sample ? t('Example player', '示例玩家') : name}>
                    <Avatar id={avatar} />
                    <b dir="auto">{name}</b>
                  </div>
                </td>
                <td>
                  <span className="level">{level}</span>
                </td>
                <td>
                  <div className="device" title={deviceName(device)}>
                    <Icon size={17} />
                    <span>{deviceName(device)}</span>
                  </div>
                </td>
                <td dir="auto">{note || '–'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {failed ? (
        <button className="retry" onClick={() => refresh(page)}>
          {t('Could not refresh. Try again', '加载失败，点此重试')}
        </button>
      ) : (
        !rows.length && (
          <p className="empty">
            {busy ? t('Loading…', '加载中…') : t('Be the first to post a score!', '还没有成绩，快来抢沙发！')}
          </p>
        )
      )}
      <div className="pagination">
        <button
          disabled={page === 1 || busy}
          onClick={() => refresh(page - 1)}
          aria-label={t('Previous page', '上一页')}
        >
          <ChevronLeft size={18} />
        </button>
        {Array.from({ length: Math.min(pages, 5) }, (_, i) => start + i).map((n) => (
          <button
            aria-current={page === n ? 'page' : undefined}
            disabled={busy}
            key={n}
            onClick={() => refresh(n)}
          >
            {n}
          </button>
        ))}
        <button
          disabled={page === pages || busy}
          onClick={() => refresh(page + 1)}
          aria-label={t('Next page', '下一页')}
        >
          <ChevronRight size={18} />
        </button>
      </div>
      {sharing && <Share rows={rows} close={() => setSharing(false)} />}
    </section>
  )
}
function Board() {
  const [busy, setBusy] = useState(true)
  const [failed, setFailed] = useState(false)
  const [notice, setNotice] = useState(null)
  const [data, setData] = useState()
  async function refresh(page = 1, score) {
    setBusy(true)
    setNotice(null)
    setFailed(false)
    try {
      let options
      if (score) {
        options = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...score, token: playerToken() }),
        }
      }
      const result = await fetch('/api/scores?page=' + page, options)
      const next = await result.json()
      if (!result.ok) {
        if (!next.error) throw Error()
        setNotice({
          error: true,
          text:
            next.error === 'taken'
              ? t('That nickname is taken. Try another.', '昵称已被使用，请换一个。')
              : t('Check your name, level and note.', '请检查昵称、关卡数和留言。'),
        })
        return
      }
      setData(next)
      if (score) {
        localStorage.nickname = next.score.name
        localStorage.device = score.device
        const { level, rank } = next.score
        setNotice({
          text: next.kept
            ? t(
                `Kept your best level (${level}). Rank #${rank}.`,
                `保留最高纪录第 ${level} 关，排名第 ${rank}。`,
              )
            : t(`Score saved! You're #${rank}.`, `提交成功！你排在第 ${rank} 名。`),
        })
        chime(!next.kept)
      } else if (data) chime()
    } catch {
      if (score) setNotice({ error: true, text: t('Could not submit. Please retry.', '提交失败，请重试。') })
      else setFailed(true)
    } finally {
      setBusy(false)
    }
  }
  useEffect(() => {
    refresh()
  }, [])
  return (
    <main>
      <div className="hero">
        <Pixel className="trophy" rows={trophy} size={82} />
        <h1>{title}</h1>
        <p>
          {t(
            'Share your highest level and see how you stack up worldwide!',
            '晒出你的最高关卡，看看你在全球玩家中的排名！',
          )}
        </p>
      </div>
      <div className="columns">
        <ScoreForm busy={busy} notice={notice} onSubmit={(score) => refresh(1, score)} />
        <RankingTable {...{ data, refresh, busy, failed }} highlight={localStorage.nickname} />
      </div>
      <div className="info">
        <details>
          <summary>
            <CircleHelp size={17} />
            {t('How rankings work', '排名规则')}
            <ChevronDown size={16} />
          </summary>
          <p>
            {t(
              'Post your highest cleared tower level. Only a higher level updates your entry. Ties go to the earlier score. Use the same browser and nickname to update your record. Scores and notes are public and self-reported.',
              '提交已通过的最高关卡。只有更高的关卡才会更新纪录，同分时先提交的玩家优先。请使用相同浏览器和昵称更新纪录。成绩由玩家自行填写，成绩和留言会公开显示。',
            )}
          </p>
        </details>
        {!!data?.examples && (
          <small>{t(`Includes ${data.examples} example players`, `含 ${data.examples} 位示例玩家`)}</small>
        )}
      </div>
    </main>
  )
}
export function App({ route, locale }) {
  const t = translate(locale)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return (
    <>
      <Header {...{ route, locale, t }} />
      <div className="stage">
        <Landscape />
        {route === 'play' ? (
          <Original t={t} />
        ) : route === 'guide' ? (
          <Guide t={t} />
        ) : topics.includes(route) ? (
          <Lesson {...{ route, locale, t }} />
        ) : !mounted ? (
          <main className="loading-page">
            <h1>{metadata(route, locale).title.split(' | ')[0]}</h1>
          </main>
        ) : route === 'daily' ? (
          <Daily t={t} chime={chime} />
        ) : route === 'practice' ? (
          <Game t={t} chime={chime} />
        ) : (
          <Board />
        )}
      </div>
      <PageDetails {...{ route, locale, t }} />
    </>
  )
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('#root')
  const { route, locale } = current
  if (route === 'play' && new URLSearchParams(location.search).get('mode') === 'practice') {
    location.replace(pathFor('practice', locale))
  } else if (current.valid) {
    const app = <App route={route} locale={locale} />
    if (root.hasChildNodes()) hydrateRoot(root, app)
    else {
      document.documentElement.lang = languages[locale].code
      document.title = metadata(route, locale).title
      createRoot(root).render(app)
    }
  }
}
