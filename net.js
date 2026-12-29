/* LIVE CONNECTION FOR RACES. Everything that talks to other devices is in this one file.
   NET.join(code) gives a room, or null when this page has no live connection. Races still work without one: players swap score codes.
   A room has: send(info) - share my info; watch(fn) - fn gets [{id, me, info}, ...] whenever it changes; leave().
   To host the game somewhere else with live races, replace connect() and join() and keep those three calls. */
const NET = (() => {
let room = null, state = 'checking', tell = () => {};
const set = s => { state = s; tell() };
async function connect() {
  if (!window.claude?.use) return set('off');
  try { room = await window.claude.use('room') } catch (e) { room = null }
  if (!room) return set('off');
  room.onConnection(on => set(on ? 'on' : 'checking'), () => { room = null; set('off') });
}
async function join(code) {
  if (!room) return null;
  let r; try { r = await room.join('race-' + code) } catch (e) { return null }
  return {
    send: info => { r.presence(info).catch(() => {}) },
    watch: fn => r.onPeers(c => fn(c.peers.filter(p => p.kind === 'viewer').map(p => ({id:p.peer, me:p.sameTab, info:p.presence}))), () => fn(null)),
    leave: () => { r.leave().catch(() => {}) }
  };
}
return {connect, join, get state() { return state }, onState: f => { tell = f }};
})();
