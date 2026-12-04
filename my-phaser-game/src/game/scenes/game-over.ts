import { Scene } from "phaser";

export class GameOver extends Scene {
  constructor() {
    super("GameOver");
  }

  create() {
    let gameOverText = this.add.text(400, 300, "Game Over!", {
      fontFamily: "arial black",
      fontSize: 64,
      stroke: "#000000",
      strokeThickness: 9,
    });

    gameOverText.setOrigin(0.5);
  }
}
