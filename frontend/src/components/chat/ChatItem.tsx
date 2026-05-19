import { Avatar, Box, Chip, Stack, Typography } from "@mui/material";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { coldarkDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useAuth } from "../../context/AuthContext";

export type Source = { uri: string; title?: string };

type Props = {
  content: string;
  role: "user" | "assistant";
  sources?: Source[];
};

const hostnameOf = (uri: string) => {
  try {
    return new URL(uri).hostname.replace(/^www\./, "");
  } catch {
    return uri;
  }
};

const ChatItem = ({ content, role, sources }: Props) => {
  const auth = useAuth();
  const isUser = role === "user";

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        my: 1.5,
        alignItems: "flex-start",
        flexDirection: isUser ? "row-reverse" : "row",
      }}
    >
      <Avatar
        sx={{
          width: 38,
          height: 38,
          bgcolor: isUser ? "#0d9488" : "#00fffc",
          color: isUser ? "white" : "#0c1a30",
          fontWeight: 700,
          fontSize: 14,
          boxShadow: "0 4px 12px rgba(0,0,0,0.35)",
        }}
      >
        {isUser ? auth?.user?.name?.[0]?.toUpperCase() || "U" : "AI"}
      </Avatar>

      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          maxWidth: { md: "78%", xs: "100%" },
          p: 2.25,
          borderRadius: 3,
          background: isUser
            ? "linear-gradient(135deg, rgba(13,148,136,0.25) 0%, rgba(13,148,136,0.12) 100%)"
            : "linear-gradient(135deg, rgba(0,77,86,0.55) 0%, rgba(0,77,86,0.35) 100%)",
          border: `1px solid ${
            isUser ? "rgba(13,148,136,0.35)" : "rgba(0,255,252,0.18)"
          }`,
          boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
          color: "white",
          backdropFilter: "blur(6px)",
        }}
      >
        <Box
          sx={{
            fontSize: 16,
            lineHeight: 1.65,
            "& p": { my: 0.6 },
            "& p:first-of-type": { mt: 0 },
            "& p:last-of-type": { mb: 0 },
            "& strong": { color: "#00fffc", fontWeight: 700 },
            "& em": { color: "#a7f3d0" },
            "& h1, & h2, & h3, & h4": {
              color: "#e0fbfc",
              mt: 1.5,
              mb: 0.75,
              fontWeight: 700,
              lineHeight: 1.3,
            },
            "& h1": { fontSize: 22 },
            "& h2": { fontSize: 20 },
            "& h3": { fontSize: 18 },
            "& h4": { fontSize: 16 },
            "& ul, & ol": { pl: 3, my: 0.75 },
            "& li": { my: 0.35 },
            "& li::marker": { color: "#00fffc" },
            "& a": {
              color: "#00fffc",
              textDecoration: "underline",
              textUnderlineOffset: "2px",
              wordBreak: "break-word",
            },
            "& blockquote": {
              borderLeft: "3px solid #00fffc",
              pl: 1.5,
              ml: 0,
              my: 1,
              color: "rgba(255,255,255,0.8)",
              fontStyle: "italic",
            },
            "& code": {
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 14,
              background: "rgba(0,0,0,0.4)",
              px: 0.75,
              py: 0.25,
              borderRadius: 1,
              border: "1px solid rgba(255,255,255,0.08)",
            },
            "& pre": {
              background: "transparent !important",
              padding: 0,
              borderRadius: 2,
            },
            "& pre code": {
              background: "transparent",
              border: 0,
              padding: 0,
            },
            "& hr": {
              border: 0,
              borderTop: "1px solid rgba(255,255,255,0.12)",
              my: 1.5,
            },
            "& table": {
              borderCollapse: "collapse",
              my: 1,
              width: "100%",
              fontSize: 14,
            },
            "& th, & td": {
              border: "1px solid rgba(255,255,255,0.18)",
              px: 1,
              py: 0.5,
              textAlign: "left",
            },
            "& th": { background: "rgba(0,255,252,0.08)" },
          }}
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              code({ inline, className, children, ...rest }: {
                inline?: boolean;
                className?: string;
                children?: React.ReactNode;
              } & React.HTMLAttributes<HTMLElement>) {
                const match = /language-(\w+)/.exec(className || "");
                if (!inline && match) {
                  return (
                    <SyntaxHighlighter
                      style={coldarkDark}
                      language={match[1]}
                      PreTag="div"
                      customStyle={{
                        borderRadius: 8,
                        margin: "8px 0",
                        fontSize: 13.5,
                      }}
                    >
                      {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                  );
                }
                return (
                  <code className={className} {...rest}>
                    {children}
                  </code>
                );
              },
            }}
          >
            {content}
          </ReactMarkdown>
        </Box>

        {!isUser && sources && sources.length > 0 && (
          <Box mt={2} pt={1.5} sx={{ borderTop: "1px dashed rgba(255,255,255,0.15)" }}>
            <Typography
              variant="caption"
              sx={{
                opacity: 0.75,
                display: "block",
                mb: 0.75,
                letterSpacing: 0.4,
                textTransform: "uppercase",
                fontSize: 11,
              }}
            >
              Sources from the live web
            </Typography>
            <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
              {sources.map((s, i) => (
                <Chip
                  key={i}
                  component="a"
                  href={s.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  clickable
                  size="small"
                  label={`[${i + 1}] ${s.title || hostnameOf(s.uri)}`}
                  sx={{
                    bgcolor: "rgba(0,255,252,0.08)",
                    color: "#00fffc",
                    border: "1px solid rgba(0,255,252,0.35)",
                    height: 26,
                    fontSize: 12,
                    maxWidth: 320,
                    "& .MuiChip-label": {
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    },
                    "&:hover": {
                      bgcolor: "rgba(0,255,252,0.18)",
                      borderColor: "#00fffc",
                    },
                  }}
                />
              ))}
            </Stack>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ChatItem;
