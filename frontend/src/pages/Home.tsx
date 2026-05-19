import { Box, Button, useMediaQuery, useTheme } from "@mui/material";
import { Link } from "react-router-dom";
import {
  FiGlobe,
  FiLock,
  FiZap,
  FiClock,
  FiSmartphone,
  FiDatabase,
  FiArrowRight,
} from "react-icons/fi";
import TypingAnim from "../components/typer/TypingAnim";
import Footer from "../components/footer/Footer";
import { useAuth } from "../context/AuthContext";

type Feature = {
  icon: React.ReactNode;
  title: string;
  desc: string;
};

const FEATURES: Feature[] = [
  {
    icon: <FiGlobe size={22} />,
    title: "Live Web Search",
    desc: "Powered by Google Search grounding — answers are pulled from the live web with verifiable source citations.",
  },
  {
    icon: <FiZap size={22} />,
    title: "Real-Time Responses",
    desc: "Sub-second streaming responses using Google's Gemini 2.5 Flash model — fast, accurate, and context-aware.",
  },
  {
    icon: <FiLock size={22} />,
    title: "Secure Authentication",
    desc: "JWT-based auth with signed HTTP-only cookies. Your password is bcrypt-hashed and never leaves the server in plain text.",
  },
  {
    icon: <FiClock size={22} />,
    title: "7-Day Sessions",
    desc: "Stay signed in for a week. Your conversation history is always one click away, even after closing the browser.",
  },
  {
    icon: <FiDatabase size={22} />,
    title: "Persistent History",
    desc: "Every message is saved in MongoDB Atlas so you can revisit and continue past conversations seamlessly.",
  },
  {
    icon: <FiSmartphone size={22} />,
    title: "Fully Responsive",
    desc: "Material UI design system — looks great on desktops, tablets, and mobile devices with a consistent UX.",
  },
];

const STACK = [
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "Material UI",
  "Gemini API",
  "JWT",
];

const Home = () => {
  const theme = useTheme();
  const isBelowMd = useMediaQuery(theme.breakpoints.down("md"));
  const auth = useAuth();
  const primaryCtaTo = auth?.isLoggedIn ? "/chat" : "/signup";
  const primaryCtaText = auth?.isLoggedIn
    ? "Continue to Chat"
    : "Get Started — Free";

  return (
    <Box width={"100%"}>
      {/* HERO */}
      <Box
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          px: { md: 4, xs: 2 },
          pt: { md: 10, xs: 6 },
          pb: { md: 8, xs: 4 },
          maxWidth: 1200,
          mx: "auto",
        }}
      >
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            px: 1.5,
            py: 0.5,
            borderRadius: 999,
            bgcolor: "rgba(0,255,252,0.08)",
            border: "1px solid rgba(0,255,252,0.25)",
            fontSize: 12,
            color: "#00fffc",
            mb: 3,
            letterSpacing: 0.3,
          }}
        >
          <Box
            component="span"
            sx={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              bgcolor: "#00fffc",
              boxShadow: "0 0 8px #00fffc",
            }}
          />
          Powered by Gemini 2.5 Flash with live web access
        </Box>

        <Box sx={{ mb: 2, minHeight: { md: 140, xs: 100 } }}>
          <TypingAnim />
        </Box>

        <Box
          sx={{
            fontSize: { md: 18, xs: 15 },
            lineHeight: 1.65,
            color: "rgba(255,255,255,0.75)",
            maxWidth: 720,
            mb: 4,
          }}
        >
          A conversational web intelligence engine that searches the live
          internet in real time, cites its sources, and remembers your
          conversation across sessions — all in a beautifully simple chat
          interface.
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 1.5,
            flexWrap: "wrap",
            justifyContent: "center",
            mb: 5,
          }}
        >
          <Button
            component={Link}
            to={primaryCtaTo}
            endIcon={<FiArrowRight />}
            sx={{
              bgcolor: "#00fffc",
              color: "#0c1a30",
              px: 3,
              py: 1.25,
              borderRadius: 2,
              fontWeight: 700,
              fontSize: 15,
              textTransform: "none",
              boxShadow: "0 8px 24px rgba(0,255,252,0.35)",
              "&:hover": {
                bgcolor: "#5eead4",
                transform: "translateY(-1px)",
              },
              transition: "transform 150ms",
            }}
          >
            {primaryCtaText}
          </Button>
          {!auth?.isLoggedIn && (
            <Button
              component={Link}
              to="/login"
              sx={{
                bgcolor: "rgba(255,255,255,0.06)",
                color: "white",
                px: 3,
                py: 1.25,
                borderRadius: 2,
                fontWeight: 600,
                fontSize: 15,
                textTransform: "none",
                border: "1px solid rgba(255,255,255,0.12)",
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.1)",
                },
              }}
            >
              Sign In
            </Button>
          )}
        </Box>

        {/* DEMO PREVIEW */}
        <Box
          sx={{
            width: "100%",
            maxWidth: 900,
            mx: "auto",
            borderRadius: 4,
            overflow: "hidden",
            background:
              "linear-gradient(160deg, rgba(15,30,46,0.85) 0%, rgba(8,18,30,0.85) 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow:
              "0 30px 80px rgba(0,0,0,0.45), 0 0 60px rgba(0,255,252,0.05)",
            backdropFilter: "blur(12px)",
          }}
        >
          {/* fake window controls */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.75,
              px: 2,
              py: 1.5,
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <Box sx={{ width: 11, height: 11, borderRadius: "50%", bgcolor: "#ff5f57" }} />
            <Box sx={{ width: 11, height: 11, borderRadius: "50%", bgcolor: "#febc2e" }} />
            <Box sx={{ width: 11, height: 11, borderRadius: "50%", bgcolor: "#28c840" }} />
            <Box
              sx={{
                flex: 1,
                textAlign: "center",
                fontSize: 12,
                opacity: 0.5,
              }}
            >
              web-intel.app/chat
            </Box>
          </Box>

          <Box sx={{ p: { md: 3, xs: 2 }, textAlign: "left" }}>
            {/* user bubble */}
            <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1.5 }}>
              <Box
                sx={{
                  maxWidth: "75%",
                  px: 2,
                  py: 1.25,
                  borderRadius: 2.5,
                  bgcolor: "rgba(13,148,136,0.25)",
                  border: "1px solid rgba(13,148,136,0.4)",
                  fontSize: 14,
                }}
              >
                What are the latest AI news this week?
              </Box>
            </Box>
            {/* assistant bubble */}
            <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
              <Box
                sx={{
                  maxWidth: "85%",
                  px: 2,
                  py: 1.5,
                  borderRadius: 2.5,
                  bgcolor: "rgba(0,77,86,0.55)",
                  border: "1px solid rgba(0,255,252,0.25)",
                  fontSize: 14,
                  lineHeight: 1.6,
                }}
              >
                Here are the top stories from this week:
                <Box component="ul" sx={{ pl: 3, my: 0.75 }}>
                  <li>
                    <strong style={{ color: "#00fffc" }}>OpenAI</strong>{" "}
                    announces new multimodal model with improved reasoning.
                  </li>
                  <li>
                    <strong style={{ color: "#00fffc" }}>Google DeepMind</strong>{" "}
                    publishes breakthrough on long-context efficiency.
                  </li>
                  <li>
                    Open-source agents from <strong style={{ color: "#00fffc" }}>Meta</strong>{" "}
                    surpass closed competitors on key benchmarks.
                  </li>
                </Box>
                <Box
                  sx={{
                    mt: 1.5,
                    pt: 1,
                    borderTop: "1px dashed rgba(255,255,255,0.15)",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 0.75,
                  }}
                >
                  {["techcrunch.com", "theverge.com", "arstechnica.com"].map(
                    (s, i) => (
                      <Box
                        key={s}
                        sx={{
                          fontSize: 11,
                          px: 1,
                          py: 0.25,
                          borderRadius: 999,
                          color: "#00fffc",
                          bgcolor: "rgba(0,255,252,0.08)",
                          border: "1px solid rgba(0,255,252,0.35)",
                        }}
                      >
                        [{i + 1}] {s}
                      </Box>
                    )
                  )}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* FEATURES */}
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          px: { md: 4, xs: 2 },
          py: { md: 8, xs: 4 },
        }}
      >
        <Box sx={{ textAlign: "center", mb: { md: 6, xs: 4 } }}>
          <Box
            sx={{
              fontSize: 12,
              color: "#00fffc",
              letterSpacing: 1.5,
              textTransform: "uppercase",
              fontWeight: 700,
              mb: 1,
            }}
          >
            Everything you need
          </Box>
          <Box
            sx={{
              fontSize: { md: 36, xs: 24 },
              fontWeight: 700,
              lineHeight: 1.2,
              mb: 1.5,
            }}
          >
            Built for modern conversational AI
          </Box>
          <Box
            sx={{
              fontSize: 15,
              color: "rgba(255,255,255,0.65)",
              maxWidth: 600,
              mx: "auto",
              lineHeight: 1.6,
            }}
          >
            Six core modules working together to deliver a seamless,
            secure, and intelligent chat experience.
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: isBelowMd
              ? "1fr"
              : "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 2.5,
          }}
        >
          {FEATURES.map((f) => (
            <Box
              key={f.title}
              sx={{
                p: 3,
                borderRadius: 3,
                background:
                  "linear-gradient(160deg, rgba(15,30,46,0.7) 0%, rgba(8,18,30,0.7) 100%)",
                border: "1px solid rgba(255,255,255,0.06)",
                backdropFilter: "blur(10px)",
                transition: "transform 200ms, border-color 200ms, box-shadow 200ms",
                "&:hover": {
                  transform: "translateY(-4px)",
                  borderColor: "rgba(0,255,252,0.35)",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                },
              }}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "rgba(0,255,252,0.1)",
                  color: "#00fffc",
                  border: "1px solid rgba(0,255,252,0.25)",
                  mb: 2,
                }}
              >
                {f.icon}
              </Box>
              <Box sx={{ fontSize: 17, fontWeight: 700, mb: 0.75 }}>
                {f.title}
              </Box>
              <Box
                sx={{
                  fontSize: 14,
                  color: "rgba(255,255,255,0.65)",
                  lineHeight: 1.6,
                }}
              >
                {f.desc}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* TECH STACK */}
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          px: { md: 4, xs: 2 },
          pb: { md: 6, xs: 3 },
        }}
      >
        <Box
          sx={{
            textAlign: "center",
            fontSize: 12,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.5)",
            mb: 2,
            fontWeight: 600,
          }}
        >
          Built with
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 1.25,
          }}
        >
          {STACK.map((s) => (
            <Box
              key={s}
              sx={{
                px: 1.75,
                py: 0.75,
                borderRadius: 999,
                fontSize: 13,
                color: "rgba(255,255,255,0.8)",
                bgcolor: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {s}
            </Box>
          ))}
        </Box>
      </Box>

      {/* CTA BOTTOM */}
      <Box
        sx={{
          maxWidth: 900,
          mt: { md: 6, xs: 3 },
          mb: { md: 8, xs: 4 },
          ml: { md: "auto", xs: 2 },
          mr: { md: "auto", xs: 2 },
          p: { md: 6, xs: 4 },
          borderRadius: 4,
          textAlign: "center",
          background:
            "linear-gradient(135deg, rgba(0,255,252,0.12) 0%, rgba(13,148,136,0.12) 100%)",
          border: "1px solid rgba(0,255,252,0.25)",
        }}
      >
        <Box
          sx={{
            fontSize: { md: 28, xs: 22 },
            fontWeight: 700,
            mb: 1,
          }}
        >
          Ready to discover the web through conversation?
        </Box>
        <Box
          sx={{
            fontSize: 15,
            color: "rgba(255,255,255,0.7)",
            mb: 3,
            lineHeight: 1.6,
          }}
        >
          Create a free account in seconds and start chatting with the web.
        </Box>
        <Button
          component={Link}
          to={primaryCtaTo}
          endIcon={<FiArrowRight />}
          sx={{
            bgcolor: "#00fffc",
            color: "#0c1a30",
            px: 3.5,
            py: 1.5,
            borderRadius: 2,
            fontWeight: 700,
            fontSize: 15,
            textTransform: "none",
            boxShadow: "0 8px 24px rgba(0,255,252,0.35)",
            "&:hover": { bgcolor: "#5eead4" },
          }}
        >
          {primaryCtaText}
        </Button>
      </Box>

      <Footer />
    </Box>
  );
};

export default Home;
