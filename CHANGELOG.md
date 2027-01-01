# Changelog

## [2.5.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v2.4.1...v2.5.0) (2027-01-01)


### Features

* **snippets:** enter and escape shortcuts in the popconfirm of "remove" in matching snippets ([e78150b](https://github.com/stopsopaorg/agentsmd-studio/commit/e78150baeee67eca1e3858bd3d4c185c3686a9af))

## [2.4.1](https://github.com/stopsopaorg/agentsmd-studio/compare/v2.4.0...v2.4.1) (2026-12-31)


### Bug Fixes

* gh secret set RELEASE_PLEASE_TOKEN --repo stopsopaorg/agentsmd-studio ([4d6645d](https://github.com/stopsopaorg/agentsmd-studio/commit/4d6645dc33155c2b2aa71571f086178a07e45607))

## [2.4.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v2.3.2...v2.4.0) (2026-12-31)


### Features

* **ui:** open git modal on "Not staged" and show commits behind in the History tab ([97f18fa](https://github.com/stopsopaorg/agentsmd-studio/commit/97f18fa883b79d21b417a7262611f96d49603448))

## [2.3.2](https://github.com/stopsopaorg/agentsmd-studio/compare/v2.3.1...v2.3.2) (2026-12-29)


### Bug Fixes

* **dist:** bring back the arrow in the dmg window with own 540x500 background ([fcbf7e2](https://github.com/stopsopaorg/agentsmd-studio/commit/fcbf7e29738dd6244dd393d10b6585fca06eb64a))
* **dist:** fit the whole content of the dmg in its window without extra files ([d695bf9](https://github.com/stopsopaorg/agentsmd-studio/commit/d695bf9bce2cf22532c6cb54d474b3418319f4e0))

## [2.3.1](https://github.com/stopsopaorg/agentsmd-studio/compare/v2.3.0...v2.3.1) (2026-12-29)


### Bug Fixes

* **dist:** ship README.txt in plain text in the dmg instead of README.md ([c8b09c7](https://github.com/stopsopaorg/agentsmd-studio/commit/c8b09c76504dd035968e448bb0f87662513a34cd))

## [2.3.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v2.2.2...v2.3.0) (2026-12-29)


### Features

* **dist:** add a README.md to the dmg ([8c5c961](https://github.com/stopsopaorg/agentsmd-studio/commit/8c5c961a018722fa8d8adf32873f4ef98ff46039))

## [2.2.2](https://github.com/stopsopaorg/agentsmd-studio/compare/v2.2.1...v2.2.2) (2026-12-29)


### Bug Fixes

* **test:** [no ci] ignore the git config of the machine in the command line tool tests ([a5d5c88](https://github.com/stopsopaorg/agentsmd-studio/commit/a5d5c8899136b2adfa21f51a2e6ac07fbdae5e27))

## [2.2.1](https://github.com/stopsopaorg/agentsmd-studio/compare/v2.2.0...v2.2.1) (2026-12-29)


### Bug Fixes

* **matcher:** start the matcher process under a macos background service ([4f80bcd](https://github.com/stopsopaorg/agentsmd-studio/commit/4f80bcdcff400d23efda092a4de652eacedf1c60))
* publish the mac app files missing from release 2.2.0 ([367074b](https://github.com/stopsopaorg/agentsmd-studio/commit/367074b5ea031919572a042819a3beb18b5fdd8f))

## [2.2.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v2.1.1...v2.2.0) (2026-12-29)


### Features

* **ui:** add icons to the pull and push buttons ([0483f0e](https://github.com/stopsopaorg/agentsmd-studio/commit/0483f0e4ec30bf04f4449ba7e6f09a48b19a55c0))


### Bug Fixes

* point agentsmd-studio to its new home github.com/stopsopaorg/agentsmd-studio ([d2c04dc](https://github.com/stopsopaorg/agentsmd-studio/commit/d2c04dc929b23416f3b3f89e522a529868484581))

## [2.1.1](https://github.com/stopsopaorg/agentsmd-studio/compare/v2.1.0...v2.1.1) (2026-12-23)


### Bug Fixes

* **deeplink:** don't show "Can't open the link" when the link starts the app ([ac3820f](https://github.com/stopsopaorg/agentsmd-studio/commit/ac3820fc5f37c321b013b71cfa98c2f72c75d791))

## [2.1.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v2.0.0...v2.1.0) (2026-12-21)


### Features

* **setup:** hint about the quarantine of macOS when "Save" doesn't move the app forward ([e1b0cdc](https://github.com/stopsopaorg/agentsmd-studio/commit/e1b0cdcf47bd22100c7838caf869ebd78f70a72e))

## [2.0.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v1.0.0...v2.0.0) (2026-12-21)


### ⚠ BREAKING CHANGES

* **cli:** "agentsmd new_project", "agentsmd open_project" and "--print" exit with an error. Call "agentsmd" without arguments instead, it does what both commands did.

### Features

* **404:** add animated svg of a farmer tractor sinking in the mud ([160cefe](https://github.com/stopsopaorg/agentsmd-studio/commit/160cefeb6fd2d70e6d0e3ffa82f790a2d8c930b4))
* **app:** add icon of the app ([14d7557](https://github.com/stopsopaorg/agentsmd-studio/commit/14d75575ba971e36b411397a4cef3ebfcc0bcef9))
* **app:** migrate agents_md into standalone electron app ([f2b43fe](https://github.com/stopsopaorg/agentsmd-studio/commit/f2b43fe6a2501afdafd85b2e0ee27d19922c47b9))
* **app:** remember size and position of the window between launches ([4e5e8ec](https://github.com/stopsopaorg/agentsmd-studio/commit/4e5e8eca4466a27e982a245c57bb783fc6856f55))
* **cli:** add "Check live version" to the installer in settings ([3f0e240](https://github.com/stopsopaorg/agentsmd-studio/commit/3f0e240ceb1a6d54d3545dcca0e6d6d09eafec3a))
* **cli:** add run buttons and status badges to the installer in settings ([d9d5762](https://github.com/stopsopaorg/agentsmd-studio/commit/d9d5762c4b1f8cbab70c7fd1de5fb55fe10ee824))
* **cli:** install agentsmd from settings, next to the settings file ([c25fa31](https://github.com/stopsopaorg/agentsmd-studio/commit/c25fa316560b0a4329c796eb93deb8fe793646ef))
* **cli:** make agentsmd one command without arguments ([2cb7cf1](https://github.com/stopsopaorg/agentsmd-studio/commit/2cb7cf172be415340f1362f953d4479dccc2e14c))
* **cli:** show code which adds the PATH line to the startup file once ([c39dc36](https://github.com/stopsopaorg/agentsmd-studio/commit/c39dc363f198221ee9707c92749ea71c62fda5c1))
* **cli:** show the commands creating the link instead of link and target rows ([a6847c0](https://github.com/stopsopaorg/agentsmd-studio/commit/a6847c031b9be3e896f00efbbdda2b34c3a7bbf3))
* **project:** accept a repository whose origin is a directory of this machine ([5994084](https://github.com/stopsopaorg/agentsmd-studio/commit/5994084a135cc7b3de5485bb04da3bc08024e3d5))
* **settings:** add tab "Advanced" with the switch of quitting on window close ([c9838c5](https://github.com/stopsopaorg/agentsmd-studio/commit/c9838c58372b2a1e4bfeed3c862e144f5209ed89))
* **settings:** create the whole layout of a new storage on save and report it ([e785e27](https://github.com/stopsopaorg/agentsmd-studio/commit/e785e27b89e405595bcfb70da63732c82fe1e56a))
* **settings:** prepare an empty storage directory on save ([63d96fd](https://github.com/stopsopaorg/agentsmd-studio/commit/63d96fd967de45008a1a2603905015edd94806e2))
* **settings:** show the resolved path of a storage set relative to the workdir ([a170b4d](https://github.com/stopsopaorg/agentsmd-studio/commit/a170b4dc08937f5890439f1e23de8041bf5e418b))
* **ui:** add address bar with copyable links of pages and a 404 screen ([815d1b7](https://github.com/stopsopaorg/agentsmd-studio/commit/815d1b7414ece18158c52a88454b7917f36bd8b1))
* **ui:** add back and forward buttons to the address bar ([5573cc1](https://github.com/stopsopaorg/agentsmd-studio/commit/5573cc1500cedd1543a1e55279838806291af6d3))
* **ui:** add settings link to the header, link the version to the repository ([9d8725e](https://github.com/stopsopaorg/agentsmd-studio/commit/9d8725e195c7c63eaafac974dc78be6cb61a4922))
* **ui:** load monaco and the markdown preview from the app instead of a cdn ([32eda23](https://github.com/stopsopaorg/agentsmd-studio/commit/32eda2349711385e3b5aa8f9b42e28e1112e91a8))
* **ui:** show github icon next to the version link in the footer ([cd203c7](https://github.com/stopsopaorg/agentsmd-studio/commit/cd203c739b4e6e155b1666c44a0ef20aeb910a13))
* **ui:** show the animated tractor illustration on the 404 screen ([887a2f2](https://github.com/stopsopaorg/agentsmd-studio/commit/887a2f23bf11d1ebdd74a955345157c29151af05))
* **urlbar:** add reload button on the left of the copy button ([b802d97](https://github.com/stopsopaorg/agentsmd-studio/commit/b802d9730df43fc9e546503a8b40416f3762ba95))
* **xx:** add "server" command, simple python static server of the repository root ([cabe683](https://github.com/stopsopaorg/agentsmd-studio/commit/cabe683fe5c94a460d0c8455b9dfab8db9b9db47))


### Bug Fixes

* **electron:** don't report aborted load of the first page as a broken deep link ([7135d97](https://github.com/stopsopaorg/agentsmd-studio/commit/7135d97d8d81c69338d706cc537be738456805be))
* **settings:** show refused values with gcp-css error states, update gcp-css ([ed3e96d](https://github.com/stopsopaorg/agentsmd-studio/commit/ed3e96d1aee8dba666317d3d754c9f92e4d3a6cd))
* **ui:** ask in a native dialog before leaving not saved changes ([91642c3](https://github.com/stopsopaorg/agentsmd-studio/commit/91642c30e3799ff7e284611970c9307b6d698cfc))
* **ui:** show matcher status in the header after the git button ([4284d5f](https://github.com/stopsopaorg/agentsmd-studio/commit/4284d5fd035e534fc0e5a5b58ab9be5af0959fbd))
* **xx:** "server" takes the next free port when the requested one is in use ([c38b517](https://github.com/stopsopaorg/agentsmd-studio/commit/c38b5173396d9819f57beeb945ddee0433e3af11))

## [1.0.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v0.8.0...v1.0.0) (2026-12-20)


### ⚠ BREAKING CHANGES

* **cli:** "agentsmd new_project", "agentsmd open_project" and "--print" exit with an error. Call "agentsmd" without arguments instead, it does what both commands did.

### Features

* **cli:** make agentsmd one command without arguments ([2cb7cf1](https://github.com/stopsopaorg/agentsmd-studio/commit/2cb7cf172be415340f1362f953d4479dccc2e14c))
* **project:** accept a repository whose origin is a directory of this machine ([5994084](https://github.com/stopsopaorg/agentsmd-studio/commit/5994084a135cc7b3de5485bb04da3bc08024e3d5))
* **settings:** create the whole layout of a new storage on save and report it ([e785e27](https://github.com/stopsopaorg/agentsmd-studio/commit/e785e27b89e405595bcfb70da63732c82fe1e56a))
* **settings:** prepare an empty storage directory on save ([63d96fd](https://github.com/stopsopaorg/agentsmd-studio/commit/63d96fd967de45008a1a2603905015edd94806e2))
* **urlbar:** add reload button on the left of the copy button ([b802d97](https://github.com/stopsopaorg/agentsmd-studio/commit/b802d9730df43fc9e546503a8b40416f3762ba95))

## [0.8.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v0.7.0...v0.8.0) (2026-12-20)


### Features

* **settings:** show the resolved path of a storage set relative to the workdir ([a170b4d](https://github.com/stopsopaorg/agentsmd-studio/commit/a170b4dc08937f5890439f1e23de8041bf5e418b))
* **ui:** load monaco and the markdown preview from the app instead of a cdn ([32eda23](https://github.com/stopsopaorg/agentsmd-studio/commit/32eda2349711385e3b5aa8f9b42e28e1112e91a8))


### Bug Fixes

* **ui:** ask in a native dialog before leaving not saved changes ([91642c3](https://github.com/stopsopaorg/agentsmd-studio/commit/91642c30e3799ff7e284611970c9307b6d698cfc))

## [0.7.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v0.6.0...v0.7.0) (2026-12-20)


### Features

* **404:** add animated svg of a farmer tractor sinking in the mud ([160cefe](https://github.com/stopsopaorg/agentsmd-studio/commit/160cefeb6fd2d70e6d0e3ffa82f790a2d8c930b4))
* **app:** remember size and position of the window between launches ([4e5e8ec](https://github.com/stopsopaorg/agentsmd-studio/commit/4e5e8eca4466a27e982a245c57bb783fc6856f55))
* **ui:** add address bar with copyable links of pages and a 404 screen ([815d1b7](https://github.com/stopsopaorg/agentsmd-studio/commit/815d1b7414ece18158c52a88454b7917f36bd8b1))
* **ui:** add back and forward buttons to the address bar ([5573cc1](https://github.com/stopsopaorg/agentsmd-studio/commit/5573cc1500cedd1543a1e55279838806291af6d3))
* **ui:** show github icon next to the version link in the footer ([cd203c7](https://github.com/stopsopaorg/agentsmd-studio/commit/cd203c739b4e6e155b1666c44a0ef20aeb910a13))
* **ui:** show the animated tractor illustration on the 404 screen ([887a2f2](https://github.com/stopsopaorg/agentsmd-studio/commit/887a2f23bf11d1ebdd74a955345157c29151af05))
* **xx:** add "server" command, simple python static server of the repository root ([cabe683](https://github.com/stopsopaorg/agentsmd-studio/commit/cabe683fe5c94a460d0c8455b9dfab8db9b9db47))


### Bug Fixes

* **xx:** "server" takes the next free port when the requested one is in use ([c38b517](https://github.com/stopsopaorg/agentsmd-studio/commit/c38b5173396d9819f57beeb945ddee0433e3af11))

## [0.6.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v0.5.0...v0.6.0) (2026-12-19)


### Features

* **cli:** add "Check live version" to the installer in settings ([3f0e240](https://github.com/stopsopaorg/agentsmd-studio/commit/3f0e240ceb1a6d54d3545dcca0e6d6d09eafec3a))
* **cli:** add run buttons and status badges to the installer in settings ([d9d5762](https://github.com/stopsopaorg/agentsmd-studio/commit/d9d5762c4b1f8cbab70c7fd1de5fb55fe10ee824))
* **cli:** show code which adds the PATH line to the startup file once ([c39dc36](https://github.com/stopsopaorg/agentsmd-studio/commit/c39dc363f198221ee9707c92749ea71c62fda5c1))
* **cli:** show the commands creating the link instead of link and target rows ([a6847c0](https://github.com/stopsopaorg/agentsmd-studio/commit/a6847c031b9be3e896f00efbbdda2b34c3a7bbf3))

## [0.5.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v0.4.0...v0.5.0) (2026-12-19)


### Features

* **cli:** install agentsmd from settings, next to the settings file ([c25fa31](https://github.com/stopsopaorg/agentsmd-studio/commit/c25fa316560b0a4329c796eb93deb8fe793646ef))
* **ui:** add settings link to the header, link the version to the repository ([9d8725e](https://github.com/stopsopaorg/agentsmd-studio/commit/9d8725e195c7c63eaafac974dc78be6cb61a4922))

## [0.4.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v0.3.1...v0.4.0) (2026-12-19)


### Features

* **settings:** add tab "Advanced" with the switch of quitting on window close ([c9838c5](https://github.com/stopsopaorg/agentsmd-studio/commit/c9838c58372b2a1e4bfeed3c862e144f5209ed89))

## [0.3.1](https://github.com/stopsopaorg/agentsmd-studio/compare/v0.3.0...v0.3.1) (2026-12-19)


### Bug Fixes

* **ui:** show matcher status in the header after the git button ([4284d5f](https://github.com/stopsopaorg/agentsmd-studio/commit/4284d5fd035e534fc0e5a5b58ab9be5af0959fbd))

## [0.3.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v0.2.0...v0.3.0) (2026-12-19)


### Features

* **app:** add icon of the app ([14d7557](https://github.com/stopsopaorg/agentsmd-studio/commit/14d75575ba971e36b411397a4cef3ebfcc0bcef9))


### Bug Fixes

* **settings:** show refused values with gcp-css error states, update gcp-css ([ed3e96d](https://github.com/stopsopaorg/agentsmd-studio/commit/ed3e96d1aee8dba666317d3d754c9f92e4d3a6cd))

## [0.2.0](https://github.com/stopsopaorg/agentsmd-studio/compare/v0.1.0...v0.2.0) (2026-12-19)


### Features

* **app:** migrate agents_md into standalone electron app ([f2b43fe](https://github.com/stopsopaorg/agentsmd-studio/commit/f2b43fe6a2501afdafd85b2e0ee27d19922c47b9))
