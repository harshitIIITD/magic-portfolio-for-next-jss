#!/bin/bash
set -e

echo "🔧 Setting up travel_portfolio database..."
echo ""

# Create database
echo "📦 Creating database..."
sudo -u postgres psql -tc "SELECT 1 FROM pg_database WHERE datname = 'travel_portfolio'" | grep -q 1 || \
    sudo -u postgres psql -c "CREATE DATABASE travel_portfolio;"
echo "✅ Database created"

# Set password for postgres user
echo ""
echo "🔑 Setting postgres user password..."
sudo -u postgres psql -c "ALTER USER postgres WITH PASSWORD 'password';"
echo "✅ Password set"

echo ""
echo "🎉 Database setup complete!"
echo ""
echo "DATABASE_URL is: postgresql://postgres:password@localhost:5432/travel_portfolio?schema=public"
