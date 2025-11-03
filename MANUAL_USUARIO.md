# 📱 Manual de Usuario - Expense Tracker

## Guía Completa de Funciones

Bienvenido a **Expense Tracker**, tu aplicación completa para administrar tus finanzas personales. Esta guía te ayudará a aprovechar al máximo todas las características de la app.

---

## 📋 Tabla de Contenidos

1. [Inicio de Sesión y Registro](#1-inicio-de-sesión-y-registro)
2. [Panel Principal (Home)](#2-panel-principal-home)
3. [Gestión de Transacciones](#3-gestión-de-transacciones)
4. [Categorías](#4-categorías)
5. [Presupuestos](#5-presupuestos)
6. [Transacciones Recurrentes](#6-transacciones-recurrentes)
7. [Reportes y Analytics](#7-reportes-y-analytics)
8. [Backup y Restauración](#8-backup-y-restauración)
9. [Exportación de Datos](#9-exportación-de-datos)
10. [Configuración](#10-configuración)

---

## 1. Inicio de Sesión y Registro

### 📝 Crear una Cuenta

1. Abre la aplicación
2. Toca **"Crear Cuenta"**
3. Completa los siguientes datos:
   - **Nombre**: Tu nombre completo
   - **Correo electrónico**: Debe ser un email válido
   - **Contraseña**: Mínimo 6 caracteres
   - **Confirmar contraseña**: Debe coincidir con la contraseña

#### 🔒 Requisitos de Contraseña Segura

La app te mostrará en tiempo real qué tan segura es tu contraseña:

- **Débil** (Rojo): Menos de 40 puntos
- **Media** (Naranja): 40-59 puntos
- **Fuerte** (Amarillo): 60-79 puntos
- **Muy Fuerte** (Verde): 80+ puntos

**Para una contraseña muy fuerte, incluye**:
- Al menos 8 caracteres (mejor 12+)
- Letras minúsculas (a-z)
- Letras mayúsculas (A-Z)
- Números (0-9)
- Caracteres especiales (!@#$%^&*)
- Evita patrones comunes como "123456" o "password"

**Ejemplo de contraseña fuerte**: `MiP@ssw0rd2024!`

### 🔐 Iniciar Sesión

1. Ingresa tu correo electrónico
2. Ingresa tu contraseña
3. Toca **"Iniciar Sesión"**

#### 🛡️ Protección contra Fuerza Bruta

Por seguridad, la app limita los intentos de inicio de sesión:
- **5 intentos máximos** por minuto
- Después de 5 intentos fallidos: **Bloqueo de 5 minutos**
- El sistema te indicará cuántos intentos te quedan
- Ejemplo de mensaje: *"Credenciales inválidas. 3 intentos restantes."*

---

## 2. Panel Principal (Home)

El panel principal te muestra un resumen completo de tus finanzas.

### 📊 Resumen Financiero

En la parte superior verás tres tarjetas con:

1. **💰 Total Ingresos**
   - Suma de todos tus ingresos del mes actual
   - Color verde
   - Formato: $X,XXX.XX MXN

2. **💸 Total Gastos**
   - Suma de todos tus gastos del mes actual
   - Color rojo
   - Formato: $X,XXX.XX MXN

3. **📈 Balance**
   - Diferencia entre ingresos y gastos
   - Verde si es positivo, rojo si es negativo
   - Balance = Ingresos - Gastos

### 📅 Selector de Mes

- Usa las flechas **← →** para navegar entre meses
- El mes actual se muestra en el centro
- Las estadísticas se actualizan automáticamente

### 📈 Gráfico de Gastos por Categoría

- **Gráfico de pastel (pie chart)** colorido
- Muestra la distribución de tus gastos por categoría
- Cada color representa una categoría diferente
- Toca una sección para ver el detalle

### 📝 Transacciones Recientes

Lista de tus últimas transacciones con:
- **Icono y color** de la categoría
- **Nombre** de la categoría
- **Fecha** de la transacción
- **Monto** (verde para ingresos, rojo para gastos)
- **Nota** (si la agregaste)

**Acciones**:
- Toca una transacción para ver detalles
- Desliza para editar o eliminar

---

## 3. Gestión de Transacciones

### ➕ Agregar Nueva Transacción

1. Toca el botón **"+"** (flotante o en la barra superior)
2. Completa el formulario:

   **Campos obligatorios**:
   - **Tipo**: Selecciona "Gasto" o "Ingreso"
   - **Monto**: Cantidad en pesos mexicanos
     - Solo números y punto decimal
     - Máximo 2 decimales
     - Ejemplo: `1500.50`
   - **Categoría**: Selecciona de la lista
   - **Fecha**: Usa el selector de calendario
     - No puede ser futura
     - No puede ser mayor a 10 años atrás

   **Campos opcionales**:
   - **Nota**: Descripción breve (máx. 500 caracteres)
     - Ejemplo: "Compra del supermercado", "Pago de renta"

3. Toca **"Guardar"**

### ✏️ Editar Transacción

1. Toca la transacción que quieres editar
2. Modifica los campos necesarios
3. Toca **"Actualizar"**

### 🗑️ Eliminar Transacción

**Opción 1**: Deslizar
1. Desliza la transacción hacia la izquierda
2. Toca el botón de eliminar
3. Confirma la acción

**Opción 2**: Desde el detalle
1. Abre la transacción
2. Toca el icono de basura
3. Confirma la eliminación

### 🔍 Filtrar Transacciones

En la pantalla de "Transacciones" puedes:
- Filtrar por **tipo** (Gastos, Ingresos, Todos)
- Filtrar por **categoría**
- Filtrar por **rango de fechas**
- Buscar por **palabra clave** en las notas

### 📄 Ver Todas las Transacciones

1. Toca la pestaña **"Transacciones"** en la barra inferior
2. Verás una lista completa con paginación
3. Las transacciones se cargan de **20 en 20** para mejor rendimiento
4. Desplázate hacia abajo para cargar más

---

## 4. Categorías

Las categorías te ayudan a organizar tus gastos e ingresos.

### 📂 Categorías Pre-configuradas

La app incluye categorías comunes:

**Gastos**:
- 🍔 Comida
- 🚗 Transporte
- 🏠 Vivienda
- 💡 Servicios
- 🎉 Entretenimiento
- 🏥 Salud
- 👕 Ropa
- 📚 Educación
- 🎁 Otros

**Ingresos**:
- 💰 Salario
- 💼 Freelance
- 🎁 Regalo
- 📈 Inversiones

### ➕ Crear Categoría Personalizada

1. Ve a **Configuración → Categorías**
2. Toca **"+ Nueva Categoría"**
3. Completa los campos:
   - **Nombre**: 2-50 caracteres
   - **Icono**: Selecciona un emoji
   - **Color**: Elige un color en formato hex (#RRGGBB)
4. Toca **"Guardar"**

### ✏️ Editar o Eliminar Categoría

1. Toca la categoría
2. Edita el nombre, icono o color
3. Toca **"Actualizar"** o **"Eliminar"**

**⚠️ Nota**: No puedes eliminar categorías que tengan transacciones asociadas.

---

## 5. Presupuestos

Los presupuestos te ayudan a controlar tus gastos y recibir alertas.

### 💰 ¿Qué es un Presupuesto?

Un presupuesto es un límite de gasto que defines para una categoría específica durante un período de tiempo.

### ➕ Crear Presupuesto

1. Ve a **"Presupuestos"** en el menú
2. Toca **"+ Nuevo Presupuesto"**
3. Configura:
   - **Categoría**: Elige la categoría (ej: Comida)
   - **Monto**: Cantidad límite (ej: $5,000)
   - **Período**: Selecciona uno:
     - **Semanal**: Se reinicia cada 7 días
     - **Mensual**: Se reinicia cada mes
     - **Anual**: Se reinicia cada año
   - **Umbral de Alerta**: % para recibir alerta
     - Default: 80% (recibes alerta al llegar al 80%)
     - Rango: 0-100%
   - **Fecha de Inicio**: Cuándo comienza
4. Toca **"Crear Presupuesto"**

### 📊 Visualización de Presupuestos

Cada presupuesto muestra:
- **Icono y nombre** de la categoría
- **Monto presupuestado**: $X,XXX
- **Gastado**: $X,XXX (XX%)
- **Restante**: $X,XXX
- **Barra de progreso** visual:
  - 🟢 Verde (0-79%): Todo bien
  - 🟡 Amarillo (80-99%): Alerta
  - 🔴 Rojo (100%+): Límite excedido

### 🔔 Alertas de Presupuesto

Recibirás notificaciones cuando:
- Alcances el umbral configurado (ej: 80%)
- Excedas el 100% del presupuesto

Ejemplo:
- Presupuesto: $5,000
- Umbral: 80%
- Alerta en: $4,000 (80% de $5,000)

### ✏️ Gestionar Presupuestos

**Editar**:
1. Toca el presupuesto
2. Modifica monto, período o umbral
3. Guarda cambios

**Desactivar**:
- Desliza y toca "Desactivar"
- El presupuesto se pausa sin eliminar datos

**Eliminar**:
- Desliza y toca "Eliminar"
- Confirma la acción

---

## 6. Transacciones Recurrentes

Automatiza transacciones que se repiten regularmente.

### 🔄 ¿Qué son las Transacciones Recurrentes?

Son gastos o ingresos que ocurren de forma periódica y se registran automáticamente.

**Ejemplos**:
- 🏠 Renta mensual: $8,000 cada mes
- 💡 Luz: $500 cada mes
- 🚗 Gasolina: $1,200 semanal
- 💰 Salario: $15,000 quincenal

### ➕ Crear Transacción Recurrente

1. Ve a **"Recurrentes"** en el menú
2. Toca **"+ Nueva Recurrente"**
3. Configura:
   - **Tipo**: Gasto o Ingreso
   - **Monto**: Cantidad fija
   - **Categoría**: Selecciona categoría
   - **Frecuencia**: Elige una:
     - ⏱️ **Diaria**: Cada 24 horas
     - 📅 **Semanal**: Cada 7 días
     - 📆 **Quincenal**: Cada 15 días
     - 🗓️ **Mensual**: Mismo día cada mes
     - 📅 **Anual**: Mismo día cada año
   - **Fecha de Inicio**: Primera ejecución
   - **Fecha de Fin** (opcional): Cuándo termina
   - **Nota** (opcional): Descripción

4. Toca **"Crear"**

### ⚙️ Funcionamiento Automático

- La app verifica **diariamente** si hay transacciones pendientes
- Crea automáticamente las transacciones cuando llega la fecha
- Actualiza la **próxima ejecución** automáticamente
- Si tiene fecha de fin, se desactiva al terminar

**Ejemplo**:
- Renta configurada para día 1 de cada mes
- Monto: $8,000
- El 1 de cada mes se crea automáticamente la transacción
- Próxima ejecución: 1 del siguiente mes

### 📋 Ver Próximas Ejecuciones

La pantalla muestra:
- **Listado de recurrentes activas**
- **Próxima ejecución**: Fecha exacta
- **Última ejecución**: Última vez que se ejecutó
- **Frecuencia**: Con qué periodicidad

### ✏️ Gestionar Recurrentes

**Editar**:
- Modifica monto, categoría o frecuencia
- Los cambios aplican a futuras ejecuciones

**Pausar**:
- Desactiva temporalmente
- Puedes reactivar después

**Eliminar**:
- Elimina la configuración
- Las transacciones ya creadas permanecen

---

## 7. Reportes y Analytics

Analiza tus finanzas con reportes detallados y visualizaciones.

### 📊 Comparación Mensual

**Ubicación**: Pantalla de Analytics

Muestra una comparación de los últimos 6 meses:

| Mes | Ingresos | Gastos | Balance | Cambio |
|-----|----------|--------|---------|--------|
| Ene | $20,000 | $15,000 | $5,000 | - |
| Feb | $20,000 | $16,000 | $4,000 | -20% |
| Mar | $22,000 | $14,000 | $8,000 | +100% |

**Cambio %**: Variación del balance respecto al mes anterior
- 🟢 Positivo: Mejoraste
- 🔴 Negativo: Empeoró

### 📈 Tendencias por Categoría

Visualiza cómo varían tus gastos en cada categoría mes a mes.

**Ejemplo - Comida**:
```
Ene: $3,000
Feb: $3,500 ↑
Mar: $2,800 ↓
Abr: $3,200 ↑
```

Te ayuda a identificar:
- Categorías donde gastas más
- Tendencias crecientes o decrecientes
- Meses atípicos

### 📅 Patrones por Día de la Semana

Descubre en qué días gastas más:

| Día | Promedio | Transacciones |
|-----|----------|---------------|
| Lunes | $450 | 12 |
| Viernes | $800 | 18 |
| Sábado | $1,200 | 25 |

**Utilidad**:
- Identificar días de mayor gasto
- Planificar compras
- Establecer límites diarios

### 📊 Estadísticas Mensuales

Para cada mes, obtienes:

**Resumen**:
- Total de ingresos
- Total de gastos
- Balance final
- Promedio por transacción
- Cantidad de transacciones

**Categoría Top**:
- Categoría con más gasto
- Monto total gastado
- Porcentaje del total
- Ejemplo: "Comida - $4,500 (30%)"

### 🔮 Proyección del Mes

Basándose en tu ritmo actual de gasto:

```
Hoy: Día 15 del mes
Gastado: $8,000
Promedio diario: $533
Proyección fin de mes: $16,000
```

Te ayuda a:
- Saber si vas bien con tu presupuesto
- Ajustar gastos antes de fin de mes
- Tomar decisiones informadas

### 🏆 Top Categorías

Muestra las 5 categorías donde más gastas:

1. 🍔 Comida - $4,500 (30%)
2. 🚗 Transporte - $3,000 (20%)
3. 🏠 Vivienda - $8,000 (53%)
4. 💡 Servicios - $1,500 (10%)
5. 🎉 Entretenimiento - $1,000 (7%)

**Visualización**:
- Barras de progreso proporcionales
- Porcentajes del total
- Códigos de color por categoría

---

## 8. Backup y Restauración

Protege tus datos con el sistema de respaldo automático.

### 💾 ¿Qué se Respalda?

El backup incluye **TODOS** tus datos:
- ✅ Transacciones
- ✅ Categorías personalizadas
- ✅ Presupuestos
- ✅ Transacciones recurrentes
- ❌ Usuario y contraseña (por seguridad)

### 🔄 Backup Automático

La app crea backups automáticamente:
- **Frecuencia**: Cada 7 días
- **Cantidad**: Mantiene los últimos 5
- **Formato**: JSON
- **Ubicación**: Carpeta de documentos

No necesitas hacer nada, ¡está todo automatizado!

### 📱 Crear Backup Manual

1. Ve a **Configuración**
2. Toca **"Crear Backup"**
3. Espera confirmación
4. El archivo se guarda automáticamente

**Nombre del archivo**:
`expense_tracker_backup_[timestamp].json`

Ejemplo: `expense_tracker_backup_1704063600000.json`

### 📤 Compartir Backup

Para guardar el backup fuera del dispositivo:

1. Crea un backup manual
2. Toca **"Compartir Backup"**
3. Elige dónde enviarlo:
   - 📧 Email
   - ☁️ Google Drive
   - 💬 WhatsApp
   - 📱 AirDrop (iOS)
   - Cualquier app de compartir

**Recomendación**: Envíalo a tu email o nube personal.

### 📥 Restaurar desde Backup

**⚠️ ADVERTENCIA**: Restaurar **reemplazará todos tus datos actuales**.

**Pasos**:
1. Ve a **Configuración**
2. Toca **"Restaurar Backup"**
3. Selecciona el archivo JSON
4. Confirma la acción
5. La app se reiniciará con los datos restaurados

**Qué hacer antes**:
- Crea un backup actual (por si acaso)
- Verifica que el archivo es válido
- Lee la advertencia completa

### 📋 Historial de Backups

Puedes ver:
- Fecha de cada backup
- Tamaño del archivo
- Cantidad de transacciones

Acceso: **Configuración → Ver Historial de Backups**

---

## 9. Exportación de Datos

Exporta tus datos en diferentes formatos para análisis o impresión.

### 📄 Formatos Disponibles

La app soporta **3 formatos**:

#### 1. 📊 CSV (Comma-Separated Values)

**Mejor para**:
- Abrir en Excel o Google Sheets
- Análisis con otras herramientas
- Importar a otros sistemas

**Contenido**:
```csv
Fecha,Tipo,Categoría,Monto,Nota,Fecha Creación
2024-01-15,GASTO,Comida,450.00,"Supermercado",2024-01-15
2024-01-16,INGRESO,Salario,15000.00,"Pago quincenal",2024-01-16
```

**Incluye al final**:
- Total de ingresos
- Total de gastos
- Balance

#### 2. 📋 JSON (JavaScript Object Notation)

**Mejor para**:
- Desarrolladores
- Backup técnico
- Integración con apps
- Análisis programático

**Estructura**:
```json
{
  "metadata": {
    "exportDate": "2024-01-20T10:30:00Z",
    "transactionCount": 156,
    "dateRange": { "start": "2024-01-01", "end": "2024-01-20" }
  },
  "summary": {
    "totalIncome": 30000,
    "totalExpenses": 22500
  },
  "transactions": [...]
}
```

#### 3. 🎨 HTML (Reporte Visual)

**Mejor para**:
- Imprimir reportes
- Presentaciones
- Enviar por email
- Ver en navegador

**Características**:
- Diseño profesional y moderno
- Colores del tema de la app
- Tarjetas de resumen visual
- Gráfico de gastos por categoría con barras
- Tabla completa de transacciones
- Optimizado para impresión
- Responsive (se adapta a cualquier tamaño)

**Secciones incluidas**:
1. Header con fecha de generación
2. Resumen (3 tarjetas grandes):
   - Total Ingresos (verde)
   - Total Gastos (rojo)
   - Balance (verde/rojo según signo)
3. Gastos por Categoría:
   - Lista con íconos
   - Barras de progreso visuales
   - Porcentajes
   - Montos
4. Detalle de Transacciones:
   - Tabla completa
   - Categorías con badges de colores
   - Formato de fechas localizado

### 📤 Cómo Exportar

1. Ve a **Configuración** o **Transacciones**
2. Toca **"Exportar Datos"**
3. Selecciona el **formato** (CSV, JSON o HTML)
4. **(Opcional)** Filtra por **rango de fechas**:
   - Fecha inicio
   - Fecha fin
5. Toca **"Exportar"**
6. Elige dónde compartir:
   - Email
   - Guardar en archivos
   - Enviar por mensaje
   - Google Drive / Dropbox
   - Imprimir (si es HTML)

### 📅 Filtros de Exportación

Puedes exportar solo lo que necesitas:

**Por fecha**:
- Último mes
- Último trimestre
- Año completo
- Rango personalizado

**Ejemplo**:
- Del 1 de enero al 31 de marzo
- Solo febrero 2024
- Últimos 6 meses

### 🎯 Casos de Uso

**Excel/Sheets (CSV)**:
1. Exporta en CSV
2. Abre en Excel
3. Crea tablas dinámicas
4. Genera gráficos personalizados

**Reportes Visuales (HTML)**:
1. Exporta en HTML
2. Abre en navegador
3. Imprime o guarda como PDF
4. Comparte por email

**Backup Técnico (JSON)**:
1. Exporta en JSON
2. Guarda en tu computadora
3. Importa en otra app
4. Procesa con scripts

---

## 10. Configuración

Personaliza la app según tus necesidades.

### 👤 Perfil

- **Ver tu nombre**: Nombre completo registrado
- **Email**: Correo electrónico de la cuenta
- **Editar perfil**: Cambiar nombre (próximamente)
- **Cambiar contraseña**: Actualizar contraseña (próximamente)

### 🎨 Categorías

- Ver todas las categorías
- Crear nuevas categorías
- Editar categorías existentes
- Eliminar categorías sin uso

**Acceso**: Configuración → Categorías

### 💾 Backup y Datos

- **Crear Backup**: Backup manual instantáneo
- **Restaurar Backup**: Desde archivo
- **Ver Historial**: Últimos backups creados
- **Exportar Datos**: En CSV, JSON o HTML
- **Auto-backup**: Activado por defecto (cada 7 días)

### 🔔 Notificaciones (Próximamente)

- Alertas de presupuesto
- Recordatorios de transacciones recurrentes
- Resumen semanal
- Resumen mensual

### 🌙 Tema (Próximamente)

- Modo claro
- Modo oscuro
- Automático (según sistema)

### 📊 Preferencias

- Moneda: MXN (Peso Mexicano)
- Formato de fecha: DD/MM/AAAA
- Primer día de la semana: Lunes
- Idioma: Español

### 🔒 Seguridad

- **Rate Limiting**: Activo (5 intentos/minuto)
- **Encriptación**: Contraseñas con SHA-256 + salt
- **Sesión**: Se mantiene activa hasta cerrar sesión
- **Datos locales**: Todo almacenado en tu dispositivo

### 📱 Información de la App

- Versión: 1.0.0
- Base de datos: SQLite local
- Tests: 81 tests pasando
- Cobertura: 85%+ en código crítico

### 🚪 Cerrar Sesión

1. Ve a **Configuración**
2. Desplázate hasta abajo
3. Toca **"Cerrar Sesión"**
4. Confirma la acción

**Nota**: Tus datos permanecen guardados localmente.

---

## 🎯 Flujos de Trabajo Recomendados

### 📅 Uso Diario

1. **Mañana**:
   - Revisa el resumen del día anterior
   - Verifica transacciones recurrentes ejecutadas

2. **Durante el día**:
   - Registra gastos inmediatamente
   - Usa notas para recordar detalles

3. **Noche**:
   - Revisa transacciones del día
   - Verifica que no falte ninguna

### 📊 Revisión Semanal

1. **Domingo por la noche**:
   - Revisa el resumen de la semana
   - Compara con semanas anteriores
   - Ajusta presupuestos si es necesario
   - Planifica la próxima semana

### 📈 Revisión Mensual

1. **Último día del mes**:
   - Revisa estadísticas mensuales
   - Compara con presupuestos
   - Analiza categorías con más gasto
   - Exporta reporte HTML
   - Planifica el siguiente mes

2. **Primer día del mes nuevo**:
   - Crea/ajusta presupuestos
   - Revisa transacciones recurrentes
   - Establece metas financieras

### 💾 Backup Regular

1. **Una vez al mes**:
   - Crea backup manual
   - Comparte a tu email
   - Guarda en la nube (Drive, Dropbox)

2. **Antes de cambiar de dispositivo**:
   - Crear backup
   - Compartir a email
   - Instalar app en nuevo dispositivo
   - Restaurar backup

---

## 💡 Consejos y Trucos

### 🎯 Maximiza la Utilidad de la App

1. **Sé constante**: Registra TODAS tus transacciones
2. **Usa categorías**: Ayudan a identificar patrones
3. **Agrega notas**: Te recordarán el contexto después
4. **Revisa presupuestos**: Ajústalos según tu realidad
5. **Aprovecha recurrentes**: Automatiza lo predecible
6. **Analiza reportes**: Toma decisiones basadas en datos

### 📊 Mejores Prácticas

**Categorización**:
- Usa categorías generales, no muy específicas
- Ejemplo: "Comida" en vez de "Desayuno", "Almuerzo", "Cena"
- Crea subcategorías solo si es necesario

**Presupuestos**:
- Empieza conservador, ajusta después
- Revisa mensualmente
- Usa umbrales de alerta realistas (70-85%)

**Transacciones Recurrentes**:
- Solo para gastos/ingresos FIJOS
- Revisa que se ejecuten correctamente
- Ajusta montos si cambian

**Notas**:
- Breves pero descriptivas
- Incluye lugar o persona si es relevante
- Ejemplo: "Cena con Juan - Restaurante X"

### ⚠️ Qué Evitar

❌ **No registres gastos semanas después**: Perderás precisión
❌ **No uses categorías "Otros" para todo**: Pierdes el análisis
❌ **No ignores las alertas de presupuesto**: Para eso están
❌ **No olvides hacer backups**: Protege tus datos
❌ **No compartas tu contraseña**: Es personal y única

---

## 🆘 Soporte y Ayuda

### 📧 Contacto

Si tienes problemas o sugerencias:
- Email: [Tu email de soporte]
- Issues: GitHub Repository

### 🐛 Reportar un Bug

Incluye:
1. Descripción del problema
2. Pasos para reproducirlo
3. Capturas de pantalla
4. Versión de la app
5. Dispositivo y SO

### 💡 Sugerir una Función

Comparte:
1. Descripción de la función
2. Por qué sería útil
3. Cómo debería funcionar

---

## 🔄 Actualizaciones Futuras

### En Desarrollo

- 🌙 Modo oscuro
- 🔔 Notificaciones push
- 📊 Más gráficos y visualizaciones
- 🏦 Múltiples cuentas bancarias
- 💱 Soporte multi-moneda
- 📱 Widget para pantalla principal
- 🔄 Sincronización en la nube
- 📸 Escaneo de recibos

---

## ✅ Checklist de Inicio Rápido

Para empezar a usar la app efectivamente:

- [ ] Crea tu cuenta con contraseña segura
- [ ] Revisa las categorías pre-configuradas
- [ ] Crea 1-2 categorías personalizadas si necesitas
- [ ] Registra tus transacciones de la última semana
- [ ] Crea presupuestos para tus categorías principales
- [ ] Configura transacciones recurrentes (renta, servicios)
- [ ] Crea tu primer backup
- [ ] Comparte el backup a tu email
- [ ] Revisa el dashboard para ver tus primeras estadísticas

---

## 📝 Glosario

- **Transacción**: Cualquier gasto o ingreso registrado
- **Categoría**: Clasificación de transacciones (Comida, Transporte, etc.)
- **Presupuesto**: Límite de gasto para una categoría en un período
- **Recurrente**: Transacción que se repite automáticamente
- **Balance**: Diferencia entre ingresos y gastos
- **Backup**: Copia de seguridad de todos tus datos
- **Exportar**: Guardar datos en un formato externo (CSV, JSON, HTML)
- **Analytics**: Análisis y reportes de tus finanzas
- **Rate Limiting**: Límite de intentos de login para seguridad

---

## 🎉 ¡Listo para Empezar!

Ahora que conoces todas las funciones, estás listo para tomar control de tus finanzas.

**Recuerda**: La clave del éxito financiero es la **constancia** y el **análisis** de tus datos.

¡Disfruta usando Expense Tracker! 💰📊

---

*Última actualización: Enero 2025*
*Versión del manual: 1.0*
