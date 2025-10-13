#!/bin/bash

# Environment Rotate Script
# This script rotates the dotenvx environment and updates macOS keychain

set -e

echo "🔄 Starting environment rotation..."
echo "⚠️  Remember to decrypt other projects' .env files before key rotation to avoid losing access to them."

read -p "Are you sure you want to rotate the environment? (y/N): " rotate_confirm
if [[ "$rotate_confirm" != "y" ]]; then
  echo "❌ Operation cancelled."
  exit 1
fi

if [[ ! -f .env ]]; then
  echo "❌ .env file not found. Aborting."
  exit 1
fi

echo "📖 Decrypting current environment..."
npx dotenvx decrypt

read -p "Would you like to back up your existing .env file? (y/N): " backup_confirm
backup_confirm=${backup_confirm:-n}
if [[ "$backup_confirm" == "y" || "$backup_confirm" == "Y" ]]; then
  cp .env .env.backup
  echo "🛟 Backup of .env saved as .env.backup"
fi

echo "🔐 Backing up current keys..."
if [[ -n "$DOTENV_PUBLIC_KEY" && -n "$DOTENV_PRIVATE_KEY" ]]; then
  security add-generic-password -a "$USER" -s "BACKUP_DOTENV_PUBLIC_KEY" -w "$DOTENV_PUBLIC_KEY" -U
  security add-generic-password -a "$USER" -s "BACKUP_DOTENV_PRIVATE_KEY" -w "$DOTENV_PRIVATE_KEY" -U
else
  echo "⚠️  No existing keys found in environment, skipping backup"
fi

echo "🧹 Removing existing DOTENV_PUBLIC_KEY and DOTENV_PRIVATE_KEY from .env and shell environment..."
sed -i '' '/DOTENV_PUBLIC_KEY=/d' .env
unset DOTENV_PUBLIC_KEY
unset DOTENV_PRIVATE_KEY

echo "🔒 Encrypting environment..."
npx dotenvx encrypt

echo "📝 Generating .env.example file..."
npx dotenvx ext genexample

echo "🔐 Fetching new keypair..."
KEYPAIR_OUTPUT=$(npx dotenvx keypair)
PRIVATE_KEY=$(echo "$KEYPAIR_OUTPUT" | jq -r '.DOTENV_PRIVATE_KEY')
PUBLIC_KEY=$(echo "$KEYPAIR_OUTPUT" | jq -r '.DOTENV_PUBLIC_KEY')

if [[ -z "$PRIVATE_KEY" || "$PRIVATE_KEY" == "null" || -z "$PUBLIC_KEY" || "$PUBLIC_KEY" == "null" ]]; then
  echo "❌ Failed to extract keys from keypair output."
  echo "Raw output was:"
  echo "$KEYPAIR_OUTPUT"
  exit 1
fi

echo "🔐 Updating macOS keychain with new private keys..."
security add-generic-password -a "$USER" -s "DOTENV_PRIVATE_KEY" -w "$PRIVATE_KEY" -U
security add-generic-password -a "$USER" -s "DOTENV_PUBLIC_KEY" -w "$PUBLIC_KEY" -U

echo "⏳ Waiting for .env.keys file to be generated..."
MAX_ATTEMPTS=60
COUNTER=0
echo -n "Waiting..."
while [[ ! -f .env.keys && $COUNTER -lt $MAX_ATTEMPTS ]]; do
  sleep 1
  COUNTER=$((COUNTER + 1))
  echo -n "."
done
echo ""


echo "🗑️  Removing .env.keys file if it exists..."
if [[ -f .env.keys ]]; then
  rm .env.keys
  echo ".env.keys file removed"
else
  echo "⚠️ No .env.keys file found - remove manually after rotation!"
fi

echo "🧹 Cleaning up .env file..."
sed -i '' '/^DOTENV_PUBLIC_KEY=/d' .env
sed -i '' '/^#/d' .env
sed -i '' '/^$/d' .env

echo "🧹 Cleaning up .env.example file..."
sed -i '' '/^DOTENV_PUBLIC_KEY=/d' .env.example
sed -i '' '/^#/d' .env.example
sed -i '' '/^$/d' .env.example


echo "✅ Environment rotation completed successfully!"
echo ""
echo "🔍 If you want to verify your dotenvx setup, run these commands:"
echo ""
echo "If you haven't already, set the following environment variables in your shell (zsh) add them to your .zshrc file:"
echo ""
echo "export DOTENV_PUBLIC_KEY=\$(security find-generic-password -a \"\$USER\" -s \"DOTENV_PUBLIC_KEY\" -w)"
echo "export DOTENV_PRIVATE_KEY=\$(security find-generic-password -a \"\$USER\" -s \"DOTENV_PRIVATE_KEY\" -w)"
echo ""
echo "Always remember to reload your shell configuration:"
echo "⚠️ source ~/.zshrc"
echo ""
echo "Display keys from macOS keychain:"
echo "security find-generic-password -a \"\$USER\" -s \"DOTENV_PUBLIC_KEY\" -w"
echo "security find-generic-password -a \"\$USER\" -s \"DOTENV_PRIVATE_KEY\" -w"
echo ""
echo "Display keys from environment variables:"
echo "echo \$DOTENV_PUBLIC_KEY"
echo "echo \$DOTENV_PRIVATE_KEY"
echo ""
echo "Check dotenvx keypair:"
echo ""
echo "npx dotenvx keypair"
echo ""
echo "Display backed up keys from macOS keychain:"
echo "security find-generic-password -a \"\$USER\" -s \"BACKUP_DOTENV_PUBLIC_KEY\" -w"
echo "security find-generic-password -a \"\$USER\" -s \"BACKUP_DOTENV_PRIVATE_KEY\" -w"
echo ""


