import { Typography } from "@mui/material";
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <div
      style={{
        display: "flex",
        marginRight: "auto",
        alignItems: "center",
        gap: "12px",
      }}
    >
      <Link to={"/"}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 8,
            background: "#00fffc",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#0c1a30",
            fontWeight: 700,
          }}
        >
          AI
        </div>
      </Link>
      <Typography
        sx={{
          display: { md: "block", sm: "none", xs: "none" },
          fontWeight: "800",
          textShadow: "2px 2px 20px #000",
        }}
      >
        <span style={{ fontSize: 20, color: "white" }}>WEB</span>
        <span style={{ fontSize: 20, color: "#00fffc" }}>Intel</span>
      </Typography>
    </div>
  );
};

export default Logo;
