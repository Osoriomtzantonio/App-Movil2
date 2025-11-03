# 📤 Guía para Subir el Proyecto a GitHub

Esta guía te ayudará a compartir el proyecto **Expense Tracker** con tu compañero de equipo en GitHub.

## 🚀 Pasos Rápidos

### 1. Crear Repositorio en GitHub

1. Ve a [GitHub.com](https://github.com)
2. Haz clic en el botón **"+"** (arriba a la derecha)
3. Selecciona **"New repository"**

**Configuración del repositorio**:
- **Repository name**: `expense-tracker-app` (o el nombre que prefieras)
- **Description**: "App móvil de finanzas personales con React Native y Expo"
- **Visibility**:
  - ✅ **Private**: Solo tú y tu compañero pueden verlo
  - ⬜ **Public**: Cualquiera puede verlo
- **NO marques**:
  - ⬜ Add a README file
  - ⬜ Add .gitignore
  - ⬜ Choose a license

(Ya tenemos estos archivos localmente)

4. Haz clic en **"Create repository"**

### 2. Conectar tu Proyecto Local con GitHub

GitHub te mostrará una página con instrucciones. Copia la URL que aparece (algo como):
```
https://github.com/TU_USUARIO/expense-tracker-app.git
```

Ahora ejecuta estos comandos en tu terminal (dentro de la carpeta del proyecto):

```bash
# Verificar que el commit se hizo correctamente
git log --oneline

# Agregar el repositorio remoto
git remote add origin https://github.com/TU_USUARIO/expense-tracker-app.git

# Verificar que se agregó correctamente
git remote -v

# Subir el código a GitHub
git push -u origin master
```

**Si te pide autenticación**:
- **Username**: Tu usuario de GitHub
- **Password**:
  - ⚠️ NO uses tu contraseña de GitHub
  - Usa un **Personal Access Token** (ver sección abajo)

### 3. Crear Personal Access Token (si es necesario)

Si GitHub te pide autenticación:

1. Ve a GitHub → **Settings** (tu perfil)
2. En el menú izquierdo, baja hasta **Developer settings**
3. Haz clic en **Personal access tokens** → **Tokens (classic)**
4. Clic en **"Generate new token (classic)"**
5. Configuración:
   - **Note**: "Expense Tracker - Push access"
   - **Expiration**: 90 días (o lo que prefieras)
   - **Scopes**: Marca solo ✅ **repo** (acceso completo a repositorios)
6. Haz clic en **"Generate token"**
7. **¡COPIA EL TOKEN AHORA!** (no podrás verlo después)
8. Usa este token como contraseña cuando Git te lo pida

**Guardar credenciales** (opcional):
```bash
git config --global credential.helper store
```
Esto guardará tus credenciales para no pedirlas cada vez.

### 4. Verificar que se Subió Correctamente

1. Ve a tu repositorio en GitHub
2. Deberías ver todos los archivos:
   - ✅ `src/` (todo el código fuente)
   - ✅ `README.md` (documentación)
   - ✅ `MANUAL_USUARIO.md` (manual completo)
   - ✅ `package.json`
   - ✅ Y todos los demás archivos

3. Verifica el commit:
   - Debe aparecer el mensaje que pusimos
   - Con las 3 fases implementadas
   - Y la lista completa de características

## 👥 Agregar a tu Compañero como Colaborador

### Opción 1: Repositorio Privado (Recomendado para proyectos escolares)

1. Ve a tu repositorio en GitHub
2. Haz clic en **"Settings"** (pestaña arriba)
3. En el menú izquierdo, clic en **"Collaborators"**
4. Puede pedirte tu contraseña de GitHub
5. Haz clic en **"Add people"**
6. Escribe el **username** o **email** de tu compañero
7. Selecciónalo de la lista
8. Haz clic en **"Add [nombre] to this repository"**

Tu compañero recibirá un email con la invitación.

**Permisos**:
- **Write**: Puede hacer push (subir código)
- **Admin**: Control total (no recomendado para compañeros)

### Opción 2: Repositorio Público

Si hiciste el repo público, tu compañero puede:
1. **Clonar** directamente (solo lectura)
2. **Fork** para tener su propia copia
3. **Pull Request** para contribuir

## 💻 Tu Compañero: Cómo Clonar el Proyecto

Una vez que acepte la invitación, debe hacer:

```bash
# 1. Navegar a la carpeta donde quiere el proyecto
cd ~/Proyectos

# 2. Clonar el repositorio
git clone https://github.com/TU_USUARIO/expense-tracker-app.git

# 3. Entrar a la carpeta
cd expense-tracker-app

# 4. Instalar dependencias
npm install

# 5. Iniciar el proyecto
npm start
```

## 🔄 Flujo de Trabajo en Equipo

### Configuración Inicial (Solo una vez)

```bash
# Configurar nombre y email
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@ejemplo.com"

# Verificar configuración
git config --list
```

### Antes de Empezar a Trabajar (Siempre)

```bash
# Actualizar código con los cambios del equipo
git pull origin master
```

### Después de Hacer Cambios

```bash
# 1. Ver qué archivos modificaste
git status

# 2. Ver las diferencias
git diff

# 3. Agregar archivos al commit
git add src/archivo-modificado.ts
# O agregar todos los cambios
git add .

# 4. Hacer commit con mensaje descriptivo
git commit -m "Add: Nueva funcionalidad X"
# o
git commit -m "Fix: Corrección de bug en Y"
# o
git commit -m "Update: Mejora en componente Z"

# 5. Subir cambios a GitHub
git push origin master
```

### Buenas Prácticas

✅ **Hacer commits frecuentes**: Cada cambio lógico
✅ **Mensajes claros**: Describe qué hiciste y por qué
✅ **Pull antes de push**: Evita conflictos
✅ **Probar antes de commit**: Asegúrate que funcione
✅ **Usar ramas** (opcional pero recomendado):

```bash
# Crear rama para nueva feature
git checkout -b feature/nueva-funcionalidad

# Hacer cambios y commits
git add .
git commit -m "Add: Nueva funcionalidad"

# Subir rama
git push origin feature/nueva-funcionalidad

# En GitHub, crear Pull Request
```

## 🔧 Comandos Git Útiles

### Ver Historial
```bash
# Ver commits
git log

# Ver commits en una línea
git log --oneline

# Ver últimos 5 commits
git log --oneline -5

# Ver cambios de un commit específico
git show COMMIT_HASH
```

### Deshacer Cambios
```bash
# Descartar cambios en un archivo (no guardado)
git restore archivo.ts

# Deshacer el último commit (mantener cambios)
git reset --soft HEAD~1

# Deshacer el último commit (eliminar cambios)
git reset --hard HEAD~1
```

### Ramas
```bash
# Ver ramas
git branch

# Crear rama
git checkout -b nombre-rama

# Cambiar de rama
git checkout nombre-rama

# Eliminar rama local
git branch -d nombre-rama
```

### Sincronización
```bash
# Ver estado de sincronización
git status

# Ver repositorios remotos
git remote -v

# Traer cambios sin aplicar
git fetch origin

# Traer y aplicar cambios
git pull origin master
```

## 🚨 Resolver Conflictos

Si al hacer `git pull` hay conflictos:

1. Git te dirá qué archivos tienen conflicto
2. Abre los archivos marcados
3. Busca las líneas con `<<<<<<<`, `=======`, `>>>>>>>`
4. Decide qué código mantener
5. Elimina los marcadores
6. Guarda el archivo
7. Agrégalo al commit:
```bash
git add archivo-con-conflicto.ts
git commit -m "Fix: Resolver conflicto en archivo.ts"
git push origin master
```

## 📝 Estructura de Commits

Usa prefijos claros:

- **Add**: Nueva característica o archivo
  - `Add: Sistema de presupuestos`
  - `Add: Test para validators`

- **Fix**: Corrección de bugs
  - `Fix: Error en cálculo de balance`
  - `Fix: Crash al eliminar transacción`

- **Update**: Mejora de funcionalidad existente
  - `Update: Mejorar validación de email`
  - `Update: Optimizar queries de base de datos`

- **Refactor**: Reorganización de código
  - `Refactor: Separar lógica de exportación`
  - `Refactor: Mejorar estructura de componentes`

- **Docs**: Documentación
  - `Docs: Actualizar README con nuevas features`
  - `Docs: Agregar comentarios a funciones`

- **Test**: Agregar o modificar tests
  - `Test: Agregar tests para authService`
  - `Test: Mejorar cobertura de validators`

## 📚 Recursos Adicionales

### Documentación
- [Git Handbook](https://guides.github.com/introduction/git-handbook/)
- [GitHub Docs](https://docs.github.com/es)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)

### Tutoriales
- [Learn Git Branching](https://learngitbranching.js.org/?locale=es_ES) (interactivo)
- [GitHub Skills](https://skills.github.com/)
- [Git Inmersión](https://gitimmersion.com/lab_01.html)

### Herramientas
- [GitHub Desktop](https://desktop.github.com/) - Cliente gráfico
- [GitKraken](https://www.gitkraken.com/) - Cliente gráfico avanzado
- [VS Code Git](https://code.visualstudio.com/docs/editor/versioncontrol) - Integración en VS Code

## ⚡ Comandos Rápidos de Referencia

```bash
# Clonar repositorio
git clone URL

# Actualizar código
git pull

# Ver cambios
git status
git diff

# Hacer commit
git add .
git commit -m "mensaje"
git push

# Crear rama
git checkout -b nombre-rama

# Cambiar de rama
git checkout nombre-rama

# Ver historial
git log --oneline

# Deshacer cambios
git restore archivo.ts
```

## 🎓 Consejos para Trabajo en Equipo

1. **Comunicación**: Avísale a tu compañero cuando hagas cambios grandes
2. **Pull frecuente**: Actualiza tu código varias veces al día
3. **Commits pequeños**: Es mejor hacer varios commits pequeños que uno gigante
4. **Probar localmente**: Antes de hacer push, asegúrate que todo funciona
5. **Usar ramas**: Para features grandes, crea una rama separada
6. **Code Review**: Revisen el código del otro antes de mezclarlo
7. **Documentar**: Si cambias algo importante, actualiza el README

## 🆘 Problemas Comunes

### "Permission denied"
- Verifica que estés autenticado
- Usa Personal Access Token en vez de contraseña
- Verifica que tienes permisos en el repo

### "Failed to push"
- Haz `git pull` primero
- Resuelve conflictos si los hay
- Intenta push de nuevo

### "Merge conflict"
- Abre los archivos con conflicto
- Resuelve manualmente
- Haz commit de la resolución

### "Untracked files"
- Archivos nuevos que no están en git
- Usa `git add` para incluirlos
- O agrégalos a `.gitignore` si no deben subirse

## ✅ Checklist Final

Antes de compartir con tu compañero, verifica:

- [ ] El README.md está actualizado
- [ ] Todos los archivos importantes están en el repo
- [ ] El .gitignore está correctamente configurado
- [ ] Los tests pasan (`npm test`)
- [ ] No hay errores de TypeScript (`npx tsc --noEmit`)
- [ ] El proyecto corre correctamente (`npm start`)
- [ ] Has agregado a tu compañero como colaborador
- [ ] Le compartiste la URL del repositorio
- [ ] Le explicaste cómo clonar y configurar

---

## 📞 Necesitas Ayuda?

Si tienes problemas:
1. Busca el error en Google + "github"
2. Consulta la [documentación oficial](https://docs.github.com/es)
3. Pregunta en [Stack Overflow](https://stackoverflow.com/questions/tagged/git)

**¡Éxito con tu proyecto!** 🚀

