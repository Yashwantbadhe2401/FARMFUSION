import React from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/api";
import {
  Box,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  TextField,
  Button,
  Paper,
  FormLabel,
  FormControl,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Header from "./Header";

const Login: React.FC = () => {
  const [role, setRole] = React.useState("ADMIN");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const navigateTo = useNavigate();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await api.post("/users/login", { email, password, role });
      sessionStorage.setItem("role", res?.data?.role);
      sessionStorage.setItem("email", email);

      if (res?.data?.role === "ADMIN") navigateTo("/admin");
      else if (res?.data?.role === "FARMER") navigateTo("/");
      else if (res?.data?.role === "EXPERT") navigateTo("/expert");
      else alert("Invalid Credentials");
    } catch (error) {
      alert("Login failed. Please try again.");
    }
  };

  return (
    <>
      <Header />
      <Navbar />
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(to right, #28c44f, #00b894)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 3,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Paper
            elevation={6}
            sx={{
              display: "flex",
              flexDirection: isSmallScreen ? "column" : "row",
              borderRadius: 4,
              overflow: "hidden",
              maxWidth: 1000,
              width: "100%",
            }}
          >
            {/* Form Section */}
            <Box
              sx={{
                p: 5,
                flex: 1,
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(10px)",
              }}
            >
              <Typography variant="h4" fontWeight="bold" color="primary" gutterBottom>
                Login
              </Typography>
              <Typography variant="body1" color="text.secondary" mb={3}>
                Enter your credentials to continue
              </Typography>

              <form onSubmit={handleLogin}>
                <FormControl fullWidth sx={{ mb: 3 }}>
                  <FormLabel>Role</FormLabel>
                  <RadioGroup
                    row
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <FormControlLabel value="ADMIN" control={<Radio />} label="Admin" />
                    <FormControlLabel value="FARMER" control={<Radio />} label="Farmer" />
                    <FormControlLabel value="EXPERT" control={<Radio />} label="Expert" />
                  </RadioGroup>
                </FormControl>

                <TextField
                  label="Email"
                  type="email"
                  fullWidth
                  required
                  margin="normal"
                  onChange={(e) => setEmail(e.target.value)}
                />
                <TextField
                  label="Password"
                  type="password"
                  fullWidth
                  required
                  margin="normal"
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                  size="large"
                  sx={{ mt: 2, borderRadius: 2 }}
                >
                  Login
                </Button>
              </form>

              <Box mt={3} display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="body2" color="text.secondary">
                  Don't have an account?
                </Typography>
                <Link to="/register">
                  <Button variant="outlined" size="small" sx={{ borderRadius: 2 }}>
                    Register
                  </Button>
                </Link>
              </Box>
            </Box>

            {/* Image Section */}
            <Box
              sx={{
                flex: 1,
                backgroundColor: "#00b894",
                "&:hover": {
                  backgroundColor: "#009e73",
                  transform: "scale(1.03)",
                },
              }}
            >
              <motion.img
                src="/img.png"
                alt="Login Visual"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "cover",
                  height: "100%",
                  width: "100%",
                }}
              />
            </Box>
          </Paper>
        </motion.div>
      </Box>
      <Footer />
    </>
  );
};

export default Login;
