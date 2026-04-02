import React, { useEffect, useState } from "react";
import { db } from "../config/firebase";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";

export default function Notifications({ role }) {
  const [notifications, setNotifications] = useState([]);
  const userEmail = localStorage.getItem("useremail");

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        let q;
        const notifRef = collection(db, "notifications");

        if (role === "admin") {
          q = query(notifRef, where("userEmail", "==", "admin"));
        } else if (userEmail) {
          q = query(notifRef, where("userEmail", "==", userEmail));
        } else {
          return;
        }

        // Note: orderBy requires a composite index in Firestore if combined with 'where' on a different field, 
        // but since we query by userEmail and sort by createdAt, we will retrieve them and sort locally to avoid index errors initially.
        const snap = await getDocs(q);
        const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        // Sort locally by createdAt desc
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        setNotifications(data);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    };

    fetchNotifications();
  }, [role, userEmail]);

  return (
    <div className="container py-5 min-vh-100">
      <h2 className="fw-bold text-center mb-4">🔔 Notifications</h2>

      <div className="row justify-content-center">
        <div className="col-md-8">
          {notifications.length === 0 ? (
            <div className="alert alert-secondary text-center">
              No new notifications.
            </div>
          ) : (
            notifications.map((notif) => (
              <div
                key={notif.id}
                className={`card p-3 mb-3 shadow-sm ${notif.read ? "bg-light" : "border-warning"}`}
                style={!notif.read ? { borderLeft: "5px solid #ffc107" } : {}}
              >
                <div className="d-flex justify-content-between align-items-center">
                  <h6 className="mb-1 text-dark fw-bold">{notif.message}</h6>
                  <small className="text-muted">{notif.createdAt}</small>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
