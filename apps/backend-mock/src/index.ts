import { Context, Hono, MiddlewareHandler } from 'hono'
import { cors } from 'hono/cors'
import { getCookie, deleteCookie, setCookie } from 'hono/cookie'
import { verify, sign } from 'hono/jwt'
import { findUserByEmail, findUserById } from './data/users'
const PORT = 4000
const JWT_SECRET = 'backoffice-dev-secret-change-in-production'
const COOKIE_NAME = 'backoffice_session'

const app = new Hono()

app.use(cors({
    origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://localhost:8080'],
    credentials: true,
}))

interface JwtPayload {
  userId: string
  iat: number
  exp: number
}

type Env = {
  Variables: {
    userId: string
  }
}

export const requireAuth: MiddlewareHandler<Env> = async (c, next) => {
  const token = getCookie(c, COOKIE_NAME)
  if (!token) {
    return c.json(
      { success: false, message: 'No autenticado', code: 'UNAUTHORIZED' }, 
      401
    )
  }

  try {
    const payload = (await verify(token, JWT_SECRET, 'HS256')) as unknown as JwtPayload
    c.set('userId', payload.userId)
    await next()
  } catch (error) {
    deleteCookie(c, COOKIE_NAME)
    return c.json(
      { success: false, message: 'Sesión expirada', code: 'SESSION_EXPIRED' }, 
      401
    )
  }
}

app.post('/api/login', async (c: Context<Env>) => {
  const { email, password } = await c.req.json();

  if (!email || !password) {
    return c.json({ success: false, message: 'Email y contraseña requeridos' }, 400);
  }

  const user = findUserByEmail(email)

  if (!user || user.password !== password) {
    return c.json({ success: false, message: 'Credenciales incorrectas' }, 401)
  }

  if (!user.isActive) {
    return c.json({ success: false, message: 'Usuario inactivo' }, 403)
  }

  const token = await sign({ sub: user.id, exp: (Date.now() / 1000) + (8 * 60 * 60 * 1000), userId: user.id }, JWT_SECRET, 'HS256')

  setCookie(c, COOKIE_NAME, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'Lax',
    maxAge: 8 * 60 * 60 * 1000,
    path: '/',
  })

  const { password: _, ...safeUser } = user

  return c.json({
    success: true,
    message: 'Login exitoso',
    data: safeUser,
  })
})

app.get('/api/me', requireAuth, async (c: Context<Env>) => {
  const user = findUserById(c.get('userId'))

  if (!user) {
    deleteCookie(c, COOKIE_NAME)
    return c.json({ success: false, message: 'Usuario no encontrado' }, 401)
  }

  const { password: _, ...safeUser } = user

  return c.json({
    success: true,
    data: safeUser,
  })
})

app.post('/api/logout', (c: Context<Env>) => {
  deleteCookie(c, COOKIE_NAME)
  return c.json({ success: true, message: 'Logout exitoso' })
})

app.get('/api/health', (c: Context<Env>) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() })
})

export default {
  port: PORT,
  fetch: app.fetch,
}



