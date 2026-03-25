const app = {
  name: "project-starter",
  version: "1.0.0",

  init() {
    console.log(`🚀 ${this.name} v${this.version} started`);
    this.run();
  },

  run() {
    console.log("Ready. Replace this with your logic.");
  },
};

app.init();
