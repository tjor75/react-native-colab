# 🚀 Instrucciones para el Equipo Colaborativo

## 📋 Descripción del Proyecto

Este es un proyecto de **React Native Colaborativo** donde cada participante desarrollará diferentes componentes y funcionalidades de una aplicación de gestión de tareas. El objetivo es practicar flujos de trabajo con Git y trabajo en equipo.

## 👥 Roles y Responsabilidades

### Participante A - Navegación y Home
- **Responsabilidades:**
  - Navegación general (`react-navigation`)
  - Pantalla Home (lista de tareas)
  - Integración de componentes
  
- **Archivos a trabajar:**
  - `src/navigation/AppNavigator.js`
  - `src/screens/HomeScreen.js`
  - `App.js`

### Participante B - Componentes y Perfil
- **Responsabilidades:**
  - Componentes reutilizables
  - Pantalla de Perfil
  - Diseño de UI/UX
  
- **Archivos a trabajar:**
  - `src/components/ProfileCard.js`
  - `src/components/TaskCard.js`
  - `src/screens/ProfileScreen.js`

### Participante C - Formularios y Estilos
- **Responsabilidades:**
  - Lógica de formularios
  - Estilos generales
  - Validaciones
  
- **Archivos a trabajar:**
  - `src/screens/ContactScreen.js`
  - `src/screens/NewTaskScreen.js`
  - `src/utils/globalStyles.js`

## 🔄 Flujo de Trabajo Colaborativo

### Fase 1: Desarrollo Inicial (Día 1-2)

#### 1. Configuración del Entorno
```bash
# Clonar el repositorio
git clone [URL_DEL_REPO]
cd react-native-colab

# Instalar dependencias
npm install

# Verificar que la app funcione
npm start
```

#### 2. Crear Ramas de Desarrollo
```bash
# Participante A
git checkout -b feature/navigation-home

# Participante B
git checkout -b feature/components-profile

# Participante C
git checkout -b feature/forms-styles
```

#### 3. Desarrollo de Componentes
- Cada participante trabaja en su rama asignada
- Desarrolla los componentes y pantallas correspondientes
- Prueba localmente que todo funcione

#### 4. Primer Commit y Push
```bash
git add .
git commit -m "feat: implementar [nombre del componente]"
git push origin [nombre-de-tu-rama]
```

### Fase 2: Integración y Code Review (Día 3)

#### 1. Crear Pull Requests
- Cada participante crea un PR desde su rama hacia `main`
- Incluye descripción detallada de los cambios
- Etiqueta a los otros participantes para revisión

#### 2. Code Review Obligatorio
- **Participante A** revisa el PR de **Participante B**
- **Participante B** revisa el PR de **Participante C**
- **Participante C** revisa el PR de **Participante A**

#### 3. Comentarios de Revisión
Usar estos comentarios como guía:
- ✅ "Bien! me gustó cómo estructuraste el componente"
- 🔧 "Podrías mover esta lógica a una función aparte para que sea más legible"
- 💬 "Falta agregar un comentario explicando qué hace esta parte"
- 🎨 "Considera usar los estilos globales para mantener consistencia"

#### 4. Merge de PRs
- Resolver comentarios de revisión
- Aprobar y mergear PRs
- Sincronizar localmente con `main`

### Fase 3: Modificaciones Cruzadas (Día 4)

#### 1. Crear Nuevas Ramas
```bash
# Participante A modifica componente de Participante B
git checkout -b feature/improve-profile-card

# Participante B modifica componente de Participante C
git checkout -b feature/enhance-contact-form

# Participante C modifica componente de Participante A
git checkout -b feature/optimize-home-screen
```

#### 2. Desarrollo de Mejoras
- Cada uno mejora el componente de otro participante
- Agrega funcionalidades o estilos
- Mantiene la funcionalidad existente

#### 3. Nuevos PRs y Resolución de Conflictos
- Crear PRs para las mejoras
- Resolver conflictos si aparecen
- Code review cruzado

### Fase 4: Experimentación (Día 5)

#### 1. Ramas Experimentales
```bash
# Crear ramas para experimentar
git checkout -b experiment/useState-hooks
git checkout -b experiment/text-input-advanced
git checkout -b experiment/animations
```

#### 2. Implementar Nuevas Funcionalidades
- Usar `useState` para estado local
- Implementar `TextInput` avanzado
- Agregar animaciones y transiciones
- Experimentar con nuevos componentes

#### 3. Demo y Discusión
- Mostrar las funcionalidades experimentales
- Discutir qué funciona bien y qué mejorar
- Decidir qué mantener en la versión final

### Fase 5: Generación de Conflictos (Día 6)

#### 1. Modificación Simultánea
- Todos modifican la misma línea en `App.js`
- El primero que haga push no tendrá problemas
- Los demás deberán resolver conflictos

#### 2. Resolución de Conflictos
```bash
# Sincronizar con main
git pull origin main

# Resolver conflictos manualmente
# Editar archivos con conflictos
# Marcar como resuelto
git add .
git commit -m "resolve: conflictos en App.js"
git push origin [tu-rama]
```

### Fase 6: Funcionalidades Sorpresa (Día 7)

#### 1. Crear Funcionalidad Sorpresa
- Cada participante crea algo inesperado
- Puede ser una nueva pantalla, componente o funcionalidad
- Usar creatividad e innovación

#### 2. PR y Revisión
- Crear PR para la funcionalidad sorpresa
- El resto del equipo revisa y aprueba
- Discutir la implementación

## 📚 Comandos Git Esenciales

### Configuración Inicial
```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@ejemplo.com"
```

### Flujo de Trabajo Diario
```bash
# Ver estado actual
git status

# Ver ramas
git branch

# Cambiar de rama
git checkout nombre-rama

# Crear y cambiar a nueva rama
git checkout -b feature/nueva-funcionalidad

# Ver cambios
git diff

# Agregar cambios
git add .

# Hacer commit
git commit -m "feat: descripción del cambio"

# Subir cambios
git push origin nombre-rama

# Sincronizar con remoto
git pull origin main
```

### Resolución de Conflictos
```bash
# Ver archivos con conflictos
git status

# Editar archivos manualmente
# Buscar marcadores de conflicto: <<<<<<<, =======, >>>>>>>

# Marcar como resuelto
git add archivo-con-conflicto.js

# Continuar merge
git commit
```

## 🎯 Criterios de Evaluación

### Code Review
- **Funcionalidad**: ¿El código funciona correctamente?
- **Legibilidad**: ¿Es fácil de entender?
- **Estructura**: ¿Está bien organizado?
- **Estilos**: ¿Sigue las convenciones del proyecto?
- **Documentación**: ¿Tiene comentarios explicativos?

### Colaboración
- **Comunicación**: ¿Se comunica bien con el equipo?
- **Revisión**: ¿Hace code reviews constructivos?
- **Resolución de conflictos**: ¿Resuelve conflictos efectivamente?
- **Ayuda**: ¿Ayuda a otros participantes?

### Calidad del Código
- **Buenas prácticas**: ¿Sigue estándares de React Native?
- **Reutilización**: ¿Crea componentes reutilizables?
- **Performance**: ¿El código es eficiente?
- **Testing**: ¿Prueba su código antes de subir?

## 🚨 Solución de Problemas Comunes

### La App No Compila
```bash
# Limpiar cache
npm start -- --clear

# Reinstalar dependencias
rm -rf node_modules
npm install

# Verificar versión de Node.js
node --version
```

### Conflictos de Git
1. **No hacer panic** - Los conflictos son normales
2. **Comunicarse** con el equipo
3. **Entender** qué cambió cada uno
4. **Resolver** manualmente editando archivos
5. **Probar** que todo funcione
6. **Commitear** la resolución

### Problemas de Navegación
- Verificar que `react-navigation` esté instalado
- Comprobar que las pantallas estén registradas
- Verificar que los nombres de rutas coincidan

## 📝 Plantilla para Pull Requests

### Título
```
feat: implementar [nombre del componente/funcionalidad]
```

### Descripción
```markdown
## 🎯 Descripción
Breve descripción de lo que se implementó

## 🔧 Cambios Realizados
- [ ] Cambio 1
- [ ] Cambio 2
- [ ] Cambio 3

## 🧪 Cómo Probar
1. Paso 1
2. Paso 2
3. Paso 3

## 📸 Capturas de Pantalla (opcional)
[Agregar imágenes si es relevante]

## 🔍 Checklist
- [ ] El código compila sin errores
- [ ] Se probó localmente
- [ ] Se siguieron las convenciones del proyecto
- [ ] Se agregaron comentarios donde sea necesario

## 👥 Revisores
@participante1 @participante2
```

## 🎉 Celebración y Reflexión

### Al Finalizar el Proyecto
1. **Demo final** de la aplicación
2. **Reflexiones individuales** en el README
3. **Discusión grupal** sobre aprendizajes
4. **Planificación** de mejoras futuras

### Reflexiones en README
```markdown
## 💭 Reflexiones

- **Participante A**: [Reflexión personal sobre la experiencia]
- **Participante B**: [Reflexión personal sobre la experiencia]
- **Participante C**: [Reflexión personal sobre la experiencia]
```

## 🆘 Contacto y Soporte

### Durante el Desarrollo
- Usar **issues** de GitHub para reportar bugs
- **Comunicarse** por el canal del equipo
- **Pedir ayuda** cuando sea necesario
- **Compartir** aprendizajes y descubrimientos

### Recursos Útiles
- [Documentación de React Native](https://reactnative.dev/)
- [Documentación de React Navigation](https://reactnavigation.org/)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [Markdown Guide](https://www.markdownguide.org/)

---

**¡Recuerda: La colaboración es la clave del éxito! 🚀**

*Mantén una actitud positiva, comunícate efectivamente y disfruta aprendiendo en equipo.*
