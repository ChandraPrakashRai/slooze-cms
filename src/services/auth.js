const sessionKey = 'slooze.session'

export function getSession() {
  try {
    const raw = sessionStorage.getItem(sessionKey)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setSession(sess) {
  sessionStorage.setItem(sessionKey, JSON.stringify(sess))
}

export function clearSession() {
  sessionStorage.removeItem(sessionKey)
}

function issueFakeJwt(payload) {
  const header = { alg: 'HS256', typ: 'JWT' }
  const base64 = (obj) => btoa(JSON.stringify(obj))
  const sig = Math.random().toString(36).slice(2)
  return `${base64(header)}.${base64(payload)}.${sig}`
}

const users = [
  { email: 'manager@slooze.com', password: 'password123', role: 'Manager' },
  { email: 'keeper@slooze.com', password: 'password123', role: 'StoreKeeper' }
]

export async function loginApi({ email, password }) {
  await new Promise((r) => setTimeout(r, 300))
  const user = users.find((u) => u.email === email && u.password === password)
  if (!user) {
    const err = new Error('Invalid credentials')
    err.status = 401
    throw err
  }
  const token = issueFakeJwt({ sub: email, role: user.role, iat: Date.now() })
  return { token, role: user.role, email }
}
