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
  Avatar,
  Fab,
  Slide,
  Fade,
  CircularProgress,
  Snackbar,
  Alert
} from '@mui/material';
import { 
  Send, 
  ArrowBack, 
  Mic,
  Psychology,
  Person
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { sendMessageToGemini } from '../services/geminiApi';

const ChatPage = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const conversationStarters = [
    "I'm feeling anxious about work today",
    "Can you help me with stress management?",
    "I'm having trouble sleeping lately",
    "How can I improve my mood?",
    "I need some motivation today"
  ];

  useEffect(() => {
    // Load chat history from localStorage
    const savedMessages = localStorage.getItem('chatHistory');
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    } else {
      // Welcome message for new users
      const welcomeMessage = {
        id: Date.now(),
        text: "Hi there! I'm your AI mental health companion. I'm here to listen, support, and help you navigate your feelings. How are you doing today?",
        sender: 'ai',
        timestamp: new Date().toISOString()
      };
      setMessages([welcomeMessage]);
    }
  }, []);

  useEffect(() => {
    // Save messages to localStorage
    if (messages.length > 0) {
      localStorage.setItem('chatHistory', JSON.stringify(messages));
    }
  }, [messages]);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (messageText = inputMessage) => {
    if (!messageText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: messageText,
      sender: 'user',
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setError('');

    try {
      const aiResponse = await sendMessageToGemini(messageText);
      const aiMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      setError('Sorry, I had trouble responding. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)' }}>
        <Toolbar>
          <IconButton 
            edge="start" 
            color="inherit" 
            onClick={() => navigate('/dashboard')}
            sx={{ mr: 2 }}
          >
            <ArrowBack />
          </IconButton>
          <Avatar sx={{ mr: 2, bgcolor: 'rgba(255,255,255,0.2)' }}>
            <Psychology />
          </Avatar>
          <Box>
            <Typography variant="h6" fontWeight={600}>
              AI Companion
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              Always here to listen
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <Grid container sx={{ height: 'calc(100vh - 64px)' }}>
        {/* Sidebar - Conversation History */}
        <Grid item xs={12} md={3} sx={{ display: { xs: 'none', md: 'block' } }}>
          <Paper sx={{ 
            height: '100%', 
            borderRadius: 0,
            background: 'linear-gradient(180deg, #FAFBFC 0%, #F3F4F6 100%)',
            borderRight: '1px solid',
            borderColor: 'divider'
          }}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Quick Starters
              </Typography>
              <List>
                {conversationStarters.map((starter, index) => (
                  <ListItem 
                    key={index}
                    button
                    onClick={() => handleSendMessage(starter)}
                    sx={{ 
                      borderRadius: 2,
                      mb: 1,
                      '&:hover': {
                        backgroundColor: 'primary.light',
                        color: 'white',
                        transform: 'translateX(4px)',
                      },
                      transition: 'all 0.2s ease-in-out',
                    }}
                  >
                    <ListItemText 
                      primary={starter}
                      primaryTypographyProps={{ 
                        variant: 'body2',
                        fontWeight: 500
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Paper>
        </Grid>

        {/* Chat Area */}
        <Grid item xs={12} md={9}>
          <Box sx={{ 
            height: '100%', 
            display: 'flex', 
            flexDirection: 'column',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #FAFBFC 100%)'
          }}>
            {/* Messages */}
            <Box sx={{ 
              flexGrow: 1, 
              overflow: 'auto', 
              p: 3,
              '&::-webkit-scrollbar': {
                width: '6px',
              },
              '&::-webkit-scrollbar-track': {
                background: '#f1f1f1',
                borderRadius: '10px',
              },
              '&::-webkit-scrollbar-thumb': {
                background: '#c1c1c1',
                borderRadius: '10px',
              },
            }}>
              {messages.map((message, index) => (
                <Fade in key={message.id} timeout={500} style={{ transitionDelay: `${index * 100}ms` }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                      mb: 3,
                      alignItems: 'flex-end'
                    }}
                  >
                    {message.sender === 'ai' && (
                      <Avatar sx={{ 
                        mr: 2, 
                        bgcolor: 'primary.main',
                        width: 32,
                        height: 32
                      }}>
                        <Psychology fontSize="small" />
                      </Avatar>
                    )}
                    
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2,
                        maxWidth: '70%',
                        background: message.sender === 'user' 
                          ? 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)'
                          : '#FFFFFF',
                        color: message.sender === 'user' ? 'white' : 'text.primary',
                        borderRadius: message.sender === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                        border: message.sender === 'ai' ? '1px solid' : 'none',
                        borderColor: 'divider',
                        boxShadow: message.sender === 'user' 
                          ? '0 4px 20px rgba(124, 58, 237, 0.3)'
                          : '0 2px 12px rgba(0,0,0,0.08)',
                        animation: 'slideIn 0.3s ease-out',
                        '@keyframes slideIn': {
                          from: {
                            opacity: 0,
                            transform: message.sender === 'user' ? 'translateX(20px)' : 'translateX(-20px)',
                          },
                          to: {
                            opacity: 1,
                            transform: 'translateX(0)',
                          },
                        },
                      }}
                    >
                      <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
                        {message.text}
                      </Typography>
                      <Typography 
                        variant="caption" 
                        sx={{ 
                          opacity: 0.7,
                          display: 'block',
                          mt: 1,
                          fontSize: '0.75rem'
                        }}
                      >
                        {new Date(message.timestamp).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </Typography>
                    </Paper>

                    {message.sender === 'user' && (
                      <Avatar sx={{ 
                        ml: 2, 
                        bgcolor: 'secondary.main',
                        width: 32,
                        height: 32
                      }}>
                        <Person fontSize="small" />
                      </Avatar>
                    )}
                  </Box>
                </Fade>
              ))}
              
              {isLoading && (
                <Slide direction="up" in={isLoading}>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: 2, alignItems: 'flex-end' }}>
                    <Avatar sx={{ 
                      mr: 2, 
                      bgcolor: 'primary.main',
                      width: 32,
                      height: 32
                    }}>
                      <Psychology fontSize="small" />
                    </Avatar>
                    <Paper sx={{ 
                      p: 2, 
                      backgroundColor: '#FFFFFF',
                      borderRadius: '20px 20px 20px 4px',
                      border: '1px solid',
                      borderColor: 'divider',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1
                    }}>
                      <CircularProgress size={16} />
                      <Typography variant="body2" color="text.secondary">
                        Thinking...
                      </Typography>
                    </Paper>
                  </Box>
                </Slide>
              )}
              
              <div ref={messagesEndRef} />
            </Box>

            {/* Input Area */}
            <Paper 
              elevation={8}
              sx={{ 
                p: 3, 
                borderRadius: 0,
                background: '#FFFFFF',
                borderTop: '1px solid',
                borderColor: 'divider'
              }}
            >
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
                <TextField
                  fullWidth
                  multiline
                  maxRows={4}
                  placeholder="Share what's on your mind..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={isLoading}
                  variant="outlined"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      backgroundColor: '#FAFBFC',
                      '&:hover': {
                        backgroundColor: '#F3F4F6',
                      },
                      '&.Mui-focused': {
                        backgroundColor: '#FFFFFF',
                      },
                    },
                  }}
                />
                
                <IconButton
                  sx={{ 
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                    '&:hover': {
                      bgcolor: 'primary.light',
                      color: 'white',
                    },
                  }}
                >
                  <Mic />
                </IconButton>

                <Fab
                  color="primary"
                  size="medium"
                  onClick={() => handleSendMessage()}
                  disabled={!inputMessage.trim() || isLoading}
                  sx={{
                    background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 100%)',
                      transform: 'scale(1.05)',
                    },
                    '&:disabled': {
                      background: '#E5E7EB',
                    },
                    transition: 'all 0.2s ease-in-out',
                  }}
                >
                  <Send />
                </Fab>
              </Box>
            </Paper>
          </Box>
        </Grid>
      </Grid>

      <Snackbar 
        open={!!error} 
        autoHideDuration={6000} 
        onClose={() => setError('')}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={() => setError('')} severity="error" sx={{ width: '100%' }}>
          {error}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ChatPage;