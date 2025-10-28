const KEY = 'app_settings'

function read(){
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} }
}

function write(next){
  localStorage.setItem(KEY, JSON.stringify(next))
}

export function getSetting(name, fallback){
  const s = read()
  return name in s ? s[name] : fallback
}

export function setSetting(name, value){
  const s = read()
  s[name] = value
  write(s)
}

export function getAllSettings(){
  return read()
}
