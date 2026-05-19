import { TypeAnimation } from "react-type-animation";
import { Box } from "@mui/material";

const TypingAnim = () => {
  return (
    <Box
      sx={{
        fontWeight: 800,
        lineHeight: 1.1,
        letterSpacing: -0.5,
        fontSize: { md: 56, sm: 42, xs: 32 },
        background:
          "linear-gradient(135deg, #ffffff 0%, #00fffc 50%, #5eead4 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      <TypeAnimation
        sequence={[
          "Real-Time Web Intelligence",
          1800,
          "Chat with the Live Web",
          1800,
          "Built for Modern Discovery",
          1800,
        ]}
        speed={50}
        style={{ display: "inline-block" }}
        repeat={Infinity}
      />
    </Box>
  );
};

export default TypingAnim;
