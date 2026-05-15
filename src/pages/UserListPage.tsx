import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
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
import type { UserResponse, UserInfoResponse } from "../types/user";

const UserListPage = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState<UserResponse[]>([]);
  const [selectedUser, setSelectedUser] = useState<UserInfoResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [viewLoading, setViewLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    setErrorMessage("");

    try {
      const data = await userApi.getAllUserInfo();

      // បើ backend return fields ច្រើន ក៏យើងយកតែ 3 fields មកដាក់ table
      const mappedUsers: UserResponse[] = data.map((user: any) => ({
        id: user.id,
        username: user.username,
        email: user.email,
      }));

      setUsers(mappedUsers);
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

  const handleView = async (id: number) => {
    setViewLoading(true);
    setErrorMessage("");

    try {
      const data = await userApi.getUserById(id);
      setSelectedUser(data);
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || "Failed to load user detail."
      );
    } finally {
      setViewLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("Are you sure you want to delete this user?");
    if (!confirmed) return;

    try {
      await userApi.deleteUser(id);

      // បើ delete user ដែលកំពុង selected → clear card
      if (selectedUser?.id === id) {
        setSelectedUser(null);
      }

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
          <Typography variant="h4">User List</Typography>
          <Typography variant="body2" color="text.secondary">
            Table shows only ID, Username, and Email.
          </Typography>
        </Box>

        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

        {/* TABLE */}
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
                      <TableCell align="right">
                        <Stack
                          direction="row"
                          spacing={1}
                          sx={{ justifyContent: "flex-end" }}
                        >
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={() => handleView(user.id)}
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
                    <TableCell colSpan={4} align="center">
                      No users found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Paper>
        )}

        {/* DETAIL CARD */}
        {viewLoading && (
          <Box sx={{ display: "grid", placeItems: "center", py: 2 }}>
            <CircularProgress />
          </Box>
        )}

        {selectedUser && !viewLoading && (
          <Card>
            <CardContent>
              <Stack spacing={1}>
                <Typography variant="h5" gutterBottom>
                  User Detail
                </Typography>

                <Typography>
                  <strong>ID:</strong> {selectedUser.id}
                </Typography>

                <Typography>
                  <strong>Username:</strong> {selectedUser.username}
                </Typography>

                <Typography>
                  <strong>Email:</strong> {selectedUser.email}
                </Typography>

                <Typography>
                  <strong>Address:</strong> {selectedUser.address || "-"}
                </Typography>

                <Typography>
                  <strong>Location:</strong> {selectedUser.location || "-"}
                </Typography>

                <Typography>
                  <strong>Phone Number:</strong> {selectedUser.phoneNumber || "-"}
                </Typography>

                <Box sx={{ pt: 1 }}>
                  <Button
                    variant="outlined"
                    color="secondary"
                    onClick={() => setSelectedUser(null)}
                  >
                    Close
                  </Button>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        )}
      </Stack>
    </Container>
  );
};

export default UserListPage;