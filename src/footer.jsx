import React from 'react'
import { ArrowUp, ArrowUpRight, Globe } from 'lucide-react'
import { languages, localesFor, pathFor } from './site'
import { lessons } from './lessons'
import { sitePages } from './site-pages'
import { AuthorLink } from './social'

function labels(t) {
  return {
    play: t('Play online', '在线游戏', 'ゲームを開く', '게임 열기'),
    daily: t('Daily challenge', '每日挑战', 'デイリー', '오늘의 도전'),
    practice: t('Practice levels', '练习模式', '練習モード', '연습 모드'),
    leaderboard: t('Leaderboard', '排行榜', 'ランキング', '순위표'),
    guide: t('How to play', '玩法说明', '遊び方', '게임 방법'),
  }
}

export function SitePage({ route, locale, t }) {
  const { label, sections } = sitePages[route]
  const names = labels(t)
  return (
    <main className="lesson-page">
      <article className="lesson-card site-article">
        <a className="crumb" href={pathFor('play', locale)}>
          Puzzle Tower
        </a>
        <h1>{t(...label)}</h1>
        {sections.map(([key, heading, text]) => (
          <section key={key}>
            <h2>{t(...heading)}</h2>
            <p>{t(...text)}</p>
            {key === 'author' ? (
              <AuthorLink t={t} />
            ) : (
              <a href={pathFor(key, locale)}>
                {names[key] || t(...(sitePages[key] || lessons[key]).label)}
                <ArrowUpRight size={15} />
              </a>
            )}
          </section>
        ))}
      </article>
    </main>
  )
}

export function Footer({ route, locale, t, query }) {
  const names = labels(t)
  const groups = [
    [t('Play', '游戏', 'ゲーム', '게임'), ['play', 'daily', 'practice', 'leaderboard']],
    [t('Guides', '攻略', '攻略', '공략'), ['guide', 'stuck-at-16', 'how-to-cut-blocks', 'challenge-friends']],
    [t('About & help', '关于与帮助', 'サイト情報', '사이트 정보'), Object.keys(sitePages)],
  ]
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-identity">
            <a href={pathFor('play', locale)} className="logo">
              <img width="34" height="34" src="/blocks.svg" alt="" />
              <span>
                Puzzle <b>Tower</b>
              </span>
            </a>
            <span>{t('Site creator', '站点作者', 'サイト運営者', '사이트 운영자')}</span>
            <AuthorLink t={t} />
          </div>
          {groups.map(([title, keys]) => (
            <section key={title}>
              <h3>{title}</h3>
              {keys.map((key) => (
                <a key={key} href={pathFor(key, locale)} aria-current={route === key ? 'page' : undefined}>
                  {names[key] || t(...(sitePages[key] || lessons[key]).label)}
                </a>
              ))}
            </section>
          ))}
        </div>
        <div className="footer-row">
          <div
            className="footer-languages"
            role="navigation"
            aria-label={t('Languages', '切换语言', '言語', '언어')}
          >
            <Globe size={18} aria-hidden="true" />
            {localesFor(route).map((key) => (
              <a
                key={key}
                lang={languages[key].code}
                hrefLang={languages[key].code}
                href={pathFor(route, key) + query}
                aria-current={locale === key ? 'page' : undefined}
              >
                {languages[key].name}
              </a>
            ))}
          </div>
          <a className="to-top" href="#root">
            {t('Back to top', '回到顶部', '上へ戻る', '맨 위로')}
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
