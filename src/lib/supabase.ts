import { createClient as createBrowserClient } from '@/lib/supabase/client'

// Re-export for backward compatibility
export const supabase = createBrowserClient()

// Demo mode credentials for testing without real Supabase auth
const DEMO_CREDENTIALS = {
  'admin@erafits.com': { password: 'Admin123!', role: 'admin', fullName: 'Admin User' },
  'user@erafits.com': { password: 'User123!', role: 'user', fullName: 'Customer User' }
}

type DemoEmail = keyof typeof DEMO_CREDENTIALS

// Create a mock user object for demo mode
const createMockUser = (email: string) => ({
  id: Buffer.from(email).toString('base64').slice(0, 36),
  email,
  user_metadata: { full_name: DEMO_CREDENTIALS[email as DemoEmail]?.fullName },
  role: DEMO_CREDENTIALS[email as DemoEmail]?.role || 'user',
  created_at: new Date().toISOString()
})

// Check if running in browser
const isBrowser = typeof window !== 'undefined'

export const signUp = async (email: string, password: string, fullName: string) => {
  // Check if it's a demo account
  if (email in DEMO_CREDENTIALS) {
    return {
      data: { user: createMockUser(email) },
      error: null
    }
  }

  // Try real Supabase signup
  try {
    const client = createBrowserClient()
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? 
          `${window.location.origin}/auth/callback`
      }
    })
    return { data, error }
  } catch (err) {
    // Fallback to demo mode if Supabase fails
    return {
      data: { user: createMockUser(email) },
      error: null
    }
  }
}

export const signIn = async (email: string, password: string) => {
  // Check if it's a demo account
  const demoAccount = DEMO_CREDENTIALS[email as DemoEmail]
  if (demoAccount && demoAccount.password === password) {
    const mockUser = createMockUser(email)
    // Store demo session in localStorage
    if (isBrowser) {
      localStorage.setItem('demo_user', JSON.stringify(mockUser))
    }
    return {
      data: { user: mockUser, session: { user: mockUser } },
      error: null
    }
  }

  // Try real Supabase signin
  try {
    const client = createBrowserClient()
    const { data, error } = await client.auth.signInWithPassword({
      email,
      password
    })
    return { data, error }
  } catch (err) {
    return {
      data: null,
      error: { message: 'Invalid credentials' }
    }
  }
}

export const signOut = async () => {
  if (isBrowser) {
    localStorage.removeItem('demo_user')
  }
  const client = createBrowserClient()
  return await client.auth.signOut()
}

export const getSession = async () => {
  // Check demo mode first
  if (isBrowser) {
    const demoUser = localStorage.getItem('demo_user')
    if (demoUser) {
      try {
        const user = JSON.parse(demoUser)
        return { session: { user }, error: null }
      } catch {
        localStorage.removeItem('demo_user')
      }
    }
  }

  // Try real Supabase session
  try {
    const client = createBrowserClient()
    const { data, error } = await client.auth.getSession()
    return { session: data?.session, error }
  } catch {
    return { session: null, error: null }
  }
}

export const getUser = async () => {
  // Check demo mode first
  if (isBrowser) {
    const demoUser = localStorage.getItem('demo_user')
    if (demoUser) {
      try {
        const user = JSON.parse(demoUser)
        return { user, error: null }
      } catch {
        localStorage.removeItem('demo_user')
      }
    }
  }

  // Try real Supabase user
  try {
    const client = createBrowserClient()
    const { data, error } = await client.auth.getUser()
    return { user: data?.user, error }
  } catch {
    return { user: null, error: null }
  }
}
