#!/bin/bash
set -e

echo "🔧 Starting PostgreSQL database setup..."
echo ""

# Start PostgreSQL
echo "1️⃣ Starting PostgreSQL service..."
sudo service postgresql start
sleep 2

# Check if running
if pg_isready -h localhost -p 5432 > /dev/null 2>&1; then
    echo "✅ PostgreSQL is running"
else
    echo "❌ Failed to start PostgreSQL"
    exit 1
fi

# Create database if it doesn't exist
echo ""
echo "2️⃣ Creating database..."
sudo -u postgres psql -tc "SELECT 1 FROM pg_database WHERE datname = 'travel_portfolio'" | grep -q 1 || \
    sudo -u postgres psql -c "CREATE DATABASE travel_portfolio;"
echo "✅ Database ready"

# Create user if doesn't exist
echo ""
echo "3️⃣ Setting up database user..."
sudo -u postgres psql -tc "SELECT 1 FROM pg_user WHERE usename = 'postgres'" | grep -q 1 && \
    sudo -u postgres psql -c "ALTER USER postgres WITH PASSWORD 'password';"
echo "✅ User configured"

# Run migrations
echo ""
echo "4️⃣ Running Prisma migrations..."
cd "$(dirname "$0")/.."
npx prisma migrate deploy
echo "✅ Migrations complete"

# Create admin user
echo ""
echo "5️⃣ Creating admin user..."
node scripts/create-admin.js
echo "✅ Admin user created"

echo ""
echo "🎉 Database setup complete!"
echo ""
echo "You can now run: npm run dev"
echo "Then visit: http://localhost:3000/admin/login"
echo ""
echo "Admin credentials:"
echo "Email: admin@example.com"
echo "Password: admin123"
