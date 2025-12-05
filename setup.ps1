# Script de configuración del entorno para Synk (PowerShell)

Write-Host "🔬 Configurando entorno para Synk..." -ForegroundColor Cyan

# Verificar Node.js
try {
    $nodeVersion = node -v
    Write-Host "✅ Node.js encontrado: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js no está instalado. Por favor instala Node.js 20.10.0 o superior." -ForegroundColor Red
    exit 1
}

# Verificar npm
try {
    $npmVersion = npm -v
    Write-Host "✅ npm encontrado: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm no está instalado." -ForegroundColor Red
    exit 1
}

# Instalar dependencias
Write-Host "📦 Instalando dependencias..." -ForegroundColor Cyan
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Dependencias instaladas correctamente" -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 Para iniciar el servidor de desarrollo, ejecuta:" -ForegroundColor Yellow
    Write-Host "   npm run dev" -ForegroundColor White
    Write-Host ""
    Write-Host "📖 La aplicación estará disponible en http://localhost:3000" -ForegroundColor Cyan
} else {
    Write-Host "❌ Error al instalar dependencias" -ForegroundColor Red
    exit 1
}





