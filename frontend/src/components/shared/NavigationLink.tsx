import { Link } from "react-router-dom";

type Props = {
  to: string;
  bg: string;
  text: string;
  textColor: string;
  onClick?: () => Promise<void> | void;
};

const NavigationLink = ({ to, bg, text, textColor, onClick }: Props) => {
  return (
    <Link
      onClick={onClick}
      to={to}
      style={{
        background: bg,
        color: textColor,
        padding: "9px 16px",
        borderRadius: 10,
        fontWeight: 600,
        fontSize: 14,
        display: "inline-block",
        border: "1px solid rgba(255,255,255,0.06)",
        transition: "transform 120ms, filter 120ms",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.filter = "brightness(1.1)";
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.filter = "brightness(1)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {text}
    </Link>
  );
};

export default NavigationLink;
