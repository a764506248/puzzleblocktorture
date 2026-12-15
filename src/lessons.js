// Each localized field follows the order en, zh, ja, ko.
export const lessons = {
  'stuck-at-16': {
    title: [
      'Block Puzzle Torture Stuck at 16/16? Finish Level 1',
      '方块拼图第一关 16/16 卡住了？通关与回收方法',
      'ブロックパズルの最初の面で 16/16 から進めないときの対処法',
      '블록 퍼즐 첫 판에서 16/16을 채워도 끝나지 않을 때',
    ],
    description: [
      'Filled the tray but still stuck on level 1? Find the two spare pieces, check the bin and learn what to do when the last square won’t fill.',
      '第一关显示 16/16 却没过关？找到两块余块，确认回收是否成功，并了解只差一格时该换哪块。',
      '全マスを埋めても終わらないときは、枠の外とゴミ箱を確認しましょう。15 マスで止まった場合の置き直し方も紹介します。',
      '첫 판에서 남은 두 조각을 찾고 휴지통에 넣는 방법과 한 칸이 빌 때 배치를 바꾸는 요령을 알아보세요.',
    ],
    label: ['Stuck at 16/16', '第一关卡在 16/16', '16/16 で止まるとき', '16/16에서 막혔다면'],
    action: 'play',
    sections: [
      [
        ['What 16/16 tells you', '16/16 表示什么', '数字が示すもの', '숫자가 뜻하는 것'],
        [
          'The counter measures covered squares. A full 4×4 tray passes the first check. The level also checks the loose pieces. Keep the tray intact while you look around it. On the opening board, five pieces arrive and three fit, so you should have two left to put away.',
          '计数器只统计已经盖住的格子。4×4 木盘填满后，游戏还会检查盘外有没有剩余拼块。先保留盘内的布局。第一关一共有五块，放进三块就能铺满，所以应该还有两块要处理。',
          '16/16 は 4×4 の全マスが埋まったという意味です。最初の面は 5 個のうち 3 個が枠に入ります。配置を崩さず、枠の外にある 2 個を探しましょう。',
          '16/16은 4×4 판의 모든 칸이 채워졌다는 뜻이에요. 첫 판은 다섯 조각 중 세 개만 들어갑니다. 완성한 판은 그대로 두고 밖에 남은 두 조각을 찾으세요.',
        ],
      ],
      [
        ['Check each drop', '确认每一块都回收成功', '一つずつ回収する', '하나씩 수거하기'],
        [
          'Drag one spare over the bin and release it near the center. If it springs back, make a second pass and wait until the piece is over the opening. Move the last spare separately. On a later level, check for a tiny offcut tucked behind a larger piece.',
          '把余块拖到回收桶开口中央再松手。如果弹回原位，再试一次，等拼块移到开口上方再放。另一块也要单独回收。后面的关卡还要留意大块后面有没有剪下来的小块。',
          '余ったピースをゴミ箱の中央まで運んでから離します。戻ってきたら、開口部に重なってからもう一度離しましょう。後の面では大きなピースの陰に切れ端が残ることもあります。',
          '남은 조각을 휴지통 중앙까지 끌어간 뒤 놓으세요. 제자리로 돌아오면 입구에 완전히 겹친 다음 손을 떼세요. 뒤쪽 레벨에서는 큰 조각 뒤에 자투리가 숨기도 합니다.',
        ],
      ],
      [
        ['If it still says 15/16', '如果仍是 15/16', '15/16 のままなら', '15/16에서 멈췄다면'],
        [
          'Find the empty square and lift the piece that borders it on two sides. What shape do those newly empty cells make together? Compare that outline with a spare before you recycle anything. The first tray can be filled without cutting.',
          '找出空格，拿起同时挨着空格两条边的拼块。观察新空出的区域与原来的一格组成什么形状，先和余块比一比，再决定回收哪块。第一关不用剪刀。',
          '空きマスの二辺に触れるピースを持ち上げ、広くなった空白と余ったピースの形を比べます。最初の面はハサミを使わずに解けます。',
          '빈칸 두 변에 맞닿은 조각을 들어 올려 보세요. 넓어진 빈자리와 남은 조각의 모양을 비교하세요. 첫 판은 가위 없이 풀 수 있습니다.',
        ],
      ],
    ],
  },
  'how-to-cut-blocks': {
    title: [
      'How to Use Scissors in Block Puzzle Torture',
      '方块拼图剪刀怎么用？横切、竖切和余块处理',
      'ブロックパズルのハサミの使い方と切れる位置',
      '블록 퍼즐 가위 사용법과 자를 수 있는 경계 찾기',
    ],
    description: [
      'Find a legal seam, cut a loose block and recycle the offcut. See how to fix a missed swipe and save your last cut for the right gap in practice mode.',
      '用一根四格竖条练习横切和竖切，判断切线是否有效，了解为什么划过没有反应，以及怎样把最后一刀留给真正需要的缺口。',
      'マスの境目を見極めて縦や横に切る方法を解説。切れないときに確認することと最後の一回を使うタイミングがわかります。',
      '퍼즐 조각의 가로세로 경계를 찾는 방법과 가위가 작동하지 않는 이유를 알아보고 마지막 한 번을 아껴 보세요.',
    ],
    label: ['Using the scissors', '剪刀使用技巧', 'ハサミの使い方', '가위 사용법'],
    action: 'practice',
    sections: [
      [
        ['Measure the empty run', '先数空格', '隙間の長さを測る', '빈칸 길이 재기'],
        [
          'Imagine a gap one square wide and three high. A vertical strip of four would fit if you removed its end. Count three squares from the top. The bottom edge of square three is your cutting line. A horizontal strip cannot fill that gap just by trimming it.',
          '假设缺口宽一格、高三格。四格竖条只要剪掉一端就够用。从上往下数三格，第三格的下边缘就是切线。如果手里是横条，只把它剪短也放不进这个竖向缺口。',
          '幅 1、高さ 3 の隙間には、縦 4 マスの棒の端を一つ落とせば入ります。上から 3 マス目の下辺が切る位置です。横棒を短くしても向きは変わりません。',
          '너비 한 칸, 높이 세 칸인 틈에는 네 칸 세로 막대의 끝을 하나 잘라 넣을 수 있어요. 위에서 세 번째 칸 아래를 자르세요. 가로 막대는 줄여도 세로가 되지 않아요.',
        ],
      ],
      [
        ['Swipe across the join', '沿接缝划过', '境目に沿ってなぞる', '경계를 따라 긋기'],
        [
          'In Practice, bring the block back to the workbench. Select Cut, choose the loose piece and drag across the dividing line in the enlarged view. Use a horizontal stroke to remove a bottom row or a vertical stroke to remove the rightmost column.',
          '练习时，先把拼块移回工作台。选“裁切”，选中散放的拼块，再在放大视图中沿接缝划过。要去掉底行就横划，要去掉最右列就竖划。',
          '練習では作業台に戻してから「切る」を押し、ピースを選びます。拡大図で最下段を外すなら横に、右端の列を外すなら縦になぞります。',
          '연습에서는 작업대로 돌려놓고 자르기를 누른 다음 조각을 선택하세요. 확대 화면에서 맨 아랫줄을 떼려면 가로로, 오른쪽 열을 떼려면 세로로 그으세요.',
        ],
      ],
      [
        ['When the cut fails', '裁切没生效怎么办', '切れない形', '자를 수 없는 모양'],
        [
          'Each half has to stay connected along its edges. Picture a U with two upright arms. Slicing off both tips together would leave two disconnected squares above the line. Try a seam through one arm instead. After a successful cut, check the workbench for the offcut.',
          '切完的两部分各自都必须相连。想象一个 U 形，同时横切掉两边的顶端，切线上方就会留下两个互不相连的小格。换一条只穿过一侧的切线试试。剪完记得检查工作台上的余块。',
          '切った後の二つはそれぞれ辺でつながっている必要があります。U 字の両端を同時に落とすと上側が二つに分かれます。片側だけを切れる位置を探し、最後に切れ端を回収しましょう。',
          '잘린 양쪽은 각각 변으로 이어져 있어야 합니다. U자 양 끝을 한꺼번에 자르면 윗부분이 둘로 나뉘어요. 한쪽만 자를 수 있는 선을 찾고 자투리도 수거하세요.',
        ],
      ],
    ],
  },
  'mobile-controls': {
    title: [
      'Block Puzzle Torture on Mobile – Drag and Tap Controls',
      '手机怎么玩方块拼图？拖放、点选和误触处理',
      'スマホで遊ぶブロックパズル｜ドラッグとタップのコツ',
      '모바일 블록 퍼즐 조작법 – 드래그와 탭으로 놓기',
    ],
    description: [
      'Play in a phone browser with no installation. Learn where to put your finger, how to avoid edge gestures and when to use tap placement in Practice.',
      '手机浏览器直接玩方块拼图。了解如何避开屏幕边缘手势、看清落点，以及如何在练习模式用点选代替拖动。',
      'スマホのブラウザでピースを動かす方法と、指で隠れない持ち方、練習でのタップ操作を紹介します。',
      '휴대폰 브라우저에서 손가락에 가리지 않게 조각을 옮기는 법과 화면 가장자리의 오작동을 피하는 방법을 알아보세요.',
    ],
    label: ['Phone and tablet controls', '手机与平板操作', 'スマホでの操作', '모바일 조작법'],
    action: 'play',
    sections: [
      [
        [
          'Pick a visible anchor',
          '选一个能看清的定位点',
          '反対の端を見ながら動かす',
          '반대쪽 끝을 보며 옮기기',
        ],
        [
          'Open Play in a browser and press a filled square near one end of the piece. Keep the opposite end visible while you move. Align that end with a corner of the gap before lifting your finger. Starting inside a hollow part of an L can scroll the page instead.',
          '在浏览器打开游戏，按住靠近拼块一端的实心格。拖动时让另一端露出来，对准缺口的角再松手。如果按在 L 形内部的空白处，页面可能会跟着滚动。',
          '端に近いマスを押し、反対の端が見えるように動かします。隙間の角にそろえてから指を離しましょう。L 字の内側の空白を押すとページが動くことがあります。',
          '끝에 가까운 칸을 누르고 반대쪽 끝이 보이게 움직이세요. 빈자리 모서리에 맞춘 후 손을 떼세요. L자 안의 빈 곳을 누르면 페이지가 스크롤될 수 있어요.',
        ],
      ],
      [
        ['Try a two-tap placement', '试试点两下放置', 'タップで置く', '두 번 눌러 놓기'],
        [
          'In Puzzle Tower Practice, tap a workbench piece, then tap the empty tray where it should go. If the tray edge blocks the placement, try moving the target inward by one cell. Return a placed piece with its check mark before choosing a different fit.',
          '在本站练习模式里，先点工作台的拼块，再点盘中的目标空格。如果拼块超出边界，就把目标向内移一格试试。换方案前，可点已放置拼块的对勾把它取回。',
          '練習では作業台のピースをタップしてから空きマスをタップできます。はみ出す場合は 1 マス内側を試し、置き直すときはチェックマークで戻します。',
          '연습 모드에서는 작업대의 조각과 빈칸을 차례로 눌러 놓을 수 있어요. 판에서 벗어나면 한 칸 안쪽을 눌러 보세요. 체크 표시를 누르면 되돌릴 수 있습니다.',
        ],
      ],
      [
        ['Keep your progress', '保留进度', '続きから遊ぶ', '이어서 플레이하기'],
        [
          'Use the same browser profile when you come back. The embedded game and Practice store progress separately. If a browser hides the fullscreen control, rotate before starting a timed board so you can see the tray and workbench together.',
          '回来时使用同一个浏览器配置。内嵌游戏和本站练习分别保存进度。如果浏览器不支持全屏，可以在计时开始前旋转设备，让棋盘和工作台同时可见。',
          '同じブラウザの同じプロフィールを使います。原作と練習の記録は別です。全画面にできない場合は計測前に端末を回転して、トレイと作業台が見える向きを選びましょう。',
          '같은 브라우저 프로필로 돌아오세요. 원작과 연습 기록은 별개입니다. 전체 화면을 쓸 수 없다면 타이머를 시작하기 전에 기기를 돌려 판과 작업대가 함께 보이게 하세요.',
        ],
      ],
    ],
  },
  'daily-4x4': {
    title: [
      '4×4 Daily Block Puzzle – How to Solve With One Cut',
      '每日 4×4 方块拼图攻略：如何只用一刀填满 16 格',
      'デイリー 4×4 の攻略｜1 回のカットで 16 マスを埋める',
      '오늘의 4×4 블록 퍼즐 – 한 번 잘라 16칸 채우기',
    ],
    description: [
      'Plan a 16-square finish before the timer starts. Count piece areas, find the one square to trim and try today’s 4×4 Daily board with one cut.',
      '计时前先观察拼块面积，用加法判断哪一块需要修剪。通过 16 格算例学习如何安排唯一的一刀，再挑战今天的 4×4 棋盘。',
      '16 マスに収まる組み合わせを探し、どの端を切ればよいかを例題で練習。今日の 4×4 に挑戦しましょう。',
      '세 조각의 칸 수를 더해 잘라낼 부분을 찾는 예시를 살펴보고 오늘의 4×4 퍼즐에 도전하세요.',
    ],
    label: ['4×4 with one cut', '4×4 一刀解法', '4×4 を 1 回で切る', '4×4 한 번 자르기'],
    action: 'daily',
    size: 4,
    sections: [
      [
        ['Count to sixteen', '先凑出十六格', '合計を 16 にする', '합계 16 만들기'],
        [
          'Look at the workbench before touching a piece. A full 4×4 has 16 squares. Suppose three candidates have 6, 6 and 5 cells. Together they have 17. A single end square would need to come off if those are the three you use.',
          '碰拼块之前先观察工作台。4×4 一共 16 格，假设三块候选拼图分别有 6、6、5 格，加起来有 17 格。如果用这三块，就要想办法剪掉一格。',
          '触る前にマスを数えます。候補が 6、6、5 マスなら合計は 17。この三つを使うなら端を 1 マスだけ切り離します。',
          '조각을 만지기 전에 칸 수를 세세요. 후보가 6칸, 6칸, 5칸이라면 합계는 17입니다. 이 셋으로 풀려면 끝에서 한 칸을 잘라야 해요.',
        ],
      ],
      [
        [
          'Check the shape before spending the cut',
          '先比轮廓，再用刀',
          '切る前に形を確認',
          '자르기 전에 모양 확인',
        ],
        [
          'Place the two whole pieces tentatively. If they cover 12 cells, the last opening has four. Trace the four cells with your eyes. Can the five-cell piece match them by losing a single end cell? If the unwanted cell is in the middle, change the first two placements.',
          '试放两块完整的六格拼图。它们占去 12 格，最后的缺口就有四格。看一下五格拼块去掉末端一格后能否吻合。如果需要去掉的是中间一格，先换前两块的位置。',
          '6 マスの二つを置くと残りは 4 マスです。5 マスのピースから端を一つ外した形が合うか確認します。中央を外さないと入らなければ、先に置いた二つを動かしましょう。',
          '6칸짜리 두 개를 놓으면 네 칸이 남아요. 5칸짜리 끝을 잘라 맞는지 살펴보세요. 가운데를 빼야만 맞는다면 먼저 놓은 두 조각을 옮기세요.',
        ],
      ],
      [
        ['Finish the timed run', '完成计时', '計測を終える', '기록 완성하기'],
        [
          'The first selection, hint or cut starts the clock. After filling the tray, recycle the spares and the trimmed square. Undo can recover an accidental discard while the timer keeps running. Compare your time on the 4×4 board, which has its own rankings.',
          '首次选块、使用提示或启动裁切就会计时。填满盘子后回收余块和剪下的小格。误回收可以撤销，时间仍会继续走。最后可在 4×4 独立榜单上比较用时。',
          'ピース、ヒント、切る操作で計測が始まります。余りと切れ端を回収して終了です。誤って回収しても戻せますが、時計は動き続けます。タイムは 4×4 専用の順位表に登録できます。',
          '조각, 힌트 또는 자르기를 누르면 시간이 흐릅니다. 남은 조각과 자투리를 수거해야 끝나요. 잘못 수거한 조각은 되돌릴 수 있지만 시간은 계속 흐릅니다. 4×4 전용 순위표에 기록을 등록하세요.',
        ],
      ],
    ],
  },
  'daily-5x5': {
    title: [
      '5×5 Daily Block Puzzle Strategy – Plan Two Cuts',
      '每日 5×5 方块拼图攻略：25 格棋盘的两刀怎么分配',
      'デイリー 5×5 の攻略｜2 回のカットの使い分け',
      '오늘의 5×5 블록 퍼즐 – 두 번의 가위 사용 전략',
    ],
    description: [
      'Solve the 25-square Daily puzzle with two cuts. Learn how to spot narrow pockets, divide the remaining space and keep a final trim for the center.',
      '在每日 5×5 棋盘中找出窄角和孤立空间，按格数拆分剩余区域，预留第二次裁切，完成 25 格限时挑战。',
      '角から埋め、25 マスの盤面で残る隙間を見ながら 2 回のカットを使う方法を紹介します。',
      '선택지가 적은 모서리부터 채우고 남은 영역을 나누어 25칸 퍼즐에서 가위를 두 번 활용하는 방법을 알아보세요.',
    ],
    label: ['5×5 with two cuts', '5×5 两刀策略', '5×5 のカット戦略', '5×5 두 번 자르기'],
    action: 'daily',
    size: 5,
    sections: [
      [
        [
          'Find the most restrictive corner',
          '找选择最少的角',
          '選択肢が少ない角から',
          '선택지가 적은 모서리부터',
        ],
        [
          'Scan the fixed orientations of the pieces. Look for the corner that only one or two pieces can occupy without leaving a single empty cell behind. Test that corner first. A long outside edge is useful only if its inward steps leave room for another block.',
          '先观察各个拼块的固定朝向，找出只有一两块可以贴合、又不会留下孤格的角落。从这里试起。沿外沿摆长边时，也要看它朝向中心的台阶能不能给下一块留位置。',
          'ピースの向きを見て、孤立した 1 マスを残さずに置ける候補が一つか二つしかない角を探します。長い辺を枠に沿わせたときは、内側の段差も確認しましょう。',
          '조각 방향을 살펴보고 한 칸을 고립시키지 않고 놓을 수 있는 조각이 한두 개뿐인 모서리를 찾으세요. 긴 변을 바깥에 맞출 때는 안쪽 돌출부도 확인하세요.',
        ],
      ],
      [
        ['Split the remaining area', '把余下的区域分开算', '残りを分けて数える', '남은 영역 나눠 세기'],
        [
          'For example, after 17 covered squares, eight remain. A gap of three on one side and five on the other calls for two separate fits. A four-cell strip and a six-cell elbow might work if each loses one tip. Check both outlines before committing either cut.',
          '例如已经铺了 17 格，还剩八格。若一边有三格，另一边有五格，就要分别找两块。四格条和六格弯块各去掉一个末端也许正好。下刀前先确认两边都能对上。',
          '17 マスを埋めると残りは 8。3 マスと 5 マスに分かれたら、4 マスの棒と 6 マスの曲がったピースから端を一つずつ切る方法があります。切る前に両方の形を確かめます。',
          '17칸을 채우면 여덟 칸이 남아요. 세 칸과 다섯 칸으로 나뉜 경우 4칸 막대와 6칸 굽은 조각의 끝을 각각 한 칸씩 자를 수 있어요. 자르기 전에 두 모양을 확인하세요.',
        ],
      ],
      [
        ['Decide when to undo', '什么时候撤销', '戻すタイミング', '되돌릴 시점'],
        [
          'If you have one cut left but both openings need trimming, undo the placement that separated them. One connected opening can accept a larger piece. Daily gives you two cuts here, while the 5×5 Practice levels allow one.',
          '如果只剩一刀，两个缺口却都要修剪，就撤销刚才把区域隔开的那一块。相连的缺口有机会放下更大的拼块。每日 5×5 有两刀，练习模式的 5×5 只有一刀。',
          'どちらの隙間にもカットが必要で残り 1 回なら、隙間を分けたピースを戻します。一続きなら大きな形が入ります。5×5 はデイリーで 2 回、練習で 1 回切れます。',
          '두 곳 모두 잘라야 하는데 한 번만 남았다면 틈을 나눈 조각을 되돌리세요. 하나로 이어진 틈에는 더 큰 조각이 들어갑니다. 5×5는 오늘의 도전에서 두 번, 연습에서 한 번 자를 수 있어요.',
        ],
      ],
    ],
  },
  'challenge-friends': {
    title: [
      'How to Share a Block Puzzle Challenge With Friends',
      '如何邀请好友玩同一道方块拼图并比较用时',
      '友達と同じブロックパズルでタイムを競う方法',
      '친구에게 블록 퍼즐을 공유하고 시간 비교하기',
    ],
    description: [
      'Create a friend board, share a puzzle link on X and compare times. See how room codes, board sizes and daily streaks work before you start a rematch.',
      '创建好友棋盘，复制邀请链接或分享到 X。了解房间码、尺寸、独立用时榜与每日连续通关记录之间的区别。',
      '対戦リンクを作成して X で共有し、部屋ごとのタイムを比較。サイズと連続記録の関係も解説します。',
      '대결 링크를 만들고 X로 공유한 뒤 방에서 기록을 비교하세요. 방 코드, 판 크기, 연속 기록의 차이도 안내합니다.',
    ],
    label: ['Play with friends', '邀请好友竞速', '友達と遊ぶ', '친구와 대결하기'],
    action: 'daily',
    sections: [
      [
        ['Choose one board together', '先选同一张棋盘', '同じ問題を選ぶ', '같은 퍼즐 고르기'],
        [
          'Open Daily and choose Challenge friends. Pick 4×4 for a one-cut race or 5×5 for two cuts. Use Play this challenge to join the same room you invite others to. A new invitation from the regular Daily page creates a different puzzle.',
          '进入每日挑战，选择“挑战好友”。4×4 可以剪一次，5×5 可以剪两次。点“开始好友挑战”进入你刚分享的房间。从普通每日页重新发起邀请会生成另一道题。',
          'デイリーの「友達と対戦」で 4×4 か 5×5 を選びます。「この対戦に参加」で自分も同じ部屋に入ります。通常のデイリーから新しい招待を作ると別の問題になります。',
          '오늘의 도전에서 친구와 대결을 누르고 4×4 또는 5×5를 선택하세요. 대결 참가를 눌러 같은 방에 들어가세요. 일반 화면에서 초대를 새로 만들면 문제가 달라집니다.',
        ],
      ],
      [
        ['Keep both parts of the link', '保留完整链接', 'リンクは全部送る', '링크 전체 보내기'],
        [
          'Copy the invitation or open the X composer. The room code sets the layout and the size picks the board. If two players see different puzzles, compare both values. Anyone with the link can join, so use a private message for a small group.',
          '复制邀请或打开 X 发帖窗口。房间码决定拼图布局，尺寸决定使用哪张棋盘。如果两个人看到不同的题目，核对这两个值。任何拿到链接的人都能加入，小范围比赛建议私下发送。',
          '招待リンクをコピーするか X で共有します。問題が違うときは部屋コードとサイズを両方確認してください。リンクを知る人は参加できるので、仲間だけで遊ぶなら個別に送りましょう。',
          '초대 링크를 복사하거나 X에 공유하세요. 문제가 다르면 방 코드와 크기를 모두 확인하세요. 링크를 아는 사람은 누구나 들어올 수 있으니 소수만 초대하려면 개인적으로 보내세요.',
        ],
      ],
      [
        ['Compare best times', '比较最佳用时', 'ベストタイムを競う', '최고 기록 비교하기'],
        [
          'After solving, enter a nickname and post your time to the room. A faster finish on the same browser replaces your previous time. Saving a card or sharing a result on X does not submit it. Return to the public Daily board to extend your streak.',
          '通关后填写昵称，提交用时到房间排行榜。同一浏览器再次挑战会保留更快的时间。保存图片或分享到 X 不会提交成绩。想延续每日打卡，需要回到公共每日棋盘通关。',
          'クリアしたら名前を入力してタイムを登録します。同じブラウザでは最速の記録が残ります。画像の保存や X への投稿だけでは登録されません。連続記録には通常のデイリーをクリアしましょう。',
          '완료하면 닉네임을 입력하고 기록을 등록하세요. 같은 브라우저에서는 가장 빠른 기록을 남깁니다. 카드 저장이나 X 공유만으로는 등록되지 않아요. 연속 기록을 이어 가려면 일반 도전을 완료하세요.',
        ],
      ],
    ],
  },
}
const examples = [
  [
    1,
    [
      '6 マスのピースと 5 マスのピース二つで埋まります。4 マスの二つは最後に回収します。',
      '6칸짜리 하나와 5칸짜리 둘로 채우세요. 4칸짜리 두 개는 마지막에 수거하세요.',
    ],
    '4×4',
    'No Cuts',
    '不用剪刀',
    'Start with the six-square piece. Two five-square pieces complete the tray, so the two four-square pieces can stay outside.',
    '先找六格拼块，另外两块五格拼图正好能铺满木盘。两块四格拼图都可以留在盘外。',
  ],
  [
    2,
    [
      '8 マスのピースの左 2 列を残し、右端の 1 マスを切り離します。3、6、7 マスで完成です。',
      '8칸 조각의 왼쪽 두 열을 남기고 오른쪽 한 칸을 자르세요. 3칸, 6칸, 7칸으로 완성됩니다.',
    ],
    '4×4',
    'First Scissor Cut',
    '第一次用剪刀',
    'The eight-square piece is one cell too large. Keep its first two columns and remove the right tip. The three pieces you need cover 3 + 6 + 7 squares.',
    '八格拼块多出一格。保留左侧两列，剪掉最右侧的一格。最终放入盘中的三块分别占 3、6、7 格。',
  ],
  [
    5,
    [
      '7 マスの一つ目を底辺に置き、もう一つを 2 行目の下で切ります。4 マスの二つは使いません。',
      '7칸짜리 첫 조각은 바닥에 놓고 다른 하나는 두 번째 줄 아래를 자르세요. 4칸짜리 둘은 남겨 두세요.',
    ],
    '5×5',
    'One Cut on 5×5',
    '一刀填满 25 格',
    'Two pieces have seven squares. Keep the first intact along the bottom and trim the other below its second row. Set aside both four-square pieces.',
    '有两块七格拼图。第一块完整贴着底边，另一块从第二行下方剪开。两块四格拼图先留在外面。',
  ],
  [
    13,
    [
      '最初の 6×6 では 3 番と 7 番を別の高さで横に切ります。2 番と切れ端二つを回収します。',
      '첫 6×6에서는 3번과 7번을 서로 다른 높이에서 가로로 자르세요. 2번과 자투리 두 개를 수거하세요.',
    ],
    '6×6',
    'Two Scissor Cuts',
    '两刀拼好 36 格',
    'On the first 6×6 tray, trim pieces 3 and 7 at different heights. Leave the three-square piece numbered 2 outside. The two small offcuts also need recycling.',
    '第一张 6×6 棋盘里，第 3 块和第 7 块要在不同高度横切。第 2 块三格拼图留在外面，剪下的两块也需要回收。',
  ],
]
for (const [level, [ja, ko], size, tip, cnTip, intro, cnIntro] of examples) {
  lessons['practice-level-' + level] = {
    level,
    action: 'practice',
    title: [
      `Block Puzzle Practice Level ${level} Solution – ${tip}`,
      `方块拼图练习第 ${level} 关图解：${cnTip}`,
      `ブロックパズル練習レベル ${level} の解き方｜${size} の手順`,
      `블록 퍼즐 연습 레벨 ${level} 공략 – ${size} 단계별 풀이`,
    ],
    label: [
      `Level ${level} · ${size}`,
      `第 ${level} 关 · ${size}`,
      `レベル ${level} · ${size}`,
      `레벨 ${level} · ${size}`,
    ],
    description: [
      `Follow the ${size} board for Puzzle Tower Practice level ${level} one move at a time. ${intro.split('.')[0]}.`,
      `查看 Puzzle Tower 练习模式第 ${level} 关的 ${size} 分步图解。${cnIntro}`,
      `練習レベル ${level} の手順を図で確認。${ja}`,
      `연습 레벨 ${level}의 풀이를 그림으로 확인하세요. ${ko}`,
    ],
    sections: [
      [
        ['Plan the fit', '拼法提示', '配置のヒント', '배치 요령'],
        [intro, cnIntro, ja, ko],
      ],
      [
        ['Read the diagram', '怎么看图', '図の見方', '그림 읽는 방법'],
        [
          'Numbers follow the workbench order, left to right and then top to bottom. The diagram follows Puzzle Tower Practice. The embedded game and Daily use different layouts.',
          '编号按工作台从左到右、从上到下排列。这张图对应本站练习模式，内嵌游戏和每日挑战的布局另有不同。',
          '番号は作業台の左から右、上から下の順です。練習専用の解き方で、原作とデイリーでは配置が異なります。',
          '번호는 작업대에서 왼쪽부터 오른쪽으로, 위에서 아래로 매깁니다. 연습 모드 전용 풀이이며 원작과 오늘의 도전은 배치가 달라요.',
        ],
      ],
    ],
  }
}
export const topics = Object.keys(lessons)
