import { useEffect, useState } from 'react'
import Layout from '../../components/layouts/Layout'
import { useMessageStore } from '../../stores/useMessageStore'

const MessagesPage = () => {
  const {
    messages,
    fetchMessages,
    deleteMessage,
    markAsRead,
    loading,
  } = useMessageStore()

  const [selected, setSelected] = useState<any>(null)

  useEffect(() => {
    fetchMessages()
  }, [])

  return (
    <Layout>
      <h2 className="text-lg font-semibold mb-4">Messages</h2>

      <div className="grid md:grid-cols-3 gap-4">

        {/* LEFT: LIST */}
        <div className="bg-white border rounded-lg overflow-hidden">
          {loading ? (
            <p className="p-4">Loading...</p>
          ) : messages.length === 0 ? (
            <p className="p-4">No messages</p>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => {
                  setSelected(msg)
                  if (!msg.is_read) markAsRead(msg.id)
                }}
                className={`p-3 border-b cursor-pointer hover:bg-gray-50 ${
                  !msg.is_read ? 'bg-blue-50' : ''
                }`}
              >
                <p className="font-medium">{msg.name}</p>
                <p className="text-sm text-gray-500 truncate">
                  {msg.message}
                </p>
              </div>
            ))
          )}
        </div>

        {/* RIGHT: DETAIL */}
        <div className="md:col-span-2 bg-white border rounded-lg p-4">
          {selected ? (
            <>
              <h3 className="font-bold text-lg">{selected.name}</h3>
              <p className="text-sm text-gray-500 mb-2">
                {selected.email}
              </p>

              <p className="mb-4">{selected.message}</p>

              <button
                onClick={() => {
                  deleteMessage(selected.id)
                  setSelected(null)
                }}
                className="text-red-600"
              >
                Delete
              </button>
            </>
          ) : (
            <p className="text-gray-500">Select a message</p>
          )}
        </div>
      </div>
    </Layout>
  )
}

export default MessagesPage