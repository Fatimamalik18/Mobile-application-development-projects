// App.js
// import * as React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import MainNavigation from './navigation/mainnavigation';

// export default function App() {
//   return (
//     <NavigationContainer>
//       <MainNavigation />
//     </NavigationContainer>
//   );
// }



import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainNavigation from './navigation/mainnavigation';
import { useFonts } from 'expo-font'; // 👈 font loader import
import { View, ActivityIndicator } from 'react-native'; // for loading indicator

export default function App() {
  const [fontsLoaded] = useFonts({
    'Poppins-Light': require('./assets/fonts/Poppins-Light.ttf'),
  });

  // Jab tak font load nahi hota, ek loader show karein
  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  // Font load hone ke baad navigation show hoga
  return (
    <NavigationContainer>
      <MainNavigation />
    </NavigationContainer>
  );
}
