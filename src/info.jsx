import React from 'react'
import {
  BookOpen,
  ChevronDown,
  ArrowUpRight,
  Lightbulb,
  MessageCircle,
  CalendarDays,
  Trophy,
  Gamepad2,
} from 'lucide-react'
import { pathFor } from './site'
import { Comments } from './comments'
import './info.css'

function Intro({ t }) {
  return (
    <>
      <div className="intro-copy">
        <div>
          <h2>
            <BookOpen />
            {t('How to play Block Puzzle Torture', '方块拼图怎么玩？')}
          </h2>
          <p>
            {t(
              'Start with the corners. Drag a piece onto the wooden tray, then look at the gap it leaves. A long straight edge is useful along the rim, while a short bent piece can tuck into a corner.',
              '先从角落找起。把拼块拖到木盘里，再看它留下的空隙。长直边适合贴着盘沿，短小的弯块可以塞进转角。',
            )}
          </p>
          <p>
            {t(
              'On level 1, three of the five pieces cover all 16 squares. Move the two spares into the bin to finish. If the counter reads 16/16 and the level stays open, look for a piece still on the floor.',
              '第一关有五块拼图，其中三块就能铺满 16 格。把剩下两块拖进回收桶才算过关。如果已经显示 16/16 却没有进入下一关，检查地面上是否还有余块。',
            )}
          </p>
          <p className="credit">
            {t(
              'Players call the game “Block Puzzle Torture” because of the way the little faces react. The original Block Puzzle was created by ',
              '玩家常把这款表情丰富的拼图游戏叫作 Block Puzzle Torture。原作 Block Puzzle 的作者是 ',
            )}
            <a
              href="https://github.com/aaffffffffff123-lang/block-puzzle"
              target="_blank"
              rel="noopener noreferrer"
            >
              @aaffffffffff123
            </a>
            {t(
              '. Puzzle Tower hosts the daily challenges and community rankings.',
              '。每日挑战和社区排行榜由 Puzzle Tower 提供。',
            )}
          </p>
        </div>
        <figure>
          <img
            src="/corner.svg"
            width="460"
            height="320"
            alt={t(
              'An L-shaped piece fits the three empty squares in the bottom right of the tray.',
              '一块 L 形拼块正好能填满右下角的三个空格。',
            )}
          />
          <figcaption>
            {t('Corner tip · Match the bend before you drop.', '角落技巧 · 先对齐转角，再松手。')}
          </figcaption>
        </figure>
      </div>
      <h2>
        <Lightbulb />
        {t('Before you use the scissors', '动剪刀前，先看缺口')}
      </h2>
      <p>
        {t(
          'Pieces keep their orientation. If the last gap is three squares tall and your strip is four squares long, lift the strip out of the tray. Choose the scissors and swipe across the seam one square from the end. Place the shorter strip, then recycle the offcut.',
          '拼块不能旋转。假如最后的缺口竖着有三格，手里的竖条却有四格，先把竖条移出棋盘。选中剪刀，在靠近末端一格的接缝处横向划过。放入三格长的竖条后，记得回收切下来的小方块。',
        )}
      </p>
      <h2>{t('Common questions', '常见问题')}</h2>
      {[
        [
          t('Why are there no scissors on the first level?', '第一关为什么没有剪刀？'),
          t(
            'The first tray has a solution with whole pieces. Cutting becomes available on level 2. Before trimming a block, check how many cuts remain.',
            '第一关可以用完整拼块拼好，剪刀从第二关开始出现。裁切前先确认剩余次数。',
          ),
        ],
        [
          t('Can I play on my phone?', '手机上也能玩吗？'),
          t(
            'Yes. Press and hold a piece, slide it onto the tray and lift your finger. If the browser catches a swipe at the edge, start the gesture closer to the center or use fullscreen where available.',
            '可以。按住拼块拖到棋盘上，再松开手指。若手机把划动识别为返回手势，试着从靠近屏幕中心的位置起手，或使用全屏模式。',
          ),
        ],
        [
          t('Will my score appear automatically?', '成绩会自动上榜吗？'),
          t(
            'The embedded game keeps its own progress. Enter your highest cleared level on the tower leaderboard. Daily challenges have a separate timer and let you submit a result after you finish.',
            '内嵌游戏会单独保存进度。请在高塔排行榜手动填写已通过的最高关卡。每日挑战单独计时，通关后可以提交用时。',
          ),
        ],
      ].map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <ChevronDown size={18} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </>
  )
}

function Tips({ route, t }) {
  const [heading, first, second] = {
    guide: [
      t('How to spot a bad fit', '如何判断拼块放错了'),
      t(
        'Before filling the center, count the empty squares around the edge. A single isolated square is expensive if no one-square piece is left. Pull out the last block and try the opposite wall first.',
        '填中心前先数盘边的空格。手里没有单格拼块时，留出孤立的一格可能会浪费一次裁切。把刚才的拼块拿出来，试试先贴另一侧。',
      ),
      t(
        'For a one-cut board, compare the width of the last opening with every piece still outside. Look for an overhang that comes off in one straight swipe.',
        '只能裁一次时，比较最后缺口和每个余块的宽度。优先选一刀就能切掉多余部分的拼块。',
      ),
    ],
    daily: [
      t('How the daily block puzzle works', '每日方块挑战规则'),
      t(
        'Everyone gets the same two boards at midnight UTC. Start with the 4×4 tray and one cut, or take on the 5×5 tray with two cuts. Choosing a piece, hint or cut starts your timer. Undo restores a move while the clock keeps running.',
        '每天 UTC 零点，所有玩家都会拿到相同的两道题。4×4 可以裁一次，5×5 可以裁两次。选中拼块、提示或裁切就会开始计时。撤销能恢复上一步，计时继续。',
      ),
      t(
        'Clear either board to extend your streak. You can post your time under a nickname or save a result card. A friend link creates a separate puzzle and ranking, so a rematch won’t change the daily standings.',
        '完成任一棋盘就能延续打卡。通关后可用昵称提交成绩或保存成绩卡。好友链接会创建独立的题目和排名，重赛不会影响每日用时榜。',
      ),
    ],
    practice: [
      t('Practice block placement across 500 levels', '500 关拼块练习'),
      t(
        'Start with a small tray and try arranging the biggest pieces first. Select a piece and tap an empty cell, or drag it directly onto the grid. Tap its check mark to put it back on the workbench.',
        '从小棋盘开始，先试着摆最大的拼块。选中拼块后点空格，或直接把它拖到棋盘上。点对应的对勾可以把拼块放回工作台。',
      ),
      t(
        'A hint highlights one possible move. If you have already recycled a piece it needs, restart to bring everything back. This browser remembers your highest cleared practice level.',
        '提示会标记一种可行走法。如果所需拼块已被回收，重开就能找回来。练习模式的最高通关纪录保存在当前浏览器。',
      ),
    ],
    leaderboard: [
      t('How tower scores are ranked', '高塔成绩怎么排'),
      t(
        'Post the last level you finished, from 1 to 500. If you just reached level 19 but haven’t cleared it yet, enter 18. Earlier submissions win a tie.',
        '请填写已通过的最高关卡，范围为 1 到 500。如果刚进入第 19 关还没通关，应填写 18。同分时先提交的成绩排在前面。',
      ),
      t(
        'Use the same nickname and browser to raise your score. Lower levels won’t replace a personal best. Nicknames and notes are public, so keep contact details out of your entry.',
        '使用相同浏览器和昵称来更新纪录。较低成绩不会覆盖你的个人最佳。昵称和留言会公开展示，请勿填写联系方式。',
      ),
    ],
  }[route]
  return (
    <>
      <h2>
        <BookOpen />
        {heading}
      </h2>
      <p>{first}</p>
      <p>{second}</p>
    </>
  )
}

export function PageDetails({ route, t, zh }) {
  const links = [
    ['play', Gamepad2, t('Play Block Puzzle', '在线游戏')],
    ['guide', BookOpen, t('Controls & tips', '操作技巧')],
    ['practice', Gamepad2, t('Practice levels', '练习关卡')],
    ['daily', CalendarDays, t('Daily puzzle', '每日拼图')],
    ['leaderboard', Trophy, t('Tower rankings', '高塔排名')],
  ]
  return (
    <div className="lower">
      <div className="reading">
        <article className="learn">
          {route === 'play' ? <Intro t={t} /> : <Tips route={route} t={t} />}
          <div className="more-links">
            {links
              .filter(([key]) => route !== key)
              .map(([key, Icon, label]) => (
                <a key={key} href={pathFor(key, zh)}>
                  <Icon size={17} />
                  {label}
                </a>
              ))}
          </div>
        </article>
        <aside className="gift">
          <img src="/present.svg" alt="" width="82" height="82" />
          <div>
            <h2>Christmas Gift Box</h2>
            <p>
              {t(
                'Open a 24-day Advent calendar or send a free virtual Christmas gift box. No sign-up needed.',
                '开启 24 天圣诞倒数日历，或免费送出一份在线圣诞礼盒，无需注册。',
              )}
            </p>
          </div>
          <a href="https://christmasgiftbox.org/" target="_blank" rel="noopener noreferrer">
            {t('Try it free', '免费体验')}
            <ArrowUpRight size={18} />
          </a>
        </aside>
        <section id="comments" className="discussion">
          <h2>
            <MessageCircle />
            {t('Player comments', '玩家评论')}
          </h2>
          <Comments t={t} route={route} />
        </section>
        <footer>
          <a href={pathFor('play', zh)}>
            <img width="25" height="25" src="/blocks.svg" alt="" />
            Puzzle Tower
          </a>
          <a href={pathFor(route, !zh)} hrefLang={zh ? 'en' : 'zh-CN'}>
            {t('简体中文', 'English')}
          </a>
          <a href="#root">{t('Back to top ↑', '回到顶部 ↑')}</a>
        </footer>
      </div>
    </div>
  )
}
