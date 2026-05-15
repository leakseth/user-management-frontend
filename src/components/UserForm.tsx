import { useEffect, useState } from "react";
import { Button, Stack, TextField } from "@mui/material";
import type { UpdateUserRequest } from "../types/user";

type UserFormProps = {
  initialValues: UpdateUserRequest;
  loading?: boolean;
  onSubmit: (values: UpdateUserRequest) => void;
};

const UserForm = ({ initialValues, loading = false, onSubmit }: UserFormProps) => {
  const [values, setValues] = useState<UpdateUserRequest>(initialValues);

  useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);

  const handleChange =
    (field: keyof UpdateUserRequest) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));
    };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField
          label="Username"
          value={values.username}
          onChange={handleChange("username")}
          fullWidth
        />

        <TextField
          label="Email"
          value={values.email}
          onChange={handleChange("email")}
          fullWidth
        />

        <TextField
          label="Address"
          value={values.address}
          onChange={handleChange("address")}
          fullWidth
        />

        <TextField
          label="Location"
          value={values.location}
          onChange={handleChange("location")}
          fullWidth
        />

        <TextField
          label="Phone Number"
          value={values.phoneNumber}
          onChange={handleChange("phoneNumber")}
          fullWidth
        />

        <Button type="submit" variant="contained" disabled={loading}>
          {loading ? "Saving..." : "Update"}
        </Button>
      </Stack>
    </form>
  );
};

export default UserForm;