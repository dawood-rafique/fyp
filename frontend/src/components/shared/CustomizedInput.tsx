import { TextField } from "@mui/material";

type Props = {
  name: string;
  type: string;
  label: string;
  autoComplete?: string;
};

const CustomizedInput = ({ name, type, label, autoComplete }: Props) => {
  return (
    <TextField
      margin="normal"
      InputLabelProps={{ shrink: true, style: { color: "white" } }}
      name={name}
      label={label}
      type={type}
      required
      fullWidth
      autoComplete={autoComplete}
      placeholder={label}
      InputProps={{
        style: {
          width: "100%",
          borderRadius: 10,
          fontSize: 18,
          color: "white",
        },
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          "& fieldset": { borderColor: "rgba(255,255,255,0.4)" },
          "&:hover fieldset": { borderColor: "#00fffc" },
          "&.Mui-focused fieldset": { borderColor: "#00fffc" },
        },
        "& input::placeholder": {
          color: "rgba(255,255,255,0.5)",
          opacity: 1,
        },
        "& input:-webkit-autofill": {
          WebkitBoxShadow: "0 0 0 1000px #1f3a52 inset",
          WebkitTextFillColor: "white",
          caretColor: "white",
          borderRadius: "10px",
          transition: "background-color 5000s ease-in-out 0s",
        },
      }}
    />
  );
};

export default CustomizedInput;
