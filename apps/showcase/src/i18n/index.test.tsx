import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import { I18nProvider, useI18n } from "./index";

afterEach(() => {
  localStorage.clear();
});

function Probe() {
  const { t } = useI18n();
  return <output>{t("nav.explore")}</output>;
}

test("components fall back to Chinese when rendered without a provider", () => {
  render(<Probe />);
  expect(screen.getByRole("status").textContent).toBe("探索");
});

test("the stored preference decides the initial language", () => {
  localStorage.setItem("uilab-locale", "en");
  render(
    <I18nProvider>
      <Probe />
    </I18nProvider>,
  );
  expect(screen.getByRole("status").textContent).toBe("Explore");
  expect(document.documentElement.lang).toBe("en");
});

test("switching language updates text, <html lang> and the stored preference", async () => {
  const user = userEvent.setup();
  function Switch() {
    const { t, setLocale } = useI18n();
    return (
      <button type="button" onClick={() => setLocale("en")}>
        {t("nav.explore")}
      </button>
    );
  }
  render(
    <I18nProvider>
      <Switch />
      <Probe />
    </I18nProvider>,
  );
  expect(screen.getByRole("button").textContent).toBe("探索");
  expect(document.documentElement.lang).toBe("zh-CN");

  await user.click(screen.getByRole("button"));

  expect(screen.getByRole("button").textContent).toBe("Explore");
  expect(screen.getByRole("status").textContent).toBe("Explore");
  expect(document.documentElement.lang).toBe("en");
  expect(localStorage.getItem("uilab-locale")).toBe("en");
});
