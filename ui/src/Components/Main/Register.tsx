import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/api";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import {
  Grid,
  TextField,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  FormControl,
  InputAdornment,
  IconButton,
  Typography,
  useTheme,
  useMediaQuery,
  Box,
  Paper,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import AccountCircle from "@mui/icons-material/AccountCircle";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Header from "./Header";

const Register: React.FC = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigateTo = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // Handle changes in input fields
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
    if (errors[name as keyof typeof errors]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  // Validation function to ensure form data is valid
  const validate = () => {
    let valid = true;
    const newErrors = { name: "", email: "", password: "", role: "" };

    if (!data.name.trim()) {
      newErrors.name = "Name is required";
      valid = false;
    }
    if (!data.email) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = "Email is invalid";
      valid = false;
    }
    if (!data.password) {
      newErrors.password = "Password is required";
      valid = false;
    } else if (data.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      valid = false;
    }
    if (!data.role) {
      newErrors.role = "Please select a role";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    console.log('Submitting registration data:', data);  // Log data being submitted

    try {
      const response = await api.post("/users/register", data); // Post data to backend
      toast.success("Registration successful! Please login.");
      navigateTo("/login");
    } catch (error: any) {
      console.error('Registration error:', error);  // Log error for debugging
      toast.error(error.response?.data?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <>
      <Header />
      <Navbar />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          background: "linear-gradient(to right, #28c44f, #00b894)",
          p: 2,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ width: "100%", maxWidth: "1000px" }}
        >
          <Paper
            elevation={3}
            sx={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            {/* Left: Image */}
            <Box
              sx={{
                width: isMobile ? "100%" : "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#f1f1f1",
              }}
            >
              <img
                src="/img1.png"
                alt="Register"
                style={{
                  width: "100%",
                  height: isMobile ? "200px" : "100%",
                  objectFit: "cover",
                }}
              />
            </Box>

            {/* Right: Form */}
            <Box
              sx={{
                width: isMobile ? "100%" : "50%",
                p: isMobile ? 3 : 5,
                backgroundColor: "#ffffff",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography variant="h5" gutterBottom>
                Register
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>
                Select your role and create your account
              </Typography>

              <Box component="form" onSubmit={handleSubmit} noValidate>
                <TextField
                  label="Full Name"
                  name="name"
                  fullWidth
                  required
                  size="small"
                  value={data.name}
                  onChange={handleChange}
                  error={!!errors.name}
                  helperText={errors.name}
                  margin="normal"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AccountCircle fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                />

                <TextField
                  label="Email Address"
                  name="email"
                  fullWidth
                  required
                  size="small"
                  value={data.email}
                  onChange={handleChange}
                  error={!!errors.email}
                  helperText={errors.email}
                  margin="normal"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                />

                <TextField
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  fullWidth
                  required
                  size="small"
                  value={data.password}
                  onChange={handleChange}
                  error={!!errors.password}
                  helperText={errors.password}
                  margin="normal"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon fontSize="small" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          size="small"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <FormControl fullWidth error={!!errors.role} sx={{ mt: 2 }}>
                  <FormLabel>Select Your Role</FormLabel>
                  <RadioGroup
                    row
                    name="role"
                    value={data.role}
                    onChange={handleChange}
                    sx={{ mt: 1 }}
                  >
                    <FormControlLabel value="FARMER" control={<Radio />} label="Farmer" />
                    <FormControlLabel value="EXPERT" control={<Radio />} label="Expert" />
                    <FormControlLabel value="ADMIN" control={<Radio />} label="Admin" />
                  </RadioGroup>
                  {errors.role && (
                    <Typography variant="caption" color="error">
                      {errors.role}
                    </Typography>
                  )}
                </FormControl>

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  sx={{
                    mt: 3,
                    mb: 2,
                    backgroundColor: "#00b894",
                    "&:hover": {
                      backgroundColor: "#009e73",
                      transform: "scale(1.03)",
                    },
                  }}
                >
                  Register
                </Button>

                <Typography align="center">
                  Already have an account?{" "}
                  <Link to="/login" style={{ textDecoration: "none" }}>
                    <Typography component="span" color="primary" fontWeight={500}>
                      Login
                    </Typography>
                  </Link>
                </Typography>
              </Box>
            </Box>
          </Paper>
        </motion.div>
      </Box>

      <Footer />
    </>
  );
};

export default Register;
