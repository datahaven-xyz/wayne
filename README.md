# DataHaven Dapp

## Development

```bash
pnpm install
```

```bash
pnpm run dev
```

## Environment variables with dotenvx (local development)

### Setup dotenvx

To use same keys for all projects, you can store them in macOS keychain.

> **⚠️ Before rotating keys globally, make sure to decrypt .env files in other projects to avoid losing access to them.**

#### First: Create global environment variables for dotenvx

For zsh:

```bash
export DOTENV_PUBLIC_KEY=$(security find-generic-password -a "$USER" -s "DOTENV_PUBLIC_KEY" -w)
export DOTENV_PRIVATE_KEY=$(security find-generic-password -a "$USER" -s "DOTENV_PRIVATE_KEY" -w)
```

Reload terminal with `source ~/.zshrc` after creating the variables.
Run `echo $DOTENV_PUBLIC_KEY` and `echo $DOTENV_PRIVATE_KEY` to check if the environment variables are set.

#### Option A: Store keys in macOS keychain with script

To generate new keys or rotate existing ones, run `pnpm env:rotate`. The script will:

1. Encrypt the current environment
2. Generate a new keypair
3. Store the new keypair in macOS keychain
4. Generate a new .env.example file

Reload terminal with `source ~/.zshrc` after creating or changing the keys.

#### Option B: Store keys in macOS keychain manually

```bash
security add-generic-password -a "$USER" -s "DOTENV_PUBLIC_KEY" -w "your_real_public_key_here"
security add-generic-password -a "$USER" -s "DOTENV_PRIVATE_KEY" -w "your_real_private_key_here"
```

or with `-U` to update after changing the keys

```bash
security add-generic-password -a "$USER" -s "DOTENV_PUBLIC_KEY" -w "your_updated_public_key_here" -U
security add-generic-password -a "$USER" -s "DOTENV_PRIVATE_KEY" -w "your_updated_private_key_here" -U
```

Reload terminal with `source ~/.zshrc` after changing the key.

If needed you can check the keys from macOS keychain with:

```bash
security find-generic-password -a "$USER" -s "DOTENV_PUBLIC_KEY" -w
security find-generic-password -a "$USER" -s "DOTENV_PRIVATE_KEY" -w
```

### Usage

- For initial setup, run `pnpm env:rotate` - it will generate new keys and store them in macOS keychain automatically as well as will encrypt .env file.
- For updating dotenvx keys (when .env file is already encrypted), run `pnpm env:rotate` as well.
- For decrypting .env file, run `npx dotenvx decrypt` - it will use existing keys from macOS keychain (see setup above).
- For encrypting .env file, run `npx dotenvx encrypt` - it will use existing keys from macOS keychain (see setup above).
- For looking up keys from macOS keychain, run `npx dotenvx keypair` - it will print public and private keys to the console.
- For generating new .env.example file, run `npx dotenvx ext genexample` - it will generate new .env.example file with all variables from .env file.
- For more information see [dotenvx docs](https://dotenvx.com/docs/).

## Local development with Storage Hub

### Setup Storage Hub

1. Clone the Storage Hub repository: <https://github.com/Moonsong-Labs/storage-hub>
2. `cd test`
3. `pnpm install`
4. Run docker images and start script:

```bash
docker pull --platform linux/amd64 moonsonglabs/storage-hub:latest && \
docker tag moonsonglabs/storage-hub:latest storage-hub:local && \
docker pull --platform linux/amd64 moonsonglabs/storage-hub-msp-backend:latest && \
docker tag moonsonglabs/storage-hub-msp-backend:latest sh-msp-backend:local && \
pnpm docker:start:solochain-evm:initialised
```

### Run DataHaven Dapp

1. Set environment variables in the DataHaven Dapp: `NEXT_PUBLIC_LOCAL_CHAIN_ENABLED=true`
2. Run the DataHaven Dapp: `pnpm run dev`
