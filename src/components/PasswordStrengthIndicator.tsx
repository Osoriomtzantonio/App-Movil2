import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../theme';
import { PasswordStrength, PasswordStrengthResult } from '../utils/validators';

interface PasswordStrengthIndicatorProps {
  strengthResult: PasswordStrengthResult;
}

export const PasswordStrengthIndicator: React.FC<PasswordStrengthIndicatorProps> = ({
  strengthResult,
}) => {
  const getStrengthColor = (strength: PasswordStrength): string => {
    switch (strength) {
      case PasswordStrength.WEAK:
        return colors.error;
      case PasswordStrength.MEDIUM:
        return '#FF9800'; // Orange
      case PasswordStrength.STRONG:
        return '#FFD600'; // Yellow (primary)
      case PasswordStrength.VERY_STRONG:
        return colors.success;
      default:
        return colors.textSecondary;
    }
  };

  const getStrengthLabel = (strength: PasswordStrength): string => {
    switch (strength) {
      case PasswordStrength.WEAK:
        return 'Débil';
      case PasswordStrength.MEDIUM:
        return 'Media';
      case PasswordStrength.STRONG:
        return 'Fuerte';
      case PasswordStrength.VERY_STRONG:
        return 'Muy Fuerte';
      default:
        return '';
    }
  };

  const strengthColor = getStrengthColor(strengthResult.strength);
  const strengthLabel = getStrengthLabel(strengthResult.strength);

  return (
    <View style={styles.container}>
      {/* Barra de progreso */}
      <View style={styles.progressBarContainer}>
        <View
          style={[
            styles.progressBar,
            {
              width: `${strengthResult.score}%`,
              backgroundColor: strengthColor,
            },
          ]}
        />
      </View>

      {/* Label de fortaleza */}
      <View style={styles.labelContainer}>
        <Text style={[styles.strengthLabel, { color: strengthColor }]}>
          {strengthLabel}
        </Text>
        <Text style={styles.scoreText}>{strengthResult.score}%</Text>
      </View>

      {/* Feedback */}
      {strengthResult.feedback.length > 0 && (
        <View style={styles.feedbackContainer}>
          {strengthResult.feedback.slice(0, 2).map((tip, index) => (
            <Text key={index} style={styles.feedbackText}>
              • {tip}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.xs,
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: colors.surface,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  strengthLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as any,
  },
  scoreText: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  feedbackContainer: {
    marginTop: spacing.xs,
  },
  feedbackText: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginBottom: 2,
  },
});
