import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  Alert,
  RefreshControl 
} from 'react-native';
import TaskCard from '../components/TaskCard';

const HomeScreen = ({ navigation }) => {
  const [tasks, setTasks] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Datos de ejemplo para las tareas
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = () => {
    const sampleTasks = [
      {
        id: '1',
        title: 'Completar proyecto React Native',
        description: 'Finalizar la aplicación de gestión de tareas',
        priority: 'Alta',
        dueDate: '2024-01-15',
        completed: false
      },
      {
        id: '2',
        title: 'Revisar código del equipo',
        description: 'Hacer code review de los PR pendientes',
        priority: 'Media',
        dueDate: '2024-01-12',
        completed: true
      },
      {
        id: '3',
        title: 'Preparar presentación',
        description: 'Crear slides para la demo del proyecto',
        priority: 'Baja',
        dueDate: '2024-01-18',
        completed: false
      },
      {
        id: '4',
        title: 'Actualizar documentación',
        description: 'Completar el README con instrucciones',
        priority: 'Media',
        dueDate: '2024-01-14',
        completed: false
      }
    ];
    setTasks(sampleTasks);
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadTasks();
    setTimeout(() => setRefreshing(false), 1000);
  };

  const toggleTaskComplete = (taskId) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const editTask = (task) => {
    navigation.navigate('NewTask', { task, isEditing: true });
  };

  const deleteTask = (taskId) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    Alert.alert('Éxito', 'Tarea eliminada correctamente');
  };

  const addNewTask = () => {
    navigation.navigate('NewTask', { isEditing: false });
  };

  const renderTask = ({ item }) => (
    <TaskCard
      task={item}
      onToggleComplete={toggleTaskComplete}
      onEdit={editTask}
      onDelete={deleteTask}
    />
  );

  const getCompletedCount = () => tasks.filter(task => task.completed).length;
  const getPendingCount = () => tasks.filter(task => !task.completed).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mis Tareas</Text>
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{getCompletedCount()}</Text>
            <Text style={styles.statLabel}>Completadas</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{getPendingCount()}</Text>
            <Text style={styles.statLabel}>Pendientes</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={tasks}
        renderItem={renderTask}
        keyExtractor={item => item.id}
        style={styles.taskList}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No hay tareas pendientes</Text>
            <Text style={styles.emptySubtext}>¡Agrega una nueva tarea para comenzar!</Text>
          </View>
        }
      />

      <TouchableOpacity style={styles.fab} onPress={addNewTask}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#ffffff',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  taskList: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  fabText: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
  },
});

export default HomeScreen;
