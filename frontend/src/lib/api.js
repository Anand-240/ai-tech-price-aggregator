import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1'

export const api = axios.create({ baseURL })

export function setAuthToken(token){
  if(token){
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    localStorage.setItem('auth_token', token)
  }else{
    delete api.defaults.headers.common['Authorization']
    localStorage.removeItem('auth_token')
  }
}

// initialize from storage
const saved = localStorage.getItem('auth_token')
if(saved){
  setAuthToken(saved)
}
