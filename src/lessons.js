// The two entries in each pair are the English and Simplified Chinese editions.
export const lessons = {
  'stuck-at-16': {
    title: [
      'Block Puzzle Torture Stuck at 16/16? Finish Level 1',
      '方块拼图第一关 16/16 卡住了？通关与回收方法',
    ],
    description: [
      'Filled the tray but still stuck on level 1? Find the two spare pieces, check the bin and learn what to do when the last square won’t fill.',
      '第一关显示 16/16 却没过关？找到两块余块，确认回收是否成功，并了解只差一格时该换哪块。',
    ],
    label: ['Stuck at 16/16', '第一关卡在 16/16'],
    action: 'play',
    sections: [
      [
        'What 16/16 tells you',
        '16/16 表示什么',
        'The counter measures covered squares. A full 4×4 tray passes the first check. The level also checks the loose pieces. Keep the tray intact while you look around it. On the opening board, five pieces arrive and three fit, so you should have two left to put away.',
        '计数器只统计已经盖住的格子。4×4 木盘填满后，游戏还会检查盘外有没有剩余拼块。先保留盘内的布局。第一关一共有五块，放进三块就能铺满，所以应该还有两块要处理。',
      ],
      [
        'Check each drop',
        '确认每一块都回收成功',
        'Drag one spare over the bin and release it near the center. If it springs back, make a second pass and wait until the piece is over the opening. Move the last spare separately. On a later level, check for a tiny offcut tucked behind a larger piece.',
        '把余块拖到回收桶开口中央再松手。如果弹回原位，再试一次，等拼块移到开口上方再放。另一块也要单独回收。后面的关卡还要留意大块后面有没有剪下来的小块。',
      ],
      [
        'If it still says 15/16',
        '如果仍是 15/16',
        'Find the empty square and lift the piece that borders it on two sides. What shape do those newly empty cells make together? Compare that outline with a spare before you recycle anything. The first tray can be filled without cutting.',
        '找出空格，拿起同时挨着空格两条边的拼块。观察新空出的区域与原来的一格组成什么形状，先和余块比一比，再决定回收哪块。第一关不用剪刀。',
      ],
    ],
  },
  'how-to-cut-blocks': {
    title: ['How to Use Scissors in Block Puzzle Torture', '方块拼图剪刀怎么用？横切、竖切和余块处理'],
    description: [
      'Find a legal seam, cut a loose block and recycle the offcut. See how to fix a missed swipe and save your last cut for the right gap in practice mode.',
      '用一根四格竖条练习横切和竖切，判断切线是否有效，了解为什么划过没有反应，以及怎样把最后一刀留给真正需要的缺口。',
    ],
    label: ['Using the scissors', '剪刀使用技巧'],
    action: 'practice',
    sections: [
      [
        'Measure the empty run',
        '先数空格',
        'Imagine a gap one square wide and three high. A vertical strip of four would fit if you removed its end. Count three squares from the top. The bottom edge of square three is your cutting line. A horizontal strip cannot fill that gap just by trimming it.',
        '假设缺口宽一格、高三格。四格竖条只要剪掉一端就够用。从上往下数三格，第三格的下边缘就是切线。如果手里是横条，只把它剪短也放不进这个竖向缺口。',
      ],
      [
        'Swipe across the join',
        '沿接缝划过',
        'In Practice, bring the block back to the workbench. Select Cut, choose the loose piece and drag across the dividing line in the enlarged view. Use a horizontal stroke to remove a bottom row or a vertical stroke to remove the rightmost column.',
        '练习时，先把拼块移回工作台。选“裁切”，选中散放的拼块，再在放大视图中沿接缝划过。要去掉底行就横划，要去掉最右列就竖划。',
      ],
      [
        'When the cut fails',
        '裁切没生效怎么办',
        'Each half has to stay connected along its edges. Picture a U with two upright arms. Slicing off both tips together would leave two disconnected squares above the line. Try a seam through one arm instead. After a successful cut, check the workbench for the offcut.',
        '切完的两部分各自都必须相连。想象一个 U 形，同时横切掉两边的顶端，切线上方就会留下两个互不相连的小格。换一条只穿过一侧的切线试试。剪完记得检查工作台上的余块。',
      ],
    ],
  },
  'mobile-controls': {
    title: [
      'Block Puzzle Torture on Mobile – Drag and Tap Controls',
      '手机怎么玩方块拼图？拖放、点选和误触处理',
    ],
    description: [
      'Play in a phone browser with no installation. Learn where to put your finger, how to avoid edge gestures and when to use tap placement in Practice.',
      '手机浏览器直接玩方块拼图。了解如何避开屏幕边缘手势、看清落点，以及如何在练习模式用点选代替拖动。',
    ],
    label: ['Phone and tablet controls', '手机与平板操作'],
    action: 'play',
    sections: [
      [
        'Pick a visible anchor',
        '选一个能看清的定位点',
        'Open Play in a browser and press a filled square near one end of the piece. Keep the opposite end visible while you move. Align that end with a corner of the gap before lifting your finger. Starting inside a hollow part of an L can scroll the page instead.',
        '在浏览器打开游戏，按住靠近拼块一端的实心格。拖动时让另一端露出来，对准缺口的角再松手。如果按在 L 形内部的空白处，页面可能会跟着滚动。',
      ],
      [
        'Try a two-tap placement',
        '试试点两下放置',
        'In Puzzle Tower Practice, tap a workbench piece, then tap the empty tray where it should go. If the tray edge blocks the placement, try moving the target inward by one cell. Return a placed piece with its check mark before choosing a different fit.',
        '在本站练习模式里，先点工作台的拼块，再点盘中的目标空格。如果拼块超出边界，就把目标向内移一格试试。换方案前，可点已放置拼块的对勾把它取回。',
      ],
      [
        'Keep your progress',
        '保留进度',
        'Use the same browser profile when you come back. The embedded game and Practice store progress separately. If a browser hides the fullscreen control, rotate before starting a timed board so you can see the tray and workbench together.',
        '回来时使用同一个浏览器配置。内嵌游戏和本站练习分别保存进度。如果浏览器不支持全屏，可以在计时开始前旋转设备，让棋盘和工作台同时可见。',
      ],
    ],
  },
  'daily-4x4': {
    title: [
      '4×4 Daily Block Puzzle – How to Solve With One Cut',
      '每日 4×4 方块拼图攻略：如何只用一刀填满 16 格',
    ],
    description: [
      'Plan a 16-square finish before the timer starts. Count piece areas, find the one square to trim and try today’s 4×4 Daily board with one cut.',
      '计时前先观察拼块面积，用加法判断哪一块需要修剪。通过 16 格算例学习如何安排唯一的一刀，再挑战今天的 4×4 棋盘。',
    ],
    label: ['4×4 with one cut', '4×4 一刀解法'],
    action: 'daily',
    size: 4,
    sections: [
      [
        'Count to sixteen',
        '先凑出十六格',
        'Look at the workbench before touching a piece. A full 4×4 has 16 squares. Suppose three candidates have 6, 6 and 5 cells. Together they have 17. A single end square would need to come off if those are the three you use.',
        '碰拼块之前先观察工作台。4×4 一共 16 格，假设三块候选拼图分别有 6、6、5 格，加起来有 17 格。如果用这三块，就要想办法剪掉一格。',
      ],
      [
        'Check the shape before spending the cut',
        '先比轮廓，再用刀',
        'Place the two whole pieces tentatively. If they cover 12 cells, the last opening has four. Trace the four cells with your eyes. Can the five-cell piece match them by losing a single end cell? If the unwanted cell is in the middle, change the first two placements.',
        '试放两块完整的六格拼图。它们占去 12 格，最后的缺口就有四格。看一下五格拼块去掉末端一格后能否吻合。如果需要去掉的是中间一格，先换前两块的位置。',
      ],
      [
        'Finish the timed run',
        '完成计时',
        'The first selection, hint or cut starts the clock. After filling the tray, recycle the spares and the trimmed square. Undo can recover an accidental discard while the timer keeps running. Compare your time on the 4×4 board, which has its own rankings.',
        '首次选块、使用提示或启动裁切就会计时。填满盘子后回收余块和剪下的小格。误回收可以撤销，时间仍会继续走。最后可在 4×4 独立榜单上比较用时。',
      ],
    ],
  },
  'daily-5x5': {
    title: [
      '5×5 Daily Block Puzzle Strategy – Plan Two Cuts',
      '每日 5×5 方块拼图攻略：25 格棋盘的两刀怎么分配',
    ],
    description: [
      'Solve the 25-square Daily puzzle with two cuts. Learn how to spot narrow pockets, divide the remaining space and keep a final trim for the center.',
      '在每日 5×5 棋盘中找出窄角和孤立空间，按格数拆分剩余区域，预留第二次裁切，完成 25 格限时挑战。',
    ],
    label: ['5×5 with two cuts', '5×5 两刀策略'],
    action: 'daily',
    size: 5,
    sections: [
      [
        'Find the most restrictive corner',
        '找选择最少的角',
        'Scan the fixed orientations of the pieces. Look for the corner that only one or two pieces can occupy without leaving a single empty cell behind. Test that corner first. A long outside edge is useful only if its inward steps leave room for another block.',
        '先观察各个拼块的固定朝向，找出只有一两块可以贴合、又不会留下孤格的角落。从这里试起。沿外沿摆长边时，也要看它朝向中心的台阶能不能给下一块留位置。',
      ],
      [
        'Split the remaining area',
        '把余下的区域分开算',
        'For example, after 17 covered squares, eight remain. A gap of three on one side and five on the other calls for two separate fits. A four-cell strip and a six-cell elbow might work if each loses one tip. Check both outlines before committing either cut.',
        '例如已经铺了 17 格，还剩八格。若一边有三格，另一边有五格，就要分别找两块。四格条和六格弯块各去掉一个末端也许正好。下刀前先确认两边都能对上。',
      ],
      [
        'Decide when to undo',
        '什么时候撤销',
        'If you have one cut left but both openings need trimming, undo the placement that separated them. One connected opening can accept a larger piece. Daily gives you two cuts here, while the 5×5 Practice levels allow one.',
        '如果只剩一刀，两个缺口却都要修剪，就撤销刚才把区域隔开的那一块。相连的缺口有机会放下更大的拼块。每日 5×5 有两刀，练习模式的 5×5 只有一刀。',
      ],
    ],
  },
  'challenge-friends': {
    title: ['How to Share a Block Puzzle Challenge With Friends', '如何邀请好友玩同一道方块拼图并比较用时'],
    description: [
      'Create a friend board, share a puzzle link on X and compare times. See how room codes, board sizes and daily streaks work before you start a rematch.',
      '创建好友棋盘，复制邀请链接或分享到 X。了解房间码、尺寸、独立用时榜与每日连续通关记录之间的区别。',
    ],
    label: ['Play with friends', '邀请好友竞速'],
    action: 'daily',
    sections: [
      [
        'Choose one board together',
        '先选同一张棋盘',
        'Open Daily and choose Challenge friends. Pick 4×4 for a one-cut race or 5×5 for two cuts. Use Play this challenge to join the same room you invite others to. A new invitation from the regular Daily page creates a different puzzle.',
        '进入每日挑战，选择“挑战好友”。4×4 可以剪一次，5×5 可以剪两次。点“开始好友挑战”进入你刚分享的房间。从普通每日页重新发起邀请会生成另一道题。',
      ],
      [
        'Keep both parts of the link',
        '保留完整链接',
        'Copy the invitation or open the X composer. The room code sets the layout and the size picks the board. If two players see different puzzles, compare both values. Anyone with the link can join, so use a private message for a small group.',
        '复制邀请或打开 X 发帖窗口。房间码决定拼图布局，尺寸决定使用哪张棋盘。如果两个人看到不同的题目，核对这两个值。任何拿到链接的人都能加入，小范围比赛建议私下发送。',
      ],
      [
        'Compare best times',
        '比较最佳用时',
        'After solving, enter a nickname and post your time to the room. A faster finish on the same browser replaces your previous time. Saving a card or sharing a result on X does not submit it. Return to the public Daily board to extend your streak.',
        '通关后填写昵称，提交用时到房间排行榜。同一浏览器再次挑战会保留更快的时间。保存图片或分享到 X 不会提交成绩。想延续每日打卡，需要回到公共每日棋盘通关。',
      ],
    ],
  },
}

const examples = [
  [
    1,
    '4×4',
    'No Cuts',
    '不用剪刀',
    'Start with the six-square piece. Two five-square pieces complete the tray, so the two four-square pieces can stay outside.',
    '先找六格拼块，另外两块五格拼图正好能铺满木盘。两块四格拼图都可以留在盘外。',
  ],
  [
    2,
    '4×4',
    'First Scissor Cut',
    '第一次用剪刀',
    'The eight-square piece is one cell too large. Keep its first two columns and remove the right tip. The three pieces you need cover 3 + 6 + 7 squares.',
    '八格拼块多出一格。保留左侧两列，剪掉最右侧的一格。最终放入盘中的三块分别占 3、6、7 格。',
  ],
  [
    5,
    '5×5',
    'One Cut on 5×5',
    '一刀填满 25 格',
    'Two pieces have seven squares. Keep the first intact along the bottom and trim the other below its second row. Set aside both four-square pieces.',
    '有两块七格拼图。第一块完整贴着底边，另一块从第二行下方剪开。两块四格拼图先留在外面。',
  ],
  [
    13,
    '6×6',
    'Two Scissor Cuts',
    '两刀拼好 36 格',
    'On the first 6×6 tray, trim pieces 3 and 7 at different heights. Leave the three-square piece numbered 2 outside. The two small offcuts also need recycling.',
    '第一张 6×6 棋盘里，第 3 块和第 7 块要在不同高度横切。第 2 块三格拼图留在外面，剪下的两块也需要回收。',
  ],
]
for (const [level, size, tip, cnTip, intro, cnIntro] of examples) {
  lessons['practice-level-' + level] = {
    level,
    action: 'practice',
    title: [
      `Block Puzzle Practice Level ${level} Solution – ${tip}`,
      `方块拼图练习第 ${level} 关图解：${cnTip}`,
    ],
    label: [`Level ${level} · ${size}`, `第 ${level} 关 · ${size}`],
    description: [
      `Follow the ${size} board for Puzzle Tower Practice level ${level} one move at a time. ${intro.split('.')[0]}.`,
      `查看 Puzzle Tower 练习模式第 ${level} 关的 ${size} 分步图解。${cnIntro}`,
    ],
    sections: [
      ['Plan the fit', '拼法提示', intro, cnIntro],
      [
        'Read the diagram',
        '怎么看图',
        'Numbers follow the workbench order, left to right and then top to bottom. The diagram follows Puzzle Tower Practice. The embedded game and Daily use different layouts.',
        '编号按工作台从左到右、从上到下排列。这张图对应本站练习模式，内嵌游戏和每日挑战的布局另有不同。',
      ],
    ],
  }
}
export const topics = Object.keys(lessons)
