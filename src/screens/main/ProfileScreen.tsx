import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Title, Button, Card, Switch, List, Divider, Avatar, Chip } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppStore } from '../../store';
import { THEME_COLORS } from '../../constants';

const ProfileScreen: React.FC = () => {
  const { user, logout, isOnline, toggleBiometric, biometricEnabled } = useAppStore();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      'Çıkış Yap',
      'Hesabınızdan çıkış yapmak istediğinizden emin misiniz?',
      [
        {
          text: 'İptal',
          style: 'cancel',
        },
        {
          text: 'Çıkış Yap',
          style: 'destructive',
          onPress: () => logout(),
        },
      ]
    );
  };

  const handleBiometricToggle = () => {
    if (biometricEnabled) {
      Alert.alert(
        'Biyometrik Giriş',
        'Biyometrik girişi devre dışı bırakmak istediğinizden emin misiniz?',
        [
          { text: 'İptal', style: 'cancel' },
          { text: 'Devre Dışı Bırak', onPress: () => toggleBiometric() },
        ]
      );
    } else {
      toggleBiometric();
    }
  };

  const getStatusColor = () => {
    return isOnline ? THEME_COLORS.LIGHT.success : THEME_COLORS.LIGHT.error;
  };

  const getStatusText = () => {
    return isOnline ? 'Çevrimiçi' : 'Çevrimdışı';
  };

  const getStatusIcon = () => {
    return isOnline ? '🟢' : '🔴';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <Card style={styles.profileCard} mode="elevated">
          <Card.Content style={styles.profileContent}>
            <View style={styles.avatarContainer}>
                             <Avatar.Text
                 size={80}
                 label={(user?.firstName?.charAt(0) || 'K') + (user?.lastName?.charAt(0) || 'U')}
                 style={styles.avatar}
               />
              <View style={styles.statusIndicator}>
                <Chip
                  mode="outlined"
                  textStyle={{ fontSize: 10 }}
                  style={[
                    styles.statusChip,
                    {
                      borderColor: getStatusColor(),
                      backgroundColor: getStatusColor() + '20',
                    },
                  ]}
                >
                  {getStatusIcon()} {getStatusText()}
                </Chip>
              </View>
            </View>
            
            <View style={styles.profileInfo}>
              <Title style={styles.userName}>
                {user?.firstName} {user?.lastName}
              </Title>
              <Text style={styles.userEmail}>{user?.email}</Text>
              <Text style={styles.userPhone}>{user?.phone || 'Telefon eklenmemiş'}</Text>
            </View>

            <Button
              mode="outlined"
              onPress={() => {/* TODO: Edit profile */}}
              style={styles.editButton}
            >
              Profili Düzenle
            </Button>
          </Card.Content>
        </Card>

        {/* Account Statistics */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text style={styles.statLabel}>Toplam Hareket</Text>
              <Text style={styles.statValue}>1,247</Text>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content>
              <Text style={styles.statLabel}>Aktif Bütçe</Text>
              <Text style={styles.statValue}>8</Text>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content>
              <Text style={styles.statLabel}>Yatırım</Text>
              <Text style={styles.statValue}>5</Text>
            </Card.Content>
          </Card>
        </View>

        {/* Settings Section */}
        <Card style={styles.settingsCard} mode="outlined">
          <Card.Content>
            <Title style={styles.sectionTitle}>Güvenlik</Title>
            
            <List.Item
              title="Biyometrik Giriş"
              description="Face ID veya Touch ID ile giriş yap"
              left={(props) => <List.Icon {...props} icon="fingerprint" />}
              right={() => (
                <Switch
                  value={biometricEnabled}
                  onValueChange={handleBiometricToggle}
                  color={THEME_COLORS.LIGHT.primary}
                />
              )}
            />
            
            <Divider />
            
            <List.Item
              title="Şifre Değiştir"
              description="Hesap şifrenizi güncelleyin"
              left={(props) => <List.Icon {...props} icon="lock" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {/* TODO: Change password */}}
            />
            
            <Divider />
            
            <List.Item
              title="İki Faktörlü Doğrulama"
              description="2FA ile ek güvenlik"
              left={(props) => <List.Icon {...props} icon="shield-check" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {/* TODO: 2FA setup */}}
            />
          </Card.Content>
        </Card>

        {/* Preferences Section */}
        <Card style={styles.settingsCard} mode="outlined">
          <Card.Content>
            <Title style={styles.sectionTitle}>Tercihler</Title>
            
            <List.Item
              title="Bildirimler"
              description="Push bildirimleri al"
              left={(props) => <List.Icon {...props} icon="bell" />}
              right={() => (
                <Switch
                  value={notificationsEnabled}
                  onValueChange={setNotificationsEnabled}
                  color={THEME_COLORS.LIGHT.primary}
                />
              )}
            />
            
            <Divider />
            
            <List.Item
              title="Karanlık Mod"
              description="Karanlık tema kullan"
              left={(props) => <List.Icon {...props} icon="theme-light-dark" />}
              right={() => (
                <Switch
                  value={darkModeEnabled}
                  onValueChange={setDarkModeEnabled}
                  color={THEME_COLORS.LIGHT.primary}
                />
              )}
            />
            
            <Divider />
            
            <List.Item
              title="Otomatik Senkronizasyon"
              description="Verileri otomatik senkronize et"
              left={(props) => <List.Icon {...props} icon="sync" />}
              right={() => (
                <Switch
                  value={autoSyncEnabled}
                  onValueChange={setAutoSyncEnabled}
                  color={THEME_COLORS.LIGHT.primary}
                />
              )}
            />
          </Card.Content>
        </Card>

        {/* Data Management Section */}
        <Card style={styles.settingsCard} mode="outlined">
          <Card.Content>
            <Title style={styles.sectionTitle}>Veri Yönetimi</Title>
            
            <List.Item
              title="Veri Dışa Aktar"
              description="Tüm verilerinizi dışa aktarın"
              left={(props) => <List.Icon {...props} icon="download" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {/* TODO: Export data */}}
            />
            
            <Divider />
            
            <List.Item
              title="Veri Yedekleme"
              description="Buluta yedekleme yapın"
              left={(props) => <List.Icon {...props} icon="cloud-upload" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {/* TODO: Backup data */}}
            />
            
            <Divider />
            
            <List.Item
              title="Önbelleği Temizle"
              description="Uygulama önbelleğini temizleyin"
              left={(props) => <List.Icon {...props} icon="delete" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {/* TODO: Clear cache */}}
            />
          </Card.Content>
        </Card>

        {/* Support Section */}
        <Card style={styles.settingsCard} mode="outlined">
          <Card.Content>
            <Title style={styles.sectionTitle}>Destek</Title>
            
            <List.Item
              title="Yardım Merkezi"
              description="Sık sorulan sorular ve yardım"
              left={(props) => <List.Icon {...props} icon="help-circle" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {/* TODO: Help center */}}
            />
            
            <Divider />
            
            <List.Item
              title="İletişim"
              description="Destek ekibi ile iletişime geçin"
              left={(props) => <List.Icon {...props} icon="message" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {/* TODO: Contact support */}}
            />
            
            <Divider />
            
            <List.Item
              title="Hakkında"
              description="Uygulama bilgileri ve lisans"
              left={(props) => <List.Icon {...props} icon="information" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {/* TODO: About app */}}
            />
          </Card.Content>
        </Card>

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <Button
            mode="contained"
            onPress={handleLogout}
            style={styles.logoutButton}
            buttonColor={THEME_COLORS.LIGHT.error}
            textColor="white"
          >
            Çıkış Yap
          </Button>
        </View>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Versiyon 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME_COLORS.LIGHT.background,
  },
  scrollView: {
    flex: 1,
  },
  profileCard: {
    margin: 20,
    marginTop: 0,
    borderRadius: 16,
    elevation: 4,
  },
  profileContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    backgroundColor: THEME_COLORS.LIGHT.primary,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  statusChip: {
    height: 24,
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 20,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  userEmail: {
    fontSize: 16,
    color: THEME_COLORS.LIGHT.textSecondary,
    marginBottom: 4,
  },
  userPhone: {
    fontSize: 14,
    color: THEME_COLORS.LIGHT.textSecondary,
  },
  editButton: {
    marginTop: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    elevation: 2,
    borderRadius: 8,
  },
  statLabel: {
    fontSize: 12,
    color: THEME_COLORS.LIGHT.textSecondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  settingsCard: {
    margin: 20,
    marginTop: 0,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 16,
  },
  logoutContainer: {
    padding: 20,
    paddingTop: 0,
  },
  logoutButton: {
    borderRadius: 8,
  },
  versionContainer: {
    alignItems: 'center',
    padding: 20,
    paddingTop: 0,
  },
  versionText: {
    fontSize: 12,
    color: THEME_COLORS.LIGHT.textSecondary,
  },
});

export default ProfileScreen;
