function boot(): void {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () =>
      document.body.classList.add("ready"),
    );
  } else {
    document.body.classList.add("ready");
  }
}

boot();
