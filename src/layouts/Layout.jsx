import { NavLink, Outlet, useLocation } from 'react-router'
import { AppBar, Toolbar, Button, Box, Container } from '@mui/material'

export default function Layout() {
  const { pathname } = useLocation()

  const isHomeActive = pathname === '/'
  const isSitesActive = pathname.startsWith('/sites')

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar sx={{ gap: 1.5 }}>
          <Button
            component={NavLink}
            to="/"
            end
            color="inherit"
            sx={{
              fontWeight: isHomeActive ? 'bold' : 'normal',
              textDecoration: isHomeActive ? 'underline' : 'none',
            }}
          >
            בית
          </Button>
          <Button
            component={NavLink}
            to="/sites"
            color="inherit"
            sx={{
              fontWeight: isSitesActive ? 'bold' : 'normal',
              textDecoration: isSitesActive ? 'underline' : 'none',
            }}
          >
            אתרים
          </Button>
        </Toolbar>
      </AppBar>

      <Container component="main" sx={{ py: 3 }}>
        <Outlet />
      </Container>
    </Box>
  )
}