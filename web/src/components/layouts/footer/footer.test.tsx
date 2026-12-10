// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BILLS_FEED_PATH } from "@/features/bills/shared/utils/bill-rss-feed";
import { routes } from "@/lib/routes";
import { Footer } from "./footer";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("Footer", () => {
  it("RSS へのリンクをフィードの URL で表示する", () => {
    render(<Footer />);

    const rss = screen.getByRole("link", { name: "RSS" });
    expect(rss).toHaveAttribute("href", BILLS_FEED_PATH);
    expect(rss).not.toHaveAttribute("target");
  });

  it("規約ページなどのリンクも表示する", () => {
    render(<Footer />);

    expect(screen.getByRole("link", { name: "利用規約" })).toHaveAttribute(
      "href",
      routes.terms()
    );
  });

  it("免責文言と fork 版自身のソースコード公開先を表示する", () => {
    render(<Footer />);

    expect(
      screen.getByText("これは政党チームみらいが運営しているものではありません")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: "https://github.com/kuwaenokibou-san/mirai-gikai",
      })
    ).toHaveAttribute(
      "href",
      "https://github.com/kuwaenokibou-san/mirai-gikai"
    );
  });

  it("最終更新日と次回更新予定日を表示する", () => {
    render(<Footer />);

    expect(screen.getByText("最終更新日：")).toBeInTheDocument();
    expect(screen.getByText("次回更新予定日：")).toBeInTheDocument();
  });
});
