# Guía de Instalación - Synk

## Paso 1: Instalar Node.js

### Windows

1. **Descarga Node.js:**
   - Ve a [https://nodejs.org/](https://nodejs.org/)
   - Descarga la versión LTS (Long Term Support) - recomendada 20.10.0 o superior
   - Elige el instalador para Windows (.msi)

2. **Instala Node.js:**
   - Ejecuta el archivo descargado
   - Sigue el asistente de instalación (acepta todas las opciones por defecto)
   - Asegúrate de marcar la opción "Add to PATH" si está disponible

3. **Verifica la instalación:**
   - Abre PowerShell o CMD
   - Ejecuta:
   ```powershell
   node -v
   npm -v
   ```
   - Deberías ver las versiones instaladas

### Alternativa: Usando Chocolatey (Windows)

Si tienes Chocolatey instalado:
```powershell
choco install nodejs-lts
```

### Alternativa: Usando Winget (Windows 10/11)

```powershell
winget install OpenJS.NodeJS.LTS
```

## Paso 2: Configurar el Proyecto

Una vez que Node.js esté instalado:

1. **Abre PowerShell en la carpeta del proyecto**

2. **Ejecuta el script de configuración:**
   ```powershell
   .\setup.ps1
   ```

   O manualmente:
   ```powershell
   npm install
   ```

## Paso 3: Ejecutar la Aplicación

```powershell
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

## Solución de Problemas

### Node.js no se reconoce como comando

1. Reinicia PowerShell/CMD después de instalar Node.js
2. Verifica que Node.js esté en el PATH:
   ```powershell
   $env:PATH
   ```
3. Si no aparece, reinstala Node.js asegurándote de marcar "Add to PATH"

### Error de permisos en PowerShell

Si el script de setup no se ejecuta:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Versión incorrecta de Node.js

El proyecto requiere Node.js 20.10.0 o superior. Verifica tu versión:
```powershell
node -v
```

Si necesitas cambiar de versión, considera usar:
- **nvm-windows**: [https://github.com/coreybutler/nvm-windows](https://github.com/coreybutler/nvm-windows)

## Comandos Útiles

- `npm install` - Instala todas las dependencias
- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Verifica el código con el linter





