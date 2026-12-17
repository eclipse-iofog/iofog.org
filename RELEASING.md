# Releasing iofog.org

How the site moves to a new ioFog release and gets published. The rules come from the decision record `decisions/2026-12-17-iofog-org-site.md` in Datasance/company-knowledge.

## Where things happen

- All work happens on `Datasance/iofog.org`, on `develop`, through pull requests.
- Nothing is pushed or merged to `master` or `develop` on `eclipse-iofog/iofog.org`, and no tags are created there.
- Each release sends two pull requests to `eclipse-iofog/iofog.org`:
  1. the source, into `release/<minor>` (for example `release/3.9`);
  2. the built site, into `gh-pages`. GitHub Pages serves iofog.org from that branch.
- The `.claude/` folder stays out of both upstream pull requests.

## Patch release (for example 3.9.6 to 3.9.7)

1. Check that every component has its final tag on `eclipse-iofog`: Controller, iofogctl, Router, operator and Go SDK share the platform version. Edgelet, EdgeOps Console, the ONNX inference server (`dashboard/v<x.y.z>`) and NATS have their own.
2. On a branch from `develop`:

   ```sh
   npm run release:bump -- platform=3.9.7 edgelet=1.1.6   # add console=, onnx=, nats= when they moved
   ```

   This pins each submodule in `components/` to its tag and writes `src/config/versions.json`. Pages use `{{PLATFORM_TRAIN}}`, `{{EDGELET_VERSION}}` and the other keys, so the version numbers change everywhere at once.
3. Add the release to `docs/releases/release-notes.md` (one line per change) and to `src/pages/releases.tsx`. Update `docs/releases/support-matrix.md` if a minimum version changed.
4. Run the checks:

   ```sh
   npm run check:names                       # 0 Datasance names left, 0 gaps
   npm run build:full
   npm run check:url-map -- build --strict
   ```

   If `check:names` reports an edit in `scripts/components/iofog-pages.yaml` that matched nothing, the source page changed: update or delete that edit, and fix any name that comes back.
5. Open the pull request to `develop`. CI runs the same checks. Merge it when it is green.
6. Publish (see below).

## New minor (for example 3.10)

1. Do the patch steps with the new versions. `docsLabel` in `versions.json` follows the minor.
2. Update the release notes, the "What's new" cards on the home page (`src/pages/index.tsx`), the upgrade page and the support matrix.
3. Freeze the previous minor (see below), so readers on 3.9 keep their docs.
4. The source pull request goes into a new `release/<minor>` branch on `eclipse-iofog/iofog.org`. The founder creates that branch from the previous release branch before the pull request is opened.

## Freeze a version

The live site carries one docs version, the current minor. Older versions are static HTML on the orphan branch `archive`, at their old paths. `copy-archive.js` copies them into every build, and a file the live build already has always wins.

- 3.7 and 3 are frozen today. `scripts/archive/build-archive.sh` rebuilt them from the old Gatsby source.
- To freeze 3.9 when 3.10 ships:
  1. build the last 3.9 commit of `develop` with the docs served under `/docs/3.9/`;
  2. strip the search index and the service worker;
  3. add `noindex`;
  4. commit the output to `archive` under `docs/3.9/`.

  The script for this does not exist yet. Write it at the 3.10 train, on the pattern of `build-archive.sh`.
- Add the frozen version to `docs/older-releases.md` and its old URLs to `scripts/url-map/`.

## Publish

1. Take the build from CI: the `site` artifact of the `build` job on the merge commit in `develop`. It is the output of `npm run build:full`. Don't publish a build made on a laptop.
2. Source pull request: from `Datasance/iofog.org` `develop` into `eclipse-iofog/iofog.org` `release/<minor>`. Leave `.claude/` out.
3. Site pull request: put the artifact's files on `Datasance/iofog.org` `gh-pages` as one commit that replaces the whole tree, then open a pull request into `eclipse-iofog/iofog.org` `gh-pages`. The tree must keep `CNAME` (iofog.org), `.nojekyll`, `robots.txt` and `sw.js` at the root. `sw.js` unregisters the old site's service worker, so it stays for as long as old visitors may come back.
4. The founder merges both. GitHub Pages deploys `gh-pages` in a few minutes.
5. After the deploy, open the home page, a learning page, a reference page, `/docs/` and one redirected 3.7 URL, such as `/docs/3.7/getting-started/quick-start-local.html` and an old path that redirects.

## Checks the site must pass

| Check | Command | Where |
| --- | --- | --- |
| Datasance names and stale edits | `npm run check:names` | CI `checks` |
| Types | `npm run typecheck` | CI `checks` |
| Build and internal links (`onBrokenLinks: throw`) | `npm run build:full` | CI `build` |
| Every old URL kept, redirected or listed as gone | `npm run check:url-map -- build --strict` | CI `build` |
| Dependency advisories | `npm run audit:gate` | CI `audit` |
| Accessibility and Lighthouse | by hand before a new minor | local, on `npm run serve` |
