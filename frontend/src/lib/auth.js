import { setAuthToken } from './api'

export function getUser(){
  try { return JSON.parse(localStorage.getItem('auth_user') || 'null') } catch { return null }
}

export function setUser(user){
  localStorage.setItem('auth_user', JSON.stringify(user))
}

export function logout(){
  setAuthToken(null)
  localStorage.removeItem('auth_user')
}
