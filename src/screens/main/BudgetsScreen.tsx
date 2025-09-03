import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import { Text, Title, Button, Card, FAB, ProgressBar, Chip } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppStore } from '../../store';
import { THEME_COLORS } from '../../constants';
import { formatCurrency, formatDate } from '../../utils';
import { Budget } from '../../types';

const BudgetsScreen: React.FC = () => {
  const { user } = useAppStore();
  const [selectedPeriod, setSelectedPeriod] = useState<'monthly' | 'weekly' | 'yearly'>('monthly');

  // Mock data - will be replaced with real data from API
  const mockBudgets: Budget[] = [
    {
      id: '1',
      userId: '1',
      name: 'Yemek Bütçesi',
      amount: 2000.00,
      spent: 1250.00,
      period: 'monthly',
      categories: ['food'],
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      userId: '1',
      name: 'Ulaşım Bütçesi',
      amount: 800.00,
      spent: 450.00,
      period: 'monthly',
      categories: ['transport'],
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      userId: '1',
      name: 'Eğlence Bütçesi',
      amount: 500.00,
      spent: 320.00,
      period: 'monthly',
      categories: ['entertainment'],
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '4',
      userId: '1',
      name: 'Alışveriş Bütçesi',
      amount: 1000.00,
      spent: 750.00,
      period: 'monthly',
      categories: ['shopping'],
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  const filteredBudgets = mockBudgets.filter(budget => budget.period === selectedPeriod);

  const getProgressPercentage = (spent: number, amount: number) => {
    return Math.min((spent / amount) * 100, 100);
  };

  const getProgressColor = (spent: number, amount: number) => {
    const percentage = getProgressPercentage(spent, amount);
    if (percentage >= 90) return THEME_COLORS.LIGHT.error;
    if (percentage >= 75) return THEME_COLORS.LIGHT.warning;
    return THEME_COLORS.LIGHT.success;
  };

  const getPeriodLabel = (period: string) => {
    switch (period) {
      case 'daily': return 'Günlük';
      case 'weekly': return 'Haftalık';
      case 'monthly': return 'Aylık';
      case 'yearly': return 'Yıllık';
      default: return period;
    }
  };

  const getTotalBudget = () => {
    return filteredBudgets.reduce((sum, budget) => sum + budget.amount, 0);
  };

  const getTotalSpent = () => {
    return filteredBudgets.reduce((sum, budget) => sum + budget.spent, 0);
  };

  const getTotalRemaining = () => {
    return getTotalBudget() - getTotalSpent();
  };

  const renderBudgetItem = ({ item }: { item: Budget }) => (
    <Card style={styles.budgetCard} mode="outlined">
      <Card.Content>
        <View style={styles.budgetHeader}>
          <View style={styles.budgetInfo}>
            <Title style={styles.budgetName}>{item.name}</Title>
            <Text style={styles.budgetPeriod}>{getPeriodLabel(item.period)}</Text>
          </View>
          <View style={styles.budgetAmounts}>
            <Text style={styles.spentAmount}>
              {formatCurrency(item.spent)}
            </Text>
            <Text style={styles.totalAmount}>
              / {formatCurrency(item.amount)}
            </Text>
          </View>
        </View>

        <View style={styles.progressContainer}>
          <ProgressBar
            progress={getProgressPercentage(item.spent, item.amount)}
            color={getProgressColor(item.spent, item.amount)}
            style={styles.progressBar}
          />
          <View style={styles.progressLabels}>
            <Text style={styles.progressText}>
              %{getProgressPercentage(item.spent, item.amount).toFixed(0)} kullanıldı
            </Text>
            <Text style={styles.remainingText}>
              {formatCurrency(item.amount - item.spent)} kaldı
            </Text>
          </View>
        </View>

        <View style={styles.budgetFooter}>
          <Chip
            mode="outlined"
            textStyle={{ fontSize: 10 }}
            style={[
              styles.statusChip,
              {
                borderColor: getProgressColor(item.spent, item.amount),
                backgroundColor: getProgressColor(item.spent, item.amount) + '20',
              },
            ]}
          >
            {getProgressPercentage(item.spent, item.amount) >= 90 ? 'Kritik' : 
             getProgressPercentage(item.spent, item.amount) >= 75 ? 'Dikkat' : 'Normal'}
          </Chip>
          
          <View style={styles.budgetActions}>
            <Button
              mode="text"
              compact
              onPress={() => {/* TODO: Edit budget */}}
            >
              Düzenle
            </Button>
            <Button
              mode="text"
              compact
              onPress={() => {/* TODO: View details */}}
            >
              Detaylar
            </Button>
          </View>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Title style={styles.title}>Bütçeler</Title>
        <Text style={styles.subtitle}>
          {getPeriodLabel(selectedPeriod)} Bütçe Yönetimi
        </Text>
      </View>

      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Text style={styles.summaryLabel}>Toplam Bütçe</Text>
            <Text style={[styles.summaryAmount, { color: THEME_COLORS.LIGHT.primary }]}>
              {formatCurrency(getTotalBudget())}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.summaryCard}>
          <Card.Content>
            <Text style={styles.summaryLabel}>Harcanan</Text>
            <Text style={[styles.summaryAmount, { color: THEME_COLORS.LIGHT.error }]}>
              {formatCurrency(getTotalSpent())}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.summaryCard}>
          <Card.Content>
            <Text style={styles.summaryLabel}>Kalan</Text>
            <Text style={[styles.summaryAmount, { color: THEME_COLORS.LIGHT.success }]}>
              {formatCurrency(getTotalRemaining())}
            </Text>
          </Card.Content>
        </Card>
      </View>

      {/* Period Filter */}
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Chip
            selected={selectedPeriod === 'monthly'}
            onPress={() => setSelectedPeriod('monthly')}
            style={styles.filterChip}
            mode="outlined"
          >
            Aylık
          </Chip>
          <Chip
            selected={selectedPeriod === 'weekly'}
            onPress={() => setSelectedPeriod('weekly')}
            style={styles.filterChip}
            mode="outlined"
          >
            Haftalık
          </Chip>
          <Chip
            selected={selectedPeriod === 'yearly'}
            onPress={() => setSelectedPeriod('yearly')}
            style={styles.filterChip}
            mode="outlined"
          >
            Yıllık
          </Chip>
        </ScrollView>
      </View>

      {/* Budgets List */}
      <FlatList
        data={filteredBudgets}
        renderItem={renderBudgetItem}
        keyExtractor={item => item.id}
        style={styles.budgetsList}
        contentContainerStyle={styles.budgetsContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      {/* Floating Action Button */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => {/* TODO: Navigate to add budget */}}
        label="Bütçe Ekle"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME_COLORS.LIGHT.background,
  },
  header: {
    padding: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: THEME_COLORS.LIGHT.textSecondary,
  },
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    marginHorizontal: 4,
    elevation: 2,
    borderRadius: 8,
  },
  summaryLabel: {
    fontSize: 12,
    color: THEME_COLORS.LIGHT.textSecondary,
    marginBottom: 4,
  },
  summaryAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filterChip: {
    marginRight: 8,
  },
  budgetsList: {
    flex: 1,
  },
  budgetsContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  budgetCard: {
    marginBottom: 8,
    borderRadius: 12,
  },
  budgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  budgetInfo: {
    flex: 1,
  },
  budgetName: {
    fontSize: 18,
    marginBottom: 4,
  },
  budgetPeriod: {
    fontSize: 14,
    color: THEME_COLORS.LIGHT.textSecondary,
  },
  budgetAmounts: {
    alignItems: 'flex-end',
  },
  spentAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: THEME_COLORS.LIGHT.error,
  },
  totalAmount: {
    fontSize: 14,
    color: THEME_COLORS.LIGHT.textSecondary,
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 12,
    color: THEME_COLORS.LIGHT.textSecondary,
  },
  remainingText: {
    fontSize: 12,
    color: THEME_COLORS.LIGHT.success,
    fontWeight: '500',
  },
  budgetFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusChip: {
    height: 24,
  },
  budgetActions: {
    flexDirection: 'row',
  },
  separator: {
    height: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: THEME_COLORS.LIGHT.primary,
  },
});

export default BudgetsScreen;
