// src/components/SalesEnquiries.jsx
import React, { useEffect, useState } from "react";
import { db } from "../config/firebase";
import { collection, getDocs, updateDoc, doc, addDoc } from "firebase/firestore";

export default function SalesEnquiries() {

  const [enquiries, setEnquiries] = useState([]);
  const [replyText, setReplyText] = useState("");

  const fetchEnquiries = async () => {
    const snap = await getDocs(collection(db, "enquiries"));
    setEnquiries(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const sendReply = async (id) => {
    if (!replyText) return;

    await updateDoc(doc(db, "enquiries", id), {
      reply: replyText,
      status: "answered",
      repliedAt: new Date().toLocaleString()
    });

    // Notify User (find the userEmail from the enquiries state)
    const enquiry = enquiries.find(e => e.id === id);
    if (enquiry && enquiry.userEmail) {
      await addDoc(collection(db, "notifications"), {
        userEmail: enquiry.userEmail,
        message: `Admin replied: "${replyText.substring(0, 30)}..."`,
        createdAt: new Date().toLocaleString(),
        read: false
      });
    }

    setReplyText("");
    fetchEnquiries();
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-4">📨 Sales Enquiries</h2>

      {enquiries.length === 0 ? (
        <h5 className="text-center text-muted">No enquiries yet</h5>
      ) : (
        enquiries.map(e => (
          <div key={e.id} className="card p-3 mb-4 shadow">

            <p><strong>User:</strong> {e.userEmail}</p>
            <p><strong>Question:</strong> {e.question}</p>
            <small className="text-muted">Asked on: {e.createdAt}</small>

            {e.reply ? (
              <p className="text-success mt-2">
                <strong>Reply:</strong> {e.reply}
              </p>
            ) : (
              <>
                <textarea
                  className="form-control mt-3"
                  placeholder="Type reply..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                />
                <button
                  className="btn btn-dark mt-2"
                  onClick={() => sendReply(e.id)}
                >
                  Send Reply
                </button>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}
