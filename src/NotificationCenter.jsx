import React, { useState } from "react";
import "./App.css";

function NotificationCenter() {
  // 2. State with notification objects
  const [notifications, setNotifications] = useState([
    { id: 1, message: "📩 New message from Alice" },
    { id: 2, message: "🛒 Your order has been shipped" },
    { id: 3, message: "🔔 Reminder: Meeting at 5 PM" },
  ]);

  // 5. Clear all notifications
  const clearAllNotifications = () => {
    setNotifications([]);
  };

  // 6. Bonus - Add new notification
  const addNotification = () => {
    const newNotification = {
      id: notifications.length + 1,
      message: `✨ New notification ${notifications.length + 1}`,
    };

    setNotifications([...notifications, newNotification]);
  };

  return (
    <div className="container">
      <h1> NotificationCenter</h1>

      {/* Bonus Add Button */}
      <button onClick={addNotification}>Add Notification</button>

      {/* 3. List Rendering */}
      <ul>
        {notifications.map((note) => (
          <li key={note.id}>{note.message}</li>
        ))}
      </ul>

      {/* 4. Conditional Button using && */}
      {notifications.length > 0 && (
        <button className="clear-btn" onClick={clearAllNotifications}>
          Clear All Notifications
        </button>
      )}

      {/* Empty message */}
      {notifications.length === 0 && <p>No notifications 🎉</p>}
    </div>
  );
}

export default NotificationCenter;