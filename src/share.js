export async function saveCard(rows, t) {
  await document.fonts.ready
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1920
  const ctx = canvas.getContext('2d')
  const sky = ctx.createLinearGradient(0, 0, 0, 1920)
  sky.addColorStop(0, '#bde4ff')
  sky.addColorStop(1, '#e4fbf4')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 1080, 1920)
  function label(value, x, y, size, width, color = '#253768', align = 'center') {
    ctx.fillStyle = color
    ctx.textAlign = align
    ctx.font = '850 ' + size + 'px "Nunito Variable", sans-serif'
    ctx.fillText(value, x, y, width)
  }
  const icon = new Image()
  icon.src = '/blocks.svg'
  await icon.decode()
  ctx.drawImage(icon, 450, 96, 180, 180)
  label('Puzzle Tower', 540, 355, 54, 900, '#5365ed')
  label(t('Tower Leaderboard', '高塔排行榜'), 540, 471, 88, 980)
  for (const [i, row] of rows.entries()) {
    const y = 575 + i * 146
    ctx.fillStyle = 'white'
    ctx.beginPath()
    ctx.roundRect(64, y, 952, 124, 32)
    ctx.fill()
    label('#' + row.rank, 160, y + 80, 44, 150, '#5768df')
    label(row.name, 264, y + 80, 46, 485, '#253768', 'left')
    label(t('Lv. ', '关卡 ') + row.level, 875, y + 80, 44, 220, '#5768df')
  }
  label(new Date().toISOString().slice(0, 10) + ' UTC', 540, 1825, 36, 860, '#52698f')
  const a = document.createElement('a')
  a.download = 'puzzle-tower-' + rows[0].rank + '.png'
  a.href = canvas.toDataURL()
  a.click()
}
