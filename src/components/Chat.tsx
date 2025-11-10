import { useEffect, useRef } from 'react';
import { useMessages } from '../hooks/useMessages';
import { ChatMessage } from './ChatMessage';
import { SendMessage } from './SendMessage';
import { Box, Typography, CircularProgress } from '@mui/material';

export const Chat = () => {
  const { messages, loading } = useMessages(100);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '400px'
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        width: '100%',
        bgcolor: 'grey.50'
      }}
    >
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          px: { xs: 2, sm: 3, md: 4 },
          py: 3,
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {messages.length === 0 ? (
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              textAlign: 'center',
              mt: 6
            }}
          >
            No messages yet. Start the conversation!
          </Typography>
        ) : (
          messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
            />
          ))
        )}
        <div ref={messagesEndRef} />
      </Box>

      <SendMessage />
    </Box>
  );
};
