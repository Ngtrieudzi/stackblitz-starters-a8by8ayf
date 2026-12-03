import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import ChatRoom from '@/components/chatroom'

export default async function Home() {
  const supabase = createClient()

    const { data: { user } } = await supabase.auth.getUser()
      if (!user) redirect('/login')

        const { data: rooms } = await supabase
            .from('rooms')
                .select('*')
                    .limit(1)

                      let roomId = rooms?.[0]?.id

                        if (!roomId) {
                            const { data: newRoom } = await supabase
                                  .from('rooms')
                                        .insert({ name: 'General', created_by: user.id })
                                              .select()
                                                    .single()

                                                        if (newRoom) {
                                                              await supabase.from('room_members').insert({
                                                                      room_id: newRoom.id,
                                                                              user_id: user.id,
                                                                                    })
                                                                                          roomId = newRoom.id
                                                                                              }
                                                                                                } else {
                                                                                                    await supabase.from('room_members').upsert({
                                                                                                          room_id: roomId,
                                                                                                                user_id: user.id,
                                                                                                                    })
                                                                                                                      }

                                                                                                                        if (!roomId) redirect('/login')

                                                                                                                          return (
                                                                                                                              <div className="h-screen flex flex-col bg-white dark:bg-gray-900">
                                                                                                                                    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                                                                                                                                            <h1 className="font-semibold text-gray-900 dark:text-white">Squad Chat</h1>
                                                                                                                                                    <form action="/auth/logout" method="post">
                                                                                                                                                              <button className="text-sm text-gray-500 hover:text-gray-700">
                                                                                                                                                                          Đăng xuất
                                                                                                                                                                                    </button>
                                                                                                                                                                                            </form>
                                                                                                                                                                                                  </div>
                                                                                                                                                                                                        <div className="flex-1 overflow-hidden">
                                                                                                                                                                                                                <ChatRoom roomId={roomId} currentUserId={user.id} />
                                                                                                                                                                                                                      </div>