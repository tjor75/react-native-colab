import { StyleSheet } from 'react-native';

// Colores principales de la aplicación
export const colors = {
  primary: '#007AFF',
  secondary: '#34C759',
  danger: '#FF3B30',
  warning: '#FF9500',
  info: '#5AC8FA',
  light: '#F8F9FA',
  dark: '#333333',
  gray: '#8E8E93',
  lightGray: '#E0E0E0',
  white: '#FFFFFF',
  black: '#000000',
  success: '#34C759',
  error: '#FF3B30',
};

// Espaciado consistente
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Tamaños de fuente
export const fontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  display: 32,
};

// Pesos de fuente
export const fontWeights = {
  light: '300',
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  heavy: '800',
};

// Bordes redondeados
export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  round: 50,
};

// Sombras
export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6.27,
    elevation: 8,
  },
};

// Estilos de botones
export const buttonStyles = StyleSheet.create({
  primary: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.small,
  },
  secondary: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  danger: {
    backgroundColor: colors.danger,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.small,
  },
  disabled: {
    backgroundColor: colors.lightGray,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.6,
  },
});

// Estilos de texto de botones
export const buttonTextStyles = StyleSheet.create({
  primary: {
    color: colors.white,
    fontSize: fontSizes.md,
    fontWeight: fontWeights.semibold,
  },
  secondary: {
    color: colors.primary,
    fontSize: fontSizes.md,
    fontWeight: fontWeights.semibold,
  },
  danger: {
    color: colors.white,
    fontSize: fontSizes.md,
    fontWeight: fontWeights.semibold,
  },
  disabled: {
    color: colors.gray,
    fontSize: fontSizes.md,
    fontWeight: fontWeights.semibold,
  },
});

// Estilos de inputs
export const inputStyles = StyleSheet.create({
  default: {
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: fontSizes.md,
    backgroundColor: colors.white,
    color: colors.dark,
  },
  focused: {
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: fontSizes.md,
    backgroundColor: colors.white,
    color: colors.dark,
  },
  error: {
    borderWidth: 1,
    borderColor: colors.error,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: fontSizes.md,
    backgroundColor: colors.white,
    color: colors.dark,
  },
});

// Estilos de tarjetas
export const cardStyles = StyleSheet.create({
  default: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    margin: spacing.md,
    ...shadows.medium,
  },
  elevated: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    margin: spacing.md,
    ...shadows.large,
  },
});

// Estilos de headers
export const headerStyles = StyleSheet.create({
  default: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  title: {
    fontSize: fontSizes.xxxl,
    fontWeight: fontWeights.bold,
    color: colors.dark,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: fontSizes.md,
    color: colors.gray,
    lineHeight: 22,
  },
});

// Función para crear estilos responsivos
export const createResponsiveStyle = (baseStyle, tabletStyle, desktopStyle) => {
  // En React Native, podrías usar Dimensions para detectar el tamaño de pantalla
  // Por ahora, retornamos el estilo base
  return baseStyle;
};

// Función para crear variantes de componentes
export const createVariant = (baseStyle, variants) => {
  return (variant) => {
    return [baseStyle, variants[variant]];
  };
};

export default {
  colors,
  spacing,
  fontSizes,
  fontWeights,
  borderRadius,
  shadows,
  buttonStyles,
  buttonTextStyles,
  inputStyles,
  cardStyles,
  headerStyles,
  createResponsiveStyle,
  createVariant,
};
