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
import { tokenStorage } from "../utils/token";
import type { LoginRequest } from "../types/auth";

const LoginPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<LoginRequest>({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange =
    (field: keyof LoginRequest) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));
    };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      const response = await authApi.login(formData);

      if (response.token) {
        tokenStorage.setToken(response.token);
        navigate("/users");
      } else {
        setErrorMessage("Login failed. Token not found.");
      }
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || "Invalid username or password."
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
              Login
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Sign in with your username and password.
            </Typography>

            {errorMessage && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {errorMessage}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
              <Stack spacing={2}>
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
                  {loading ? "Logging in..." : "Login"}
                </Button>

                <Typography variant="body2">
                  Don&apos;t have an account? <Link to="/register">Register</Link>
                </Typography>
              </Stack>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
};

export default LoginPage;