import './App.css';
import SettingsCard from './components/SettingsCard';
import ProfileCard from './components/ProfileCard';

import { Container } from '@mui/material';
import {useState} from 'react';

function App() {
  const [profileSettings, setProfileSettings] = useState({
    name: '',
    surname: '',
    avatarSize: null,
    buttonColor: '',
    buttonSize: '',
    isOnline: false,
    cardVariant: '',
    showAlert: false,
    role: '',
    avatarImage: null,
  });

  return (
    <Container sx={{display: 'flex'}}>
      <ProfileCard profileSettings={profileSettings} />
      <SettingsCard profileSettings={profileSettings} setProfileSettings={setProfileSettings} />
    </Container>
  );
}

export default App;
