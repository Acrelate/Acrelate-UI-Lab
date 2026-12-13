# Kage assets

[ThreeUI Community](https://github.com/MengTo/threeui/blob/68802d5428071ada5c20db8094b1649e6bb770ed/ASSET-LICENSES.md) includes the authored scene assets under [MIT](./LICENSE). The source directory is public/landing-pages/secret-pathways-assets/ in that revision.

- public/foreground/png/ and public/generated/ retain the ten foreground layers and four scene images byte for byte. public/kage.svg contains the page's original inline icon.
- assets/preview.jpg is a local browser capture of Kage. No external catalog media or audio is included.
- src/fonts.css retains the original embedded WOFF2 subsets. Onest uses weights 300, 400, 500 and 700. NotoJP is [Noto Sans JP](https://github.com/google/fonts/tree/main/ofl/notosansjp). Wordmark uses [Poppins](https://github.com/google/fonts/tree/main/ofl/poppins) Medium and SemiBold. Both Wordmark subsets lack family names. All 22 mapped glyphs per weight match the outlines and horizontal metrics of the corresponding Poppins 4.004 fonts.
- Three.js r149 is pinned through npm. The [notices](./THIRD_PARTY_NOTICES.md) include its MIT license and the fonts' SIL Open Font License 1.1.
