QUILLSTEAD 1.011 - ENGINE FILES                      by coohell

Ready-made import files for Godot 4, GameMaker and Construct 3, plus a JSON
atlas for custom engines, for Regular and Italic.

CHECKED IN GODOT 4.7.2 (headless, no screen drawing): every .tres file in
Godot/ was loaded in Godot, and for every glyph has_char, the advance from
get_char_size and the atlas pixels matched the font's own glyph data (1,768
glyph checks, 0 mismatches). The GameMaker and Construct 3 files have NOT been
opened in those engines yet. They follow those formats as far as I know them,
and every image was checked pixel by pixel (see HOW THIS WAS CHECKED). If
something does not import, the TTF and BMFont files still work the usual way -
and please tell me on the itch page so I can fix it.

1x = the font's native 12 px line, 2x = 24 px (line spacing 15 / 30 px).
Draw at whole-pixel positions with nearest-neighbour filtering.

CHARACTER ORDER (GameMaker frames, Construct 3 cells)
  442 characters per style: frame/cell 0 is the space, then ascending Unicode
  code point.
  Exception: the invisible characters U+00A0 (no-break space), U+00AD (soft
  hyphen) are placed last, so an editor that drops them from a pasted string
  cannot shift the others.
  Full list with code points and advances: Quillstead_character_order.txt

GODOT 4 - Godot/
  Quillstead-Regular_1x.tres
  Quillstead-Regular_2x.tres
  Quillstead-Italic_1x.tres
  Quillstead-Italic_2x.tres
  Each .tres is a self-contained bitmap FontFile: the glyph atlas is embedded
  (white on transparent), with the glyph rectangles, advances and offsets of
  the BMFont files. fixed_size = 12 (1x) or 24 (2x); fixed_size_scale_mode =
  Integer Only (a Godot 4.2+ property; 4.0 and 4.1 ignore it). Missing
  characters show as a box (system fallback is off).
  1. Copy the .tres files into your project, e.g. res://fonts/.
  2. Select a Label: Theme Overrides > Fonts > Font = Quillstead-Regular_1x.tres,
     Theme Overrides > Font Sizes > Font Size = 12 (or 24, 36 ... for 2x, 3x).
  3. Sharp pixels: CanvasItem > Texture > Filter = Nearest on the Label, or
     Project Settings > Rendering > Textures > Canvas Textures >
     Default Texture Filter = Nearest.
  Scene snippet (.tscn):
    [gd_scene load_steps=2 format=3]

    [ext_resource type="FontFile" path="res://fonts/Quillstead-Regular_1x.tres" id="1_font"]

    [node name="Label" type="Label"]
    texture_filter = 1
    theme_override_fonts/font = ExtResource("1_font")
    theme_override_font_sizes/font_size = 12
    text = "Hello"
  Script snippet (.gd, on the Label's parent):
    var font: FontFile = load("res://fonts/Quillstead-Regular_1x.tres")
    $Label.add_theme_font_override("font", font)
    $Label.add_theme_font_size_override("font_size", 12)
    $Label.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
  Other ways: copy BMFont/Quillstead-Regular_1x.fnt and its .png into the project
  (Godot 4 imports .fnt files as fonts), or use the TTF: select it in the
  FileSystem dock, Import tab: Antialiasing = None, Hinting = None, Subpixel
  Positioning = Disabled, click Reimport, and use font sizes 12, 24, 36 ...

GAMEMAKER - GameMaker/
  Quillstead-Regular_1x_strip442.png   442 frames of 10 x 12 px
  Quillstead-Regular_2x_strip442.png   442 frames of 20 x 24 px
  Quillstead-Italic_1x_strip442.png    442 frames of 14 x 12 px
  Quillstead-Italic_2x_strip442.png    442 frames of 28 x 24 px
  quillstead_font.gml                  character map, advances, two functions per style
  1. Create a Sprite, click Import and choose a _strip442.png file. GameMaker
     splits images whose name ends in _stripN into N frames. Keep the origin
     at Top Left (0, 0). Name it e.g. spr_quillstead_regular_1x.
  2. Create a Script asset and paste the whole of quillstead_font.gml.
  3. Then either
   a) GameMaker's own sprite font (draw_text, string_width, alignment):
        global.fnt = quillstead_regular_font_add(spr_quillstead_regular_1x, 1);
        draw_set_font(global.fnt);
        draw_text(x, y, "Hello");
      This is font_add_sprite_ext(sprite, map, true, sep). In proportional mode
      GameMaker measures each frame's visible width itself, so the space and
      glyphs with built-in side space are spaced by GameMaker, not by the font
      (Regular: 6 of 442; Italic: 309 of 442 characters differ, by my
      estimate).
      For Italic this mode is not usable (the slant gives most glyphs empty
      columns); use the draw function.
   b) Exact spacing, same as the TTF:
        quillstead_regular_draw_text(spr_quillstead_regular_1x, 1, x, y, "Hello");
      Draws frame by frame with the font's own advances in the current draw
      colour and alpha, handles "\n", returns the line width. With a 2x strip
      pass 2 as the scale.

CONSTRUCT 3 - Construct3/
  Quillstead-Regular_1x.png              16 columns of 10 x 12 px cells
  Quillstead-Regular_2x.png              16 columns of 20 x 24 px cells
  Quillstead-Italic_1x.png               16 columns of 14 x 12 px cells
  Quillstead-Italic_2x.png               16 columns of 28 x 24 px cells
  Quillstead_charset.txt                 Character set (copy all of it; starts with a space)
  Quillstead-<Style>_<s>x_spacing.json   Spacing data per sheet
  Quillstead_properties.json             the property values below, per sheet
  1. Insert a Sprite Font object, open its image (double-click it in the
     Project Bar or layout) and load the PNG.
  2. Properties:
       Regular             1x    2x
       Character width     10    20
       Character height    12    24
       Character spacing   0     0
       Line height         3     6
       Italic              1x    2x
       Character width     14    28
       Character height    12    24
       Character spacing   0     0
       Line height         3     6
     Character set: paste Quillstead_charset.txt.
     Spacing data: paste the matching _spacing.json ([[width, "chars"], ...]).
  3. Project Properties: Sampling = Nearest, Pixel rounding = On.
  Italic: every glyph sits 1 px (1x) right of its cell's left edge so the left
  overhang fits. In Construct 3 whole lines therefore start that much further
  right; spacing is exact. The GameMaker draw function compensates for it.

JSON ATLAS - JSON/
  Quillstead-<Style>_1x/2x/4x.json, one per BMFont atlas (BMFont/*.png):
  "glyphs": { "A": { "codepoint": 65, "x", "y", "w", "h", "advance",
  "xoffset", "yoffset" } } plus font_size, line_height and baseline.
  Draw the rect at (pen + xoffset, line top + yoffset), then pen += advance.

PHASER 3 / PIXIJS - no new files
  The BMFont .xml (and .fnt) files already work:
    Phaser 3: this.load.bitmapFont("quillstead", "BMFont/Quillstead-Regular_2x.png",
                                   "BMFont/Quillstead-Regular_2x.xml");
              this.add.bitmapText(16, 16, "quillstead", "Hello", 24);
    PixiJS 8: await Assets.load("BMFont/Quillstead-Regular_1x.fnt");
              new BitmapText({ text: "Hello", style: { fontFamily: "Quillstead", fontSize: 12 } });
  Pixi takes the font name from face="Quillstead" inside the file, which is
  the same in every style and scale file: load one of them per name, or edit
  face= in your copy.

HOW THIS WAS CHECKED
  These files were generated from glyphs.json and the
  BMFont data, read every file back from disk, re-rendered each glyph alone and
  a sample text (a pangram plus the whole character set) from it, and compared
  the pixels with glyphs.json: 7956 glyph renders and 18 sample-text renders
  (611820 pixels), 0 mismatched pixels, no partial-alpha pixels, advances
  exact. The BMFont .xml files were parsed and match the .fnt files char by
  char.
