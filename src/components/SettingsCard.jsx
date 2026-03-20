import { Container, Card, CardContent, Box, TextField } from '@mui/material';

function SettingsCard({ profileSettings, setProfileSettings }) {
  const {
    name,
    surname,
    // avatarSize,
    // buttonColor,
    // buttonSize,
    // isOnline,
    // cardVariant,
    // showAlert, 
    // role,
  } = profileSettings;

   const update = (field, value) => {
     setProfileSettings((prev) => ({ ...prev, [field]: value }));
   };

  return (
    <Container>
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              label="Name"
              name="name"
              value={name}
              onChange={(e) => update('name', e.target.value)}
              fullWidth
            />
            <TextField
              label="Surname"
              name="surname"
              value={surname}
              onChange={(e) => update('surname', e.target.value)}
              fullWidth
            />
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}

export default SettingsCard;
