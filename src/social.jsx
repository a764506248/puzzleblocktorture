import React, { useEffect, useState } from 'react'
import { Link2, Check } from 'lucide-react'
import { socialOrigin, pathFor, metadata } from './site'

export function shareUrl(route, locale, params, base) {
  const url = new URL(pathFor(route, locale), base)
  if (route === 'daily') {
    const room = params.get('room')
    if (/^[0-9a-f]{8}$/.test(room)) url.searchParams.set('room', room)
    if (['4', '5'].includes(params.get('size'))) url.searchParams.set('size', params.get('size'))
  }
  return url.href
}

function XMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
      <path d="M18.9 2H22l-7.3 8.4L23.2 22h-6.7l-5.3-7-6.1 7H2l7.7-8.9L1.5 2h6.9l4.8 6.4L18.9 2Zm-1.2 18h1.8L7.4 3.9h-2Z" />
    </svg>
  )
}
export function AuthorLink({ t }) {
  const label = t(
    'Puzzle Tower creator @jinxinlr on X',
    '在 X 上关注本站作者 @jinxinlr',
    'サイト運営者 @jinxinlr の X',
    '사이트 운영자 @jinxinlr의 X',
  )
  return (
    <a
      className="author-x"
      href="https://x.com/jinxinlr"
      target="_blank"
      rel="me noopener noreferrer"
      title={label}
      aria-label={label}
    >
      <XMark />
      @jinxinlr
    </a>
  )
}

function xIntent(text, url) {
  return 'https://x.com/intent/tweet?' + new URLSearchParams({ text, url })
}

export function XLink({ text, url, t }) {
  // Keep the prerendered URL stable and timestamp each share before navigation.
  function refreshIntent(event) {
    const target = new URL(url)
    target.searchParams.set('card', String(Date.now()))
    event.currentTarget.href = xIntent(text, target.href)
  }
  return (
    <a
      className="x-link"
      href={xIntent(text, url)}
      onClick={refreshIntent}
      onAuxClick={refreshIntent}
      onContextMenu={refreshIntent}
      target="_blank"
      rel="nofollow noopener noreferrer"
    >
      <XMark />
      {t('Share on X', '分享到 X', 'X でシェア', 'X에 공유')}
    </a>
  )
}

export function ShareBar({ route, locale, t }) {
  const [url, setUrl] = useState(socialOrigin + pathFor(route, locale))
  const [state, setState] = useState('')
  useEffect(() => {
    setUrl(shareUrl(route, locale, new URLSearchParams(location.search), location.origin))
  }, [route, locale])
  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setState('copied')
    } catch {
      setState('manual')
    }
  }
  return (
    <div className="social-row">
      <XLink text={metadata(route, locale).title} url={url} t={t} />
      <button onClick={copy}>
        {state === 'copied' ? (
          <>
            <Check size={16} />
            {t('Copied!', '已复制', 'コピーしました', '복사 완료')}
          </>
        ) : (
          <>
            <Link2 size={17} />
            {t('Copy link', '复制链接', 'リンクをコピー', '링크 복사')}
          </>
        )}
      </button>
      {state === 'manual' && (
        <input
          aria-label={t('Page link', '页面链接', 'ページのリンク', '페이지 링크')}
          value={url}
          readOnly
          autoFocus
          onFocus={(e) => e.target.select()}
        />
      )}
    </div>
  )
}
