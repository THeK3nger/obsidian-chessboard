import { App, PluginSettingTab, Setting, SettingDefinitionItem, SettingGroupItem } from "obsidian";
import { DEFAULT_ANNOTATION_COLORS, SVGChessboardOptions } from "./chessboardsvg/index";
import type ObsidianChess from "./main";

export const DEFAULT_CHESS_SETTINGS = {
  whiteSquareColor: "#f0d9b5",
  blackSquareColor: "#b58862",
  whitePieceColor: "#ffffff",
  blackPieceColor: "#000000",
  boardWidthPx: 320,
  showTurnIndicator: true,
  drawCoordinates: true,
  annotationColorRed: DEFAULT_ANNOTATION_COLORS.red,
  annotationColorYellow: DEFAULT_ANNOTATION_COLORS.yellow,
  annotationColorGreen: DEFAULT_ANNOTATION_COLORS.green,
  annotationColorBlue: DEFAULT_ANNOTATION_COLORS.blue,
};

export type ChessSettingsKey = keyof typeof DEFAULT_CHESS_SETTINGS;
export type ChessSettingsKeys = Array<ChessSettingsKey>;
export interface ObsidianChessSettings extends SVGChessboardOptions {
  // Needed for string-keyed access in getControlValue/setControlValue.
  [key: string]: unknown;
  whiteSquareColor: string;
  blackSquareColor: string;
  whitePieceColor: string;
  blackPieceColor: string;
  boardWidthPx: number;
  showTurnIndicator: boolean;
  annotationColorRed: string;
  annotationColorYellow: string;
  annotationColorGreen: string;
  annotationColorBlue: string;
}

export class ObsidianChessSettingsTab extends PluginSettingTab {
  plugin: ObsidianChess;

  constructor(app: App, plugin: ObsidianChess) {
    super(app, plugin);
    this.plugin = plugin;
  }

  getSettingDefinitions(): SettingDefinitionItem[] {
    return [
      {
        type: "group",
        heading: "Chessboard Customization",
        items: [
          this.colorSetting(
            "whiteSquareColor",
            "White square color",
            'Set the color of the "white" squares.',
          ),
          this.colorSetting(
            "blackSquareColor",
            "Black square color",
            'Set the color of the "black" squares.',
          ),
          this.colorSetting(
            "whitePieceColor",
            "White pieces color",
            'Set the color of the "white" pieces.',
          ),
          this.colorSetting(
            "blackPieceColor",
            "Black pieces color",
            'Set the color of the "black" pieces.',
          ),
          this.numberSetting(
            "boardWidthPx",
            "Chessboard max width (px)",
            "Sets the maximum width of the chess board in pixels. On narrow screens, the board will scale down to fit the viewport.",
            1,
          ),
          this.toggleSetting(
            "showTurnIndicator",
            "Show color to play",
            "Show an indicator beside each chessboard for the side whose turn it is.",
          ),
          this.toggleSetting(
            "drawCoordinates",
            "Show coordinates",
            "Show file letters and rank numbers along the edges of each chessboard.",
          ),
        ],
      },
      {
        type: "group",
        heading: "Annotation Colors",
        items: [
          this.colorSetting(
            "annotationColorRed",
            "Red annotation color",
            'Color used by annotations tagged "/r", and the default for highlights (e.g. "Hd4").',
          ),
          this.colorSetting(
            "annotationColorYellow",
            "Yellow annotation color",
            'Color used by annotations tagged "/y", and the default for arrows and shapes (e.g. "Ae2-e4", "Qd4").',
          ),
          this.colorSetting(
            "annotationColorGreen",
            "Green annotation color",
            'Color used by annotations tagged "/g".',
          ),
          this.colorSetting(
            "annotationColorBlue",
            "Blue annotation color",
            'Color used by annotations tagged "/b".',
          ),
        ],
      },
    ];
  }

  getControlValue(key: string): unknown {
    return this.plugin.setting[key];
  }

  setControlValue(key: string, value: unknown): void {
    this.plugin.setting[key] = value;
    void this.plugin.saveData(this.plugin.setting);
    this.plugin.refreshChessboardBlocks();
  }

  private addResetButton(
    setting: Setting,
    key: ChessSettingsKey,
  ): void {
    setting.addExtraButton((button) => {
      button
        .setIcon("rotate-ccw")
        .setTooltip("Reset to default")
        .onClick(() => {
          this.setControlValue(key, DEFAULT_CHESS_SETTINGS[key]);
          this.update();
        });
    });
  }

  private colorSetting(
    key: ChessSettingsKey,
    name: string,
    desc: string,
  ): SettingGroupItem<string> {
    return {
      name,
      desc,
      render: (setting) => {
        setting.setName(name).setDesc(desc);
        this.addResetButton(setting, key);
        setting.addColorPicker((picker) => {
          picker
            .setValue(this.plugin.setting[key] as string)
            .onChange((value) => this.setControlValue(key, value));
        });
      },
    };
  }

  private numberSetting(
    key: ChessSettingsKey,
    name: string,
    desc: string,
    min?: number,
  ): SettingGroupItem<string> {
    return {
      name,
      desc,
      render: (setting) => {
        setting.setName(name).setDesc(desc);
        this.addResetButton(setting, key);
        setting.addText((text) => {
          text.inputEl.type = "number";
          if (min !== undefined) text.inputEl.min = String(min);
          text.setValue(String(this.plugin.setting[key])).onChange((value) => {
            const parsed = Number(value);
            this.setControlValue(
              key,
              Number.isFinite(parsed) ? parsed : DEFAULT_CHESS_SETTINGS[key],
            );
          });
        });
      },
    };
  }

  private toggleSetting(
    key: ChessSettingsKey,
    name: string,
    desc: string,
  ): SettingGroupItem<string> {
    return {
      name,
      desc,
      render: (setting) => {
        setting.setName(name).setDesc(desc);
        this.addResetButton(setting, key);
        setting.addToggle((toggle) => {
          toggle
            .setValue(this.plugin.setting[key] as boolean)
            .onChange((value) => this.setControlValue(key, value));
        });
      },
    };
  }
}
