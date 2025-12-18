import Cookies from 'js-cookie'

// token相关的操作
const TokenKey = 'admin_token'

export function getToken() {
  return Cookies.get(TokenKey)
}

export function setToken(token) {
  return Cookies.set(TokenKey, token)
}

export function removeToken() {
  return Cookies.remove(TokenKey)
}

// 检查是否已登录
export function isLoggedIn() {
  const token = getToken()
  return !!token
}