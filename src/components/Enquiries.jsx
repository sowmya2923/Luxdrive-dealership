import React, { useEffect, useState } from "react";
import { db } from "../config/firebase";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";

export default function Enquiries() {
  const [question, setQuestion] = useState("");
  const [enquiries, setEnquiries] = useState([]);
  const userEmail = localStorage.getItem("useremail");

  useEffect(() => {
    if (!userEmail) return;

    const fetchEnquiries = async () => {
      const q = query(
        collection(db, "enquiries"),
        where("userEmail", "==", userEmail)
      );
      const snap = await getDocs(q);
      setEnquiries(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };

    fetchEnquiries();
  }, [userEmail]);

  const sendEnquiry = async () => {
    if (!question || !userEmail) return;

    await addDoc(collection(db, "enquiries"), {
      userEmail,
      question,
      reply: "",
      status: "pending",
      createdAt: new Date().toLocaleString()
    });

    // Notify Admin
    await addDoc(collection(db, "notifications"), {
      userEmail: "admin",
      message: `New enquiry from ${userEmail}`,
      createdAt: new Date().toLocaleString(),
      read: false
    });

    setQuestion("");
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-4">💬 Enquiries</h2>

      <textarea
        className="form-control mb-3"
        placeholder="Ask your question..."
        value={question}
        onChange={e => setQuestion(e.target.value)}
      />

      <button className="btn btn-dark mb-4" onClick={sendEnquiry}>
        Send Enquiry
      </button>

      {enquiries.map(e => (
        <div key={e.id} className="card p-3 mb-3 shadow-sm">
          <p><strong>You:</strong> {e.question}</p>
          <p><strong>Admin:</strong> {e.reply || "Waiting for reply..."}</p>
          <small className="text-muted">{e.createdAt}</small>
        </div>
      ))}
    </div>
  );
}
