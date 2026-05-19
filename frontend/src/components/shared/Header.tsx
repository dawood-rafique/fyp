import { AppBar, Toolbar } from "@mui/material";
import Logo from "./Logo";
import { useAuth } from "../../context/AuthContext";
import NavigationLink from "./NavigationLink";

const Header = () => {
  const auth = useAuth();
  return (
    <AppBar
      sx={{
        position: "sticky",
        top: 0,
        bgcolor: "rgba(8,18,30,0.65)",
        backdropFilter: "blur(12px)",
        boxShadow: "none",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        zIndex: 10,
      }}
    >
      <Toolbar sx={{ display: "flex", minHeight: 64, px: { md: 3, xs: 2 } }}>
        <Logo />
        <div style={{ display: "flex", gap: 10 }}>
          {auth?.isLoggedIn ? (
            <>
              <NavigationLink
                bg="#00fffc"
                to="/chat"
                text="Go To Chat"
                textColor="#0c1a30"
              />
              <NavigationLink
                bg="rgba(255,255,255,0.06)"
                textColor="white"
                to="/"
                text="Logout"
                onClick={auth.logout}
              />
            </>
          ) : (
            <>
              <NavigationLink
                bg="#00fffc"
                to="/login"
                text="Login"
                textColor="#0c1a30"
              />
              <NavigationLink
                bg="rgba(255,255,255,0.06)"
                textColor="white"
                to="/signup"
                text="Signup"
              />
            </>
          )}
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
