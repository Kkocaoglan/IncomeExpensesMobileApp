import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import { Text, Title, Button, Card, FAB, Chip, Divider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppStore } from '../../store';
import { THEME_COLORS, MOVEMENT_CATEGORIES } from '../../constants';
import { formatCurrency, formatDate } from '../../utils';
import { Movement } from '../../types';

const MovementsScreen: React.FC = () => {
  const { user } = useAppStore();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'income' | 'expense'>('all');

  // Mock data - will be replaced with real data from API
  const mockMovements: Movement[] = [
    {
      id: '1',
      userId: '1',
      amount: -125.50,
      description: 'Market alışverişi',
      category: 'food',
      date: new Date().toISOString(),
      type: 'expense',
      syncStatus: 'synced',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      userId: '1',
      amount: 8500.00,
      description: 'Maaş',
      category: 'salary',
      date: new Date().toISOString(),
      type: 'income',
      syncStatus: 'synced',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      userId: '1',
      amount: -180.00,
      description: 'Benzin',
      category: 'transport',
      date: new Date().toISOString(),
      type: 'expense',
      syncStatus: 'synced',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '4',
      userId: '1',
      amount: -320.00,
      description: 'Sinema',
      category: 'entertainment',
      date: new Date().toISOString(),
      type: 'expense',
      syncStatus: 'synced',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  const filteredMovements = mockMovements.filter(movement => {
    if (selectedFilter === 'all') return true;
    return movement.type === selectedFilter;
  });

  const getCategoryName = (categoryId: string) => {
    const allCategories = [...MOVEMENT_CATEGORIES.INCOME, ...MOVEMENT_CATEGORIES.EXPENSE];
    const category = allCategories.find(cat => cat.id === categoryId);
    return category?.name || categoryId;
  };

  const getCategoryIcon = (categoryId: string) => {
    const allCategories = [...MOVEMENT_CATEGORIES.INCOME, ...MOVEMENT_CATEGORIES.EXPENSE];
    const category = allCategories.find(cat => cat.id === categoryId);
    return category?.icon || '📱';
  };

  const getCategoryColor = (categoryId: string) => {
    const allCategories = [...MOVEMENT_CATEGORIES.INCOME, ...MOVEMENT_CATEGORIES.EXPENSE];
    const category = allCategories.find(cat => cat.id === categoryId);
    return category?.color || THEME_COLORS.LIGHT.textSecondary;
  };

  const renderMovementItem = ({ item }: { item: Movement }) => (
    <Card style={styles.movementCard} mode="outlined">
      <Card.Content>
        <View style={styles.movementHeader}>
          <View style={styles.movementInfo}>
            <Text style={styles.movementDescription}>{item.description}</Text>
            <View style={styles.movementMeta}>
              <Text style={styles.movementCategory}>
                {getCategoryIcon(item.category)} {getCategoryName(item.category)}
              </Text>
              <Text style={styles.movementDate}>
                {formatDate(item.date, 'display')}
              </Text>
            </View>
          </View>
          <View style={styles.movementAmount}>
            <Text
              style={[
                styles.amountText,
                { color: item.amount >= 0 ? THEME_COLORS.LIGHT.success : THEME_COLORS.LIGHT.error },
              ]}
            >
              {item.amount >= 0 ? '+' : ''}{formatCurrency(item.amount)}
            </Text>
            <Chip
              mode="outlined"
              textStyle={{ fontSize: 10 }}
              style={[
                styles.typeChip,
                {
                  borderColor: item.type === 'income' ? THEME_COLORS.LIGHT.success : THEME_COLORS.LIGHT.error,
                },
              ]}
            >
              {item.type === 'income' ? 'Gelir' : 'Gider'}
            </Chip>
          </View>
        </View>
      </Card.Content>
    </Card>
  );

  const getTotalAmount = (type: 'income' | 'expense') => {
    return mockMovements
      .filter(movement => movement.type === type)
      .reduce((sum, movement) => sum + Math.abs(movement.amount), 0);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Title style={styles.title}>Hareketler</Title>
        <Text style={styles.subtitle}>
          Toplam: {formatCurrency(getTotalAmount('income') - getTotalAmount('expense'))}
        </Text>
      </View>

      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Text style={styles.summaryLabel}>Gelir</Text>
            <Text style={[styles.summaryAmount, { color: THEME_COLORS.LIGHT.success }]}>
              {formatCurrency(getTotalAmount('income'))}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.summaryCard}>
          <Card.Content>
            <Text style={styles.summaryLabel}>Gider</Text>
            <Text style={[styles.summaryAmount, { color: THEME_COLORS.LIGHT.error }]}>
              {formatCurrency(getTotalAmount('expense'))}
            </Text>
          </Card.Content>
        </Card>
      </View>

      {/* Filter Chips */}
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Chip
            selected={selectedFilter === 'all'}
            onPress={() => setSelectedFilter('all')}
            style={styles.filterChip}
            mode="outlined"
          >
            Tümü ({mockMovements.length})
          </Chip>
          <Chip
            selected={selectedFilter === 'income'}
            onPress={() => setSelectedFilter('income')}
            style={styles.filterChip}
            mode="outlined"
          >
            Gelir ({mockMovements.filter(m => m.type === 'income').length})
          </Chip>
          <Chip
            selected={selectedFilter === 'expense'}
            onPress={() => setSelectedFilter('expense')}
            style={styles.filterChip}
            mode="outlined"
          >
            Gider ({mockMovements.filter(m => m.type === 'expense').length})
          </Chip>
        </ScrollView>
      </View>

      {/* Movements List */}
      <FlatList
        data={filteredMovements}
        renderItem={renderMovementItem}
        keyExtractor={item => item.id}
        style={styles.movementsList}
        contentContainerStyle={styles.movementsContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      {/* Floating Action Button */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => {/* TODO: Navigate to add movement */}}
        label="Hareket Ekle"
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
    fontSize: 14,
    color: THEME_COLORS.LIGHT.textSecondary,
    marginBottom: 4,
  },
  summaryAmount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filterChip: {
    marginRight: 8,
  },
  movementsList: {
    flex: 1,
  },
  movementsContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  movementCard: {
    marginBottom: 8,
    borderRadius: 12,
  },
  movementHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  movementInfo: {
    flex: 1,
    marginRight: 16,
  },
  movementDescription: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  movementMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  movementCategory: {
    fontSize: 14,
    color: THEME_COLORS.LIGHT.textSecondary,
  },
  movementDate: {
    fontSize: 12,
    color: THEME_COLORS.LIGHT.textSecondary,
  },
  movementAmount: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  typeChip: {
    height: 24,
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

export default MovementsScreen;
