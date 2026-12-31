// Copyright (c) 2026 Softwave https://s0ftwave.net/


$(function () {
  const inlineCodeSelector = "main code:not(pre code)";
  const codeBlockSelector = "main pre:has(code)";
  const inlineAnimationMs = 400;
  const blockAnimationMs = 400;
  const collapsedPreviewLines = 3;

    function initBatCursor() {
        const disableBatCursor = $("body").is("[data-disable-bat-cursor='true']");

    if (disableBatCursor) {
      return;
    }

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    if (isCoarsePointer) {
      return;
    }

    const frameWidth = 20;
    const frameHeight = 20;
    const frameCount = 3;
    const frameDurationMs = 120;
    const hotspotX = 10;
    const hotspotY = 10;
    const spriteSheetPath = "/img/gif/bat3-Sheet.gif";

    const $cursor = $('<div class="bat-cursor" aria-hidden="true"></div>');
    $("body").append($cursor);

    let cursorX = -100;
    let cursorY = -100;
    let frameIndex = 0;

    const spriteImage = new Image();

    spriteImage.onload = function () {
      $cursor.css({
        backgroundImage: `url('${spriteSheetPath}')`,
        backgroundSize: `${frameWidth * frameCount}px ${frameHeight}px`,
        backgroundPosition: "0 0",
      });

      // With this class the body scrolls instead of the window (see style.css), so its
      // scrollbar is part of the page and the bat can fly over it. Keep the scroll position.
      const scroller = document.body;
      const startY = window.scrollY || (history.state && history.state.batScrollY) || 0;
      $("html").addClass("use-bat-cursor");
      scroller.scrollTop = startY;

      // Browsers only remember the window's position for Back and reload, so save the body's
      scroller.addEventListener("scrollend", function () {
        history.replaceState({ ...history.state, batScrollY: scroller.scrollTop }, "");
      });

      function moveBat(x, y) {
        cursorX = x;
        cursorY = y;

        $cursor.css(
          "transform",
          `translate3d(${cursorX - hotspotX}px, ${cursorY - hotspotY}px, 0)`
        );
      }

      // Browsers send no mousemove while the scrollbar handle is dragged,
      // so follow the handle instead: it moves in step with the scrolling
      const scrollButton = 16; // height of an arrow button, as in style.css
      let grabOffset = null; // how far down the handle it was grabbed; null when not dragging

      function getScrollHandle() {
        const track = scroller.clientHeight - scrollButton * 2;
        const height = Math.max(scrollButton, (track * scroller.clientHeight) / scroller.scrollHeight);
        const scrolled = scroller.scrollTop / (scroller.scrollHeight - scroller.clientHeight);
        return { top: scrollButton + (track - height) * scrolled, height };
      }

      $(document).on("mousedown.batCursor", function (event) {
        const onScrollbar = event.target === scroller && event.clientX >= scroller.clientWidth;
        const handle = getScrollHandle();
        const offset = event.clientY - handle.top;
        grabOffset = onScrollbar && offset >= 0 && offset <= handle.height ? offset : null;
      });

      scroller.addEventListener("scroll", function () {
        if (grabOffset !== null) {
          moveBat(cursorX, getScrollHandle().top + grabOffset);
        }
      });

      $(document).on("mousemove.batCursor", function (event) {
        grabOffset = null;
        moveBat(event.clientX, event.clientY);

        if (!$cursor.is(":visible")) {
          $cursor.show();
        }
      });

      $(document).on("mouseleave.batCursor", function () {
        $cursor.hide();
      });

      $(document).on("mouseenter.batCursor", function () {
        $cursor.show();
      });

      window.setInterval(function () {
        frameIndex = (frameIndex + 1) % frameCount;
        const offsetX = -(frameIndex * frameWidth);
        $cursor.css("background-position", `${offsetX}px 0`);
      }, frameDurationMs);
    };

    spriteImage.onerror = function () {
      $cursor.remove();
    };

    spriteImage.src = spriteSheetPath;
  }

  function initImageLightbox() {
    const $images = $(
      "main img:not(.badge):not(.logo):not([data-lightbox-ignore='true'])"
    ).filter(function () {
      return $(this).closest("a").length === 0;
    });

    if ($images.length === 0) {
      return;
    }

    const $lightbox = $(
      '<div class="image-lightbox" aria-hidden="true"><button type="button" class="image-lightbox-close" aria-label="Close image viewer">×</button><img class="image-lightbox-content" alt=""><p class="image-lightbox-caption"></p></div>'
    );
    const $lightboxImage = $lightbox.find(".image-lightbox-content");
    const $lightboxCaption = $lightbox.find(".image-lightbox-caption");

    $("body").append($lightbox);

    function closeLightbox() {
      $lightbox.removeClass("is-open").attr("aria-hidden", "true");
      $("html").removeClass("lightbox-open");
      const savedScrollY = $("body").data("lightbox-scroll-y") || 0;
      $("body").removeClass("lightbox-scroll-lock").css("top", "");
      window.scrollTo(0, savedScrollY);
      window.setTimeout(function () {
        if (!$lightbox.hasClass("is-open")) {
          $lightboxImage.attr("src", "");
          $lightboxCaption.text("");
        }
      }, 220);
    }

    $images.each(function () {
      const $image = $(this);
      $image.addClass("image-lightbox-trigger");

      $image.on("click", function () {
        const src = $image.attr("src");
        const alt = $image.attr("alt") || "";

        if (!src) {
          return;
        }

        $lightboxImage.attr({
          src,
          alt,
        });
        $lightboxCaption.text(alt);
        $lightbox.addClass("is-open").attr("aria-hidden", "false");
        $('html').addClass("lightbox-open");
        const scrollY = window.scrollY;
        //$("body").data("lightbox-scroll-y", scrollY).css("top", `-${scrollY}px`).addClass("lightbox-scroll-lock");
      });
    });

    $lightbox.on("click", function (event) {
      const clickedBackdrop = $(event.target).is(".image-lightbox");
      const clickedClose = $(event.target).is(".image-lightbox-close");

      if (clickedBackdrop || clickedClose) {
        closeLightbox();
      }
    });

    $(document).on("keydown.imageLightbox", function (event) {
      if (event.key === "Escape" && $lightbox.hasClass("is-open")) {
        closeLightbox();
      }
    });
  }

  initBatCursor();
  initImageLightbox();

  function getCollapsedHeight($pre) {
    const lineHeight = parseFloat($pre.css("line-height")) || 24;
    // Leave room for the border and padding, so the preview still shows some code
    const frameHeight = $pre.outerHeight() - $pre.height();
    return Math.round(lineHeight * collapsedPreviewLines + frameHeight);
  }

  function collapseCodeBlock($pre) {
    const currentHeight = $pre.outerHeight();
    const collapsedHeight = getCollapsedHeight($pre);

    $pre
      .stop(true, true)
      .css({
        maxHeight: `${currentHeight}px`,
        overflow: "hidden",
        opacity: 1,
      })
      .animate(
        {
          maxHeight: collapsedHeight,
        },
        blockAnimationMs,
        "swing",
        function () {
          $pre.addClass("collapsed");
          $pre.css({
            maxHeight: `${collapsedHeight}px`,
            overflow: "",
          });
        }
      );
  }

  function setCodeBlockCollapsed($pre) {
    const collapsedHeight = getCollapsedHeight($pre);

    $pre.addClass("collapsed").css({
      maxHeight: `${collapsedHeight}px`,
      overflow: "hidden",
    });
  }

  function expandCodeBlock($pre) {
    const currentHeight = $pre.outerHeight();
    // scrollHeight leaves out the border
    const targetHeight = $pre.get(0).scrollHeight + $pre.outerHeight() - $pre.innerHeight();

    $pre.removeClass("collapsed");

    $pre
      .stop(true, true)
      .css({
        maxHeight: `${currentHeight}px`,
        overflow: "hidden",
      })
      .animate(
        {
          maxHeight: targetHeight,
        },
        blockAnimationMs,
        "swing",
        function () {
          $pre.css({
            maxHeight: "none",
            overflow: "",
          });
        }
      );
  }

  $(inlineCodeSelector).each(function (index) {
    const $code = $(this);

    if ($code.parent().hasClass("inline-code-rollup")) {
      return;
    }

    const codeId = `inline-code-${index}`;
    const $wrapper = $('<span class="inline-code-rollup"></span>');
    const $button = $(
      `<button type="button" class="inline-code-toggle" aria-expanded="true" aria-controls="${codeId}" title="Collapse code">−</button>`
    );

    $code.attr("id", codeId).show();

    $code.wrap($wrapper);
    $code.before($button);
  });

  $(document).on("click", ".inline-code-toggle", function () {
    const $button = $(this);
    const codeId = $button.attr("aria-controls");
    const $code = $(`#${codeId}`);
    const isExpanded = $button.attr("aria-expanded") === "true";

    if (isExpanded) {
      $button.attr("aria-expanded", "false").attr("title", "Expand code").text("+");
      $code.stop(true, true).fadeOut(inlineAnimationMs);
      return;
    }

    $button.attr("aria-expanded", "true").attr("title", "Collapse code").text("−");
    $code.stop(true, true).fadeIn(inlineAnimationMs);
  });

  $(codeBlockSelector).each(function (index) {
    const $pre = $(this);

    if ($pre.parent().hasClass("code-block-rollup")) {
      return;
    }

    const blockId = `code-block-${index}`;
    const $wrapper = $('<div class="code-block-rollup"></div>');
    const $button = $(
      `<button type="button" class="code-block-toggle" aria-expanded="false" aria-controls="${blockId}" title="Expand code">Expand</button>`
    );

    $pre.attr("id", blockId);
    $pre.wrap($wrapper);
    $pre.before($button);
    setCodeBlockCollapsed($pre);
  });

  $(document).on("click", ".code-block-toggle", function () {
    const $button = $(this);
    const blockId = $button.attr("aria-controls");
    const $pre = $(`#${blockId}`);
    const isExpanded = $button.attr("aria-expanded") === "true";

    if (isExpanded) {
      $button.attr("aria-expanded", "false").attr("title", "Expand code").text("Expand");
      collapseCodeBlock($pre);
      return;
    }

    $button.attr("aria-expanded", "true").attr("title", "Collapse code").text("Collapse");
    expandCodeBlock($pre);
  });
});
