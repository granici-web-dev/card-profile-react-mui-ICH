import { Container, Card, Box, Typography, CardContent, Avatar } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import { stringAvatar, OnlineBadge } from '../utils';

function ProfileCard({ profileSettings }) {
  const {
    name,
    surname,
    avatarSize,
    // buttonColor,
    // buttonSize,
    isOnline,
    // cardVariant,
    // showAlert,
    // role,
    avatarImage,
  } = profileSettings;

  const fullName = `${name} ${surname}`.trim();

  const avatarEl = avatarImage ? (
    <Avatar src={avatarImage} sx={{ width: avatarSize, transition: 'all 0.3s ease' }} />
  ) : (
    <Avatar {...stringAvatar(fullName || 'Name Surname')} />
  );

  const avatarWithBadge = isOnline ? (
    <OnlineBadge
      overlap="circular"
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      variant="dot">
      {avatarEl}
    </OnlineBadge>
  ) : (
    avatarEl
  );

  return (
    <Container>
      <Card>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', mb: 2 }}>
          <PersonIcon sx={{ fontSize: '28px' }} />
          <Typography variant="h5">Profile card</Typography>
        </Box>
        <CardContent sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {avatarWithBadge}
          <Box>
            <Typography variant="h6">{fullName || 'Name Surname'}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: isOnline ? '#44b700' : '#bdbdbd',
                }}
              />
              <Typography variant="body2" color={isOnline ? '#44b700' : 'text.secondary'}>
                {isOnline ? 'Online' : 'Offline'}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}

export default ProfileCard;
