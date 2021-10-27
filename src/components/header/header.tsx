import { AppBar, Link, Toolbar, Typography } from "@mui/material";
import LoginRegisterButton from "../login/loginregisterbutton";

export default function Header() {
    return <AppBar
        position="static"
        color="default"
        elevation={0}
        sx={{ borderBottom: (theme) => `1px solid ${theme.palette.divider}` }}
    >
        <Toolbar sx={{ flexWrap: 'wrap' }}>
            <Typography variant="h6" color="inherit" noWrap sx={{ flexGrow: 1 }}>
                Roberto Förster
            </Typography>
            <nav>
                <Link
                    variant="button"
                    color="text.primary"
                    href="#"
                    sx={{ my: 1, mx: 1.5 }}
                >
                    About Us
                </Link>
                <Link
                    variant="button"
                    color="text.primary"
                    href="#"
                    sx={{ my: 1, mx: 1.5 }}
                >
                    Store Locator
                </Link>
                <Link
                    variant="button"
                    color="text.primary"
                    href="#"
                    sx={{ my: 1, mx: 1.5 }}
                >
                    Customer Service
                </Link>
            </nav>
            <LoginRegisterButton />
        </Toolbar>
    </AppBar>
}