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
    buttonColor: 'primary',
    buttonSize: 'medium',
    isOnline: false,
    cardVariant: 'elevation',
    showAlert: false,
    role: 'Developer',
    avatarImage: null,
  });

  const update = (field, value) => {
    setProfileSettings((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Container sx={{ display: 'flex'}}>
      <ProfileCard profileSettings={profileSettings} update={update} />
      <SettingsCard profileSettings={profileSettings} setProfileSettings={setProfileSettings} update={update} />
    </Container>
  );
}

export default App;
