// Funciones de utilidad para la aplicación

/**
 * Formatea una fecha en formato legible
 * @param {string} dateString - Fecha en formato ISO o string
 * @returns {string} Fecha formateada
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Formatea una fecha para mostrar solo el día y mes
 * @param {string} dateString - Fecha en formato ISO o string
 * @returns {string} Fecha formateada corta
 */
export const formatShortDate = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  
  return date.toLocaleDateString('es-ES', {
    month: 'short',
    day: 'numeric'
  });
};

/**
 * Verifica si una fecha está vencida
 * @param {string} dateString - Fecha a verificar
 * @returns {boolean} True si está vencida
 */
export const isOverdue = (dateString) => {
  if (!dateString) return false;
  
  const dueDate = new Date(dateString);
  const today = new Date();
  
  // Resetear las horas para comparar solo fechas
  dueDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  
  return dueDate < today;
};

/**
 * Obtiene el color de prioridad basado en el nivel
 * @param {string} priority - Nivel de prioridad
 * @returns {string} Color hexadecimal
 */
export const getPriorityColor = (priority) => {
  const colors = {
    'Baja': '#34C759',
    'Media': '#FF9500',
    'Alta': '#FF3B30'
  };
  
  return colors[priority] || colors['Media'];
};

/**
 * Genera un ID único
 * @returns {string} ID único
 */
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Valida formato de email
 * @param {string} email - Email a validar
 * @returns {boolean} True si es válido
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Capitaliza la primera letra de una cadena
 * @param {string} string - Cadena a capitalizar
 * @returns {string} Cadena capitalizada
 */
export const capitalize = (string) => {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
};

/**
 * Trunca una cadena si excede la longitud máxima
 * @param {string} string - Cadena a truncar
 * @param {number} maxLength - Longitud máxima
 * @returns {string} Cadena truncada
 */
export const truncate = (string, maxLength = 50) => {
  if (!string || string.length <= maxLength) return string;
  return string.substring(0, maxLength) + '...';
};

/**
 * Calcula el progreso de tareas completadas
 * @param {Array} tasks - Array de tareas
 * @returns {number} Porcentaje de progreso (0-100)
 */
export const calculateProgress = (tasks) => {
  if (!tasks || tasks.length === 0) return 0;
  
  const completedTasks = tasks.filter(task => task.completed).length;
  return Math.round((completedTasks / tasks.length) * 100);
};

/**
 * Filtra tareas por estado
 * @param {Array} tasks - Array de tareas
 * @param {string} filter - Filtro a aplicar ('all', 'completed', 'pending')
 * @returns {Array} Tareas filtradas
 */
export const filterTasks = (tasks, filter = 'all') => {
  if (!tasks) return [];
  
  switch (filter) {
    case 'completed':
      return tasks.filter(task => task.completed);
    case 'pending':
      return tasks.filter(task => !task.completed);
    default:
      return tasks;
  }
};

/**
 * Ordena tareas por prioridad y fecha
 * @param {Array} tasks - Array de tareas
 * @returns {Array} Tareas ordenadas
 */
export const sortTasks = (tasks) => {
  if (!tasks) return [];
  
  const priorityOrder = { 'Alta': 3, 'Media': 2, 'Baja': 1 };
  
  return [...tasks].sort((a, b) => {
    // Primero por prioridad
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
    if (priorityDiff !== 0) return priorityDiff;
    
    // Luego por fecha de vencimiento
    const dateA = new Date(a.dueDate);
    const dateB = new Date(b.dueDate);
    return dateA - dateB;
  });
};

/**
 * Obtiene estadísticas de las tareas
 * @param {Array} tasks - Array de tareas
 * @returns {Object} Objeto con estadísticas
 */
export const getTaskStats = (tasks) => {
  if (!tasks) {
    return {
      total: 0,
      completed: 0,
      pending: 0,
      overdue: 0,
      progress: 0
    };
  }
  
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;
  const overdue = tasks.filter(task => isOverdue(task.dueDate) && !task.completed).length;
  const progress = calculateProgress(tasks);
  
  return {
    total,
    completed,
    pending,
    overdue,
    progress
  };
};

/**
 * Valida que una fecha tenga el formato correcto
 * @param {string} dateString - Fecha a validar
 * @returns {boolean} True si el formato es correcto
 */
export const isValidDateFormat = (dateString) => {
  if (!dateString) return false;
  
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(dateString)) return false;
  
  const date = new Date(dateString);
  return !isNaN(date.getTime());
};

/**
 * Obtiene el tiempo transcurrido desde una fecha
 * @param {string} dateString - Fecha de referencia
 * @returns {string} Tiempo transcurrido en formato legible
 */
export const getTimeAgo = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now - date;
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  
  if (diffInMinutes < 1) return 'Justo ahora';
  if (diffInMinutes < 60) return `Hace ${diffInMinutes} minuto${diffInMinutes > 1 ? 's' : ''}`;
  if (diffInHours < 24) return `Hace ${diffInHours} hora${diffInHours > 1 ? 's' : ''}`;
  if (diffInDays < 7) return `Hace ${diffInDays} día${diffInDays > 1 ? 's' : ''}`;
  
  return formatDate(dateString);
};

export default {
  formatDate,
  formatShortDate,
  isOverdue,
  getPriorityColor,
  generateId,
  isValidEmail,
  capitalize,
  truncate,
  calculateProgress,
  filterTasks,
  sortTasks,
  getTaskStats,
  isValidDateFormat,
  getTimeAgo
};
