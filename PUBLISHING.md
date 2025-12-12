# Publishing TUI to NPM

## Prerequisites

1. You need an npm account. Create one at https://www.npmjs.com/signup
2. Login to npm in your terminal:

```bash
npm login
```

## Publishing Steps

### 1. Build the Library

```bash
npm run build:lib
```

This will create the production build in the `dist/` folder.

### 2. Test the Build Locally (Optional)

You can test your package locally before publishing:

```bash
npm pack
```

This creates a `.tgz` file you can install in another project:

```bash
npm install /path/to/bsa-tui-1.0.0.tgz
```

### 3. Update Version

Update the version in `package.json` following semantic versioning:

- **Patch release** (1.0.0 → 1.0.1): Bug fixes
- **Minor release** (1.0.0 → 1.1.0): New features, backwards compatible
- **Major release** (1.0.0 → 2.0.0): Breaking changes

Or use npm version:

```bash
npm version patch  # or minor, or major
```

### 4. Publish to NPM

For public packages:

```bash
npm publish --access public
```

For scoped packages (recommended for organizations):

```bash
npm publish
```

### 5. Verify Publication

Check your package on npm: https://www.npmjs.com/package/@bsa/tui

## Updating the Package

1. Make your changes
2. Build: `npm run build:lib`
3. Update version: `npm version patch` (or minor/major)
4. Publish: `npm publish`
5. Push to git: `git push && git push --tags`

## Best Practices

- **Always test before publishing**: Run `npm run build:lib` and test in a separate project
- **Semantic versioning**: Follow semver strictly
- **Changelog**: Keep a CHANGELOG.md documenting all changes
- **Git tags**: Tag releases in git matching npm versions
- **Documentation**: Update README.md with any breaking changes

## Troubleshooting

### "Package name already exists"

The package name `@bsa/tui` might be taken. Try:

- Change the name in `package.json`
- Use a different scope: `@yourorg/tui`
- Use a unique name: `tui-react-components`

### "You must be logged in"

Run `npm login` and enter your credentials.

### "Permission denied"

Make sure you have permission to publish under the `@bsa` scope.

## CI/CD Publishing (GitHub Actions)

Create `.github/workflows/publish.yml`:

```yaml
name: Publish Package

on:
  release:
    types: [created]

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: "18"
          registry-url: "https://registry.npmjs.org"
      - run: npm ci
      - run: npm run build:lib
      - run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

Add your NPM token to GitHub Secrets as `NPM_TOKEN`.
