import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';
import { Box, Button, Typography, Container, Paper } from '@mui/material';
import { Google as GoogleIcon } from '@mui/icons-material';

export const SignIn = () => {
  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Error signing in with Google:', error);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        bgcolor: 'grey.100',
        width: '100vw'
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={3}
          sx={{
            p: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3
          }}
        >
          <Typography variant="h3" component="h1" gutterBottom>
            Welcome to FireChat
          </Typography>
          <Typography variant="body1" color="text.secondary" align="center">
            Connect with friends and family in real-time
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={signInWithGoogle}
            startIcon={<GoogleIcon />}
            sx={{
              mt: 2,
              textTransform: 'none',
              px: 4,
              py: 1.5
            }}
          >
            Sign in with Google
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};
