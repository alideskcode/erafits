import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!

export const supabase = createClient(supabaseUrl, supabasePublishableKey)

// Demo mode for testing without Supabase
const DEMO_CREDENTIALS = {
  'admin@erafits.com': { password: 'Admin123!', role: 'admin', fullName: 'Admin User' },
  'seller@erafits.com': { password: 'Seller123!', role: 'seller', fullName: 'Seller User' },
  'user@erafits.com': { password: 'User123!', role: 'user', fullName: 'Customer User' }
}

// Create a mock user object for demo mode
const createMockUser = (email: string) => ({
  id: Buffer.from(email).toString('base64').slice(0, 36),
  email,
  user_metadata: { full_name: DEMO_CREDENTIALS[email as keyof typeof DEMO_CREDENTIALS]?.fullName },
  role: DEMO_CREDENTIALS[email as keyof typeof DEMO_CREDENTIALS]?.role || 'user',
  created_at: new Date().toISOString()
})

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
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName }
      }
    })
    return { data, error }
  } catch (err: any) {
    // Fallback to demo mode if Supabase fails
    return {
      data: { user: createMockUser(email) },
      error: null
    }
  }
}

export const signIn = async (email: string, password: string) => {
  // Check if it's a demo account
  const demoAccount = DEMO_CREDENTIALS[email as keyof typeof DEMO_CREDENTIALS]
  if (demoAccount && demoAccount.password === password) {
    const mockUser = createMockUser(email)
    // Store demo session in localStorage
    localStorage.setItem('demo_user', JSON.stringify(mockUser))
    return {
      data: { user: mockUser, session: { user: mockUser } as any },
      error: null
    }
  }

  // Try real Supabase signin
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    return { data, error }
  } catch (err: any) {
    return {
      data: null,
      error: { message: 'Invalid credentials or Supabase not available' }
    }
  }
}

export const signOut = async () => {
  localStorage.removeItem('demo_user')
  return await supabase.auth.signOut()
}

export const getSession = async () => {
  // Check demo mode first
  const demoUser = localStorage.getItem('demo_user')
  if (demoUser) {
    try {
      const user = JSON.parse(demoUser)
      return { session: { user } as any, error: null }
    } catch (e) {
      localStorage.removeItem('demo_user')
    }
  }

  // Try real Supabase session
  try {
    const { data, error } = await supabase.auth.getSession()
    return { session: data?.session, error }
  } catch (err: any) {
    return { session: null, error: null }
  }
}

export const getUser = async () => {
  // Check demo mode first
  const demoUser = localStorage.getItem('demo_user')
  if (demoUser) {
    try {
      const user = JSON.parse(demoUser)
      return { user, error: null }
    } catch (e) {
      localStorage.removeItem('demo_user')
    }
  }

  // Try real Supabase user
  try {
    const { data, error } = await supabase.auth.getUser()
    return { user: data?.user, error }
  } catch (err: any) {
    return { user: null, error: null }
  }
}