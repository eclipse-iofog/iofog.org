# iofog.org

Source of [iofog.org](https://iofog.org), the Eclipse ioFog website and community docs. Built with [Docusaurus](https://docusaurus.io).

## Layout

- `src/pages/`: home, releases and community pages.
- `docs/`: the learning path, written here.
- `components/`: the ioFog component repos as git submodules, pinned to the release tags of the current train. `npm run import:components` turns their `docs/docs.yaml` manifests into `docs/reference/` (git-ignored) and applies the ioFog name map in `scripts/components/iofog-pages.yaml`.
- `src/config/versions.json`: the versions shown on the site. Must match the submodule tags.
- `scripts/archive/`: builds the frozen docs for ioFog 3.7 and 3.0 (branch `archive`) and copies them into a build.
- `scripts/url-map/`: every URL of the old site and where it goes now. The build writes the redirect pages.

## Work on it

Node 24 (see `.nvmrc`).

```sh
git clone --recurse-submodules https://github.com/Datasance/iofog.org
cd iofog.org
npm ci
npm start              # dev server, without the archive
npm run build:full     # site, redirects and frozen archive, in build/
npm run check:url-map -- build --strict
```

Component reference pages are edited in their own repos under [github.com/eclipse-iofog](https://github.com/eclipse-iofog), not here.

## Release

1. `npm run release:bump -- platform=<x.y.z> edgelet=<x.y.z>` pins the submodules and updates `versions.json` (also `console=`, `onnx=`, `nats=`).
2. Build, check, and merge the pull request into `develop`.
3. Open two pull requests on eclipse-iofog/iofog.org: the source into `release/<minor>` and the build into `gh-pages`.

## License

[Eclipse Public License 2.0](LICENSE).
