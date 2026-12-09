# TSObjectUtils

Convert loose JavaScript objects into useful TypeScript values and class instances.
Use small property getters instead of repeating presence checks, parsing and
fallback logic in every constructor. The library has no runtime dependencies.

## Start here

- [Getting started](./getting-started.md): install the package and build a model from JSON.
- [Conversion guide](./conversions.md): choose throwing, default, coercing and raw getters.
- [Typed inputs](./typed-inputs.md): use typed keys, optional and nullable properties, readonly arrays and nested input types.

The API reference in the navigation and search is generated directly from the
exported TypeScript definitions. Each function has its signature and source
link; related functions are grouped by conversion family.

TSObjectUtils is a property conversion library, not a schema validator.
Validate application-specific constraints at your boundary.

[GitHub repository](https://github.com/arran4/tsobjectutils) ·
[npm package](https://www.npmjs.com/package/@arran4/tsobjectutils)
