import React, { useEffect, useState } from "react";
import { Trash, X } from "lucide-react";
import useAdminStore from "../../stores/useAdminStore";

export default function DisplayNotifications() {
  
  const { notifications, loadNotifications, deleteNotification, getNotifications } = useAdminStore();
  const [notificationToDelete, setNotificationToDelete] = useState(null);
  const [notificationToCreate, setNotificationToCreate] = useState(false)

  useEffect(() => {
    getNotifications()
  }, [getNotifications])

  const [message, setMessage] = useState("");

  const {createNotification} = useAdminStore()

  const handleSend = () => {
    createNotification(message)
    setMessage("");
    setNotificationToCreate(false)
  };

  const handleCancel = () => {
    setMessage("");
    setNotificationToCreate(false)
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50 flex flex-col items-center">
      {/* Heading */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8 self-start">
        Notifications
      </h1>

      {/* Card */}
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-lg p-6 transition-all hover:shadow-2xl">
        <div className="flex justify-between">
          <h2 className="text-xl font-semibold text-gray-700 mb-6">
            Display Notifications
          </h2>
          <button
              onClick={() => setNotificationToCreate(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition-all duration-200"
            >
              + Add Notification
          </button>
        </div>  
        

        {/* Table */}
        <div className="overflow-x-auto mt-2">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">
                  Message
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {notifications && notifications.map((note, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-300 hover:bg-gray-50 transition-all duration-200"
                >
                  <td className="px-6 py-4 text-sm text-gray-800">{note.message}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{note.created_at}</td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => setNotificationToDelete(note)}
                      className="text-red-500 hover:text-red-700 transition-colors duration-200"
                    >
                      <Trash size={18} strokeWidth={2} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {notificationToDelete && (
        <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-md rounded-lg shadow-xl relative border border-gray-200">
            
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 bg-gray-100">
              <h3 className="text-xl font-semibold text-gray-800">Delete Notification</h3>
              <button onClick={() => setNotificationToDelete(null)}>
                <X size={22} className="text-gray-600 hover:text-red-500" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 text-gray-700">
              <p>
                Are you sure you want to delete this notification?
              </p>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-4 px-6 py-4">
              <button
                onClick={() => setNotificationToDelete(null)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-5 py-2.5 rounded font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {deleteNotification(notificationToDelete._id); setNotificationToDelete(null)}}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {notificationToCreate && (
        <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-md rounded-lg shadow-xl relative border border-gray-200">
          {/* Page Title - Left aligned */}
            <h1 className="text-3xl font-bold text-gray-800 mb-8 self-start p-2">
              Notifications
            </h1>

            {/* Card */}
            <div className="w-full max-w-4xl bg-white shadow-lg rounded-xl p-6 transform transition-all hover:shadow-2xl">
              <h2 className="text-xl font-semibold text-gray-700 mb-4">Add Notification</h2>

              {/* Input */}
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Notification Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter notification message..."
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none resize-none transition-all"
                rows="4"
              />

              {/* Buttons */}
              <div className="flex gap-4 mt-6">
                <button
                  onClick={(handleSend)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg shadow-md transform hover:scale-[1.02] transition-all duration-200"
                >
                  Send
                </button>
                <button
                  onClick={handleCancel}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-3 rounded-lg shadow-md transform hover:scale-[1.02] transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
