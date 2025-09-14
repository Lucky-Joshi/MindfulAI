import { useState, useEffect } from 'react';
import { 
  Container, 
  Paper, 
  Typography, 
  Box, 
  Button,
  AppBar,
  Toolbar,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  LinearProgress,
  Fade,
  Grow
} from '@mui/material';
import { 
  AccountCircle, 
  ArrowBack,
  Psychology,
  TrendingUp,
  Chat,
  Favorite,
  CalendarToday,
  Logout
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [moodData, setMoodData] = useState([]);
  const navigate = useNavigate();

  const moodValues = {
    '😊': 5, '😌': 4, '🤔': 3, '😔': 2, '😰': 1, '😡': 1, '😴': 3
  };

  useEffect(() => {
    // Load user data
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Load mood history
    const moodHistory = JSON.parse(localStorage.getItem('moodHistory') || '[]');
    const chartData = moodHistory.map(entry => ({
      date: new Date(entry.timestamp).toLocaleDateString(),
      mood: moodValues[entry.mood] || 3,
      emoji: entry.mood
    })).slice(-7); // Last 7 days
    
    setMoodData(chartData);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('chatHistory');
    localStorage.removeItem('moodHistory');
    navigate('/');
  };

  if (!user) return null;

  const chatCount = JSON.parse(localStorage.getItem('chatHistory') || '[]').length;
  const moodCount = JSON.parse(localStorage.getItem('moodHistory') || '[]').length;
  const joinDate = user ? new Date(user.loginTime) : new Date();
  const daysSinceJoin = Math.floor((new Date() - joinDate) / (1000 * 60 * 60 * 24));

  return (
    <>
      <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)' }}>
        <Toolbar>
          <Button 
            color="inherit" 
            startIcon={<ArrowBack />}
            onClick={() => navigate('/dashboard')}
            sx={{ fontWeight: 500 }}
          >
            Dashboard
          </Button>
          <Typography variant="h6" sx={{ flexGrow: 1, textAlign: 'center', fontWeight: 600 }}>
            Your Profile
          </Typography>
          <Button 
            color="inherit" 
            startIcon={<Logout />}
            onClick={handleLogout}
            sx={{ fontWeight: 500 }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={4}>
          {/* Profile Header */}
          <Grid item xs={12}>
            <Fade in timeout={800}>
              <Card sx={{ 
                background: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
                color: 'white',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <Box sx={{
                  position: 'absolute',
                  top: -50,
                  right: -50,
                  width: 200,
                  height: 200,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.1)',
                }} />
                
                <CardContent sx={{ p: 4, position: 'relative', zIndex: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
                    <Avatar sx={{ 
                      width: 100, 
                      height: 100,
                      background: 'rgba(255,255,255,0.2)',
                      backdropFilter: 'blur(10px)',
                      border: '3px solid rgba(255,255,255,0.3)'
                    }}>
                      <AccountCircle sx={{ fontSize: 60 }} />
                    </Avatar>
                    
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h3" gutterBottom fontWeight={700}>
                        {user?.name || 'User'}
                      </Typography>
                      <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
                        {user?.email}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                        <Chip 
                          icon={<CalendarToday />}
                          label={`${daysSinceJoin} days with us`}
                          sx={{ 
                            backgroundColor: 'rgba(255,255,255,0.2)',
                            color: 'white',
                            fontWeight: 500
                          }}
                        />
                        <Chip 
                          icon={<Favorite />}
                          label="Wellness Warrior"
                          sx={{ 
                            backgroundColor: 'rgba(255,255,255,0.2)',
                            color: 'white',
                            fontWeight: 500
                          }}
                        />
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Fade>
          </Grid>

          {/* Stats Cards */}
          <Grid item xs={12} sm={6} md={3}>
            <Grow in timeout={1000}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  <Avatar sx={{ 
                    mx: 'auto',
                    mb: 2,
                    width: 56,
                    height: 56,
                    background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)'
                  }}>
                    <Chat sx={{ fontSize: 28 }} />
                  </Avatar>
                  <Typography variant="h4" fontWeight={700} color="primary.main" gutterBottom>
                    {chatCount}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" fontWeight={500}>
                    Chat Sessions
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={Math.min(chatCount * 10, 100)} 
                    sx={{ mt: 2, height: 6, borderRadius: 3 }}
                  />
                </CardContent>
              </Card>
            </Grow>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Grow in timeout={1200}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  <Avatar sx={{ 
                    mx: 'auto',
                    mb: 2,
                    width: 56,
                    height: 56,
                    background: 'linear-gradient(135deg, #06B6D4 0%, #67E8F9 100%)'
                  }}>
                    <Psychology sx={{ fontSize: 28 }} />
                  </Avatar>
                  <Typography variant="h4" fontWeight={700} color="secondary.main" gutterBottom>
                    {moodCount}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" fontWeight={500}>
                    Mood Entries
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={Math.min(moodCount * 5, 100)} 
                    sx={{ mt: 2, height: 6, borderRadius: 3 }}
                    color="secondary"
                  />
                </CardContent>
              </Card>
            </Grow>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Grow in timeout={1400}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  <Avatar sx={{ 
                    mx: 'auto',
                    mb: 2,
                    width: 56,
                    height: 56,
                    background: 'linear-gradient(135deg, #10B981 0%, #6EE7B7 100%)'
                  }}>
                    <TrendingUp sx={{ fontSize: 28 }} />
                  </Avatar>
                  <Typography variant="h4" fontWeight={700} color="success.main" gutterBottom>
                    {daysSinceJoin}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" fontWeight={500}>
                    Days Active
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={Math.min(daysSinceJoin * 2, 100)} 
                    sx={{ mt: 2, height: 6, borderRadius: 3 }}
                    color="success"
                  />
                </CardContent>
              </Card>
            </Grow>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Grow in timeout={1600}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  <Avatar sx={{ 
                    mx: 'auto',
                    mb: 2,
                    width: 56,
                    height: 56,
                    background: 'linear-gradient(135deg, #EF4444 0%, #FCA5A5 100%)'
                  }}>
                    <Favorite sx={{ fontSize: 28 }} />
                  </Avatar>
                  <Typography variant="h4" fontWeight={700} color="error.main" gutterBottom>
                    95%
                  </Typography>
                  <Typography variant="body1" color="text.secondary" fontWeight={500}>
                    Wellness Score
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={95} 
                    sx={{ mt: 2, height: 6, borderRadius: 3 }}
                    color="error"
                  />
                </CardContent>
              </Card>
            </Grow>
          </Grid>

          {/* Mood Chart */}
          <Grid item xs={12}>
            <Grow in timeout={1800}>
              <Card>
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h4" gutterBottom fontWeight={600}>
                    Mood Journey
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    Track your emotional wellness over time
                  </Typography>
                  
                  {moodData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={400}>
                      <AreaChart data={moodData}>
                        <defs>
                          <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis 
                          dataKey="date" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#6B7280', fontSize: 12 }}
                        />
                        <YAxis 
                          domain={[1, 5]} 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#6B7280', fontSize: 12 }}
                          tickFormatter={(value) => {
                            const labels = { 1: 'Low', 2: 'Down', 3: 'Okay', 4: 'Good', 5: 'Great' };
                            return labels[value];
                          }}
                        />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'white',
                            border: '1px solid #E5E7EB',
                            borderRadius: '12px',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                          }}
                          formatter={(value, name, props) => [
                            `${props.payload.emoji} ${value}/5`, 
                            'Mood Level'
                          ]}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="mood" 
                          stroke="#7C3AED" 
                          strokeWidth={3}
                          fill="url(#moodGradient)"
                          dot={{ fill: '#7C3AED', strokeWidth: 2, r: 6 }}
                          activeDot={{ r: 8, fill: '#7C3AED' }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <Box sx={{ 
                      textAlign: 'center', 
                      py: 8,
                      background: 'linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%)',
                      borderRadius: 3,
                      border: '2px dashed #CBD5E1'
                    }}>
                      <Psychology sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                      <Typography variant="h6" color="text.secondary" gutterBottom>
                        No mood data yet
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        Start tracking your daily mood to see beautiful insights here
                      </Typography>
                      <Button 
                        variant="contained" 
                        onClick={() => navigate('/dashboard')}
                        sx={{ fontWeight: 500 }}
                      >
                        Track Your Mood
                      </Button>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grow>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default ProfilePage;