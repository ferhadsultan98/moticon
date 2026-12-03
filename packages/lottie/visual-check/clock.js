// A fake clock for the visual check. It must run before Motion loads, because
// Motion keeps the requestAnimationFrame it finds at startup.
(() => {
  let now = 1000;
  let queue = [];
  let id = 0;
  performance.now = () => now;
  window.requestAnimationFrame = (callback) => {
    queue.push({ id: ++id, callback });
    return id;
  };
  window.cancelAnimationFrame = (handle) => {
    queue = queue.filter((entry) => entry.id !== handle);
  };
  window.__clock = {
    step(ms) {
      now += ms;
      const due = queue;
      queue = [];
      for (const { callback } of due) callback(now);
    },
  };
})();
