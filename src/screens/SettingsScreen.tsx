import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { colors, spacing, typography } from '../theme';
import { Card } from '../components/common';
import { getDatabase } from '../database/db';
import { useTransactions } from '../hooks/useTransactions';
import { useAuth } from '../contexts/AuthContext';
import { exportTransactionsToCSV, exportSummaryToCSV } from '../utils/csvExport';
import {
  scheduleDailyReminder,
  cancelAllNotifications,
  sendTestNotification,
  areNotificationsEnabled,
} from '../services/notifications';

interface SettingItemProps {
  icon: string;
  title: string;
  description?: string;
  onPress: () => void;
  destructive?: boolean;
}

const SettingItem: React.FC<SettingItemProps> = ({
  icon,
  title,
  description,
  onPress,
  destructive = false,
}) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
    <Card style={styles.settingCard}>
      <View style={styles.settingContent}>
        <Text style={styles.settingIcon}>{icon}</Text>
        <View style={styles.settingInfo}>
          <Text
            style={[
              styles.settingTitle,
              destructive && { color: colors.error },
            ]}
          >
            {title}
          </Text>
          {description && (
            <Text style={styles.settingDescription}>{description}</Text>
          )}
        </View>
        <Text style={styles.chevron}>›</Text>
      </View>
    </Card>
  </TouchableOpacity>
);

export default function SettingsScreen() {
  const { transactions } = useTransactions();
  const { user, signOut } = useAuth();

  const handleClearData = () => {
    Alert.alert(
      'Eliminar Todos los Datos',
      '¿Estás seguro de que deseas eliminar todas las transacciones? Esta acción no se puede deshacer.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              const db = await getDatabase();
              await db.runAsync('DELETE FROM transactions');
              Alert.alert('Éxito', 'Todas las transacciones han sido eliminadas');
            } catch (error) {
              console.error('Error clearing data:', error);
              Alert.alert('Error', 'No se pudo eliminar los datos');
            }
          },
        },
      ]
    );
  };

  const handleExportData = async () => {
    if (transactions.length === 0) {
      Alert.alert(
        'Sin Datos',
        'No hay transacciones para exportar',
        [{ text: 'OK' }]
      );
      return;
    }

    Alert.alert(
      'Exportar Datos',
      '¿Qué deseas exportar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Todas las Transacciones',
          onPress: async () => {
            const result = await exportTransactionsToCSV(transactions);
            if (result.success) {
              Alert.alert('Éxito', 'Datos exportados correctamente');
            } else {
              Alert.alert('Error', result.error || 'No se pudo exportar los datos');
            }
          },
        },
        {
          text: 'Resumen por Categoría',
          onPress: async () => {
            const result = await exportSummaryToCSV(transactions);
            if (result.success) {
              Alert.alert('Éxito', 'Resumen exportado correctamente');
            } else {
              Alert.alert('Error', result.error || 'No se pudo exportar el resumen');
            }
          },
        },
      ]
    );
  };

  const handleAbout = () => {
    Alert.alert(
      'Gestor de Gastos',
      'Versión 1.0.0\n\nAplicación de gestión de gastos e ingresos personales.\n\nDesarrollado con React Native + Expo',
      [{ text: 'OK' }]
    );
  };

  const handleHelp = () => {
    Alert.alert(
      'Ayuda',
      'Para soporte y ayuda:\n\n• Agrega transacciones desde el botón +\n• Visualiza tu balance mensual en Inicio\n• Edita transacciones tocándolas en la lista\n• Cambia de mes con las flechas',
      [{ text: 'OK' }]
    );
  };

  const handlePrivacy = () => {
    Alert.alert(
      'Privacidad',
      'Tus datos se almacenan localmente en tu dispositivo y se sincronizan de forma segura con Firebase. Tu información personal está protegida y no se comparte con terceros.',
      [{ text: 'OK' }]
    );
  };

  const handleRateApp = () => {
    Alert.alert(
      'Calificar App',
      '¡Gracias por tu apoyo! Esta función estará disponible cuando la app esté en las tiendas.',
      [{ text: 'OK' }]
    );
  };

  const handleNotifications = async () => {
    const enabled = await areNotificationsEnabled();

    Alert.alert(
      'Notificaciones',
      enabled
        ? 'Las notificaciones están habilitadas. Recibirás un recordatorio diario a las 20:00.'
        : 'Las notificaciones no están habilitadas.',
      enabled
        ? [
            { text: 'Cancelar', style: 'cancel' },
            {
              text: 'Probar Notificación',
              onPress: async () => {
                await sendTestNotification();
                Alert.alert('Listo', 'Notificación de prueba enviada');
              },
            },
            {
              text: 'Desactivar',
              style: 'destructive',
              onPress: async () => {
                await cancelAllNotifications();
                Alert.alert('Desactivado', 'Las notificaciones han sido desactivadas');
              },
            },
          ]
        : [
            { text: 'Cancelar', style: 'cancel' },
            {
              text: 'Activar',
              onPress: async () => {
                await scheduleDailyReminder();
                Alert.alert(
                  'Activado',
                  'Recibirás un recordatorio diario a las 20:00'
                );
              },
            },
          ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro de que deseas cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cerrar Sesión',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
            } catch (error) {
              Alert.alert('Error', 'No se pudo cerrar sesión');
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Sección de Cuenta */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cuenta</Text>
        <Card style={styles.userCard}>
          <View style={styles.userInfo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.displayName?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>
            <View style={styles.userDetails}>
              <Text style={styles.userName}>{user?.displayName || 'Usuario'}</Text>
              <Text style={styles.userEmail}>{user?.email}</Text>
            </View>
          </View>
        </Card>
        <SettingItem
          icon="🚪"
          title="Cerrar Sesión"
          description="Salir de tu cuenta"
          onPress={handleLogout}
          destructive
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>General</Text>
        <SettingItem
          icon="🔔"
          title="Notificaciones"
          description="Recordatorio diario a las 20:00"
          onPress={handleNotifications}
        />
        <SettingItem
          icon="📊"
          title="Exportar Datos"
          description="Exporta tus transacciones a CSV"
          onPress={handleExportData}
        />
        <SettingItem
          icon="📂"
          title="Categorías"
          description="Ver todas las categorías"
          onPress={() => {}}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Información</Text>
        <SettingItem
          icon="ℹ️"
          title="Acerca de"
          description="Información de la aplicación"
          onPress={handleAbout}
        />
        <SettingItem
          icon="❓"
          title="Ayuda"
          description="Cómo usar la aplicación"
          onPress={handleHelp}
        />
        <SettingItem
          icon="🔒"
          title="Privacidad"
          description="Política de privacidad"
          onPress={handlePrivacy}
        />
        <SettingItem
          icon="⭐"
          title="Calificar App"
          description="Danos tu opinión"
          onPress={handleRateApp}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Datos</Text>
        <SettingItem
          icon="🗑️"
          title="Eliminar Todos los Datos"
          description="Elimina todas las transacciones"
          onPress={handleClearData}
          destructive
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Gestor de Gastos v1.0.0</Text>
        <Text style={styles.footerSubtext}>
          Hecho con ❤️ usando React Native + Expo
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  section: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold as any,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
    letterSpacing: 0.5,
  },
  settingCard: {
    marginBottom: spacing.sm,
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium as any,
    color: colors.text,
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  chevron: {
    fontSize: typography.sizes.xl,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    marginTop: spacing.xl,
  },
  footerText: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  footerSubtext: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
  },
  userCard: {
    marginBottom: spacing.sm,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: typography.weights.bold as any,
    color: colors.background,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold as any,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  userEmail: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
});
