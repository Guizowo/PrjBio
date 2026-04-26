import React, { useState, useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Audio } from 'expo-av';

import SplashScreen from './screens/SplashScreen';
import HomeScreen from './screens/HomeScreen';
import VirusContentScreen from './screens/VirusContentScreen';
import DevsScreen from './screens/DevsScreen';

const Stack = createNativeStackNavigator();

function MainTabs({ isMuted, toggleMute }) {  
  const [activeTab, setActiveTab] = useState('home');

  if (activeTab === 'virus') {
    return <VirusContentScreen activeTab={activeTab} onTabChange={setActiveTab} isMuted={isMuted} toggleMute={toggleMute} />;
  }
  if (activeTab === 'team') {
    return <DevsScreen activeTab={activeTab} onTabChange={setActiveTab} isMuted={isMuted} toggleMute={toggleMute} />;
  }
  return <HomeScreen activeTab={activeTab} onTabChange={setActiveTab} isMuted={isMuted} toggleMute={toggleMute} />;
}

export default function App() {
  const soundRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false); 

  const startMusic = async () => {
  if (soundRef.current) return;
  try {
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      playsInSilentModeIOS: true,
      staysActiveInBackground: true,
      shouldDuckAndroid: false,
    });

    const { sound, status } = await Audio.Sound.createAsync(
      require('./assets/sounds/musica.mp3'),
      { volume: 0.5, shouldPlay: true }
    );

    const duracaoTotal = status.durationMillis;

    sound.setOnPlaybackStatusUpdate(async (s) => {
      if (
        s.isLoaded &&
        s.positionMillis > 0 &&
        duracaoTotal &&
        s.positionMillis >= duracaoTotal - 57000 // 57 segundos antes de terminar
      ) {
        await sound.setPositionAsync(0);
        await sound.playAsync();
      }
    });

    soundRef.current = sound;
  } catch (e) {
    console.warn('Erro:', e);
  }
};

  // fazer parar de tocar
  const toggleMute = async () => {
    if (!soundRef.current) return;
    const next = !isMuted;
    await soundRef.current.setIsMutedAsync(next);
    setIsMuted(next);
  };

  useEffect(() => {
  return () => { soundRef.current?.unloadAsync(); };
}, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen name="Splash" options={{ headerShown: false }}>
          {(props) => <SplashScreen {...props} onStart={startMusic} />}
        </Stack.Screen>
        <Stack.Screen name="Home" options={{ headerShown: false }}>
          {/* passa isMuted e toggleMute para MainTabs */}
          {() => <MainTabs isMuted={isMuted} toggleMute={toggleMute} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}