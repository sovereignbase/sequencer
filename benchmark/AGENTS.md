# Benchmarks

- `bundle/` and `lifecycle/` are the standard benchmarks.
- `summary/` reads saved lifecycle results and generates the README chart. It does not run measurements.
- `.additional/<mode>/<case>/` contains focused regression benchmarks for optimization and special cases.
- Name their commands `bench:additional:<mode>:<case>`. Reuse common measurement code from `.additional/.shared/`.
- Additional benchmarks must not overwrite standard lifecycle results.
