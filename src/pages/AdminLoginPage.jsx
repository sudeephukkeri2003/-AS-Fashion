import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient.js'

function AdminLoginPage() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [creatingAccount, setCreatingAccount] = useState(false)
  const [selectedRole, setSelectedRole] = useState('customer')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    setLoading(true)
    setError('')
    setMessage('')

    const { data, error: authError } = creatingAccount
      ? await supabase.auth.signUp({
        email,
        password,
        options: { data: { account_role: selectedRole } },
      })
      : await supabase.auth.signInWithPassword({
        email,
        password,
      })

    if (authError) {
      const errorMessage = authError.message.toLowerCase()

      if (creatingAccount && errorMessage.includes('signups not allowed')) {
        setError('New customer accounts are disabled for this store. Ask the store owner to enable sign-ups in Supabase Authentication settings.')
      } else if (errorMessage.includes('email rate limit exceeded')) {
        setError('Too many confirmation emails were requested. Check your inbox and spam folder, or wait before trying again. The store owner can configure custom SMTP in Supabase for reliable email delivery.')
      } else {
        setError(authError.message)
      }

      setLoading(false)
      return
    }

    if (data.session) {
      const { data: isAdmin, error: adminError } = await supabase.rpc('is_store_admin')

      if (selectedRole === 'admin' && (adminError || isAdmin !== true)) {
        await supabase.auth.signOut()
        sessionStorage.removeItem('spy-auth-role')
        setError('This account is not authorized as an admin.')
        setLoading(false)
        return
      }

      sessionStorage.setItem('spy-auth-role', selectedRole)

      if (selectedRole === 'admin' && isAdmin === true) {
        navigate('/admin/listings', { replace: true })
      } else {
        navigate('/', { replace: true })
      }
    } else if (creatingAccount) {
      sessionStorage.setItem('spy-auth-role', selectedRole)
      setMessage('Check your email to confirm your account, then sign in.')
    }

    setLoading(false)
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">
        <p className="detail-eyebrow">SPY FASHIONS</p>

        <h1>{creatingAccount ? 'Create your account' : 'Sign in to shop'}</h1>

        <p>
          {creatingAccount
            ? 'Create a customer account.'
            : 'Choose how you want to sign in.'}
        </p>

        <form onSubmit={handleSubmit}>
          <fieldset className="account-role-selector">
            <legend>{creatingAccount ? 'Create account as' : 'Sign in as'}</legend>
              <button
                type="button"
                className={selectedRole === 'customer' ? 'is-active' : ''}
                aria-pressed={selectedRole === 'customer'}
                onClick={() => {
                  setSelectedRole('customer')
                  setError('')
                }}
              >
                Customer
              </button>
              <button
                type="button"
                className={selectedRole === 'admin' ? 'is-active' : ''}
                aria-pressed={selectedRole === 'admin'}
                onClick={() => {
                  setSelectedRole('admin')
                  setError('')
                }}
              >
                Admin
              </button>
          </fieldset>

          <label htmlFor="account-email">
            Email
          </label>

          <input
            id="account-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
          />

          <label htmlFor="account-password">
            Password
          </label>

          <input
            id="account-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 6 characters"
            minLength={6}
            required
          />

          {error && (
            <p className="admin-login-error">
              {error}
            </p>
          )}

          {message && (
            <p className="admin-login-message" role="status">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
          >
            {loading
              ? creatingAccount ? 'Creating account...' : 'Signing in...'
              : creatingAccount ? 'Create account' : 'Sign in'}
          </button>
        </form>

        <button
          className="auth-mode-toggle"
          type="button"
          onClick={() => {
            setCreatingAccount((current) => !current)
            setSelectedRole('customer')
            setError('')
            setMessage('')
          }}
        >
          {creatingAccount
            ? 'Already have an account? Sign in'
            : 'New customer? Create an account'}
        </button>
      </div>
    </main>
  )
}

export default AdminLoginPage