import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { THEME_COLORS } from '../../constants';

interface TabIconProps {
  name: string;
  color: string;
  size: number;
}

const TabIcon: React.FC<TabIconProps> = ({ name, color, size }) => {
  const getIcon = () => {
    switch (name) {
      case 'home':
        return '🏠';
      case 'list':
        return '📋';
      case 'account-balance-wallet':
        return '💰';
      case 'trending-up':
        return '📈';
      case 'person':
        return '👤';
      default:
        return '📱';
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.icon, { fontSize: size, color }]}>
        {getIcon()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    textAlign: 'center',
  },
});

export default TabIcon;
