import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../api/authApi";
import type { RegisterRequest } from "../types/auth";

const RegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<RegisterRequest>({
    email: "",
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange =
    (field: keyof RegisterRequest) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));
    };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const response = await authApi.register(formData);
      setSuccessMessage(response.message || "Register successful.");

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || "Register failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
        }}
      >
        <Card sx={{ width: "100%" }}>
          <CardContent>
            <Typography variant="h4" gutterBottom>
              Register
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Create your account.
            </Typography>

            {errorMessage && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {errorMessage}
              </Alert>
            )}

            {successMessage && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {successMessage}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2}>
                <TextField
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange("email")}
                  fullWidth
                  required
                />

                <TextField
                  label="Username"
                  value={formData.username}
                  onChange={handleChange("username")}
                  fullWidth
                  required
                />

                <TextField
                  label="Password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange("password")}
                  fullWidth
                  required
                />

                <Button type="submit" variant="contained" disabled={loading}>
                  {loading ? "Registering..." : "Register"}
                </Button>

                <Typography variant="body2">
                  Already have an account? <Link to="/login">Login</Link>
                </Typography>
              </Stack>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
};

export default RegisterPage;