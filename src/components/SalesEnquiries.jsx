import React, { useEffect, useState } from "react";
import { db } from "../config/firebase";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";

export default function SalesEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [reply, setReply] = useState("");

  const fetchEnquiries = async () => {
    const snap = await getDocs(collection(db, "enquiries"));
    setEnquiries(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const sendReply = async (id) => {
    if (!reply.trim()) return;

    await updateDoc(doc(db, "enquiries", id), {
      reply,
      status: "answered",
      repliedAt: new Date().toLocaleString()
    });

    setReply("");
    fetchEnquiries();
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-4">📨 Sales Enquiries</h2>

      {enquiries.length === 0 ? (
        <p className="text-center text-muted">No enquiries yet</p>
      ) : (
        enquiries.map((e) => (
          <div key={e.id} className="card p-4 mb-4 shadow">
            <p><strong>User Email:</strong> {e.userEmail}</p>
            <p><strong>Question:</strong> {e.question}</p>
            <small className="text-muted">Asked on: {e.createdAt}</small>

            {e.reply ? (
              <p className="text-success mt-3">
                <strong>Admin Reply:</strong> {e.reply}
              </p>
            ) : (
              <>
                <textarea
                  className="form-control mt-3"
                  placeholder="Type reply here..."
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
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
