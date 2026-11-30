import React from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { BottomTabBar, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LabProvider } from './src/context/LabContext';
import { ProgressProvider, useProgress } from './src/context/ProgressContext';
import { TTSProvider } from './src/components/TTSProvider';
import { AdProvider } from './src/ads/AdProvider';
import BannerAd from './src/components/BannerAd';
import ErrorBoundary from './src/components/ErrorBoundary';
import AppIcon from './src/components/AppIcon';
import AIChatScreen from './src/screens/AIChatScreen';
import StoreScreen from './src/screens/StoreScreen';
import LabScreen from './src/screens/LabScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import { colors } from './src/theme';

const Tab = createBottomTabNavigator();

const navTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colors.bg, card: colors.surface, border: colors.border, primary: colors.primary },
};

const TAB_ICONS = { Brain: 'robot-happy-outline', Store: 'storefront-outline', Lab: 'flask-outline', Progress: 'trophy-outline' };

// Banner ad sits right above the tab bar, so it shows on every main screen.
function TabBarWithBanner(props) {
  return (
    <View>
      <BannerAd />
      <BottomTabBar {...props} />
    </View>
  );
}

// Bottom tabs (titles follow the language chosen in Progress > Settings)
function Tabs() {
  const { t } = useProgress();
  return (
    <Tab.Navigator
      tabBar={(props) => <TabBarWithBanner {...props} />}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarLabelStyle: { fontWeight: '700', fontSize: 11 },
        tabBarIcon: ({ color, size }) => <AppIcon name={TAB_ICONS[route.name]} size={size} color={color} />,
      })}
    >
      <Tab.Screen name="Brain" component={AIChatScreen} options={{ title: t('tab_ai') }} />
      <Tab.Screen name="Store" component={StoreScreen} options={{ title: t('tab_store') }} />
      <Tab.Screen name="Lab" component={LabScreen} options={{ title: t('tab_lab') }} />
      <Tab.Screen name="Progress" component={ProgressScreen} options={{ title: t('tab_progress') }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <LabProvider>
          <ProgressProvider>
            <TTSProvider>
              <AdProvider>
                <NavigationContainer theme={navTheme}>
                  <StatusBar style="light" />
                  <Tabs />
                </NavigationContainer>
              </AdProvider>
            </TTSProvider>
          </ProgressProvider>
        </LabProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({});
