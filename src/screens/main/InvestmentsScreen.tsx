import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import { Text, Title, Button, Card, FAB, Chip, Divider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppStore } from '../../store';
import { THEME_COLORS } from '../../constants';
import { formatCurrency, formatPercentage, calculateProfitLoss } from '../../utils';
import { Investment } from '../../types';

const InvestmentsScreen: React.FC = () => {
  const { user } = useAppStore();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'stocks' | 'crypto' | 'forex'>('all');

  // Mock data - will be replaced with real data from API
  const mockInvestments: Investment[] = [
    {
      id: '1',
      userId: '1',
      symbol: 'AAPL',
      name: 'Apple Inc.',
      type: 'stock',
      quantity: 10,
      purchasePrice: 150.00,
      currentPrice: 175.50,
      purchaseDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      syncStatus: 'synced',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      userId: '1',
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      type: 'stock',
      quantity: 5,
      purchasePrice: 200.00,
      currentPrice: 180.00,
      purchaseDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
      syncStatus: 'synced',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      userId: '1',
      symbol: 'BTC',
      name: 'Bitcoin',
      type: 'crypto',
      quantity: 0.5,
      purchasePrice: 45000.00,
      currentPrice: 52000.00,
      purchaseDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
      syncStatus: 'synced',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '4',
      userId: '1',
      symbol: 'ETH',
      name: 'Ethereum',
      type: 'crypto',
      quantity: 2,
      purchasePrice: 3000.00,
      currentPrice: 2800.00,
      purchaseDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
      syncStatus: 'synced',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '5',
      userId: '1',
      symbol: 'EUR/USD',
      name: 'Euro/Dollar',
      type: 'forex',
      quantity: 10000,
      purchasePrice: 1.08,
      currentPrice: 1.12,
      purchaseDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      syncStatus: 'synced',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  const filteredInvestments = mockInvestments.filter(investment => {
    if (selectedFilter === 'all') return true;
    return investment.type === selectedFilter;
  });

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'stock': return 'Hisse Senedi';
      case 'crypto': return 'Kripto Para';
      case 'forex': return 'Döviz';
      default: return type;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'stock': return '📈';
      case 'crypto': return '₿';
      case 'forex': return '💱';
      default: return '📊';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'stock': return THEME_COLORS.LIGHT.primary;
      case 'crypto': return THEME_COLORS.LIGHT.warning;
      case 'forex': return THEME_COLORS.LIGHT.info;
      default: return THEME_COLORS.LIGHT.textSecondary;
    }
  };

  const calculateTotalValue = (investment: Investment) => {
    return investment.quantity * investment.currentPrice;
  };

  const calculateTotalCost = (investment: Investment) => {
    return investment.quantity * investment.purchasePrice;
  };

  const calculateTotalProfitLoss = (investment: Investment) => {
    return calculateTotalValue(investment) - calculateTotalCost(investment);
  };

  const getPortfolioTotalValue = () => {
    return filteredInvestments.reduce((sum, investment) => sum + calculateTotalValue(investment), 0);
  };

  const getPortfolioTotalCost = () => {
    return filteredInvestments.reduce((sum, investment) => sum + calculateTotalCost(investment), 0);
  };

  const getPortfolioTotalProfitLoss = () => {
    return getPortfolioTotalValue() - getPortfolioTotalCost();
  };

  const getPortfolioProfitLossPercentage = () => {
    if (getPortfolioTotalCost() === 0) return 0;
    return (getPortfolioTotalProfitLoss() / getPortfolioTotalCost()) * 100;
  };

  const renderInvestmentItem = ({ item }: { item: Investment }) => {
    const totalValue = calculateTotalValue(item);
    const totalCost = calculateTotalCost(item);
    const profitLoss = calculateTotalProfitLoss(item);
    const profitLossPercentage = (profitLoss / totalCost) * 100;

    return (
      <Card style={styles.investmentCard} mode="outlined">
        <Card.Content>
          <View style={styles.investmentHeader}>
            <View style={styles.investmentInfo}>
              <View style={styles.symbolContainer}>
                <Text style={styles.symbol}>{item.symbol}</Text>
                <Chip
                  mode="outlined"
                  textStyle={{ fontSize: 10 }}
                  style={[
                    styles.typeChip,
                    {
                      borderColor: getTypeColor(item.type),
                      backgroundColor: getTypeColor(item.type) + '20',
                    },
                  ]}
                >
                  {getTypeIcon(item.type)} {getTypeLabel(item.type)}
                </Chip>
              </View>
              <Text style={styles.investmentName}>{item.name}</Text>
              <Text style={styles.quantity}>
                Miktar: {item.quantity} {item.type === 'forex' ? 'birim' : item.symbol}
              </Text>
            </View>
            <View style={styles.investmentValues}>
              <Text style={styles.currentValue}>
                {formatCurrency(totalValue)}
              </Text>
              <Text style={[
                styles.profitLoss,
                { color: profitLoss >= 0 ? THEME_COLORS.LIGHT.success : THEME_COLORS.LIGHT.error }
              ]}>
                {profitLoss >= 0 ? '+' : ''}{formatCurrency(profitLoss)}
              </Text>
              <Text style={[
                styles.profitLossPercentage,
                { color: profitLoss >= 0 ? THEME_COLORS.LIGHT.success : THEME_COLORS.LIGHT.error }
              ]}>
                {profitLoss >= 0 ? '+' : ''}{formatPercentage(profitLossPercentage)}
              </Text>
            </View>
          </View>

          <Divider style={styles.divider} />

          <View style={styles.investmentDetails}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Alış Fiyatı:</Text>
              <Text style={styles.detailValue}>
                {formatCurrency(item.purchasePrice)}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Güncel Fiyat:</Text>
              <Text style={styles.detailValue}>
                {formatCurrency(item.currentPrice)}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Toplam Maliyet:</Text>
              <Text style={styles.detailValue}>
                {formatCurrency(totalCost)}
              </Text>
            </View>
          </View>

          <View style={styles.investmentActions}>
            <Button
              mode="outlined"
              compact
              onPress={() => {/* TODO: Edit investment */}}
            >
              Düzenle
            </Button>
            <Button
              mode="outlined"
              compact
              onPress={() => {/* TODO: View details */}}
            >
              Detaylar
            </Button>
            <Button
              mode="outlined"
              compact
              onPress={() => {/* TODO: Sell investment */}}
            >
              Sat
            </Button>
          </View>
        </Card.Content>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Title style={styles.title}>Yatırımlar</Title>
        <Text style={styles.subtitle}>
          Portföy Değeri: {formatCurrency(getPortfolioTotalValue())}
        </Text>
      </View>

      {/* Portfolio Summary */}
      <View style={styles.summaryContainer}>
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Text style={styles.summaryLabel}>Toplam Maliyet</Text>
            <Text style={[styles.summaryAmount, { color: THEME_COLORS.LIGHT.textSecondary }]}>
              {formatCurrency(getPortfolioTotalCost())}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.summaryCard}>
          <Card.Content>
            <Text style={styles.summaryLabel}>Kar/Zarar</Text>
            <Text style={[
              styles.summaryAmount,
              { color: getPortfolioTotalProfitLoss() >= 0 ? THEME_COLORS.LIGHT.success : THEME_COLORS.LIGHT.error }
            ]}>
              {getPortfolioTotalProfitLoss() >= 0 ? '+' : ''}{formatCurrency(getPortfolioTotalProfitLoss())}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.summaryCard}>
          <Card.Content>
            <Text style={styles.summaryLabel}>Getiri %</Text>
            <Text style={[
              styles.summaryAmount,
              { color: getPortfolioProfitLossPercentage() >= 0 ? THEME_COLORS.LIGHT.success : THEME_COLORS.LIGHT.error }
            ]}>
              {getPortfolioProfitLossPercentage() >= 0 ? '+' : ''}{formatPercentage(getPortfolioProfitLossPercentage())}
            </Text>
          </Card.Content>
        </Card>
      </View>

      {/* Type Filter */}
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Chip
            selected={selectedFilter === 'all'}
            onPress={() => setSelectedFilter('all')}
            style={styles.filterChip}
            mode="outlined"
          >
            Tümü ({mockInvestments.length})
          </Chip>
          <Chip
            selected={selectedFilter === 'stock'}
            onPress={() => setSelectedFilter('stock')}
            style={styles.filterChip}
            mode="outlined"
          >
            Hisse ({mockInvestments.filter(i => i.type === 'stock').length})
          </Chip>
          <Chip
            selected={selectedFilter === 'crypto'}
            onPress={() => setSelectedFilter('crypto')}
            style={styles.filterChip}
            mode="outlined"
          >
            Kripto ({mockInvestments.filter(i => i.type === 'crypto').length})
          </Chip>
          <Chip
            selected={selectedFilter === 'forex'}
            onPress={() => setSelectedFilter('forex')}
            style={styles.filterChip}
            mode="outlined"
          >
            Döviz ({mockInvestments.filter(i => i.type === 'forex').length})
          </Chip>
        </ScrollView>
      </View>

      {/* Investments List */}
      <FlatList
        data={filteredInvestments}
        renderItem={renderInvestmentItem}
        keyExtractor={item => item.id}
        style={styles.investmentsList}
        contentContainerStyle={styles.investmentsContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      {/* Floating Action Button */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => {/* TODO: Navigate to add investment */}}
        label="Yatırım Ekle"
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
  investmentsList: {
    flex: 1,
  },
  investmentsContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  investmentCard: {
    marginBottom: 8,
    borderRadius: 12,
  },
  investmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  investmentInfo: {
    flex: 1,
    marginRight: 16,
  },
  symbolContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  symbol: {
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 8,
  },
  typeChip: {
    height: 24,
  },
  investmentName: {
    fontSize: 16,
    marginBottom: 4,
  },
  quantity: {
    fontSize: 14,
    color: THEME_COLORS.LIGHT.textSecondary,
  },
  investmentValues: {
    alignItems: 'flex-end',
  },
  currentValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profitLoss: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  profitLossPercentage: {
    fontSize: 14,
    fontWeight: '500',
  },
  divider: {
    marginVertical: 16,
  },
  investmentDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: THEME_COLORS.LIGHT.textSecondary,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  investmentActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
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

export default InvestmentsScreen;
