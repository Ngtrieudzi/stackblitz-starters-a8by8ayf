import { createClient } from '@/lib/supabase/client'
import { NextResponse } from 'next/server'

export async function POST() {
  const supabase = createClient()
    await supabase.auth.signOut()
      return NextResponse.redirect(new URL('/login', 'http://localhost:3000'))
      }