// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";

// function Chat() {
//   const { trainerId } = useParams();
//   const user = JSON.parse(localStorage.getItem("user"));
//   const [chat, setChat] = useState(null);
//   const [message, setMessage] = useState("");

//   // Load or create chat
//   useEffect(() => {
//     fetch(`http://localhost:8000/chats?userEmail=${user.email}&trainerId=${trainerId}`)
//       .then(res => res.json())
//       .then(data => {
//         if (data.length > 0) {
//           setChat(data[0]);
//         } else {
//           createChat();
//         }
//       });
//   }, [trainerId]);

//   const createChat = async () => {
//     const newChat = {
//       userEmail: user.email,
//       trainerId,
//       messages: []
//     };

//     const res = await fetch("http://localhost:8000/chats", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(newChat)
//     });

//     const data = await res.json();
//     setChat(data);
//   };

//   const sendMessage = async () => {
//     if (!message.trim()) return;

//     const userMsg = {
//       sender: "user",
//       text: message,
//       timestamp: new Date().toISOString()
//     };

//     const updatedChat = {
//       ...chat,
//       messages: [...chat.messages, userMsg]
//     };

//     await fetch(`http://localhost:8000/chats/${chat.id}`, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(updatedChat)
//     });

//     setChat(updatedChat);
//     setMessage("");

//     // 🤖 AUTO TRAINER REPLY
//     setTimeout(async () => {
//       const trainerReply = {
//         sender: "trainer",
//         text: "Thanks for your message 👍 I will guide you shortly!",
//         timestamp: new Date().toISOString()
//       };

//       const replyChat = {
//         ...updatedChat,
//         messages: [...updatedChat.messages, trainerReply]
//       };

//       await fetch(`http://localhost:8000/chats/${chat.id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(replyChat)
//       });

//       setChat(replyChat);
//     }, 2000);
//   };

//   if (!chat) return <div>Loading chat...</div>;

//   return (
//     <div className="container mt-4">
//       <h4>Chat with Trainer</h4>

//       <div className="border p-3 mb-3" style={{ height: 400, overflowY: "auto" }}>
//         {chat.messages.map((m, i) => (
//           <div
//             key={i}
//             className={`mb-2 ${m.sender === "user" ? "text-end" : "text-start"}`}
//           >
//             <span
//               className={`badge ${m.sender === "user" ? "bg-primary" : "bg-success"}`}
//             >
//               {m.text}
//             </span>
//           </div>
//         ))}
//       </div>

//       <div className="input-group">
//         <input
//           className="form-control"
//           value={message}
//           onChange={e => setMessage(e.target.value)}
//           placeholder="Type your message..."
//         />
//         <button className="btn btn-primary" onClick={sendMessage}>
//           Send
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Chat;
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Chat() {
  const { trainerId } = useParams();
  const user = JSON.parse(localStorage.getItem("user"));
  const [chat, setChat] = useState(null);
  const [message, setMessage] = useState("");

  // Trainer auto reply pool
  const trainerReplies = [
    "Great question 👍 Let me guide you.",
    "Yes, this workout will help you a lot 💪",
    "Make sure you warm up before starting.",
    "Consistency is the key 🔥 Keep going!",
    "I’ll adjust the plan based on your progress.",
    "Drink enough water and rest properly 💤",
    "We’ll increase intensity gradually.",
    "Nice effort 👏 You’re doing well!"
  ];

  // Load or create chat
  useEffect(() => {
    fetch(
      `http://localhost:8000/chats?userEmail=${user.email}&trainerId=${trainerId}`
    )
      .then(res => res.json())
      .then(data => {
        if (data.length > 0) {
          setChat(data[0]);
        } else {
          createChat();
        }
      });
  }, [trainerId]);

  const createChat = async () => {
    const newChat = {
      userEmail: user.email,
      trainerId,
      messages: []
    };

    const res = await fetch("http://localhost:8000/chats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newChat)
    });

    const data = await res.json();
    setChat(data);
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = {
      sender: "user",
      text: message,
      timestamp: new Date().toISOString()
    };

    const updatedChat = {
      ...chat,
      messages: [...chat.messages, userMsg]
    };

    await fetch(`http://localhost:8000/chats/${chat.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedChat)
    });

    setChat(updatedChat);
    setMessage("");

    // 🤖 AUTO TRAINER MULTI REPLY
    setTimeout(async () => {
      const randomReply =
        trainerReplies[Math.floor(Math.random() * trainerReplies.length)];

      const trainerReply = {
        sender: "trainer",
        text: randomReply,
        timestamp: new Date().toISOString()
      };

      const replyChat = {
        ...updatedChat,
        messages: [...updatedChat.messages, trainerReply]
      };

      await fetch(`http://localhost:8000/chats/${chat.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(replyChat)
      });

      setChat(replyChat);
    }, 2000);
  };

  if (!chat) return <div>Loading chat...</div>;

  return (
    <div className="container mt-4">
      <h4>Chat with Trainer</h4>

      <div
        className="border p-3 mb-3"
        style={{ height: 400, overflowY: "auto" }}
      >
        {chat.messages.map((m, i) => (
          <div
            key={i}
            className={`mb-2 ${
              m.sender === "user" ? "text-end" : "text-start"
            }`}
          >
            <span
              className={`badge ${
                m.sender === "user" ? "bg-primary" : "bg-success"
              }`}
            >
              {m.text}
            </span>
          </div>
        ))}
      </div>

      <div className="input-group">
        <input
          className="form-control"
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Type your message..."
        />
        <button className="btn btn-primary" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;
