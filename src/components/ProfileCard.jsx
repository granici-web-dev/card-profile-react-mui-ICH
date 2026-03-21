import {
  Container,
  Card,
  Box,
  Typography,
  CardContent,
  Avatar,
  CardActions,
  Tooltip,
  Button,
  Alert,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import LaptopIcon from '@mui/icons-material/Laptop';
import { stringAvatar, OnlineBadge } from '../utils';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';

function ProfileCard({ profileSettings, update }) {
  const {
    name,
    surname,
    avatarSize,
    buttonColor,
    buttonSize,
    isOnline,
    cardVariant,
    showAlert,
    role,
    avatarImage,
  } = profileSettings;

  const fullName = `${name} ${surname}`.trim();

  const hireButtonTextByRole = {
    Developer: 'Submit a proposal',
    Designer: 'Place an order',
    Manager: 'Post a job vacancy',
    Analytic: 'Offer an internship',
  };

  const hireButtonText = hireButtonTextByRole[role] || 'Post a job';

  const avatarEl = avatarImage ? (
    <Avatar src={avatarImage} sx={{ width: avatarSize, transition: 'all 0.3s ease' }} />
  ) : (
    <Avatar {...stringAvatar(fullName || 'Name Surname', avatarSize)} />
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

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      update('avatarImage', reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <Container>
      <Card sx={{ p: 2 }} variant={cardVariant}>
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
          <Button variant="outlined" component="label" startIcon={<PhotoCameraIcon />} size="small">
            Upload Photo
            <input type="file" hidden accept="image/*" onChange={handleFileUpload} />
          </Button>
        </CardContent>

        <Box
          sx={{
            display: 'inline-flex',
            border: '1px solid',
            borderColor: `${buttonColor}.main`,
            borderRadius: '999px',
            padding: '4px 16px',
            alignItems: 'center',
            gap: '8px',
            mt: 1,
            color: `${buttonColor}.main`,
          }}>
          <LaptopIcon fontSize="small" />
          <Typography variant="body2">{role}</Typography>
        </Box>

        <CardActions sx={{ mt: 2 }}>
          <Tooltip title="Click to write a message" arrow>
            <Button variant="contained" color={buttonColor} size={buttonSize}>
              Message
            </Button>
          </Tooltip>

          <Tooltip title="Click to send a proposal" arrow>
            <Button variant="outlined" color={buttonColor} size={buttonSize}>
              {hireButtonText}
            </Button>
          </Tooltip>
        </CardActions>

        {showAlert && (
          <Box sx={{ mt: 4 }}>
            <Alert
              severity="info"
              action={
                <Button color="inherit" size="small" onClick={() => alert('Thanks, for reading')}>
                  OK
                </Button>
              }
              sx={{ animation: 'pulse 2s infinite' }}>
              Don't forget to upload an avatar
            </Alert>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 1 }}>
              <Alert severity="success">
                Great! MUI is working
              </Alert>
              <Alert severity="info">
                Try changing the colour of the buttons
              </Alert>
              <Alert severity="warning">
                Don’t forget the accessories
              </Alert>
              <Alert severity="error">
                No mistakes, everything's fine!
              </Alert>
            </Box>
          </Box>
        )}
      </Card>
    </Container>
  );
}

export default ProfileCard;
