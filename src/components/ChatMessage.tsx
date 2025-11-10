import type { Message } from '../hooks/useMessages';
import type { Timestamp } from 'firebase/firestore';
import { Box, Avatar, Typography, Paper } from '@mui/material';
import { auth } from '../config/firebase';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage = ({ message }: ChatMessageProps) => {
  const { text, createdAt, photoURL, displayName, uid } = message;
  const isOwnMessage = auth.currentUser?.uid === uid;

  const formatTime = (timestamp: Timestamp) => {
    if (!timestamp?.toDate) return '';
    const date = timestamp.toDate();
    return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 1.5,
        mb: 2,
        alignItems: 'flex-start',
        flexDirection: isOwnMessage ? 'row-reverse' : 'row',
        justifyContent: isOwnMessage ? 'end' : 'start'
      }}
    >
      <Avatar
        src={photoURL || undefined}
        alt={displayName || 'User'}
        sx={{ width: 40, height: 40 }}
      >
        {displayName?.[0]?.toUpperCase() || 'U'}
      </Avatar>
      <Box
        sx={{
          maxWidth: '70%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: isOwnMessage ? 'flex-end' : 'flex-start'
        }}
      >
        <Typography
          variant="caption"
          fontWeight={600}
          color="text.secondary"
          sx={{ mb: 0.5, mx: 1.25 }}
        >
          {displayName || 'Anonymous'}
        </Typography>
        <Paper
          elevation={1}
          sx={{
            p: 1.5,
            bgcolor: isOwnMessage ? 'primary.main' : 'grey.200',
            color: isOwnMessage ? 'primary.contrastText' : 'text.primary',
            borderRadius: 2,
            wordWrap: 'break-word',
            wordBreak: 'break-word'
          }}
        >
          <Typography variant="body2">
            {text}
          </Typography>
        </Paper>
        <Typography
          variant="caption"
          color="text.disabled"
          sx={{ mt: 0.5, mx: 1.25 }}
        >
          {formatTime(createdAt)}
        </Typography>
      </Box>
    </Box>
  );
};
