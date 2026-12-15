export function playerToken() {
  localStorage.playerKey ||=
    crypto.randomUUID?.() ||
    [...crypto.getRandomValues(new Uint8Array(18))].map((v) => v.toString(16).padStart(2, '0')).join('')
  return localStorage.playerKey
}
