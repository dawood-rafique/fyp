import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  IconButton,
  Typography,
} from "@mui/material";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import ChatItem, { Source } from "../components/chat/ChatItem";
import { IoMdSend } from "react-icons/io";
import { FiTrash2 } from "react-icons/fi";
import {
  deleteUserChats,
  getUserChats,
  sendChatRequest,
} from "../helpers/api-communicator";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

type Message = {
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
};

const SUGGESTED_PROMPTS = [
  "What are the latest AI news headlines this week?",
  "Explain MongoDB Atlas in simple terms",
  "Top JavaScript frameworks to learn in 2026",
  "How does JWT authentication work?",
];

const Chat = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const auth = useAuth();
  const navigate = useNavigate();
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [isSending, setIsSending] = useState(false);

  const sendMessage = async (text: string) => {
    if (isSending) return;
    if (!text || !text.trim()) return;
    if (inputRef.current) inputRef.current.value = "";

    const newMessage: Message = { role: "user", content: text };
    setChatMessages((prev) => [...prev, newMessage]);
    setIsSending(true);
    try {
      const data = await sendChatRequest(text);
      setChatMessages([...data.chats]);
    } catch (err) {
      console.log(err);
      toast.error("Unable to get response");
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = async () => {
    await sendMessage(inputRef.current?.value as string);
  };

  const handleDeleteChats = async () => {
    try {
      toast.loading("Deleting Chats", { id: "deletechats" });
      await deleteUserChats();
      setChatMessages([]);
      toast.success("Deleted Chats Successfully", { id: "deletechats" });
    } catch (err) {
      console.log(err);
      toast.error("Deleting Chats Failed", { id: "deletechats" });
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [chatMessages, isSending]);

  useLayoutEffect(() => {
    if (auth?.isLoggedIn && auth.user) {
      toast.loading("Loading Chats", { id: "loadchats" });
      getUserChats()
        .then((data) => {
          setChatMessages([...data.chats]);
          toast.success("Successfully loaded chats", { id: "loadchats" });
        })
        .catch((err) => {
          console.log(err);
          toast.error("Loading Failed", { id: "loadchats" });
        });
    }
  }, [auth]);

  useEffect(() => {
    if (!auth?.user) {
      navigate("/login");
    }
  }, [auth, navigate]);

  const initials = auth?.user?.name
    ? auth.user.name
        .split(" ")
        .map((s) => s[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  return (
    <Box
      sx={{
        display: "flex",
        flex: 1,
        width: "100%",
        height: "calc(100vh - 80px)",
        px: { md: 4, xs: 2 },
        gap: 3,
      }}
    >
      {/* Sidebar */}
      <Box
        sx={{
          display: { md: "flex", xs: "none", sm: "none" },
          flex: "0 0 280px",
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            display: "flex",
            width: "100%",
            height: "100%",
            background:
              "linear-gradient(160deg, rgba(15,30,46,0.85) 0%, rgba(8,18,30,0.85) 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 4,
            flexDirection: "column",
            p: 3,
            backdropFilter: "blur(10px)",
            boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
            <Avatar
              sx={{
                bgcolor: "#00fffc",
                color: "#0c1a30",
                fontWeight: 700,
                width: 44,
                height: 44,
              }}
            >
              {initials}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontWeight: 600, fontSize: 15 }} noWrap>
                {auth?.user?.name || "User"}
              </Typography>
              <Typography sx={{ fontSize: 12, opacity: 0.65 }} noWrap>
                {auth?.user?.email}
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              p: 2,
              borderRadius: 2.5,
              bgcolor: "rgba(0,255,252,0.06)",
              border: "1px solid rgba(0,255,252,0.18)",
              mb: 2,
            }}
          >
            <Typography sx={{ fontSize: 13, opacity: 0.85, lineHeight: 1.6 }}>
              You are talking to a Web Intelligence chatbot. It can search the
              live web in real time and cite sources.
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: 11,
              letterSpacing: 0.5,
              textTransform: "uppercase",
              opacity: 0.6,
              mb: 1,
            }}
          >
            Try asking
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2 }}>
            {SUGGESTED_PROMPTS.map((p) => (
              <Box
                key={p}
                onClick={() => sendMessage(p)}
                sx={{
                  p: 1.25,
                  fontSize: 13,
                  borderRadius: 2,
                  cursor: "pointer",
                  bgcolor: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  transition: "all 150ms",
                  "&:hover": {
                    bgcolor: "rgba(0,255,252,0.08)",
                    borderColor: "rgba(0,255,252,0.35)",
                  },
                }}
              >
                {p}
              </Box>
            ))}
          </Box>

          <Box sx={{ flex: 1 }} />

          <Button
            onClick={handleDeleteChats}
            startIcon={<FiTrash2 />}
            sx={{
              width: "100%",
              py: 1.25,
              color: "white",
              fontWeight: 600,
              borderRadius: 2.5,
              bgcolor: "rgba(229,57,53,0.85)",
              textTransform: "none",
              fontSize: 14,
              ":hover": { bgcolor: "#b71c1c" },
            }}
          >
            Clear Conversation
          </Button>
        </Box>
      </Box>

      {/* Main chat area */}
      <Box
        sx={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Typography
            sx={{
              fontSize: { md: 22, xs: 18 },
              color: "white",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Box
              component="span"
              sx={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                bgcolor: "#22c55e",
                boxShadow: "0 0 8px #22c55e",
              }}
            />
            Web Intelligence Engine
          </Typography>
        </Box>

        <Box
          sx={{
            flex: 1,
            borderRadius: 4,
            background:
              "linear-gradient(160deg, rgba(15,30,46,0.6) 0%, rgba(8,18,30,0.6) 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            backdropFilter: "blur(10px)",
            boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
          }}
        >
          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
              overflowX: "hidden",
              scrollBehavior: "smooth",
              p: { md: 3, xs: 2 },
            }}
          >
            {chatMessages.length === 0 && !isSending && (
              <Box
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  gap: 1.5,
                  opacity: 0.85,
                }}
              >
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: 3,
                    bgcolor: "#00fffc",
                    color: "#0c1a30",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: 22,
                    boxShadow: "0 8px 24px rgba(0,255,252,0.4)",
                  }}
                >
                  AI
                </Box>
                <Typography sx={{ fontSize: 22, fontWeight: 600 }}>
                  How can I help you today?
                </Typography>
                <Typography sx={{ opacity: 0.65, fontSize: 14, maxWidth: 480 }}>
                  Ask anything. I can search the live web for the latest
                  information and cite my sources.
                </Typography>
              </Box>
            )}
            {chatMessages.map((chat, index) => (
              <ChatItem
                content={chat.content}
                role={chat.role}
                sources={chat.sources}
                key={index}
              />
            ))}
            {isSending && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  px: 2,
                  py: 2,
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                <CircularProgress size={16} sx={{ color: "#00fffc" }} />
                <Typography sx={{ fontSize: 14 }}>
                  Searching the web and thinking...
                </Typography>
              </Box>
            )}
            <div ref={messagesEndRef} />
          </Box>

          <Box sx={{ p: { md: 2, xs: 1.5 }, pt: 1 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                width: "100%",
                borderRadius: 3,
                bgcolor: "rgba(8,18,30,0.85)",
                border: "1px solid rgba(255,255,255,0.08)",
                transition: "border-color 150ms, box-shadow 150ms",
                "&:focus-within": {
                  borderColor: "rgba(0,255,252,0.55)",
                  boxShadow: "0 0 0 3px rgba(0,255,252,0.12)",
                },
              }}
            >
              <input
                ref={inputRef}
                type="text"
                disabled={isSending}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSubmit();
                }}
                placeholder={
                  isSending ? "Please wait..." : "Message Web Intel..."
                }
                style={{
                  flex: 1,
                  background: "transparent",
                  padding: "16px 20px",
                  border: "none",
                  outline: "none",
                  color: "white",
                  fontSize: 16,
                  fontFamily: "inherit",
                }}
              />
              <IconButton
                onClick={handleSubmit}
                disabled={isSending}
                aria-label="Send"
                sx={{
                  m: 0.75,
                  bgcolor: isSending ? "rgba(255,255,255,0.08)" : "#00fffc",
                  color: isSending ? "rgba(255,255,255,0.5)" : "#0c1a30",
                  width: 40,
                  height: 40,
                  "&:hover": {
                    bgcolor: isSending ? "rgba(255,255,255,0.08)" : "#5eead4",
                  },
                  "&.Mui-disabled": {
                    bgcolor: "rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.5)",
                  },
                }}
              >
                <IoMdSend size={18} />
              </IconButton>
            </Box>
            <Typography
              sx={{
                fontSize: 11,
                opacity: 0.5,
                mt: 1,
                textAlign: "center",
              }}
            >
              Responses are generated by AI and may contain inaccuracies.
              Verify with the cited sources.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Chat;
