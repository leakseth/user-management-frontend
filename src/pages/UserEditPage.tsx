import { useEffect, useState } from "react";
import {
  Alert,
  Card,
  CardContent,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { userApi } from "../api/userApi";
import UserForm from "../components/UserForm";
import type { UpdateUserRequest } from "../types/user";

const defaultValues: UpdateUserRequest = {
  username: "",
  email: "",
  address: "",
  location: "",
  phoneNumber: "",
};

const UserEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<UpdateUserRequest>(defaultValues);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      if (!id) return;

      setLoading(true);
      setErrorMessage("");

      try {
        const data = await userApi.getUserById(id);

        setFormData({
          username: data.username || "",
          email: data.email || "",
          address: data.address || "",
          location: data.location || "",
          phoneNumber: data.phoneNumber || "",
        });
      } catch (error: any) {
        setErrorMessage(
          error?.response?.data?.message || "Failed to load user for editing."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  const handleSubmit = async (values: UpdateUserRequest) => {
    if (!id) return;

    setSubmitLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      await userApi.updateUser(id, values);
      setSuccessMessage("User updated successfully.");

      setTimeout(() => {
        navigate("/users");
      }, 800);
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || "Failed to update user."
      );
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Stack spacing={2}>
        <Typography variant="h4">Edit User</Typography>

        {loading ? (
          <CircularProgress />
        ) : (
          <Card>
            <CardContent>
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

              <UserForm
                initialValues={formData}
                loading={submitLoading}
                onSubmit={handleSubmit}
              />
            </CardContent>
          </Card>
        )}
      </Stack>
    </Container>
  );
};

export default UserEditPage;