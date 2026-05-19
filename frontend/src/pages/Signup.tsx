import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { FiArrowRight } from "react-icons/fi";
import CustomizedInput from "../components/shared/CustomizedInput";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const auth = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    try {
      setSubmitting(true);
      toast.loading("Creating your account...", { id: "signup" });
      await auth?.signup(name, email, password);
      toast.success("Account created — welcome!", { id: "signup" });
    } catch (err) {
      console.log(err);
      toast.error("Signup failed — try a different email", { id: "signup" });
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
          Create your account
        </Typography>
        <Typography
          textAlign="center"
          sx={{
            color: "rgba(255,255,255,0.65)",
            fontSize: 14,
            mb: 3.5,
          }}
        >
          Free forever. No credit card. Takes 10 seconds.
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
              type="text"
              name="name"
              label="Full name"
              autoComplete="name"
            />
            <CustomizedInput
              type="email"
              name="email"
              label="Email"
              autoComplete="email"
            />
            <CustomizedInput
              type="password"
              name="password"
              label="Password (min 6 characters)"
              autoComplete="new-password"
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
              {submitting ? "Creating account..." : "Create Account"}
            </Button>

            <Typography
              sx={{
                mt: 1.5,
                fontSize: 11,
                opacity: 0.55,
                textAlign: "center",
                lineHeight: 1.5,
              }}
            >
              By creating an account, you agree to use the service responsibly.
              Your password is securely hashed and never stored in plain text.
            </Typography>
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
            Already a member?
          </Typography>
          <Box className="line" />
        </Box>

        <Typography
          textAlign="center"
          sx={{ fontSize: 14, color: "rgba(255,255,255,0.7)" }}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#00fffc",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Sign in instead
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default Signup;
