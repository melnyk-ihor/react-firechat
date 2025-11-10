import { useState, type FormEvent } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../config/firebase';
import { Box, TextField, IconButton, Paper, Popover } from '@mui/material';
import { Send as SendIcon, EmojiEmotions as EmojiIcon } from '@mui/icons-material';

export const SendMessage = () => {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  // Популярные эмоджи для быстрого доступа
  const emojis = [
    '😀', '😃', '😄', '😁', '😅', '😂', '🤣', '😊', '😇', '🙂',
    '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋',
    '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🥸', '🤩',
    '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣',
    '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡', '🤬',
    '👍', '👎', '👌', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉',
    '👆', '👇', '☝️', '✋', '🤚', '🖐️', '🖖', '👋', '🤝', '💪',
    '🙏', '✍️', '💅', '🤳', '💃', '🕺', '👯', '🧘', '🛀', '🛌',
    '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔',
    '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '☮️',
    '✨', '⭐', '🌟', '💫', '🔥', '💥', '💯', '✅', '❌', '🎉',
    '🎊', '🎈', '🎁', '🎀', '🏆', '🥇', '🥈', '🥉', '⚡', '☀️'
  ];

  const open = Boolean(anchorEl);

  const handleEmojiClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const onEmojiClick = (emoji: string) => {
    setMessage(prevMessage => prevMessage + emoji);
    handleClose();
  };

  const sendMessage = async (e: FormEvent) => {
    e.preventDefault();

    if (message.trim() === '') return;

    const user = auth.currentUser;
    if (!user) return;

    setSending(true);

    try {
      await addDoc(collection(db, 'messages'), {
        text: message.trim(),
        createdAt: serverTimestamp(),
        uid: user.uid,
        displayName: user.displayName,
        photoURL: user.photoURL
      });

      setMessage('');
      handleClose();
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSending(false);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={sendMessage}
      sx={{
        display: 'flex',
        gap: 1,
        px: { xs: 2, sm: 3, md: 4 },
        py: 2,
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <IconButton
        color="primary"
        onClick={handleEmojiClick}
        disabled={sending}
      >
        <EmojiIcon />
      </IconButton>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
      >
        <Paper
          sx={{
            p: 1.5,
            width: 400,
            maxHeight: 300,
            overflowY: 'auto',
            overflowX: 'hidden',
            display: 'grid',
            gridTemplateColumns: 'repeat(10, 1fr)',
            gap: 0.25
          }}
        >
          {emojis.map((emoji, index) => (
            <IconButton
              key={index}
              onClick={() => onEmojiClick(emoji)}
              size="small"
              sx={{ fontSize: '24px' }}
            >
              {emoji}
            </IconButton>
          ))}
        </Paper>
      </Popover>

      <TextField
        fullWidth
        size="small"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message..."
        disabled={sending}
        variant="outlined"
      />

      <IconButton
        type="submit"
        color="primary"
        disabled={sending || message.trim() === ''}
        size="large"
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          '&:hover': {
            bgcolor: 'primary.dark'
          },
          '&:disabled': {
            bgcolor: 'grey.300'
          }
        }}
      >
        <SendIcon />
      </IconButton>
    </Box>
  );
};
