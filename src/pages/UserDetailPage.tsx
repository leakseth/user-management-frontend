import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { userApi } from "../api/userApi";
import type { UserInfoResponse } from "../types/user";

const UserListPage = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState<UserInfoResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    setErrorMessage("");

    try {
      const data = await userApi.getAllUserInfo();
      setUsers(data);
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || "Failed to load user list."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("Are you sure you want to delete this user?");
    if (!confirmed) return;

    try {
      await userApi.deleteUser(id);
      fetchUsers();
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || "Failed to delete user."
      );
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4">All User Info</Typography>
          <Typography variant="body2" color="text.secondary">
            List of users from GET /api/alluserInfo
          </Typography>
        </Box>

        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

        {loading ? (
          <Box sx={{ display: "grid", placeItems: "center", py: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Paper sx={{ overflowX: "auto" }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Username</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Address</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Phone Number</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {users.length > 0 ? (
                  users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>{user.id}</TableCell>
                      <TableCell>{user.username}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.address || "-"}</TableCell>
                      <TableCell>{user.location || "-"}</TableCell>
                      <TableCell>{user.phoneNumber || "-"}</TableCell>
                      <TableCell align="right">
                        <Stack direction="row" spacing={1}  sx={{ justifyContent: "flex-end" }}>
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={() => navigate(`/users/${user.id}`)}
                          >
                            View
                          </Button>

                          <Button
                            variant="contained"
                            size="small"
                            onClick={() => navigate(`/users/${user.id}/edit`)}
                          >
                            Edit
                          </Button>

                          <Button
                            color="error"
                            variant="outlined"
                            size="small"
                            onClick={() => handleDelete(user.id)}
                          >
                            Delete
                          </Button>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      No users found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Paper>
        )}
      </Stack>
    </Container>
  );
};

export default UserListPage;