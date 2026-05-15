import { useNavigate } from "react-router"
import { tokenStorage } from "../utils/token";
import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";

const AppNavbar = () => {
    const navigate = useNavigate();
    const handleLogout = () => {
        tokenStorage.clearToken();
        navigate("/login");
    };
    return (
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" sx={{flexGrow: 1, cursor: "pointer"}} onClick={() => navigate("/users")}>
                    User Management
                </Typography>
                <Box sx={{display: "flex", gap: 1}}>
                    <Button color="inherit" onClick={() => navigate("/users")}>
                        Users
                    </Button>
                    <Button color="inherit" onClick={handleLogout}>
                        Logout
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default AppNavbar;