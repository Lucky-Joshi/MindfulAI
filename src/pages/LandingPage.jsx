import { 
  Container, 
  Typography, 
  Button, 
  Box, 
  Grid, 
  Card, 
  CardContent,
  AppBar,
  Toolbar,
  Fade,
  Grow,
  Chip,
  Avatar
} from '@mui/material';
import { 
  Psychology, 
  Chat, 
  TrendingUp,
  Favorite,
  AutoAwesome,
  Groups,
  Shield
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Chat sx={{ fontSize: 48 }} />,
      title: 'AI Chat Support',
      description: 'Get personalized mental health guidance through our empathetic AI companion',
      color: '#7C3AED',
      gradient: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)'
    },
    {
      icon: <Psychology sx={{ fontSize: 48 }} />,
      title: 'Smart Mood Tracking',
      description: 'Track your daily emotions with beautiful visualizations and insights',
      color: '#06B6D4',
      gradient: 'linear-gradient(135deg, #06B6D4 0%, #67E8F9 100%)'
    },
    {
      icon: <TrendingUp sx={{ fontSize: 48 }} />,
      title: 'Wellness Analytics',
      description: 'See your progress with detailed charts and personalized recommendations',
      color: '#10B981',
      gradient: 'linear-gradient(135deg, #10B981 0%, #6EE7B7 100%)'
    },
    {
      icon: <Groups sx={{ fontSize: 48 }} />,
      title: 'Community Support',
      description: 'Connect with others on similar journeys (coming soon)',
      color: '#F59E0B',
      gradient: 'linear-gradient(135deg, #F59E0B 0%, #FCD34D 100%)'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Happy Users' },
    { number: '50K+', label: 'Conversations' },
    { number: '95%', label: 'Satisfaction Rate' },
    { number: '24/7', label: 'Always Available' }
  ];

  return (
    <>
      <AppBar 
        position="static" 
        sx={{ 
          backgroundColor: 'rgba(255,255,255,0.95)', 
          backdropFilter: 'blur(10px)',
          boxShadow: '0 2px 20px rgba(0,0,0,0.1)',
          border: '1px solid rgba(255,255,255,0.2)'
        }}
      >
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Avatar sx={{ 
              mr: 2, 
              background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
              width: 40,
              height: 40
            }}>
              <Psychology />
            </Avatar>
            <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 700 }}>
              MindfulAI
            </Typography>
          </Box>
          <Button 
            variant="outlined"
            onClick={() => navigate('/login')}
            sx={{ 
              borderRadius: 3,
              px: 3,
              fontWeight: 500,
              '&:hover': {
                transform: 'translateY(-1px)',
                boxShadow: 2
              },
              transition: 'all 0.2s ease-in-out'
            }}
          >
            Get Started
          </Button>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        py: 12,
        position: 'relative',
        overflow: 'hidden'
      }}>
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.9) 0%, rgba(6, 182, 212, 0.8) 100%)',
          zIndex: 1
        }} />
        
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Fade in timeout={1000}>
            <Box sx={{ textAlign: 'center' }}>
              <Chip 
                label="✨ Your mental health matters" 
                sx={{ 
                  mb: 3,
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  fontWeight: 500,
                  backdropFilter: 'blur(10px)'
                }}
              />
              
              <Typography 
                variant="h1" 
                component="h1" 
                gutterBottom
                sx={{ 
                  fontWeight: 800,
                  mb: 3,
                  background: 'linear-gradient(135deg, #FFFFFF 0%, #F0F9FF 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Your AI Mental Health Companion
              </Typography>
              
              <Typography 
                variant="h5" 
                paragraph
                sx={{ 
                  mb: 4,
                  opacity: 0.9,
                  maxWidth: '600px',
                  mx: 'auto',
                  lineHeight: 1.6
                }}
              >
                Get personalized support, track your mood, and improve your wellbeing with AI-powered guidance that's available 24/7
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button 
                  variant="contained" 
                  size="large"
                  onClick={() => navigate('/login')}
                  sx={{ 
                    px: 4, 
                    py: 2, 
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    background: 'linear-gradient(135deg, #FFFFFF 0%, #F0F9FF 100%)',
                    color: '#7C3AED',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #F0F9FF 0%, #FFFFFF 100%)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 30px rgba(255,255,255,0.3)'
                    },
                    transition: 'all 0.3s ease-in-out'
                  }}
                  startIcon={<AutoAwesome />}
                >
                  Start Your Journey
                </Button>
                
                <Button 
                  variant="outlined" 
                  size="large"
                  sx={{ 
                    px: 4, 
                    py: 2, 
                    fontSize: '1.1rem',
                    fontWeight: 500,
                    borderColor: 'rgba(255,255,255,0.3)',
                    color: 'white',
                    backdropFilter: 'blur(10px)',
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      transform: 'translateY(-2px)'
                    },
                    transition: 'all 0.3s ease-in-out'
                  }}
                >
                  Learn More
                </Button>
              </Box>
            </Box>
          </Fade>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {/* Stats Section */}
        <Box sx={{ py: 6, mt: -4, position: 'relative', zIndex: 3 }}>
          <Grow in timeout={1200}>
            <Card sx={{ 
              background: 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.2)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.12)'
            }}>
              <CardContent sx={{ p: 4 }}>
                <Grid container spacing={4}>
                  {stats.map((stat, index) => (
                    <Grid item xs={6} md={3} key={index}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography 
                          variant="h3" 
                          fontWeight={700}
                          sx={{ 
                            background: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            mb: 1
                          }}
                        >
                          {stat.number}
                        </Typography>
                        <Typography variant="body1" color="text.secondary" fontWeight={500}>
                          {stat.label}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grow>
        </Box>

        {/* Features Section */}
        <Box sx={{ py: 8 }}>
          <Fade in timeout={1400}>
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <Typography 
                variant="h2" 
                component="h2" 
                gutterBottom
                sx={{ 
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 2
                }}
              >
                How We Support You
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto' }}>
                Discover the tools and features designed to support your mental wellness journey
              </Typography>
            </Box>
          </Fade>
          
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={6} lg={3} key={index}>
                <Grow in timeout={1600 + index * 200}>
                  <Card 
                    sx={{ 
                      height: '100%',
                      background: 'rgba(255,255,255,0.8)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                        '& .feature-icon': {
                          transform: 'scale(1.1) rotate(5deg)',
                        }
                      },
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '4px',
                        background: feature.gradient,
                      }
                    }}
                  >
                    <CardContent sx={{ p: 4, textAlign: 'center' }}>
                      <Box 
                        className="feature-icon"
                        sx={{ 
                          mb: 3,
                          p: 2,
                          borderRadius: '50%',
                          background: feature.gradient,
                          color: 'white',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.3s ease-in-out'
                        }}
                      >
                        {feature.icon}
                      </Box>
                      <Typography variant="h5" component="h3" gutterBottom fontWeight={600}>
                        {feature.title}
                      </Typography>
                      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grow>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* CTA Section */}
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <Fade in timeout={2000}>
            <Card sx={{ 
              background: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
              color: 'white',
              p: 6,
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
              <Box sx={{
                position: 'absolute',
                bottom: -30,
                left: -30,
                width: 150,
                height: 150,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.05)',
              }} />
              
              <Box sx={{ position: 'relative', zIndex: 2 }}>
                <Favorite sx={{ fontSize: 60, mb: 2, opacity: 0.9 }} />
                <Typography variant="h3" gutterBottom fontWeight={700}>
                  Ready to Start Your Journey?
                </Typography>
                <Typography variant="h6" paragraph sx={{ opacity: 0.9, mb: 4 }}>
                  Join thousands of users who have found support and guidance with MindfulAI
                </Typography>
                <Button 
                  variant="contained" 
                  size="large"
                  onClick={() => navigate('/login')}
                  sx={{ 
                    px: 4, 
                    py: 2, 
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    background: 'rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    '&:hover': {
                      background: 'rgba(255,255,255,0.3)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 30px rgba(0,0,0,0.2)'
                    },
                    transition: 'all 0.3s ease-in-out'
                  }}
                >
                  Get Started Free
                </Button>
              </Box>
            </Card>
          </Fade>
        </Box>

        {/* Footer */}
        <Box 
          component="footer" 
          sx={{ 
            py: 6, 
            mt: 8, 
            background: 'linear-gradient(135deg, #1F2937 0%, #374151 100%)',
            color: 'white',
            borderRadius: '20px 20px 0 0'
          }}
        >
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ 
                  mr: 2, 
                  background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
                  width: 40,
                  height: 40
                }}>
                  <Psychology />
                </Avatar>
                <Typography variant="h5" fontWeight={700}>
                  MindfulAI
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ opacity: 0.8, lineHeight: 1.6 }}>
                Your trusted AI companion for mental health support, available whenever you need it.
              </Typography>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Features
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button color="inherit" size="small" sx={{ justifyContent: 'flex-start', opacity: 0.8 }}>
                  AI Chat Support
                </Button>
                <Button color="inherit" size="small" sx={{ justifyContent: 'flex-start', opacity: 0.8 }}>
                  Mood Tracking
                </Button>
                <Button color="inherit" size="small" sx={{ justifyContent: 'flex-start', opacity: 0.8 }}>
                  Wellness Analytics
                </Button>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Support
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button color="inherit" size="small" sx={{ justifyContent: 'flex-start', opacity: 0.8 }}>
                  About Us
                </Button>
                <Button color="inherit" size="small" sx={{ justifyContent: 'flex-start', opacity: 0.8 }}>
                  Contact
                </Button>
                <Button color="inherit" size="small" sx={{ justifyContent: 'flex-start', opacity: 0.8 }}>
                  Privacy Policy
                </Button>
              </Box>
            </Grid>
          </Grid>
          
          <Box sx={{ 
            mt: 4, 
            pt: 4, 
            borderTop: '1px solid rgba(255,255,255,0.1)',
            textAlign: 'center'
          }}>
            <Typography variant="body2" sx={{ opacity: 0.6 }}>
              © 2024 MindfulAI. All rights reserved. Made with <Favorite sx={{ fontSize: 16, mx: 0.5, color: '#EF4444' }} /> for mental wellness.
            </Typography>
          </Box>
        </Box>
      </Container>
    </>
  );
};

export default LandingPage;