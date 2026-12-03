'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
    const supabase = createClient()
      const router = useRouter()
        const [email, setEmail] = useState('')
          const [password, setPassword] = useState('')
            const [error, setError] = useState('')
              const [loading, setLoading] = useState(false)

                const handleLogin = async () => {
                      if (!email || !password) return
                          setLoading(true)
                              setError('')

                                  const { error } = await supabase.auth.signInWithPassword({ email, password })

                                      if (error) {
                                              setError(error.message)
                                                    setLoading(false)
                                                          return
                                      }

                                          router.push('/')
                                              router.refresh()
                }

                  return (
                        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
                              <div className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-8">
                                      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                                                Đăng nhập
                                                        </h1>

                                                                {error && (
                                                                            <p className="text-sm text-red-500 mb-4">{error}</p>
                                                                )}

                                                                        <div className="space-y-4">
                                                                                  <input
                                                                                              type="email"
                                                                                                          placeholder="Email"
                                                                                                                      value={email}
                                                                                                                                  onChange={(e) => setEmail(e.target.value)}
                                                                                                                                              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                                                                                                                                        />
                                                                                                                                                                  <input
                                                                                                                                                                              type="password"
                                                                                                                                                                                          placeholder="Mật khẩu"
                                                                                                                                                                                                      value={password}
                                                                                                                                                                                                                  onChange={(e) => setPassword(e.target.value)}
                                                                                                                                                                                                                              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                                                                                                                                                                                                                                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                                                                                                                                                                                                                                    />
                                                                                                                                                                                                                                                              <button
                                                                                                                                                                                                                                                                          onClick={handleLogin}
                                                                                                                                                                                                                                                                                      disabled={loading}
                                                                                                                                                                                                                                                                                                  className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-sm font-medium disabled:opacity-50 transition-colors"
                                                                                                                                                                                                                                                                                                            >
                                                                                                                                                                                                                                                                                                                        {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                                                                                                                                                                                                                                                                                                                                  </button>
                                                                                                                                                                                                                                                                                                                                          </div>

                                                                                                                                                                                                                                                                                                                                                  <p className="text-sm text-center text-gray-500 mt-6">
                                                                                                                                                                                                                                                                                                                                                            Chưa có tài khoản?{' '}
                                                                                                                                                                                                                                                                                                                                                                      <a href="/register" className="text-indigo-500 font-medium">
                                                                                                                                                                                                                                                                                                                                                                                  Đăng ký
                                                                                                                                                                                                                                                                                                                                                                                            </a>
                                                                                                                                                                                                                                                                                                                                                                                                    </p>
                                                                                                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                                                                                              </div>
                  )
}
                                                                )}
                  )
                                      }
                }
}