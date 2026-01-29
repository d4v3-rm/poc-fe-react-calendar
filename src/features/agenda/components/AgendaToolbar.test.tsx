import { Button } from "antd";
import dayjs from "../../../lib/date";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppearanceContext } from "../../../app/providers/AppearanceContext";
import AgendaToolbar from "./AgendaToolbar";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: {
      language: "en",
      resolvedLanguage: "en",
      changeLanguage: vi.fn(),
    },
  }),
}));

vi.mock("./AgendaPreferencesModal", () => ({
  default: () => <Button>preferences</Button>,
}));

describe("AgendaToolbar", () => {
  const buildProps = () => ({
    view: "week" as const,
    focusedDate: dayjs("2026-02-08T00:00:00.000Z"),
    searchQuery: "",
    colorFilter: "all" as const,
    onViewChange: vi.fn(),
    onPrevious: vi.fn(),
    onNext: vi.fn(),
    onToday: vi.fn(),
    onFocusDate: vi.fn(),
    onSearchQueryChange: vi.fn(),
    onColorFilterChange: vi.fn(),
    onClearFilters: vi.fn(),
    onCreate: vi.fn(),
  });

  const renderToolbar = (props = buildProps()) =>
    render(
      <AppearanceContext.Provider
        value={{
          mode: "light",
          setMode: vi.fn(),
          visualStyle: "smart",
          setVisualStyle: vi.fn(),
        }}
      >
        <AgendaToolbar {...props} />
      </AppearanceContext.Provider>,
    );

  it("triggers navigation and create handlers", async () => {
    const user = userEvent.setup();
    const props = buildProps();
    renderToolbar(props);

    await user.click(screen.getByRole("button", { name: "common.today" }));
    await user.click(
      screen.getByRole("button", { name: /common\.newAppointment/i }),
    );

    expect(props.onToday).toHaveBeenCalledTimes(1);
    expect(props.onCreate).toHaveBeenCalledTimes(1);
  });

  it("updates search query and manages clear filter button state", async () => {
    const props = buildProps();
    const { rerender } = renderToolbar(props);

    const clearButton = screen.getByRole("button", {
      name: /common\.clearFilters/i,
    });
    expect(clearButton).toBeDisabled();

    const searchInput = screen.getByPlaceholderText(
      "common.searchAppointments",
    );
    fireEvent.change(searchInput, { target: { value: "team" } });
    expect(props.onSearchQueryChange).toHaveBeenLastCalledWith("team");

    rerender(
      <AppearanceContext.Provider
        value={{
          mode: "light",
          setMode: vi.fn(),
          visualStyle: "smart",
          setVisualStyle: vi.fn(),
        }}
      >
        <AgendaToolbar {...props} searchQuery="team" />
      </AppearanceContext.Provider>,
    );

    expect(
      screen.getByRole("button", { name: /common\.clearFilters/i }),
    ).not.toBeDisabled();
  });
});
