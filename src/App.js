import { useState } from "react";
import ReactMarkdown from "react-markdown";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const userMessage = message;

    const newChat = [
      ...chat,
      {
        sender: "user",
        text: userMessage,
      },
    ];

    setChat(newChat);
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: userMessage,
        }),
      });

      const data = await res.json();

      setChat([
        ...newChat,
        {
          sender: "ai",
          text: data.response || "No response received.",
        },
      ]);
    } catch (error) {
      console.error(error);

      setChat([
        ...newChat,
        {
          sender: "ai",
          text: "❌ Error connecting to backend.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🤖 SK AI Coding Mentor</h1>
      </header>

      <div
        className={`chat-box ${
          chat.length === 0 ? "chat-box-center" : ""
        }`}
      >
        {chat.length === 0 && (
          <div className="welcome-card">
            <h2>🚀 Welcome to SK AI Coding Mentor</h2>

            <p>
              Ask coding questions, debug programs, learn DSA,
              prepare for interviews, build AI projects and
              improve your programming skills.
            </p>

            <div className="topics">
              <span>🐍 Python</span>
              <span>⚛️ React</span>
              <span>☕ Java</span>
              <span>💻 C++</span>
              <span>📊 DSA</span>
              <span>🧠 Machine Learning</span>
              <span>🤖 AI</span>
              <span>🚀 System Design</span>
            </div>
          </div>
        )}

        {chat.map((msg, index) => (
          <div
            key={index}
            className={
              msg.sender === "user"
                ? "message user"
                : "message ai"
            }
          >
            <div className="sender">
              {msg.sender === "user"
                ? "👤 You"
                : "🤖 AI Mentor"}
            </div>

            {msg.sender === "ai" ? (
              <ReactMarkdown>{msg.text}</ReactMarkdown>
            ) : (
              <div>{msg.text}</div>
            )}
          </div>
        ))}

        {loading && (
          <div className="message ai">
            <div className="sender">
              🤖 AI Mentor
            </div>
            <div>Thinking...</div>
          </div>
        )}
      </div>

      <div className="input-container">
        <div className="input-box">
          <input
            type="text"
            placeholder="Ask a coding question..."
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
          />

          <button onClick={sendMessage}>
            {loading ? "..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;