# Spa Vue 3 Example

To run the example,

1. Create a `.env` file at the repository root:
```dotenv
API_KEY=<YOUR_API_KEY>
```

2. Execute the following command from the root directory:
```shell
pnpm --filter spa-v3-example dev
```

## Build with Webpack 5

You can bundle the same Vue components and TypeScript entry point with Webpack instead of Vite.
Set the public API key in the root `.env` file as shown above, then run these commands from the repository root:

```shell
pnpm install
pnpm run build
pnpm --filter spa-v3-example run build:webpack
pnpm --filter spa-v3-example exec vite preview --outDir dist/webpack
```

Webpack writes the production bundle to `dist/webpack` in this example. The last command uses Vite only to serve those files.
Open the printed URL to see the Options API and Composition API examples.

The [Webpack configuration](./webpack.config.mjs) replaces `import.meta.env.API_KEY` at build time.
Use only a public key and rebuild after changing it.
