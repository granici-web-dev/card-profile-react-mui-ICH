import { Container, Card, CardContent, Box, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import LaptopIcon from '@mui/icons-material/Laptop';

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
    role,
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
          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>Role</Box>
            </InputLabel>
            <Select
              labelId="role-label"
              value={role}
              label="💼 Role"
              onChange={(e) => update('role', e.target.value)}>
              <MenuItem value="Developer">Developer</MenuItem>
              <MenuItem value="Designer">Designer</MenuItem>
              <MenuItem value="Manager">Manager</MenuItem>
              <MenuItem value="Analytic">Analytic</MenuItem>
            </Select>
          </FormControl>
        </CardContent>
      </Card>
    </Container>
  );
}

export default SettingsCard;
