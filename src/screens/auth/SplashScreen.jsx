import React from 'react';
import {View, Text, StyleSheet, ActivityIndicator, StatusBar} from 'react-native';
import {HP, WP, FS} from '../../utils/dimentions';

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#007AFF" />
      
      <View style={styles.logoContainer}>
        <Text style={styles.appName}>MyApp</Text>
        <Text style={styles.tagline}>Your Starter Template</Text>
      </View>

      <ActivityIndicator size="large" color="#FFFFFF" style={styles.loader} />
      
      <Text style={styles.footerText}>Loading...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: HP(6),
  },
  appName: {
    fontSize: FS(6),
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: HP(1.2),
  },
  tagline: {
    fontSize: FS(2),
    color: '#FFFFFF',
    opacity: 0.9,
  },
  loader: {
    marginTop: HP(2.5),
  },
  footerText: {
    position: 'absolute',
    bottom: HP(6),
    fontSize: FS(1.8),
    color: '#FFFFFF',
    opacity: 0.8,
  },
});

export default SplashScreen;