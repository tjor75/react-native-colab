import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Alert,
  KeyboardAvoidingView,
  Platform 
} from 'react-native';

const NewTaskScreen = ({ navigation, route }) => {
  const { task, isEditing } = route.params || {};
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Media',
    dueDate: '',
    completed: false
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (task && isEditing) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || 'Media',
        dueDate: task.dueDate || '',
        completed: task.completed || false
      });
    }
  }, [task, isEditing]);

  const priorities = ['Baja', 'Media', 'Alta'];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'El título es requerido';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'La descripción es requerida';
    }

    if (!formData.dueDate.trim()) {
      newErrors.dueDate = 'La fecha de vencimiento es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      const taskData = {
        ...formData,
        id: isEditing ? task.id : Date.now().toString(),
        createdAt: isEditing ? task.createdAt : new Date().toISOString()
      };

      // Simular guardado de la tarea
      Alert.alert(
        isEditing ? 'Tarea Actualizada' : 'Tarea Creada',
        isEditing 
          ? 'La tarea se ha actualizado correctamente'
          : 'La tarea se ha creado correctamente',
        [
          {
            text: 'OK',
            onPress: () => {
              // Aquí normalmente se enviaría la tarea al estado global o se guardaría
              navigation.goBack();
            }
          }
        ]
      );
    }
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const renderInput = (field, label, placeholder, multiline = false, numberOfLines = 1) => (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          multiline && styles.textArea,
          errors[field] && styles.inputError
        ]}
        placeholder={placeholder}
        value={formData[field]}
        onChangeText={(value) => updateFormData(field, value)}
        multiline={multiline}
        numberOfLines={multiline ? numberOfLines : 1}
        placeholderTextColor="#999"
      />
      {errors[field] && <Text style={styles.errorText}>{errors[field]}</Text>}
    </View>
  );

  const renderPrioritySelector = () => (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>Prioridad</Text>
      <View style={styles.priorityContainer}>
        {priorities.map((priority) => (
          <TouchableOpacity
            key={priority}
            style={[
              styles.priorityButton,
              formData.priority === priority && styles.priorityButtonActive
            ]}
            onPress={() => updateFormData('priority', priority)}
          >
            <Text style={[
              styles.priorityButtonText,
              formData.priority === priority && styles.priorityButtonTextActive
            ]}>
              {priority}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderDateSelector = () => (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>Fecha de Vencimiento</Text>
      <TextInput
        style={[
          styles.input,
          errors.dueDate && styles.inputError
        ]}
        placeholder="YYYY-MM-DD"
        value={formData.dueDate}
        onChangeText={(value) => updateFormData('dueDate', value)}
        placeholderTextColor="#999"
      />
      {errors.dueDate && <Text style={styles.errorText}>{errors.dueDate}</Text>}
      <Text style={styles.helpText}>Formato: YYYY-MM-DD</Text>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>
            {isEditing ? 'Editar Tarea' : 'Nueva Tarea'}
          </Text>
        </View>

        <View style={styles.formContainer}>
          {renderInput('title', 'Título de la Tarea', 'Ingresa el título de la tarea')}
          {renderInput('description', 'Descripción', 'Describe qué necesitas hacer...', true, 3)}
          {renderPrioritySelector()}
          {renderDateSelector()}

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>
              {isEditing ? 'Actualizar Tarea' : 'Crear Tarea'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>💡 Consejos para una buena tarea</Text>
          <Text style={styles.tipText}>• Sé específico en el título</Text>
          <Text style={styles.tipText}>• Incluye todos los detalles necesarios</Text>
          <Text style={styles.tipText}>• Establece una fecha realista</Text>
          <Text style={styles.tipText}>• Asigna la prioridad correcta</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  header: {
    backgroundColor: '#ffffff',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 16,
    padding: 8,
  },
  backButtonText: {
    fontSize: 24,
    color: '#007AFF',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  formContainer: {
    backgroundColor: '#ffffff',
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#ff3b30',
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 14,
    marginTop: 4,
  },
  helpText: {
    color: '#666',
    fontSize: 12,
    marginTop: 4,
    fontStyle: 'italic',
  },
  priorityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginHorizontal: 4,
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  priorityButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  priorityButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  priorityButtonTextActive: {
    color: '#ffffff',
  },
  submitButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  tipsContainer: {
    backgroundColor: '#ffffff',
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
});

export default NewTaskScreen;
