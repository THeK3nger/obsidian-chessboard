import { Menu, Notice, Platform, setIcon } from "obsidian";
import type { Orientation, SVGChessboard } from "./index";

/** The full game behind a board, for menu actions that need more than the position. */
export interface BoardGame {
  pgn: string;
  ply: number;
}

function lichessPositionUrl(fen: string, orientation: Orientation): string {
  return `https://lichess.org/analysis/${fen.trim().replace(/\s+/g, "_")}?color=${orientation}`;
}

function lichessGameUrl(pgn: string, orientation: Orientation, ply: number): string {
  return `https://lichess.org/analysis/pgn/${encodeURIComponent(pgn.trim())}?color=${orientation}#${ply}`;
}

function copyToClipboard(text: string, what: string): void {
  navigator.clipboard.writeText(text).then(
    () => new Notice(`${what} copied to clipboard`),
    () => new Notice(`Could not copy ${what}`),
  );
}

function buildBoardMenu(chessboard: SVGChessboard, game?: BoardGame): Menu {
  const fen = chessboard.getFEN();
  const orientation = chessboard.getOrientation();
  const menu = new Menu();
  if (game) {
    menu.addItem((item) =>
      item
        .setTitle("Open game on Lichess")
        .setIcon("external-link")
        .onClick(() => window.open(lichessGameUrl(game.pgn, orientation, game.ply))),
    );
  }
  menu.addItem((item) =>
    item
      .setTitle("Open position on Lichess")
      .setIcon("external-link")
      .onClick(() => window.open(lichessPositionUrl(fen, orientation))),
  );
  menu.addSeparator();
  menu.addItem((item) =>
    item
      .setTitle("Copy FEN")
      .setIcon("copy")
      .onClick(() => copyToClipboard(fen, "FEN")),
  );
  if (game) {
    menu.addItem((item) =>
      item
        .setTitle("Copy PGN")
        .setIcon("copy")
        .onClick(() => copyToClipboard(game.pgn.trim(), "PGN")),
    );
  }
  return menu;
}

/** Attaches the context menu to a rendered board. */
export function attachBoardMenu(
  svg: SVGElement,
  chessboard: SVGChessboard,
  game?: BoardGame,
): void {
  svg.addEventListener("contextmenu", (e: MouseEvent) => {
    e.preventDefault();
    buildBoardMenu(chessboard, game).showAtMouseEvent(e);
  });
}

/**
 * Creates a button that opens the board menu, for mobile where there is no right-click.
 * Returns null on desktop. `getTarget` is read on each tap so it can follow a changing board.
 */
export function createBoardMenuButton(
  cls: string,
  getTarget: () => { chessboard: SVGChessboard; game?: BoardGame } | undefined,
): HTMLButtonElement | null {
  if (!Platform.isMobile) return null;
  const button = createEl("button", { cls, attr: { "aria-label": "Board options" } });
  setIcon(button, "more-horizontal");
  button.addEventListener("click", (e: MouseEvent) => {
    const target = getTarget();
    if (!target) return;
    buildBoardMenu(target.chessboard, target.game).showAtMouseEvent(e);
  });
  return button;
}
