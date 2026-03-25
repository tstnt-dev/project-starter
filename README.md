<div align="center">

```
███████╗████████╗ █████╗ ██████╗ ████████╗███████╗██████╗ 
██╔════╝╚══██╔══╝██╔══██╗██╔══██╗╚══██╔══╝██╔════╝██╔══██╗
███████╗   ██║   ███████║██████╔╝   ██║   █████╗  ██████╔╝
╚════██║   ██║   ██╔══██║██╔══██╗   ██║   ██╔══╝  ██╔══██╗
███████║   ██║   ██║  ██║██║  ██║   ██║   ███████╗██║  ██║
╚══════╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   ╚══════╝╚═╝  ╚═╝
project-starter
```

**Fork it. Build it. Ship it.**

![Node](https://img.shields.io/badge/node-18+-brightgreen?style=flat-square)
![CI](https://img.shields.io/badge/CI-passing-green?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)
![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)

</div>

---

The cleanest Node.js project starter you'll find. Zero dependencies, built-in tests, CI ready, sane structure. Fork and start building in 30 seconds.

## ✦ What's Inside

```
src/
├── index.js      # entrypoint
├── config.js     # env-based config
└── utils.js      # battle-tested utility functions
tests/
└── utils.test.js # node:test — no extra deps
.github/
└── workflows/
    └── ci.yml    # GitHub Actions CI
```

## ✦ Quick Start

```bash
# 1. Fork this repo on GitHub, then:
git clone https://github.com/YOUR_USERNAME/project-starter
cd project-starter

# 2. Run
npm start

# 3. Dev mode (auto-reload)
npm run dev

# 4. Tests
npm test
```

## ✦ Utils Included

```js
import { slugify, clamp, chunk, debounce, randomId, pick, formatDate, sleep } from "./src/utils.js";

slugify("Hello World")        // → "hello-world"
clamp(15, 0, 10)              // → 10
chunk([1,2,3,4,5], 2)         // → [[1,2],[3,4],[5]]
debounce(fn, 300)             // → debounced function
randomId()                    // → "a3f9bc12"
pick({a:1,b:2,c:3}, ["a","c"]) // → {a:1, c:3}
await sleep(1000)             // → waits 1 second
```

## ✦ Config via ENV

```bash
PORT=4000 DEBUG=true npm start
```

```js
import { config } from "./src/config.js";
config.port   // 4000
config.debug  // true
config.env    // "development"
```

## ✦ CI

Every push to `main` and every PR runs tests automatically via GitHub Actions. Zero setup needed.

## ✦ Built With

Pure Node.js stdlib — no `npm install` needed ever.  
Pairs well with [TSTNT](https://tstnt.lol) if you want a scripting layer on top.

---

<div align="center">

MIT License · Made to be forked ⭐

**If this saved you time, star it.**

</div>
