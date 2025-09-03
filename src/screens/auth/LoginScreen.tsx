import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text, TextInput, Button, Card, Title, Paragraph } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppStore } from '../../store';
import { THEME_COLORS } from '../../constants';
import { isValidEmail, isValidPassword } from '../../utils';

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const { setAuthenticated, setUser } = useAppStore();

  const validateForm = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = 'E-posta adresi gerekli';
    } else if (!isValidEmail(email)) {
      newErrors.email = 'Geçerli bir e-posta adresi girin';
    }

    if (!password) {
      newErrors.password = 'Şifre gerekli';
    } else if (!isValidPassword(password)) {
      newErrors.password = 'Şifre en az 8 karakter olmalı ve büyük/küçük harf + rakam içermeli';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      // TODO: Implement actual login logic with API
      // For now, simulate successful login
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data
      const mockUser = {
        id: '1',
        email: email,
        firstName: 'Test',
        lastName: 'Kullanıcı',
        name: 'Test Kullanıcı',
        phone: '+90 555 123 45 67',
        avatarUrl: undefined,
        preferences: {
          language: 'tr' as const,
          currency: 'TRY' as const,
          theme: 'light' as const,
          notifications: {
            budgetAlerts: true,
            investmentAlerts: true,
            systemNotifications: true,
            quietHours: {
              enabled: false,
              start: '22:00',
              end: '08:00',
            },
          },
          biometricEnabled: false,
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setUser(mockUser);
      setAuthenticated(true);
    } catch (error) {
      console.error('Login error:', error);
      // TODO: Show error message to user
    } finally {
      setLoading(false);
    }
  };

  const handleBiometricLogin = async () => {
    // TODO: Implement biometric authentication
    console.log('Biometric login pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Title style={styles.title}>Finansal Yönetim</Title>
            <Paragraph style={styles.subtitle}>
              Finansal hedeflerinize ulaşmanın en kolay yolu
            </Paragraph>
          </View>

          <Card style={styles.loginCard}>
            <Card.Content>
              <Title style={styles.cardTitle}>Giriş Yap</Title>
              
              {/* Demo Kullanıcı Bilgileri */}
              <Card style={styles.demoCard} mode="outlined">
                <Card.Content>
                  <Text style={styles.demoTitle}>📱 Demo Kullanıcı</Text>
                  <Text style={styles.demoText}>E-posta: demo@example.com</Text>
                  <Text style={styles.demoText}>Şifre: Demo123!</Text>
                  <Button
                    mode="text"
                    compact
                    onPress={() => {
                      setEmail('demo@example.com');
                      setPassword('Demo123!');
                    }}
                    style={styles.fillDemoButton}
                  >
                    Otomatik Doldur
                  </Button>
                </Card.Content>
              </Card>
              
              <TextInput
                label="E-posta"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.input}
                error={!!errors.email}
                disabled={loading}
              />
              {errors.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}

              <TextInput
                label="Şifre"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                right={
                  <TextInput.Icon
                    icon={showPassword ? 'eye-off' : 'eye'}
                    onPress={() => setShowPassword(!showPassword)}
                  />
                }
                style={styles.input}
                error={!!errors.password}
                disabled={loading}
              />
              {errors.password && (
                <Text style={styles.errorText}>{errors.password}</Text>
              )}

              <Button
                mode="contained"
                onPress={handleLogin}
                style={styles.loginButton}
                loading={loading}
                disabled={loading}
              >
                Giriş Yap
              </Button>

              <Button
                mode="outlined"
                onPress={handleBiometricLogin}
                style={styles.biometricButton}
                disabled={loading}
                icon="fingerprint"
              >
                Parmak İzi ile Giriş
              </Button>

              <View style={styles.footer}>
                <Button
                  mode="text"
                  onPress={() => {/* TODO: Navigate to forgot password */}}
                  disabled={loading}
                >
                  Şifremi Unuttum
                </Button>
                
                <Button
                  mode="text"
                  onPress={() => {/* TODO: Navigate to register */}}
                  disabled={loading}
                >
                  Hesap Oluştur
                </Button>
              </View>
            </Card.Content>
          </Card>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME_COLORS.LIGHT.background,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: THEME_COLORS.LIGHT.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: THEME_COLORS.LIGHT.textSecondary,
    textAlign: 'center',
  },
  loginCard: {
    elevation: 4,
    borderRadius: 12,
  },
  cardTitle: {
    fontSize: 20,
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'transparent',
  },
  errorText: {
    color: THEME_COLORS.LIGHT.error,
    fontSize: 12,
    marginBottom: 8,
    marginLeft: 12,
  },
  loginButton: {
    marginTop: 8,
    marginBottom: 16,
    paddingVertical: 8,
  },
  biometricButton: {
    marginBottom: 24,
    paddingVertical: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  demoCard: {
    marginBottom: 20,
    backgroundColor: THEME_COLORS.LIGHT.info + '10',
  },
  demoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    color: THEME_COLORS.LIGHT.primary,
  },
  demoText: {
    fontSize: 12,
    color: THEME_COLORS.LIGHT.textSecondary,
    marginBottom: 4,
  },
  fillDemoButton: {
    marginTop: 4,
  },
});

export default LoginScreen;
