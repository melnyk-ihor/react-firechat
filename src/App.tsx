import './App.css'
import { useAuth } from './hooks/useAuth'
import { SignIn } from './components/SignIn'
import { Chat } from './components/Chat'
import { auth } from './config/firebase'
import { signOut } from 'firebase/auth'
import { Box, AppBar, Toolbar, Avatar, Typography, Button, CircularProgress } from '@mui/material'
import { Logout as LogoutIcon } from '@mui/icons-material'

function App() {
  const { user, loading } = useAuth()

  const handleSignOut = async () => {
    try {
      await signOut(auth)
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh'
        }}
      >
        <CircularProgress />
      </Box>
    )
  }

  if (!user) {
    return <SignIn />
  }

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', width: '100vw' }}>
      <AppBar position="static" elevation={1}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: 1 }}>
            <Avatar
              src={user.photoURL || undefined}
              alt={user.displayName || 'User'}
              sx={{ border: '2px solid white' }}
            />
            <Box>
              <Typography variant="h6" component="div">
                FireChat
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.9 }}>
                {user.displayName}
              </Typography>
            </Box>
          </Box>
          <Button
            color="inherit"
            onClick={handleSignOut}
            startIcon={<LogoutIcon />}
            sx={{ textTransform: 'none' }}
          >
            Sign Out
          </Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <Chat />
      </Box>
    </Box>
  )
}

export default App
