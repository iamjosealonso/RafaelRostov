#!/bin/bash
# Script para subir Rafael Rostov Website a GitHub
# Ejecutar: chmod +x setup_github.sh && ./setup_github.sh

echo "🚀 Configurando GitHub para Rafael Rostov Website"
echo "================================================="

# Verificar si git está instalado
if ! command -v git &> /dev/null; then
    echo "❌ Git no está instalado. Instálalo primero."
    exit 1
fi

echo "✅ Git encontrado"

# Inicializar repositorio si no existe
if [ ! -d .git ]; then
    echo "📁 Inicializando repositorio git..."
    git init
    echo "✅ Repositorio inicializado"
else
    echo "📁 Repositorio ya existe"
fi

# Agregar archivos
echo "📦 Agregando archivos..."
git add .
echo "✅ Archivos agregados"

# Hacer commit
echo "💾 Creando commit inicial..."
git commit -m "Initial commit: Rafael Rostov - Sitio web profesional RRHH & Tecnología

- Diseño moderno con paleta negro/azul oscuro
- Video banner con algoritmos y programación
- 5 servicios RRHH + 5 servicios Tecnología
- Mapa interactivo de Manhattan
- WhatsApp integrado
- Responsive completo
- Animaciones avanzadas"

echo "✅ Commit creado"

echo ""
echo "🎯 PASOS MANUALES REQUERIDOS:"
echo "============================"
echo "1. Ve a https://github.com/new"
echo "2. Crea repositorio con nombre: rafael-rostov-website"
echo "3. NO marques 'Initialize with README'"
echo "4. Copia la URL del repositorio"
echo ""

echo "📝 Luego ejecuta estos comandos (reemplaza TU-USUARIO):"
echo "git remote add origin https://github.com/TU-USUARIO/rafael-rostov-website.git"
echo "git branch -M main"
echo "git push -u origin main"
echo ""

echo "🔄 Para commits futuros:"
echo "git add ."
echo "git commit -m 'Descripción del cambio'"
echo "git push"
echo ""

echo "✅ ¡Listo para subir a GitHub!"
