function reveal(): void {
  document.body.classList.add("ready");
}

function boot(): void {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", reveal, { once: true });
  } else {
    reveal();
  }

  document.querySelector<HTMLButtonElement>("#replay")?.addEventListener("click", () => {
    document.body.classList.remove("ready");
    void document.body.offsetWidth;
    reveal();
  });
}

boot();
