import {
  Events,
  MarkdownPostProcessorContext,
  MarkdownRenderChild,
  Plugin,
} from "obsidian";
import { AnnotationColorConfig, SVGChessboard } from "./chessboardsvg/index";
import { parseCodeBlock } from "./Annotations";
import { createInteractivePGNBoard } from "./chessboardsvg/InteractivePGN";
import { attachBoardMenu, createBoardMenuButton } from "./chessboardsvg/BoardMenu";
import { createBoardSvg, createTurnIndicator } from "./chessboardsvg/HTMLElements";
import { parsePGNBlock } from "./PGNOptions";
import {
  ChessSettingsKeys,
  DEFAULT_CHESS_SETTINGS,
  ObsidianChessSettings,
  ObsidianChessSettingsTab,
} from "./settings";

export default class ObsidianChess extends Plugin {
  setting!: ObsidianChessSettings;
  private readonly settingsEvents = new Events();

  async onload() {
    this.setting = ((await this.loadData()) ?? {
      ...DEFAULT_CHESS_SETTINGS,
    }) as ObsidianChessSettings;
    // Backfill defaults for newly added settings.
    for (const key of Object.keys(DEFAULT_CHESS_SETTINGS) as ChessSettingsKeys) {
      if (this.setting[key] === undefined) {
        (this.setting[key] as unknown) = DEFAULT_CHESS_SETTINGS[key];
      }
    }
    this.addSettingTab(new ObsidianChessSettingsTab(this.app, this));
    this.registerMarkdownCodeBlockProcessor(
      "chessboard",
      this.getDrawChessboardFENFunction(),
    );
    this.registerMarkdownCodeBlockProcessor(
      "chessboard-pgn",
      this.getDrawChessboardPGNFunction(),
    );
  }

  private getAnnotationColors(): AnnotationColorConfig {
    return {
      red: this.setting.annotationColorRed,
      yellow: this.setting.annotationColorYellow,
      green: this.setting.annotationColorGreen,
      blue: this.setting.annotationColorBlue,
    };
  }

  refreshChessboardBlocks() {
    this.settingsEvents.trigger("changed");
  }

  private refreshOnSettingsChange(
    el: HTMLElement,
    ctx: MarkdownPostProcessorContext,
    render: () => void,
  ): void {
    ctx.addChild(
      new SettingsRefreshChild(el, this.settingsEvents, () => {
        el.empty();
        render();
      }),
    );
  }

  private drawChessboard(
    chessboard: SVGChessboard,
    el: HTMLElement,
    _ctx: MarkdownPostProcessorContext,
  ) {
    const block = createBoardSvg(chessboard);
    attachBoardMenu(block, chessboard);
    block.setCssProps({
      "--chess-board-max-width": `${this.setting.boardWidthPx}px`,
    });

    const wrapper = createDiv("chess-board-wrapper");
    wrapper.setCssProps({
      "--chess-board-max-width": `${this.setting.boardWidthPx}px`,
    });
    if (this.setting.showTurnIndicator) {
      wrapper.appendChild(createTurnIndicator(chessboard.getTurn()));
    }
    wrapper.appendChild(block);
    const menuButton = createBoardMenuButton("clickable-icon chess-board-menu-btn", () => ({ chessboard }));
    if (menuButton) {
      wrapper.createDiv("chess-board-actions").appendChild(menuButton);
    }
    el.appendChild(wrapper);
  }

  private drawErrorMessage(error: unknown, el: HTMLElement) {
    console.error(error);
    const message = error instanceof Error ? error.message : "Unknown error";
    const errorEl = createDiv({ cls: "chess-error", text: message });
    el.appendChild(errorEl);
  }

  private getDrawChessboardPGNFunction() {
    return (
      source: string,
      el: HTMLElement,
      ctx: MarkdownPostProcessorContext,
    ) => {
      let currentPly: number | undefined;
      const render = () => {
        try {
          const { pgnSource, ply, showMove, interactive, moveList, orientation, annotations } =
            parsePGNBlock(source);
          const boardOptions = { ...this.setting, orientation };

          if (interactive) {
            const interactiveBoard = createInteractivePGNBoard(
              pgnSource,
              boardOptions,
              ply,
              showMove,
              this.setting.boardWidthPx,
              this.setting.showTurnIndicator,
              moveList,
              annotations,
              this.getAnnotationColors(),
              currentPly,
              (ply) => {
                currentPly = ply;
              },
            );
            el.appendChild(interactiveBoard);
          } else {
            const chessboard = SVGChessboard.fromPGN(pgnSource, boardOptions, ply, showMove);
            chessboard.addAnnotations(annotations, this.getAnnotationColors());
            this.drawChessboard(chessboard, el, ctx);
          }
        } catch (e) {
          this.drawErrorMessage(e, el);
        }
      };

      render();
      this.refreshOnSettingsChange(el, ctx, render);
    };
  }

  private getDrawChessboardFENFunction() {
    return (
      source: string,
      el: HTMLElement,
      ctx: MarkdownPostProcessorContext,
    ) => {
      const render = () => {
        try {
          const parsedCode = parseCodeBlock(source);
          const boardOptions = {
            ...this.setting,
            orientation: parsedCode.orientation,
          };
          const chessboard = SVGChessboard.fromFEN(
            parsedCode.fen,
            boardOptions,
            !parsedCode.strict,
          );
          chessboard.addAnnotations(
            parsedCode.annotations,
            this.getAnnotationColors(),
          );
          this.drawChessboard(chessboard, el, ctx);
        } catch (e) {
          this.drawErrorMessage(e, el);
        }
      };

      render();
      this.refreshOnSettingsChange(el, ctx, render);
    };
  }
}

class SettingsRefreshChild extends MarkdownRenderChild {
  constructor(
    containerEl: HTMLElement,
    events: Events,
    refresh: () => void,
  ) {
    super(containerEl);
    this.registerEvent(events.on("changed", refresh));
  }
}
