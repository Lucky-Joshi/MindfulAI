import { useState, useEffect, useRef } from 'react';
import { 
  Box, 
  Grid, 
  Paper, 
  Typography, 
  TextField, 
  Button, 
  List, 
  ListItem, 
  ListItemText,
  AppBar,
  Toolbar,
  IconButton,
  Chip,
  CircularProgress
} from '@mui/material';
import { 
  Send, 
  AccountCircle, 
  Lightbulb 
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { sendMessageToGemini } from '../services/geminiApi';

const ChatDashboard = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [selectedMood, setSelectedMood] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const moods = ['😊', '😔', '😰', '😴', '😡', '🤔', '😌'];
  const wellnessTips = [
    'Take 5 deep breaths when feeling overwhelmed',
    'Practice gratitude by listing 3 things you\'re thankful for',
    'Go for a 10-minute walk outside',
    'Listen to calming music or nature sounds',
    'Try progressive muscle relaxation',
    'Write down your thoughts in a journal'
  ];

  useEffect(() => {
    // Load chat history from localStorage
    const savedMessages = localStorage.getItem('chatHistory');
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    }

    // Load today's mood
    const today = new Date().toDateString();
    const savedMood = localStorage.getItem(`mood_${today}`);
    if (savedMood) {
      setSelectedMood(savedMood);
    }
  }, []);

  useEffect(() => {
    // Save messages to localStorage
    localStorage.setItem('chatHistory', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const aiResponse = await sendMessageToGemini(inputMessage);
      const aiMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    const today = new Date().toDateString();
    localStorage.setItem(`mood_${today}`, mood);
    
    // Save mood history
    const moodHistory = JSON.parse(localStorage.getItem('moodHistory') || '[]');
    const todayEntry = { date: today, mood, timestamp: new Date().toISOString() };
    const updatedHistory = moodHistory.filter(entry => entry.date !== today);
    updatedHistory.push(todayEntry);
    localStorage.setItem('moodHistory', JSON.stringify(updatedHistory));
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            MindfulAI Dashboard
          </Typography>
          <IconButton color="inherit" onClick={() => navigate('/profile')}>
            <AccountCircle />
          </IconButton>
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Grid container sx={{ height: 'calc(100vh - 64px)' }}>
        {/* Sidebar */}
        <Grid item xs={12} md={3}>
          <Paper sx={{ height: '100%', p: 2, borderRadius: 0 }}>
            {/* Mood Tracker */}
            <Typography variant="h6" gutterBottom>
              Today's Mood
            </Typography>
            <Box sx={{ mb: 3 }}>
              {moods.map((mood) => (
                <Chip
                  key={mood}
                  label={mood}
                  onClick={() => handleMoodSelect(mood)}
                  variant={selectedMood === mood ? 'filled' : 'outlined'}
                  sx={{ m: 0.5, fontSize: '1.2rem' }}
                />
              ))}
            </Box>

            {/* Wellness Tips */}
            <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
              <Lightbulb sx={{ mr: 1, verticalAlign: 'middle' }} />
              Wellness Tips
            </Typography>
            <List dense>
              {wellnessTips.map((tip, index) => (
                <ListItem key={index} sx={{ px: 0 }}>
                  <ListItemText 
                    primary={tip} 
                    primaryTypographyProps={{ variant: 'body2' }}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Chat Area */}
        <Grid item xs={12} md={9}>
          <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Messages */}
            <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
              {messages.length === 0 && (
                <Box sx={{ textAlign: 'center', mt: 4 }}>
                  <Typography variant="h6" color="text.secondary">
                    Welcome! How are you feeling today?
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Start a conversation with your AI companion
                  </Typography>
                </Box>
              )}
              
              {messages.map((message) => (
                <Box
                  key={message.id}
                  sx={{
                    display: 'flex',
                    justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                    mb: 2
                  }}
                >
                  <Paper
                    sx={{
                      p: 2,
                      maxWidth: '70%',
                      backgroundColor: message.sender === 'user' ? 'primary.main' : 'grey.100',
                      color: message.sender === 'user' ? 'white' : 'text.primary'
                    }}
                  >
                    <Typography variant="body1">{message.text}</Typography>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        opacity: 0.7,
                        display: 'block',
                        mt: 0.5
                      }}
                    >
                      {new Date(message.timestamp).toLocaleTimeString()}
                    </Typography>
                  </Paper>
                </Box>
              ))}
              
              {isLoading && (
                <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: 2 }}>
                  <Paper sx={{ p: 2, backgroundColor: 'grey.100' }}>
                    <CircularProgress size={20} />
                    <Typography variant="body2" sx={{ ml: 1, display: 'inline' }}>
                      AI is typing...
                    </Typography>
                  </Paper>
                </Box>
              )}
              
              <div ref={messagesEndRef} />
            </Box>

            {/* Input Area */}
            <Paper sx={{ p: 2, borderRadius: 0 }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  fullWidth
                  placeholder="Type your message..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  disabled={isLoading}
                />
                <Button
                  variant="contained"
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isLoading}
                  sx={{ minWidth: 'auto', px: 2 }}
                >
                  <Send />
                </Button>
              </Box>
            </Paper>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default ChatDashboard;