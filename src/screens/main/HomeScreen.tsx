import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Title, Paragraph, Button, FAB } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppStore } from '../../store';
import { THEME_COLORS } from '../../constants';
import { formatCurrency, formatDate } from '../../utils';

const HomeScreen: React.FC = () => {
  const { user } = useAppStore();

  // Mock data - will be replaced with real data from API
  const mockData = {
    totalBalance: 15420.50,
    monthlyIncome: 8500.00,
    monthlyExpenses: 6230.75,
    monthlySavings: 2269.25,
    recentMovements: [
      { id: '1', description: 'Market alışverişi', amount: -125.50, type: 'expense', date: new Date() },
      { id: '2', description: 'Maaş', amount: 8500.00, type: 'income', date: new Date() },
      { id: '3', description: 'Benzin', amount: -180.00, type: 'expense', date: new Date() },
    ],
    budgetStatus: [
      { name: 'Yemek', spent: 1250.00, limit: 2000.00, color: '#4CAF50' },
      { name: 'Ulaşım', spent: 450.00, limit: 800.00, color: '#2196F3' },
      { name: 'Eğlence', spent: 320.00, limit: 500.00, color: '#FF9800' },
    ],
  };

  const getBalanceColor = (amount: number) => {
    return amount >= 0 ? THEME_COLORS.LIGHT.success : THEME_COLORS.LIGHT.error;
  };

  const getBudgetProgress = (spent: number, limit: number) => {
    return Math.min((spent / limit) * 100, 100);
  };

  const getBudgetColor = (spent: number, limit: number) => {
    const progress = getBudgetProgress(spent, limit);
    if (progress >= 90) return THEME_COLORS.LIGHT.error;
    if (progress >= 75) return THEME_COLORS.LIGHT.warning;
    return THEME_COLORS.LIGHT.success;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Title style={styles.welcomeText}>
            Merhaba, {user?.name || 'Kullanıcı'}! 👋
          </Title>
          <Text style={styles.dateText}>
            {formatDate(new Date(), 'display')}
          </Text>
        </View>

        {/* Balance Card */}
        <Card style={styles.balanceCard}>
          <Card.Content>
            <Title style={styles.balanceTitle}>Toplam Bakiye</Title>
            <Text style={[styles.balanceAmount, { color: getBalanceColor(mockData.totalBalance) }]}>
              {formatCurrency(mockData.totalBalance)}
            </Text>
          </Card.Content>
        </Card>

        {/* Monthly Summary */}
        <View style={styles.summaryContainer}>
          <Card style={styles.summaryCard}>
            <Card.Content>
              <Title style={styles.summaryTitle}>Gelir</Title>
              <Text style={[styles.summaryAmount, { color: THEME_COLORS.LIGHT.success }]}>
                {formatCurrency(mockData.monthlyIncome)}
              </Text>
            </Card.Content>
          </Card>

          <Card style={styles.summaryCard}>
            <Card.Content>
              <Title style={styles.summaryTitle}>Gider</Title>
              <Text style={[styles.summaryAmount, { color: THEME_COLORS.LIGHT.error }]}>
                {formatCurrency(mockData.monthlyExpenses)}
              </Text>
            </Card.Content>
          </Card>

          <Card style={styles.summaryCard}>
            <Card.Content>
              <Title style={styles.summaryTitle}>Tasarruf</Title>
              <Text style={[styles.summaryAmount, { color: THEME_COLORS.LIGHT.info }]}>
                {formatCurrency(mockData.monthlySavings)}
              </Text>
            </Card.Content>
          </Card>
        </View>

        {/* Budget Status */}
        <Card style={styles.budgetCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Bütçe Durumu</Title>
            {mockData.budgetStatus.map((budget, index) => (
              <View key={index} style={styles.budgetItem}>
                <View style={styles.budgetHeader}>
                  <Text style={styles.budgetName}>{budget.name}</Text>
                  <Text style={styles.budgetAmount}>
                    {formatCurrency(budget.spent)} / {formatCurrency(budget.limit)}
                  </Text>
                </View>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${getBudgetProgress(budget.spent, budget.limit)}%`,
                        backgroundColor: getBudgetColor(budget.spent, budget.limit),
                      },
                    ]}
                  />
                </View>
              </View>
            ))}
          </Card.Content>
        </Card>

        {/* Recent Movements */}
        <Card style={styles.movementsCard}>
          <Card.Content>
            <View style={styles.movementsHeader}>
              <Title style={styles.sectionTitle}>Son Hareketler</Title>
              <Button mode="text" onPress={() => {/* TODO: Navigate to movements */}}>
                Tümünü Gör
              </Button>
            </View>
            {mockData.recentMovements.map((movement) => (
              <View key={movement.id} style={styles.movementItem}>
                <View style={styles.movementInfo}>
                  <Text style={styles.movementDescription}>{movement.description}</Text>
                  <Text style={styles.movementDate}>
                    {formatDate(movement.date, 'display')}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.movementAmount,
                    { color: getBalanceColor(movement.amount) },
                  ]}
                >
                  {movement.type === 'income' ? '+' : ''}{formatCurrency(movement.amount)}
                </Text>
              </View>
            ))}
          </Card.Content>
        </Card>

        {/* Quick Actions */}
        <Card style={styles.actionsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Hızlı İşlemler</Title>
            <View style={styles.actionButtons}>
              <Button
                mode="contained"
                icon="plus"
                style={styles.actionButton}
                onPress={() => {/* TODO: Navigate to add movement */}}
              >
                Hareket Ekle
              </Button>
              <Button
                mode="outlined"
                icon="camera"
                style={styles.actionButton}
                onPress={() => {/* TODO: Navigate to camera/OCR */}}
              >
                Fiş Çek
              </Button>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>

      {/* Floating Action Button */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => {/* TODO: Quick add movement */}}
      />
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
  header: {
    padding: 20,
    paddingBottom: 16,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: THEME_COLORS.LIGHT.text,
    marginBottom: 4,
  },
  dateText: {
    fontSize: 16,
    color: THEME_COLORS.LIGHT.textSecondary,
  },
  balanceCard: {
    margin: 20,
    marginTop: 0,
    elevation: 4,
    borderRadius: 12,
  },
  balanceTitle: {
    fontSize: 16,
    color: THEME_COLORS.LIGHT.textSecondary,
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  summaryCard: {
    flex: 1,
    marginHorizontal: 4,
    elevation: 2,
    borderRadius: 8,
  },
  summaryTitle: {
    fontSize: 14,
    color: THEME_COLORS.LIGHT.textSecondary,
    marginBottom: 4,
  },
  summaryAmount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  budgetCard: {
    margin: 20,
    marginBottom: 16,
    elevation: 2,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 16,
  },
  budgetItem: {
    marginBottom: 16,
  },
  budgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  budgetName: {
    fontSize: 16,
    fontWeight: '500',
  },
  budgetAmount: {
    fontSize: 14,
    color: THEME_COLORS.LIGHT.textSecondary,
  },
  progressBar: {
    height: 8,
    backgroundColor: THEME_COLORS.LIGHT.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  movementsCard: {
    margin: 20,
    marginBottom: 16,
    elevation: 2,
    borderRadius: 12,
  },
  movementsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  movementItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME_COLORS.LIGHT.border,
  },
  movementInfo: {
    flex: 1,
  },
  movementDescription: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  movementDate: {
    fontSize: 14,
    color: THEME_COLORS.LIGHT.textSecondary,
  },
  movementAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  actionsCard: {
    margin: 20,
    marginBottom: 20,
    elevation: 2,
    borderRadius: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: THEME_COLORS.LIGHT.primary,
  },
});

export default HomeScreen;
