import { useState, useEffect } from 'react';
import { 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Button,
  AppBar,
  Toolbar,
  Avatar,
  Chip,
  LinearProgress,
  Fade,
  Grow
} from '@mui/material';
import { 
  Chat, 
  TrendingUp, 
  Lightbulb, 
  AccountCircle,
  Logout,
  Psychology,
  Favorite
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Area, AreaChart } from 'recharts';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [selectedMood, setSelectedMood] = useState('');
  const [moodData, setMoodData] = useState([]);
  const [greeting, setGreeting] = useState('');
  const navigate = useNavigate();

  const moods = [
    { emoji: '😊', label: 'Great', value: 5, color: '#10B981' },
    { emoji: '😌', label: 'Good', value: 4, color: '#06B6D4' },
    { emoji: '🤔', label: 'Okay', value: 3, color: '#F59E0B' },
    { emoji: '😔', label: 'Down', value: 2, color: '#EF4444' },
    { emoji: '😰', label: 'Anxious', value: 1, color: '#8B5CF6' },
  ];

  const wellnessTips = [
    { icon: '🧘‍♀️', tip: 'Take 5 deep breaths', category: 'Mindfulness' },
    { icon: '🚶‍♂️', tip: 'Go for a 10-minute walk', category: 'Movement' },
    { icon: '📝', tip: 'Write 3 things you\'re grateful for', category: 'Gratitude' },
    { icon: '🎵', tip: 'Listen to calming music', category: 'Relaxation' },
  ];

  useEffect(() => {
    // Load user data
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Set greeting based on time
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');

    // Load today's mood
    const today = new Date().toDateString();
    const savedMood = localStorage.getItem(`mood_${today}`);
    if (savedMood) {
      setSelectedMood(savedMood);
    }

    // Load mood history for chart
    const moodHistory = JSON.parse(localStorage.getItem('moodHistory') || '[]');
    const chartData = moodHistory.slice(-7).map((entry, index) => ({
      day: new Date(entry.timestamp).toLocaleDateString('en', { weekday: 'short' }),
      mood: entry.mood ? moods.find(m => m.emoji === entry.mood)?.value || 3 : 3,
      date: entry.date
    }));
    setMoodData(chartData);
  }, []);

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood.emoji);
    const today = new Date().toDateString();
    localStorage.setItem(`mood_${today}`, mood.emoji);
    
    // Save mood history
    const moodHistory = JSON.parse(localStorage.getItem('moodHistory') || '[]');
    const todayEntry = { 
      date: today, 
      mood: mood.emoji, 
      value: mood.value,
      timestamp: new Date().toISOString() 
    };
    const updatedHistory = moodHistory.filter(entry => entry.date !== today);
    updatedHistory.push(todayEntry);
    localStorage.setItem('moodHistory', JSON.stringify(updatedHistory));

    // Update chart data
    const chartData = updatedHistory.slice(-7).map((entry, index) => ({
      day: new Date(entry.timestamp).toLocaleDateString('en', { weekday: 'short' }),
      mood: entry.mood ? moods.find(m => m.emoji === entry.mood)?.value || 3 : 3,
      date: entry.date
    }));
    setMoodData(chartData);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const currentMood = moods.find(m => m.emoji === selectedMood);
  const chatCount = JSON.parse(localStorage.getItem('chatHistory') || '[]').length;
  const moodStreak = JSON.parse(localStorage.getItem('moodHistory') || '[]').length;

  return (
    <>
      <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            MindfulAI
          </Typography>
          <Button 
            color="inherit" 
            onClick={() => navigate('/profile')}
            startIcon={<AccountCircle />}
            sx={{ mr: 1 }}
          >
            Profile
          </Button>
          <Button 
            color="inherit" 
            onClick={handleLogout}
            startIcon={<Logout />}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {/* Greeting Section */}
        <Fade in timeout={800}>
          <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Typography variant="h3" gutterBottom sx={{ 
              background: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 700
            }}>
              {greeting}, {user?.name || 'Friend'}! 👋
            </Typography>
            <Typography variant="h6" color="text.secondary">
              How are you feeling today?
            </Typography>
          </Box>
        </Fade>

        <Grid container spacing={3}>
          {/* Mood Tracker Card */}
          <Grid item xs={12} md={6}>
            <Grow in timeout={1000}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Psychology sx={{ mr: 2, color: 'primary.main', fontSize: 28 }} />
                    <Typography variant="h5" fontWeight={600}>
                      Daily Mood Check
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mb: 3 }}>
                    <Grid container spacing={1}>
                      {moods.map((mood) => (
                        <Grid item key={mood.emoji}>
                          <Chip
                            label={`${mood.emoji} ${mood.label}`}
                            onClick={() => handleMoodSelect(mood)}
                            variant={selectedMood === mood.emoji ? 'filled' : 'outlined'}
                            sx={{ 
                              fontSize: '1rem',
                              p: 1,
                              backgroundColor: selectedMood === mood.emoji ? mood.color : 'transparent',
                              color: selectedMood === mood.emoji ? 'white' : mood.color,
                              borderColor: mood.color,
                              '&:hover': {
                                backgroundColor: mood.color,
                                color: 'white',
                                transform: 'scale(1.05)',
                              },
                              transition: 'all 0.2s ease-in-out',
                            }}
                          />
                        </Grid>
                      ))}
                    </Grid>
                  </Box>

                  {currentMood && (
                    <Box sx={{ 
                      p: 2, 
                      borderRadius: 2, 
                      backgroundColor: `${currentMood.color}15`,
                      border: `1px solid ${currentMood.color}30`
                    }}>
                      <Typography variant="body1" sx={{ color: currentMood.color, fontWeight: 500 }}>
                        You're feeling {currentMood.label.toLowerCase()} today {currentMood.emoji}
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grow>
          </Grid>

          {/* Quick Stats */}
          <Grid item xs={12} md={6}>
            <Grow in timeout={1200}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <TrendingUp sx={{ mr: 2, color: 'success.main', fontSize: 28 }} />
                    <Typography variant="h5" fontWeight={600}>
                      Your Progress
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        Chat Sessions
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {chatCount}
                      </Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={Math.min(chatCount * 10, 100)} 
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                  </Box>

                  <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        Mood Tracking Streak
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {moodStreak} days
                      </Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={Math.min(moodStreak * 5, 100)} 
                      sx={{ height: 8, borderRadius: 4 }}
                      color="secondary"
                    />
                  </Box>

                  <Box sx={{ 
                    p: 2, 
                    borderRadius: 2, 
                    backgroundColor: 'success.light',
                    color: 'success.dark',
                    textAlign: 'center'
                  }}>
                    <Favorite sx={{ mr: 1 }} />
                    <Typography variant="body2" fontWeight={500}>
                      Keep up the great work!
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grow>
          </Grid>

          {/* Mood Trends Chart */}
          {moodData.length > 0 && (
            <Grid item xs={12} md={8}>
              <Grow in timeout={1400}>
                <Card>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h5" fontWeight={600} gutterBottom>
                      Mood Trends (Last 7 Days)
                    </Typography>
                    <ResponsiveContainer width="100%" height={200}>
                      <AreaChart data={moodData}>
                        <defs>
                          <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="day" axisLine={false} tickLine={false} />
                        <YAxis hide domain={[1, 5]} />
                        <Area 
                          type="monotone" 
                          dataKey="mood" 
                          stroke="#7C3AED" 
                          strokeWidth={3}
                          fill="url(#moodGradient)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </Grow>
            </Grid>
          )}

          {/* Quick Actions */}
          <Grid item xs={12} md={4}>
            <Grow in timeout={1600}>
              <Card>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h5" fontWeight={600} gutterBottom>
                    Quick Actions
                  </Typography>
                  
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    startIcon={<Chat />}
                    onClick={() => navigate('/chat')}
                    sx={{ mb: 2, py: 1.5 }}
                  >
                    Start Chat Session
                  </Button>

                  <Button
                    fullWidth
                    variant="outlined"
                    size="large"
                    startIcon={<Lightbulb />}
                    sx={{ py: 1.5 }}
                  >
                    Daily Wellness Tip
                  </Button>
                </CardContent>
              </Card>
            </Grow>
          </Grid>

          {/* Wellness Tips */}
          <Grid item xs={12}>
            <Grow in timeout={1800}>
              <Card>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h5" fontWeight={600} gutterBottom>
                    Today's Wellness Tips
                  </Typography>
                  <Grid container spacing={2}>
                    {wellnessTips.map((tip, index) => (
                      <Grid item xs={12} sm={6} md={3} key={index}>
                        <Box sx={{ 
                          p: 2, 
                          borderRadius: 2, 
                          backgroundColor: 'background.paper',
                          border: '1px solid',
                          borderColor: 'divider',
                          textAlign: 'center',
                          '&:hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: 2,
                          },
                          transition: 'all 0.2s ease-in-out',
                        }}>
                          <Typography variant="h4" sx={{ mb: 1 }}>
                            {tip.icon}
                          </Typography>
                          <Typography variant="body2" fontWeight={500} gutterBottom>
                            {tip.tip}
                          </Typography>
                          <Chip 
                            label={tip.category} 
                            size="small" 
                            variant="outlined"
                            sx={{ fontSize: '0.75rem' }}
                          />
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grow>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default Dashboard;