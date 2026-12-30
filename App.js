import React, { useEffect, useRef, useState } from 'react';
import { Animated, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import Pressable from './src/components/Tap';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme, createNavigationContainerRef } from '@react-navigation/native';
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
import Onboarding from './src/components/Onboarding';
import { colors } from './src/theme';

const Tab = createBottomTabNavigator();
const navRef = createNavigationContainerRef();

const navTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colors.bg, card: colors.surface, border: colors.border, primary: colors.primary },
};

// the selected tab icon gives a little bounce
function TabIcon({ name, color, size, focused }) {
  const s = useRef(new Animated.Value(1)).current;
  useEffect(() => { Animated.spring(s, { toValue: focused ? 1.22 : 1, useNativeDriver: true, speed: 20, bounciness: 14 }).start(); }, [focused, s]);
  return <Animated.View style={{ transform: [{ scale: s }] }}><AppIcon name={name} size={size} color={color} /></Animated.View>;
}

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
        tabBarIcon: ({ color, size, focused }) => <TabIcon name={TAB_ICONS[route.name]} size={size} color={color} focused={focused} />,
      })}
    >
      <Tab.Screen name="Brain" component={AIChatScreen} options={{ title: t('tab_ai') }} />
      <Tab.Screen name="Store" component={StoreScreen} options={{ title: t('tab_store') }} />
      <Tab.Screen name="Lab" component={LabScreen} options={{ title: t('tab_lab') }} />
      <Tab.Screen name="Progress" component={ProgressScreen} options={{ title: t('tab_progress') }} />
    </Tab.Navigator>
  );
}

// Shown only when the previous run ended with a JavaScript error: lets you share the error text instead of a screenshot.
function CrashNotice() {
  const [info, setInfo] = useState(null);
  useEffect(() => {
    AsyncStorage.getItem('vl_last_crash').then((raw) => { if (raw) { try { setInfo(JSON.parse(raw)); } catch (e) { /* ignore */ } } }).catch(() => {});
  }, []);
  if (!info) return null;
  const text = `Vigyaan Lab crash report\n${new Date(info.t).toISOString()}\nfatal: ${info.fatal}\n${info.msg}\n${info.stack}`;
  const close = () => { AsyncStorage.removeItem('vl_last_crash').catch(() => {}); setInfo(null); };
  return (
    <View style={styles.crash}>
      <Text style={styles.crashTitle}>The app closed last time</Text>
      <Text style={styles.crashSub}>Please share this text with your developer.</Text>
      <ScrollView style={styles.crashBox}><Text selectable style={styles.crashText}>{text}</Text></ScrollView>
      <Pressable style={styles.crashBtn} onPress={() => Share.share({ message: text }).catch(() => {})}><Text style={styles.crashBtnText}>Share report</Text></Pressable>
      <Pressable style={[styles.crashBtn, { backgroundColor: colors.surface2 }]} onPress={close}><Text style={[styles.crashBtnText, { color: colors.text }]}>Close</Text></Pressable>
    </View>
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
                <NavigationContainer ref={navRef} theme={navTheme}>
                  <StatusBar style="light" />
                  <Tabs />
                  <Onboarding navRef={navRef} />
                </NavigationContainer>
              </AdProvider>
            </TTSProvider>
          </ProgressProvider>
        </LabProvider>
        <CrashNotice />
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  crash: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: colors.bg, padding: 20, paddingTop: 60, zIndex: 100 },
  crashTitle: { color: colors.text, fontSize: 20, fontWeight: '800' },
  crashSub: { color: colors.muted, marginTop: 4, marginBottom: 10 },
  crashBox: { flex: 1, backgroundColor: colors.surface, borderRadius: 12, padding: 12, marginBottom: 12 },
  crashText: { color: colors.text, fontSize: 11.5 },
  crashBtn: { backgroundColor: colors.primary, borderRadius: 99, paddingVertical: 12, alignItems: 'center', marginBottom: 8 },
  crashBtnText: { color: colors.bg, fontWeight: '800' },
});
