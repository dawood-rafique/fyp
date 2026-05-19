import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <Box
      sx={{
        height: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
      }}
    >
      <Typography variant="h2" color="#00fffc" fontWeight={700}>
        404
      </Typography>
      <Typography variant="h5">Page not found.</Typography>
      <Button
        component={Link}
        to="/"
        variant="contained"
        sx={{ bgcolor: "#00fffc", color: "black", ":hover": { bgcolor: "white" } }}
      >
        Back to Home
      </Button>
    </Box>
  );
};

export default NotFound;
