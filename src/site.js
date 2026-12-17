import { sitePages } from './site-pages.js'
import { lessons, topics } from './lessons.js'
export const origin = 'https://puzzleblocktorture.dpdns.org'
// Date of the latest update to the shared page content.
export const contentLastModified = '2026-12-15'
// Keep crawlers on the reachable deployment until the custom domain serves HTTPS.
export const socialOrigin = 'https://puzzleblocktorture.764506248.workers.dev'
export const gameUrl = 'https://aaffffffffff123-lang.github.io/block-puzzle/'
export const pages = [
  'play',
  'daily',
  'practice',
  'leaderboard',
  'guide',
  ...topics,
  ...Object.keys(sitePages),
]
export const languages = {
  en: { code: 'en', name: 'English', og: 'en_US' },
  zh: { code: 'zh-CN', name: '简体中文', og: 'zh_CN' },
  ja: { code: 'ja', name: '日本語', og: 'ja_JP' },
  ko: { code: 'ko', name: '한국어', og: 'ko_KR' },
}
export const localesFor = () => Object.keys(languages)
export function pathFor(page, locale = 'en') {
  const prefix = locale !== 'en' && localesFor(page).includes(locale) ? '/' + locale : ''
  return prefix + '/' + (page === 'play' ? '' : page)
}
export function readRoute(path) {
  const parts = path.split('/').filter(Boolean)
  const locale = Object.hasOwn(languages, parts[0]) ? parts.shift() : 'en'
  const route = parts[0] || 'play'
  return {
    locale,
    route,
    valid: parts.length <= 1 && pages.includes(route) && localesFor(route).includes(locale),
  }
}
export const translate = (locale) => (en, zh, ja, ko) => ({ en, zh, ja, ko })[locale] ?? en
export function metadata(route, locale = 'en') {
  const t = translate(locale)
  const lesson = lessons[route] || sitePages[route]
  if (lesson) return { title: t(...lesson.title), description: t(...lesson.description) }
  const [title, description] = {
    play: [
      t(
        'Block Puzzle Torture – Play Free Online | Puzzle Tower',
        'Block Puzzle Torture 方块拼图在线玩与闯关攻略',
        'Block Puzzle Torture の遊び方と無料ブラウザゲーム',
        'Block Puzzle Torture 무료 온라인 게임과 첫판 공략',
      ),
      t(
        'Play Block Puzzle Torture free on your phone or computer. Fit blocks into the tray, cut along seams and recycle spare pieces. Stuck at 16/16? Try our guide.',
        '在手机或电脑浏览器免费玩方块拼图。把拼块拖进木盘，沿接缝裁切，回收多余的小块。查看 16/16 卡关解法、分步练习图解及每日限时挑战。',
        'ダウンロード不要で遊べるブロックパズル。木の枠を埋めるコツ、16/16 で止まったときの確認方法、ハサミで切る位置を日本語で解説します。',
        '설치 없이 브라우저에서 블록 퍼즐을 즐겨 보세요. 첫 판에서 16/16을 채운 뒤 남은 조각을 정리하는 방법과 가위로 자를 위치를 한국어로 안내합니다.',
      ),
    ],
    daily: [
      t(
        'Daily Block Puzzle Torture – Today’s 4×4 & 5×5 Challenge',
        '每日 Block Puzzle Torture 挑战｜4×4 和 5×5 限时拼图',
        '今日のブロックパズル｜4×4 と 5×5 のタイムアタック',
        '오늘의 블록 퍼즐 도전 – 4×4와 5×5 시간 대결',
      ),
      t(
        'Play today’s Daily Block Puzzle Torture challenge free. Solve a 4×4 with one cut or a 5×5 with two, post your time and challenge friends on a separate board.',
        '免费挑战当天的方块拼图。4×4 可以剪一次，5×5 可以剪两次。每天 UTC 零点更新，通关后可提交用时、分享成绩，或邀请好友比拼。',
        '1 回切れる 4×4 と 2 回切れる 5×5 に挑戦。毎日 UTC 0 時に更新されるパズルを解いて、タイムを登録したり友達と対戦したりできます。',
        '매일 UTC 0시에 열리는 4×4와 5×5 블록 퍼즐을 무료로 즐기세요. 한 번 또는 두 번 잘라 퍼즐을 풀고 기록을 등록하거나 친구를 초대하세요.',
      ),
    ],
    guide: [
      t(
        'How to Play Block Puzzle Torture – Rules, Cuts and Tips',
        '方块拼图怎么玩？摆放规则、裁切与过关技巧',
        'ブロックパズルの遊び方｜配置・ハサミ・回収のコツ',
        '블록 퍼즐 게임 방법 – 배치와 가위 사용법',
      ),
      t(
        'Learn the rules of Block Puzzle Torture, from placing your first piece to recycling the last offcut. Find phone controls and step-by-step practice solutions.',
        '学习方块拼图的放置规则、剪刀使用方法、手机操作和余块回收技巧，查看分步练习图解并了解每日挑战规则。',
        'ピースの置き方から端の切り方、余ったピースの回収まで。スマホでの操作方法と練習問題の手順を紹介します。',
        '조각을 놓고 가위로 자른 뒤 남은 조각을 수거하는 방법과 휴대폰 조작법, 연습 퍼즐 풀이를 확인하세요.',
      ),
    ],
    practice: [
      t(
        'Block Puzzle Practice – 500 Levels With Hints and Scissors',
        '方块拼图练习模式｜500 关、裁切提示与逐步图解',
        'ブロックパズル練習モード｜ヒント付きの全 500 レベル',
        '블록 퍼즐 연습 모드 – 힌트가 있는 500개 레벨',
      ),
      t(
        'Practice 500 free block puzzles on 4×4, 5×5 and 6×6 trays. Learn to cut awkward shapes, use hints and resume from your last completed level in this browser.',
        '免费练习 500 关方块拼图，从 4×4 逐步过渡到 6×6。学习判断缺口、使用裁切和提示，浏览器会保存最高通关进度。',
        '4×4、5×5、6×6 のトレイで 500 問を無料で練習。ヒントを使って切る位置を覚え、このブラウザで続きから遊べます。',
        '4×4, 5×5, 6×6 판에서 무료로 500개 퍼즐을 연습하세요. 힌트로 자를 위치를 익히고 이 브라우저에서 이어서 즐기세요.',
      ),
    ],
    leaderboard: [
      t(
        'Block Puzzle Torture Leaderboard – Highest Levels Cleared',
        'Block Puzzle Torture 高塔排行榜｜最高通关纪录',
        'ブロックパズルのタワーランキング｜最高クリアレベル',
        '블록 퍼즐 타워 순위 – 최고 클리어 레벨',
      ),
      t(
        'Check the Puzzle Tower community leaderboard for Block Puzzle Torture. Submit your highest cleared level, find your rank and save a score card to share.',
        '查看方块拼图社区玩家的最高通关纪录，提交已完成的关卡数，了解同分排名规则，保存排行榜分享卡。',
        'Puzzle Tower の最高到達レベルを比較。クリアしたレベルを登録して順位を確認し、ランキング画像を保存できます。',
        'Puzzle Tower에서 플레이어들의 최고 클리어 레벨을 비교해 보세요. 기록을 등록하고 순위 카드도 저장할 수 있어요.',
      ),
    ],
  }[route]
  return { title, description }
}
