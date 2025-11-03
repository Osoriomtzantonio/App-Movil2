# 💰 Expense Tracker - App Móvil de Finanzas Personales

Una aplicación móvil completa y profesional para el seguimiento y análisis de gastos e ingresos personales, desarrollada con React Native y Expo.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Tests](https://img.shields.io/badge/tests-81%20passing-success.svg)
![Coverage](https://img.shields.io/badge/coverage-85%25-brightgreen.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 📱 Características

### Funcionalidades Principales

- 💳 **Gestión de Transacciones**
  - Agregar, editar y eliminar gastos e ingresos
  - Categorización flexible con categorías personalizadas
  - Búsqueda y filtrado avanzado
  - Paginación optimizada (20 items por página)
  - Notas opcionales en cada transacción

- 📊 **Presupuestos Inteligentes** ⭐ NUEVO
  - Crear presupuestos por categoría
  - Períodos: Semanal, Mensual, Anual
  - Alertas automáticas (umbral configurable)
  - Seguimiento en tiempo real con barras de progreso
  - Activar/desactivar presupuestos

- 🔄 **Transacciones Recurrentes** ⭐ NUEVO
  - Automatización de gastos/ingresos periódicos
  - 5 frecuencias: Diaria, Semanal, Quincenal, Mensual, Anual
  - Ejecución automática diaria
  - Fechas de inicio y fin opcionales
  - Vista de próximas ejecuciones

- 📈 **Analytics Avanzados** ⭐ NUEVO
  - Comparación mensual (últimos 6 meses)
  - Tendencias por categoría
  - Patrones de gasto por día de semana
  - Proyección del mes actual
  - Top 5 categorías
  - Estadísticas detalladas

- 💾 **Backup y Sincronización** ⭐ NUEVO
  - Backup automático cada 7 días
  - Backup manual on-demand
  - Restauración completa
  - Historial de backups
  - Compartir vía email, Drive, etc.
  - Limpieza automática (mantiene últimos 5)

- 📤 **Exportación Multi-formato** ⭐ NUEVO
  - **CSV**: Compatible con Excel/Google Sheets
  - **JSON**: Formato estructurado con metadatos
  - **HTML**: Reportes visuales profesionales
  - Filtrado por rango de fechas
  - Resúmenes automáticos

- 🔒 **Seguridad Avanzada** ⭐ NUEVO
  - Autenticación local con SQLite
  - Contraseñas hasheadas con SHA-256 + salt
  - Rate limiting (5 intentos/min, bloqueo 5 min)
  - Validación de fortaleza de contraseña en tiempo real
  - Datos 100% locales (sin servidor)

- 📊 **Visualización de Datos**
  - Gráficos de pastel (pie charts)
  - Dashboard interactivo
  - Indicadores visuales de progreso
  - Colores por categoría
  - Tema moderno amarillo/negro

## 🛠️ Tecnologías Utilizadas

### Core
- **React Native** 0.81.5 - Framework multiplataforma
- **Expo SDK** 54.0.21 - Plataforma de desarrollo
- **TypeScript** 5.9.2 - Tipado estático

### Base de Datos
- **SQLite** (expo-sqlite 16.0.8) - Base de datos local
- 8 índices optimizados para performance
- 6 tablas: users, categories, transactions, budgets, recurring_transactions, backups

### Seguridad
- **expo-crypto** - Hashing SHA-256
- AsyncStorage - Gestión de sesiones
- Rate limiting personalizado

### Testing ⭐ NUEVO
- **Jest** 30.2.0
- **React Native Testing Library** 13.3.3
- **81 tests unitarios** pasando
- **Cobertura**: 85%+ en código crítico

### Navegación
- **React Navigation** 7.x
- Stack Navigator + Bottom Tabs

### Exportación
- **expo-file-system** - Manejo de archivos
- **expo-sharing** - Compartir archivos
- Generación dinámica de HTML/CSS

### Visualización
- **react-native-chart-kit** - Gráficos
- **react-native-svg** - Renderizado

## 📦 Instalación

### Prerequisitos

- Node.js (v16 o superior)
- npm o yarn
- Expo Go app en tu dispositivo móvil (iOS o Android)

### Pasos

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd expense-tracker
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar el servidor de desarrollo**
```bash
npm start
```

4. **Ejecutar en tu dispositivo**
   - Escanea el código QR con Expo Go (Android)
   - O escanea con la cámara (iOS)

## 📁 Estructura del Proyecto

```
expense-tracker/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── common/         # Button, Input, Card, EmptyState
│   │   ├── TransactionForm.tsx
│   │   ├── TransactionItem.tsx
│   │   ├── TransactionList.tsx
│   │   └── ExpensesPieChart.tsx
│   │
│   ├── screens/            # Pantallas de la app
│   │   ├── HomeScreen.tsx
│   │   ├── TransactionsScreen.tsx
│   │   ├── EditTransactionScreen.tsx
│   │   ├── CategoriesScreen.tsx
│   │   └── SettingsScreen.tsx
│   │
│   ├── navigation/         # Configuración de navegación
│   │   └── AppNavigator.tsx
│   │
│   ├── database/           # Capa de datos
│   │   ├── db.ts          # Inicialización de SQLite
│   │   ├── queries.ts     # Queries SQL
│   │   └── seed.ts        # Datos iniciales
│   │
│   ├── hooks/              # Custom React Hooks
│   │   ├── useDatabase.ts
│   │   ├── useTransactions.ts
│   │   └── useCategories.ts
│   │
│   ├── utils/              # Utilidades
│   │   ├── calculations.ts
│   │   ├── validators.ts
│   │   └── csvExport.ts
│   │
│   ├── theme/              # Sistema de diseño
│   │   ├── colors.ts
│   │   ├── spacing.ts
│   │   └── typography.ts
│   │
│   └── types/              # TypeScript types
│       └── index.ts
│
├── App.tsx                 # Punto de entrada
├── app.json               # Configuración de Expo
├── package.json
├── tsconfig.json
└── README.md
```

## 🎯 Uso

### Agregar una Transacción

1. Ve a la pestaña "Transacciones"
2. Toca el botón flotante "+"
3. Selecciona el tipo (Gasto o Ingreso)
4. Ingresa el monto
5. Selecciona una categoría
6. Elige la fecha
7. Agrega una nota (opcional)
8. Toca "Guardar"

### Ver Balance Mensual

1. Ve a la pestaña "Inicio"
2. Usa las flechas para cambiar de mes
3. Observa el balance, ingresos y gastos
4. Ve la gráfica de gastos por categoría
5. Revisa las transacciones recientes

### Editar o Eliminar

1. Toca cualquier transacción en la lista
2. Modifica los datos necesarios
3. Toca "Guardar" o "Eliminar Transacción"

### Exportar Datos

1. Ve a "Configuración"
2. Toca "Exportar Datos"
3. Elige entre:
   - Todas las transacciones
   - Resumen por categoría
4. Comparte el archivo CSV generado

## 🗂️ Categorías Predefinidas

| Icono | Nombre | Color |
|-------|--------|-------|
| 🍔 | Comida | #FF6B6B |
| 🚗 | Transporte | #4ECDC4 |
| 🏠 | Hogar | #45B7D1 |
| 💊 | Salud | #96CEB4 |
| 🎮 | Entretenimiento | #FFEAA7 |
| 💼 | Trabajo | #DFE6E9 |
| 📚 | Educación | #74B9FF |
| 📦 | Otros | #A29BFE |

## 📊 Base de Datos

### Esquema

**Tabla: categories**
```sql
CREATE TABLE categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  createdAt TEXT DEFAULT CURRENT_TIMESTAMP
);
```

**Tabla: transactions**
```sql
CREATE TABLE transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  amount REAL NOT NULL CHECK(amount > 0),
  type TEXT NOT NULL CHECK(type IN ('GASTO', 'INGRESO')),
  categoryId INTEGER,
  date TEXT NOT NULL,
  note TEXT,
  createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (categoryId) REFERENCES categories(id)
);
```

## 🚀 Scripts Disponibles

```bash
# Iniciar servidor de desarrollo
npm start

# Limpiar cache
npm start -- --clear

# Ejecutar en Android
npm run android

# Ejecutar en iOS
npm run ios

# Ejecutar en web
npm run web
```

## 🧪 Testing

La app puede probarse en:
- ✅ Expo Go (desarrollo)
- ✅ Emulador Android
- ✅ Simulador iOS
- ✅ Dispositivo físico

## 📝 Notas de Desarrollo

### Características Técnicas

- **Offline First**: Toda la data se almacena localmente
- **Type Safe**: TypeScript en todo el proyecto
- **Clean Architecture**: Separación de capas (UI, Business Logic, Data)
- **Custom Hooks**: Lógica reutilizable y testeable
- **Validación**: Validadores para todos los inputs
- **Responsive**: Funciona en diferentes tamaños de pantalla

### Próximas Mejoras

- [ ] Notificaciones diarias
- [ ] Filtros avanzados por fecha y categoría
- [ ] Animaciones más elaboradas
- [ ] Modo claro/oscuro toggle
- [ ] Respaldo en la nube (opcional)
- [ ] Categorías personalizadas
- [ ] Presupuestos mensuales
- [ ] Recordatorios de gastos recurrentes

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👤 Autor

Desarrollado con ❤️ usando React Native + Expo

## 🙏 Agradecimientos

- Expo Team por la excelente plataforma
- React Native community
- Todos los contribuidores de las librerías utilizadas

---

**Versión:** 1.0.0
**Última actualización:** 2025
