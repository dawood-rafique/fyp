import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { FiArrowRight } from "react-icons/fi";
import CustomizedInput from "../components/shared/CustomizedInput";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const auth = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    try {
      setSubmitting(true);
      toast.loading("Signing in...", { id: "login" });
      await auth?.login(email, password);
      toast.success("Welcome back!", { id: "login" });
    } catch (err) {
      console.log(err);
      toast.error("Login failed — check your credentials", { id: "login" });
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (auth?.user) {
      navigate("/chat");
    }
  }, [auth, navigate]);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "calc(100vh - 80px)",
        px: 2,
        py: 4,
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 440,
          background:
            "linear-gradient(160deg, rgba(15,30,46,0.85) 0%, rgba(8,18,30,0.85) 100%)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 4,
          p: { md: 4.5, xs: 3 },
          backdropFilter: "blur(14px)",
          boxShadow:
            "0 30px 80px rgba(0,0,0,0.45), 0 0 60px rgba(0,255,252,0.05)",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "center", mb: 2.5 }}>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: 3,
              background:
                "linear-gradient(135deg, #00fffc 0%, #5eead4 100%)",
              color: "#0c1a30",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 22,
              boxShadow: "0 12px 28px rgba(0,255,252,0.4)",
            }}
          >
            AI
          </Box>
        </Box>

        <Typography
          variant="h4"
          textAlign="center"
          sx={{
            fontWeight: 700,
            mb: 0.75,
            fontSize: { md: 28, xs: 24 },
          }}
        >
          Welcome back
        </Typography>
        <Typography
          textAlign="center"
          sx={{
            color: "rgba(255,255,255,0.65)",
            fontSize: 14,
            mb: 3.5,
          }}
        >
          Sign in to continue your conversation with the web.
        </Typography>

        <form onSubmit={handleSubmit}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 0.5,
            }}
          >
            <CustomizedInput
              type="email"
              name="email"
              label="Email"
              autoComplete="email"
            />
            <CustomizedInput
              type="password"
              name="password"
              label="Password"
              autoComplete="current-password"
            />

            <Button
              type="submit"
              disabled={submitting}
              endIcon={
                submitting ? (
                  <CircularProgress size={16} sx={{ color: "#0c1a30" }} />
                ) : (
                  <FiArrowRight />
                )
              }
              sx={{
                mt: 2.5,
                py: 1.4,
                borderRadius: 2,
                bgcolor: "#00fffc",
                color: "#0c1a30",
                fontWeight: 700,
                fontSize: 15,
                textTransform: "none",
                boxShadow: "0 8px 24px rgba(0,255,252,0.35)",
                "&:hover": { bgcolor: "#5eead4" },
                "&.Mui-disabled": {
                  bgcolor: "rgba(0,255,252,0.4)",
                  color: "#0c1a30",
                },
              }}
            >
              {submitting ? "Signing in..." : "Sign In"}
            </Button>
          </Box>
        </form>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            my: 3,
            "& .line": {
              flex: 1,
              height: 1,
              bgcolor: "rgba(255,255,255,0.1)",
            },
          }}
        >
          <Box className="line" />
          <Typography sx={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
            New here?
          </Typography>
          <Box className="line" />
        </Box>

        <Typography
          textAlign="center"
          sx={{ fontSize: 14, color: "rgba(255,255,255,0.7)" }}
        >
          Don't have an account?{" "}
          <Link
            to="/signup"
            style={{
              color: "#00fffc",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Create one — it's free
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default Login;
