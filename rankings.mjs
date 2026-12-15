import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import { createStore } from './store.mjs'

const samples = [
  ['PixelPanda', 128, 'Desktop', 'One more level!'],
  ['SkyWalker', 116, 'Mobile', 'So close!'],
  ['Minty', 102, 'Desktop', 'GG everyone'],
  ['Mochi', 98, 'Mobile', 'Love this game'],
  ['SunnySide', 92, 'Chromebook', 'New best!'],
  ['BearStack', 86, 'Desktop', 'Keep stacking'],
  ['Luna', 79, 'Mobile', 'Finally!'],
  ['FrostByte', 75, 'Desktop', 'On a roll'],
  ['Waffles', 71, 'Mobile', 'Good luck!'],
  ['Orion', 68, 'Desktop', ''],
  ['Sprout', 62, 'Chromebook', 'Almost there'],
  ['CloudHop', 55, 'Mobile', ''],
  ['Honey', 49, 'Mobile', 'Next stop 50'],
  ['Cocoa', 46, 'Desktop', ''],
  ['Dusk', 42, 'Desktop', ''],
  ['BlueJay', 39, 'Mobile', 'Just chilling'],
  ['Peachy', 35, 'Chromebook', ''],
  ['Nova', 30, 'Desktop', 'Fun!'],
  ['Pebble', 25, 'Mobile', ''],
  ['Miso', 20, 'Desktop', ''],
  ['Yuzu', 17, 'Desktop', ''],
  ['Timber', 14, 'Chromebook', ''],
  ['Iris', 9, 'Desktop', 'Day one'],
  ['Rainy', 5, 'Mobile', ''],
]
export function rankings(path, demo) {
  const db = new DatabaseSync(path)
  db.exec('PRAGMA journal_mode=WAL')
  db.exec(readFileSync(new URL('./migrations/0001.sql', import.meta.url), 'utf8'))
  const insert = db.prepare(
    'INSERT INTO scores(name,identity,owner,level,device,note,avatar,posted) VALUES (?,?,?,?,?,?,?,?)',
  )
  if (demo && !db.prepare('SELECT 1 FROM scores LIMIT 1').get()) {
    samples.forEach(([name, level, device, note], i) =>
      insert.run(name, name.toLowerCase(), null, level, device, note, i % 8, 0),
    )
  }
  if (!demo) db.exec('DELETE FROM scores WHERE owner IS NULL')

  const store = createStore({
    get: (query, ...args) => db.prepare(query).get(...args),
    all: (query, ...args) => db.prepare(query).all(...args),
    run: (query, ...args) => db.prepare(query).run(...args).changes,
  })
  return { ...store, close: () => db.close() }
}
