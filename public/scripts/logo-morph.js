(function() {
  // Swaps the hero logo between S and $ with a short scramble.
  // Each frame is 25 rows x 32 columns. `rows` holds the characters and
  // `cls` the colour of each one (e edge, h highlight, f fill, s shade,
  // d dim, space for none), matching the .s-* classes in style.css.
  const FRAMES = [
    {
      name: "S",
      rows: [
        "                                ",
        "                                ",
        "              ,_b_              ",
        "           _dd@@@%@b_.          ",
        "       ,_d#@%@####@@@%bb_       ",
        "    _dd@@%%%@%%%%%####@@%#bbbdd:",
        " ,d@@@@#%P\"...\"qq#%%%%###@@@@%%:",
        " |@#####%b.      .\"\"qq%%%%#%%#P`",
        " |@#####%b_.         .'\"qq%#\"...",
        " |%######@@%bb_           q`.   ",
        " '#%%%%#####@@@%bb_             ",
        "   '\"q#%%%%#####@@@%b__         ",
        "      .'\"q#%%%%#####@@%#b__     ",
        "          .\"\"q#%%%%####@@@%#b_. ",
        "   ,d_        .\"\"q#%%%%####@@@%:",
        " ,_#@@%bb_        .\"\"q#%######%:",
        " q@@###@@@%b__        .q@#####%:",
        "  @#%%%####@@%#b__     #@####%%:",
        "  %%#P#%%%%###@@@%#b__d@#%%%%PP`",
        "  \" ...'\"q#%%%%###@@@%%%%PP\"`.. ",
        "          .\"\"q#%%#%%%PP\"`...    ",
        "              .\"#%P\"`...        ",
        "                \"`..            ",
        "                                ",
        "                                "
      ],
      cls: [
        "                                ",
        "                                ",
        "              eeee              ",
        "           eeehhhseeee          ",
        "       eeeehshffffhhhseee       ",
        "    eeehhsssesssssffffhhseeeeeee",
        " eehhhhfseedddeeeessssfffhhhhsse",
        " ehfffffseddddddddeeeessssfsseee",
        " ehfffffseeeeeeeeeeeedeeeeseeddd",
        " esffffffhhseeeeeeeeeeeeeeeed   ",
        " eessssfffffhhhseee             ",
        "   eeeessssfffffhhhseee         ",
        "      deeeessssfffffhhseeee     ",
        "          deeeessssffffhhhseeee ",
        "   eeeeeeeeeeedeeeessssffffhhhse",
        " eeehhseeeeeeeeeeedeeeesffffffse",
        " ehhfffhhhseeeeeeeeeeedehfffffse",
        "  hfsssffffhhseeeeeeeeeehffffsse",
        "  sseeessssfffhhhseeeeehfsssseee",
        "  eedddeeeessssfffhhhsssseeeedd ",
        "          deeeessfssseeeeddd    ",
        "              deeseeeddd        ",
        "                eedd            ",
        "                                ",
        "                                "
      ]
    },
    {
      name: "$",
      rows: [
        "              ,__,              ",
        "              |@#:              ",
        "              ,_b_              ",
        "           _dd@@@%@b_.          ",
        "       ,_d#@%@####@@@%bb_       ",
        "    _dd@@%%%@%%%%%####@@%#bbbdd:",
        " ,d@@@@#%P\"...\"qq#%%%%###@@@@%%:",
        " |@#####%b.    |@#\"\"qq%%%%#%%#P`",
        " |@#####%b_.   |@#:  .'\"qq%#\"...",
        " |%######@@%bb_|@#:       q`.   ",
        " '#%%%%#####@@@%bb_             ",
        "   '\"q#%%%%#####@@@%b__         ",
        "      .'\"q#%%%%#####@@%#b__     ",
        "          .\"\"q#%%%%####@@@%#b_. ",
        "   ,d_        .\"\"q#%%%%####@@@%:",
        " ,_#@@%bb_     |@#:\"\"q#%######%:",
        " q@@###@@@%b__ |@#:   .q@#####%:",
        "  @#%%%####@@%#b__:    #@####%%:",
        "  %%#P#%%%%###@@@%#b__d@#%%%%PP`",
        "  \" ...'\"q#%%%%###@@@%%%%PP\"`.. ",
        "          .\"\"q#%%#%%%PP\"`...    ",
        "              .\"#%P\"`...        ",
        "                \"`#:            ",
        "                |@#:            ",
        "                q%%P            "
      ],
      cls: [
        "              eeee              ",
        "              ehfe              ",
        "              eeee              ",
        "           eeehhhseeee          ",
        "       eeeehshffffhhhseee       ",
        "    eeehhsssesssssffffhhseeeeeee",
        " eehhhhfseedddeeeessssfffhhhhsse",
        " ehfffffsedddddehfeeeessssfsseee",
        " ehfffffseeeeeeehfeeedeeeeseeddd",
        " esffffffhhseeeehfeeeeeeeeeed   ",
        " eessssfffffhhhseee             ",
        "   eeeessssfffffhhhseee         ",
        "      deeeessssfffffhhseeee     ",
        "          deeeessssffffhhhseeee ",
        "   eeeeeeeeeeedeeeessssffffhhhse",
        " eeehhseeeeeeeeehfeeeeesffffffse",
        " ehhfffhhhseeeeehfeeeedehfffffse",
        "  hfsssffffhhseeeeeeeeeehffffsse",
        "  sseeessssfffhhhseeeeehfsssseee",
        "  eedddeeeessssfffhhhsssseeeedd ",
        "          deeeessfssseeeeddd    ",
        "              deeseeeddd        ",
        "                eefe            ",
        "                ehfe            ",
        "                esse            "
      ]
    }
  ];

  const HOLD_MS = 3200;      // how long each letter stays still
  const SWEEP_MS = 500;      // left-to-right spread of the change
  const JITTER_MS = 250;     // random extra delay per character
  const SCRAMBLE_MS = 320;   // how long a character flickers before settling
  const FLICKER_MS = 55;     // time between flicker characters
  const NOISE = "@#%*+=:;-_./";

  const logo = document.querySelector(".term__logo");
  if (!logo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const ROWS = FRAMES[0].rows.length;
  const COLS = FRAMES[0].rows[0].length;

  // One span per character, so a change only touches the cells it needs.
  const cells = [];
  const fragment = document.createDocumentFragment();
  for (let r = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLS; c += 1) {
      const span = document.createElement("span");
      cells.push(span);
      fragment.appendChild(span);
    }
    if (r < ROWS - 1) {
      fragment.appendChild(document.createTextNode("\n"));
    }
  }

  const setCell = (span, ch, cls) => {
    span.textContent = ch;
    span.className = cls === " " ? "" : `s-${cls}`;
  };

  FRAMES[0].rows.forEach((row, r) => {
    for (let c = 0; c < COLS; c += 1) {
      setCell(cells[r * COLS + c], row[c], FRAMES[0].cls[r][c]);
    }
  });
  logo.replaceChildren(fragment);

  const isVisible = () => logo.getClientRects().length > 0 && !document.hidden;

  // Every character of the letter flickers, not only the ones that differ,
  // otherwise S to $ would only flicker the bar.
  const morph = (to) => new Promise((resolve) => {
    const plan = [];
    cells.forEach((span, i) => {
      const r = Math.floor(i / COLS);
      const c = i % COLS;
      const target = [to.rows[r][c], to.cls[r][c]];
      if (target[0] === " " && span.textContent === " ") {
        return;
      }
      const start = (c / COLS) * SWEEP_MS + Math.random() * JITTER_MS;
      plan.push({ span, target, start, last: -1, done: false });
    });

    const begin = performance.now();
    const tick = (now) => {
      const t = now - begin;
      let pending = 0;

      for (const cell of plan) {
        if (cell.done) {
          continue;
        }
        pending += 1;
        if (t < cell.start) {
          continue;
        }
        if (t >= cell.start + SCRAMBLE_MS) {
          setCell(cell.span, cell.target[0], cell.target[1]);
          cell.done = true;
          continue;
        }
        const step = Math.floor((t - cell.start) / FLICKER_MS);
        if (step !== cell.last) {
          cell.last = step;
          const ch = NOISE[Math.floor(Math.random() * NOISE.length)];
          setCell(cell.span, ch, cell.target[1] === " " ? "d" : cell.target[1]);
        }
      }

      if (pending > 0) {
        requestAnimationFrame(tick);
      } else {
        resolve();
      }
    };
    requestAnimationFrame(tick);
  });

  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

  const run = async () => {
    let index = 0;
    for (;;) {
      await wait(HOLD_MS);
      // Don't animate while the logo is hidden (small screens) or the tab
      // is in the background.
      if (!isVisible()) {
        continue;
      }
      index = (index + 1) % FRAMES.length;
      await morph(FRAMES[index]);
    }
  };

  run();
})();
