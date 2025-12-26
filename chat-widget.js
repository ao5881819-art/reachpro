// ================= Firebase Init =================
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

// نفس إعدادات Firebase بتاعت موقعك
const firebaseConfig = {
  apiKey: "AIzaSyAnUnrNWY1mjti9Fql2NPqAF7MddnEA3y8",
  authDomain: "reachpro-595ce.firebaseapp.com",
  projectId: "reachpro-595ce",
  storageBucket: "reachpro-595ce.appspot.com",
  messagingSenderId: "322846534584",
  appId: "1:322846534584:web:799236635fc894fc69fd4d"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ================= User ID =================
let userId = localStorage.getItem("chat_user_id");
if (!userId) {
  userId = "user_" + Math.random().toString(36).slice(2);
  localStorage.setItem("chat_user_id", userId);
}

// ================= Create Chat UI =================
if (!document.getElementById("chat-widget")) {
  const chat = document.createElement("div");
  chat.id = "chat-widget";
  chat.innerHTML = `
    <div id="chat-header">خدمة العملاء</div>
    <div id="chat-messages"></div>
    <input id="chat-input" type="text" placeholder="اكتب رسالتك واضغط Enter..." />
  `;
  document.body.appendChild(chat);

  const style = document.createElement("style");
  style.innerHTML = `
    #chat-widget{
      position:fixed;
      bottom:20px;
      right:20px;
      width:320px;
      height:420px;
      background:#111;
      border-radius:14px;
      display:flex;
      flex-direction:column;
      box-shadow:0 0 20px rgba(52,152,219,.7);
      z-index:9999;
      font-family:'Cairo',sans-serif;
    }
    #chat-header{
      background:#3498db;
      color:#fff;
      padding:12px;
      text-align:center;
      font-weight:700;
      border-radius:14px 14px 0 0;
    }
    #chat-messages{
      flex:1;
      padding:10px;
      overflow-y:auto;
      color:#eee;
      font-size:14px;
    }
    .chat-msg{
      margin-bottom:8px;
      line-height:1.6;
    }
    .me{color:#3498db;}
    .admin{color:#2ecc71;}
    #chat-input{
      border:none;
      padding:12px;
      background:#222;
      color:#fff;
      border-radius:0 0 14px 14px;
    }
    #chat-input:focus{outline:none;}
  `;
  document.head.appendChild(style);
}

// ================= Elements =================
const input = document.getElementById("chat-input");
const messagesBox = document.getElementById("chat-messages");

// ================= Listen Messages =================
const q = query(collection(db, "support_chats"), orderBy("timestamp"));
onSnapshot(q, snap => {
  messagesBox.innerHTML = "";
  snap.forEach(doc => {
    const d = doc.data();
    if (d.userId === userId || d.userId === "admin") {
      const div = document.createElement("div");
      div.className = "chat-msg " + (d.userId === "admin" ? "admin" : "me");
      div.textContent =
        (d.userId === "admin" ? "خدمة العملاء: " : "أنت: ") + d.text;
      messagesBox.appendChild(div);
    }
  });
  messagesBox.scrollTop = messagesBox.scrollHeight;
});

// ================= Send Message =================
input.addEventListener("keydown", async e => {
  if (e.key === "Enter" && input.value.trim()) {
    await addDoc(collection(db, "support_chats"), {
      userId,
      text: input.value.trim(),
      timestamp: serverTimestamp()
    });
    input.value = "";
  }
});
