export const origin = 'https://puzzleblocktorture.dpdns.org'
export const gameUrl = 'https://aaffffffffff123-lang.github.io/block-puzzle/'
export const pages = ['play', 'daily', 'practice', 'leaderboard', 'guide']
export function pathFor(page, zh = false) {
  return (zh ? '/zh/' : '/') + (page === 'play' ? '' : page)
}
export function readRoute(path) {
  const parts = path.split('/').filter(Boolean)
  const zh = parts[0] === 'zh'
  if (zh) parts.shift()
  const route = parts[0] || 'play'
  return { zh, route, valid: parts.length <= 1 && pages.includes(route) }
}
export const translate = (zh) => (en, cn) => (zh ? cn : en)
export function metadata(route, zh) {
  const t = translate(zh)
  const [title, description] = {
    play: [
      t('Block Puzzle Torture – Play Free Online', 'Block Puzzle Torture 方块拼图在线玩'),
      t(
        'Play Block Puzzle Torture free in your browser. Fit the pieces, trim awkward shapes and clear the tray. Find first-level tips, daily boards and tower scores.',
        '在手机或电脑浏览器免费玩方块拼图。拖放拼块、裁切多余格子、清理余块，查看第一关提示、每日限时挑战和高塔排行榜。',
      ),
    ],
    guide: [
      t('How to Play Block Puzzle Torture – Controls & Tips', '方块拼图攻略与操作指南'),
      t(
        'Learn where to place your first block, how to cut along a seam and why a full board can still be unfinished. Includes mouse and touch controls.',
        '了解第一块从哪里放、如何沿缝裁切，以及为什么填满棋盘还没有过关。适用于鼠标和手机触控。',
      ),
    ],
    daily: [
      t('Daily Block Puzzle – 4×4 & 5×5 Challenges', '每日方块挑战与用时排行'),
      t(
        'Solve today’s free 4×4 or 5×5 block puzzle. Compare your time, track a daily streak or create a separate board for friends. New puzzles at midnight UTC.',
        '每天 UTC 零点更新 4×4 和 5×5 拼图。挑战最快用时，记录连续通关天数，或创建好友专属棋盘。',
      ),
    ],
    practice: [
      t('Block Puzzle Practice – 500 Free Levels', '方块拼图练习模式 · 500 关'),
      t(
        'Practice fitting, cutting and recycling puzzle pieces over 500 levels. Use hints, restart tricky boards and pick up from your last cleared level.',
        '免费练习 500 关方块拼图，学习摆放、裁切和回收。查看提示、重开难关，浏览器会保存通关进度。',
      ),
    ],
    leaderboard: [
      t('Block Puzzle Tower Leaderboard – Top Levels', '方块拼图高塔排行榜'),
      t(
        'Compare the highest levels cleared by Puzzle Tower players. Post your best level, check your rank and save a shareable leaderboard card.',
        '查看玩家最高通关纪录，提交自己的关卡数、查看排名并下载排行榜分享卡。',
      ),
    ],
  }[route]
  return { title: title + ' | Puzzle Tower', description }
}
