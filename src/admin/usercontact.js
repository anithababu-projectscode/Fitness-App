// src/pages/UserContact.jsx
import React, { useEffect, useState } from "react";

const API = "http://localhost:8000/contacts";

const UserContact = () => {
  const [contacts, setContacts] = useState([]);

  // Fetch all contact messages
  const loadContacts = async () => {
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error("Failed to fetch contacts");
      const data = await res.json();
      setContacts(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  return (
    <div className="container my-5">
      <h3 className="mb-4 text-center">Contact Messages</h3>
      {contacts.length === 0 ? (
        <p className="text-center">No messages found.</p>
      ) : (
        <div className="list-group">
          {contacts.map((c) => (
            <div key={c.id} className="list-group-item shadow-sm mb-2">
              <h5>{c.name}</h5>
              <p>
                <strong>Email:</strong> {c.email}
              </p>
              <p>
                <strong>Message:</strong> {c.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserContact;
