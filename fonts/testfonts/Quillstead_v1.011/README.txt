QUILLSTEAD            version 1.011
by coohell

WHAT'S NEW IN 1.011
  Godot .tres: glyph lookups fixed for non-16 px sizes.

NEW IN 1.010
  Engine files for Godot 4, GameMaker and Construct 3, plus a JSON atlas, in
  the new Engines/ folder (see ENGINE FILES below). Glyphs are unchanged:
  TTF, WOFF, BMFont, GridSheets and glyphs.json are the same files as in
  1.000, so the version stored inside them still reads 1.000.

A warm, bookish serif pixel font for dialogue boxes, quest text, item descriptions
and journals: old-style proportions, 1 px slab serifs, quill-entry ascenders and a
few calligraphic touches, in Regular and Italic, on a 12 px line (15 px with the
built-in line gap).

WHAT IS INSIDE
  TTF/         Quillstead-Regular.ttf, Quillstead-Italic.ttf
  WOFF/        same fonts for web pages
  BMFont/      per style and scale (1x, 2x, 4x): .png atlas + .fnt (text) + .xml
               (every char cell is the full 12 px line tall; x offsets as listed)
  GridSheets/  16-column fixed-cell PNG sheets per Unicode block at 1x, 2x, 4x
  glyphs.json  every glyph as 12 pixel rows plus width, advance and x offset
  Engines/     Godot 4 .tres, GameMaker strips + .gml, Construct 3 sheets,
               JSON atlases (new in 1.010; untested in engines)

CHARACTER SET (442 glyphs per style: Regular, Italic)
  ASCII                                                95
  Latin-1 Supplement (all letters and symbols)         96
  Latin Extended-A + Romanian                          132
  Cyrillic + №                                         99
  Punctuation and currency (– — “ ” „ … • † ‡ € ₩)     13
  Ornaments (❦ ❧ ✦ ♥ ★ ← →)                            7
  NOT included: Greek, CJK, Arabic, Hebrew, emoji. No kerning pairs.
  Italic Cyrillic is a slanted upright design, not a true cursive.
  Accented capitals are drawn 7 px tall so the accent fits in the line.

METRICS (at 1x = 12 px font size)
  Each glyph has 12 rows: rows 0-1 = accent zone, rows 2-9 = cap height (row 9 sits on the baseline), rows 5-9 = x-height, rows 10-11 = descender. The fonts carry a 3 px line gap, so the default line spacing is 15 px at 1x.
  TTF: 1200 units per em, 1 pixel = 100 units.

GETTING SHARP PIXELS
  Use sizes that are multiples of 12 px (12, 24, 36, 48 ...), whole-pixel positions,
  anti-aliasing off where your engine allows, and nearest-neighbour scaling.
  BMFont/grid sheets: integer scales only.

  How this was checked: every TTF was rendered with FreeType 2.13.2 glyph by glyph
  at 12, 24 and 48 px with hinting off, default hinting and forced
  auto-hinting, and compared pixel by pixel with the source bitmaps: 7956
  checks, 0 mismatched pixels, no grey pixels, advances exact. Other rasterizers
  and specific engines were NOT tested; engine notes are general pointers.

ENGINE FILES (new in 1.010, untested in engines)
  Engines/Godot/       bitmap FontFile (.tres) per style at 1x and 2x with the
                       atlas embedded, for Label, RichTextLabel and themes
  Engines/GameMaker/   sprite strips per style at 1x and 2x (_stripN files)
                       + quillstead_font.gml: the character map for
                       font_add_sprite_ext and a draw function with the
                       font's exact spacing
  Engines/Construct3/  Sprite Font sheets per style at 1x and 2x, the
                       Character set string, Spacing data JSON and the
                       property values
  Engines/JSON/        atlas JSON for every BMFont page: x, y, w, h,
                       advance and xoffset per character
  Phaser 3 / PixiJS    use the BMFont .xml / .fnt files as they are
  Setup steps for each engine: Engines/README.txt.
  These files were generated from glyphs.json and the
  BMFont data, read every file back from disk, re-rendered each glyph alone and
  a sample text (a pangram plus the whole character set) from it, and compared
  the pixels with glyphs.json: 7956 glyph renders and 18 sample-text renders
  (611820 pixels), 0 mismatched pixels, no partial-alpha pixels, advances
  exact. The BMFont .xml files were parsed and match the .fnt files char by
  char.
  The Godot .tres files were checked in Godot 4.7.2 (headless, see
  Engines/README.txt); the GameMaker and Construct 3 files have NOT been
  opened in those engines.

ENGINE POINTERS (untested)
  Godot 4     import the .ttf: Antialiasing None, Hinting None, Subpixel off;
              or import a BMFont .fnt
  Unity       TextMeshPro font asset in raster (non-SDF) mode, Point filtering
  GameMaker   font asset from the .ttf with anti-aliasing off
  LOVE        love.graphics.newFont("<file>.ttf", 24, "mono")
  Phaser 3    this.load.bitmapFont(key, "...png", "...xml")
  Web/CSS     @font-face with the .woff, font-size in multiples of 12px

HOW IT WAS MADE
  Every glyph sits on a strict pixel grid. The TTF, BMFont
  atlases and sheets are generated from those same bitmaps by a script.

LICENSE
  See LICENSE.txt. Short version: use it in commercial and non-commercial
  projects, modify it, no credit needed; do not resell or redistribute the files.
