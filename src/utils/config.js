// Configuración de la aplicación

export const APP_CONFIG = {
  // Información básica de la app
  APP_NAME: 'React Native Colaborativo',
  APP_VERSION: '1.0.0',
  APP_DESCRIPTION: 'Aplicación de gestión de tareas desarrollada colaborativamente',
  
  // Configuración de la API (para futuras implementaciones)
  API_BASE_URL: 'https://api.ejemplo.com',
  API_TIMEOUT: 10000,
  
  // Configuración de la base de datos local
  DB_NAME: 'tasks_db',
  DB_VERSION: 1,
  
  // Configuración de notificaciones
  NOTIFICATION_DELAY: 5000,
  MAX_NOTIFICATIONS: 10,
  
  // Configuración de la interfaz
  ANIMATION_DURATION: 300,
  REFRESH_INTERVAL: 30000, // 30 segundos
  
  // Límites de la aplicación
  MAX_TASKS: 1000,
  MAX_TASK_TITLE_LENGTH: 100,
  MAX_TASK_DESCRIPTION_LENGTH: 500,
  
  // Configuración de fechas
  DATE_FORMAT: 'YYYY-MM-DD',
  TIME_FORMAT: 'HH:mm',
  DEFAULT_DUE_DATE_OFFSET: 7, // días
  
  // Configuración de prioridades
  PRIORITIES: ['Baja', 'Media', 'Alta'],
  DEFAULT_PRIORITY: 'Media',
  
  // Configuración de colores
  THEME_COLORS: {
    primary: '#007AFF',
    secondary: '#34C759',
    success: '#34C759',
    warning: '#FF9500',
    error: '#FF3B30',
    info: '#5AC8FA',
  },
  
  // Configuración de estilos
  STYLES: {
    borderRadius: {
      small: 4,
      medium: 8,
      large: 12,
      extraLarge: 16,
    },
    spacing: {
      xs: 4,
      sm: 8,
      md: 16,
      lg: 24,
      xl: 32,
    },
    fontSize: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 20,
      xxl: 24,
      xxxl: 28,
    },
  },
  
  // Configuración de validación
  VALIDATION: {
    MIN_TASK_TITLE_LENGTH: 3,
    MIN_TASK_DESCRIPTION_LENGTH: 10,
    MIN_NAME_LENGTH: 2,
    MIN_MESSAGE_LENGTH: 10,
  },
  
  // Configuración de errores
  ERROR_MESSAGES: {
    REQUIRED_FIELD: 'Este campo es requerido',
    INVALID_EMAIL: 'El formato del email no es válido',
    MIN_LENGTH: 'Debe tener al menos {min} caracteres',
    MAX_LENGTH: 'Debe tener máximo {max} caracteres',
    INVALID_DATE: 'El formato de fecha no es válido',
    TASK_NOT_FOUND: 'La tarea no fue encontrada',
    NETWORK_ERROR: 'Error de conexión. Intenta de nuevo.',
    UNKNOWN_ERROR: 'Ha ocurrido un error inesperado',
  },
  
  // Configuración de mensajes de éxito
  SUCCESS_MESSAGES: {
    TASK_CREATED: 'Tarea creada exitosamente',
    TASK_UPDATED: 'Tarea actualizada exitosamente',
    TASK_DELETED: 'Tarea eliminada exitosamente',
    TASK_COMPLETED: '¡Tarea completada!',
    PROFILE_UPDATED: 'Perfil actualizado exitosamente',
    MESSAGE_SENT: 'Mensaje enviado exitosamente',
  },
  
  // Configuración de confirmaciones
  CONFIRMATION_MESSAGES: {
    DELETE_TASK: '¿Estás seguro de que quieres eliminar esta tarea?',
    LOGOUT: '¿Estás seguro de que quieres cerrar sesión?',
    DISCARD_CHANGES: '¿Quieres descartar los cambios sin guardar?',
  },
  
  // Configuración de desarrollo
  DEVELOPMENT: {
    ENABLE_LOGS: true,
    ENABLE_DEBUG_MODE: true,
    MOCK_DATA: true,
    AUTO_REFRESH: true,
  },
  
  // Configuración de producción
  PRODUCTION: {
    ENABLE_LOGS: false,
    ENABLE_DEBUG_MODE: false,
    MOCK_DATA: false,
    AUTO_REFRESH: false,
  },
};

// Función para obtener la configuración según el entorno
export const getConfig = (environment = 'development') => {
  const baseConfig = { ...APP_CONFIG };
  
  if (environment === 'production') {
    return {
      ...baseConfig,
      ...APP_CONFIG.PRODUCTION,
    };
  }
  
  return {
    ...baseConfig,
    ...APP_CONFIG.DEVELOPMENT,
  };
};

// Función para obtener mensajes de error
export const getErrorMessage = (key, params = {}) => {
  let message = APP_CONFIG.ERROR_MESSAGES[key] || APP_CONFIG.ERROR_MESSAGES.UNKNOWN_ERROR;
  
  // Reemplazar placeholders con valores reales
  Object.keys(params).forEach(param => {
    message = message.replace(`{${param}}`, params[param]);
  });
  
  return message;
};

// Función para obtener mensajes de éxito
export const getSuccessMessage = (key) => {
  return APP_CONFIG.SUCCESS_MESSAGES[key] || 'Operación completada exitosamente';
};

// Función para obtener mensajes de confirmación
export const getConfirmationMessage = (key) => {
  return APP_CONFIG.CONFIRMATION_MESSAGES[key] || '¿Estás seguro?';
};

// Función para validar configuración
export const validateConfig = () => {
  const requiredFields = [
    'APP_NAME',
    'APP_VERSION',
    'PRIORITIES',
    'THEME_COLORS',
    'VALIDATION'
  ];
  
  const missingFields = requiredFields.filter(field => !APP_CONFIG[field]);
  
  if (missingFields.length > 0) {
    console.warn('Configuración incompleta. Campos faltantes:', missingFields);
    return false;
  }
  
  return true;
};

// Función para obtener configuración de estilos
export const getStyleConfig = (styleType, variant = 'default') => {
  const styles = APP_CONFIG.STYLES[styleType];
  
  if (!styles) {
    console.warn(`Tipo de estilo no encontrado: ${styleType}`);
    return null;
  }
  
  if (variant === 'default') {
    return styles;
  }
  
  return styles[variant] || styles;
};

export default APP_CONFIG;
