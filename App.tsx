import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import { AuthNavigator } from './src/navigation/AuthNavigator';
import { initDatabase } from './src/database/db';
import { seedCategories } from './src/database/seed';
import { initializeNotifications } from './src/services/notifications';
import { colors } from './src/theme';
import { ErrorBoundary } from './src/components/ErrorBoundary';

// Componente interno que usa el contexto de autenticación
const AppContent = () => {
  const { user, loading } = useAuth();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const prepareApp = async () => {
      try {
        // Inicializar base de datos
        await initDatabase();

        // Seed de categorías iniciales
        await seedCategories();

        // Inicializar notificaciones
        await initializeNotifications();

        setIsReady(true);
      } catch (error) {
        console.error('Error preparing app:', error);
        setIsReady(true); // Continue anyway
      }
    };

    prepareApp();
  }, []);

  // Mostrar pantalla de carga mientras se prepara la app o se verifica la autenticación
  if (loading || !isReady) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  // Si hay usuario autenticado, mostrar la app principal; si no, mostrar login/signup
  return user ? <AppNavigator /> : <AuthNavigator />;
};

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppContent />
        <StatusBar style="light" />
      </AuthProvider>
    </ErrorBoundary>
  );
}
