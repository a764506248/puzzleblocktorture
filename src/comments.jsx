import React, { useEffect, useState } from 'react'
import { Send, RefreshCw } from 'lucide-react'
import { Avatar } from './art'
import { playerToken } from './player'

export function Comments({ t, route }) {
  const [items, setItems] = useState([])
  const [more, setMore] = useState(false)
  const [busy, setBusy] = useState(true)
  const [name, setName] = useState('')
  const [body, setBody] = useState('')
  const [notice, setNotice] = useState('')
  const [version, setVersion] = useState(0)
  const url = '/api/comments?page=' + route
  const errors = {
    invalid: t(
      'Enter a nickname and a comment without links.',
      '请填写昵称和评论，评论中请勿添加链接。',
      '名前とコメントを入力してください。リンクは使えません。',
      '닉네임과 댓글을 입력하세요. 링크는 사용할 수 없어요.',
    ),
    wait: t(
      'Please wait 30 seconds between comments.',
      '每次评论请间隔 30 秒。',
      '次の投稿まで30秒お待ちください。',
      '30초 후 다시 작성하세요.',
    ),
    load: t(
      'Comments are unavailable. Try refreshing.',
      '评论暂时不可用，请刷新重试。',
      '読み込めません。再読み込みしてください。',
      '새로고침하여 다시 시도하세요.',
    ),
    post: t(
      'Your comment was not posted. Please try again.',
      '评论没有发布，请重试。',
      '投稿できません。もう一度お試しください。',
      '댓글 등록에 실패했습니다. 다시 시도하세요.',
    ),
  }
  useEffect(() => {
    setName(localStorage.commentName || localStorage.nickname || '')
    const controller = new AbortController()
    load(null, controller.signal)
    return () => controller.abort()
  }, [version])
  async function load(cursor, signal) {
    setBusy(true)
    setNotice('')
    try {
      const response = await fetch(url + (cursor ? '&before=' + cursor : ''), { signal })
      if (!response.ok) throw Error()
      const data = await response.json()
      setItems((old) => (cursor ? [...old, ...data.rows] : data.rows))
      setMore(data.more)
    } catch {
      if (!signal?.aborted) setNotice(errors.load)
    } finally {
      if (!signal?.aborted) setBusy(false)
    }
  }
  async function post(e) {
    e.preventDefault()
    if (!name.trim() || !body.trim()) return setNotice(errors.invalid)
    setBusy(true)
    setNotice('')
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, body, token: playerToken() }),
      })
      const data = await response.json()
      if (!response.ok) return setNotice(errors[data.error] || errors.post)
      localStorage.commentName = name.trim()
      setItems(data.rows)
      setMore(data.more)
      setBody('')
      setNotice(t('Comment posted.', '评论已发布。', '投稿しました。', '등록했습니다.'))
    } catch {
      setNotice(errors.post)
    } finally {
      setBusy(false)
    }
  }
  return (
    <>
      <button
        className="reload-comments"
        aria-label={t('Refresh comments', '刷新评论', 'コメントを更新', '댓글 새로고침')}
        disabled={busy}
        onClick={() => setVersion((n) => n + 1)}
      >
        <RefreshCw size={18} />
      </button>
      <p>
        {t(
          'Share a tip or ask about a level. Comments are public. Please leave out links and personal details.',
          '分享技巧或说说你卡在哪一关。评论会公开展示，请勿填写链接或个人信息。',
          'コツや質問を投稿しましょう。コメントは公開されます。リンクや個人情報は書かないでください。',
          '팁이나 질문을 남겨 주세요. 댓글은 공개됩니다. 링크나 개인정보를 적지 마세요.',
        )}
      </p>
      <form onSubmit={post}>
        <textarea
          required
          maxLength={500}
          rows={3}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          aria-label={t('Comment', '评论', 'コメント', '댓글')}
          placeholder={t(
            'What helped you solve the puzzle?',
            '你是怎么过关的？',
            'どうやってクリアしましたか？',
            '어떻게 풀었나요?',
          )}
        />
        <div>
          <input
            required
            name="commenter"
            autoComplete="nickname"
            aria-label={t('Comment nickname', '评论昵称', '投稿名', '작성자')}
            placeholder={t('Nickname', '昵称', 'ニックネーム', '닉네임')}
            maxLength={24}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <small>{body.length}/500</small>
          <button className="primary" disabled={busy}>
            <Send size={16} />
            {t('Post comment', '发布评论', '投稿', '등록')}
          </button>
        </div>
      </form>
      <div role="status">
        {notice ||
          (!busy && !items.length
            ? t(
                'No comments yet. Be the first to share a tip.',
                '还没有评论，欢迎分享第一个小技巧。',
                '最初のコメントを投稿しましょう。',
                '첫 댓글을 남겨 보세요.',
              )
            : '')}
      </div>
      <div data-nosnippet="">
        {items.map((row) => (
          <article className="reader-comment" key={row.id}>
            <Avatar id={row.id % 8} />
            <b dir="auto">{row.name}</b>
            <time dateTime={new Date(row.posted).toISOString()}>
              {new Date(row.posted).toLocaleString(t('en', 'zh-CN', 'ja', 'ko'), {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            </time>
            <p dir="auto">{row.body}</p>
          </article>
        ))}
      </div>
      {more && (
        <button disabled={busy} onClick={() => load(items.at(-1).id)}>
          {t('Show older comments', '查看更多评论', 'もっと見る', '더 보기')}
        </button>
      )}
    </>
  )
}
