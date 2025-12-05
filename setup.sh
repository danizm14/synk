#!/bin/bash

# Script de configuración del entorno para Synk

echo "🔬 Configurando entorno para Synk..."

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Por favor instala Node.js 20.10.0 o superior."
    exit 1
fi

NODE_VERSION=$(node -v)
echo "✅ Node.js encontrado: $NODE_VERSION"

# Verificar npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm no está instalado."
    exit 1
fi

NPM_VERSION=$(npm -v)
echo "✅ npm encontrado: $NPM_VERSION"

# Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencias instaladas correctamente"
    echo ""
    echo "🚀 Para iniciar el servidor de desarrollo, ejecuta:"
    echo "   npm run dev"
    echo ""
    echo "📖 La aplicación estará disponible en http://localhost:3000"
else
    echo "❌ Error al instalar dependencias"
    exit 1
fi





