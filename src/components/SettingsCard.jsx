import {
  Container,
  Card,
  CardContent,
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Slider,
  RadioGroup,
  FormControlLabel,
  Radio,
  Switch,
} from '@mui/material';

function SettingsCard({ profileSettings, update }) {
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
  } = profileSettings;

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

          <Box sx={{ mt: 4 }}>
            <Typography variant="body2" gutterBottom>
              Size of Avatar: {avatarSize} px
            </Typography>
            <Slider
              value={avatarSize}
              min={24}
              max={120}
              onChange={(e) => update('avatarSize', e.target.value)}
              color={buttonColor}
            />
          </Box>

          <FormControl sx={{ mt: 4 }}>
            <RadioGroup
              row
              value={buttonColor}
              onChange={(e) => update('buttonColor', e.target.value)}>
              <FormControlLabel value="primary" control={<Radio size="small" />} label="Primary" />
              <FormControlLabel
                value="secondary"
                control={<Radio size="small" />}
                label="Secondary"
              />
              <FormControlLabel value="success" control={<Radio size="small" />} label="Success" />
              <FormControlLabel value="error" control={<Radio size="small" />} label="Error" />
            </RadioGroup>
          </FormControl>

          <FormControl sx={{ mt: 4 }}>
            <RadioGroup
              row
              value={buttonSize}
              onChange={(e) => update('buttonSize', e.target.value)}>
              <FormControlLabel value="small" control={<Radio size="small" />} label="Small" />
              <FormControlLabel value="medium" control={<Radio size="small" />} label="Medium" />
              <FormControlLabel value="large" control={<Radio size="small" />} label="Large" />
            </RadioGroup>
          </FormControl>

          <Box sx={{ mt: 2, display: 'flex', gap: 4 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={isOnline}
                  onChange={(e) => update('isOnline', e.target.checked)}
                  color={buttonColor}
                />
              }
              label="Online status"
            />

            <FormControlLabel
              control={
                <Switch
                  checked={showAlert}
                  onChange={(e) => update('showAlert', e.target.checked)}
                  color={buttonColor}
                />
              }
              label="Show Alert"
            />
          </Box>

          <FormControl sx={{ mt: 4 }}>
            <RadioGroup
              row
              value={cardVariant}
              onChange={(e) => update('cardVariant', e.target.value)}>
              <FormControlLabel
                value="elevation"
                control={<Radio size="small" />}
                label="Card with shadow"
              />
              <FormControlLabel
                value="outlined"
                control={<Radio size="small" />}
                label="Card with border"
              />
            </RadioGroup>
          </FormControl>
        </CardContent>
      </Card>
    </Container>
  );
}

export default SettingsCard;
