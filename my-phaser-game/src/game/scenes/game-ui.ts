import { Scene } from "phaser";

export class GameUi extends Scene {
  scoreText: Phaser.GameObjects.Text;

  constructor() {
    super("GameUi");
  }
  create() {
    this.registry.events.on("changedata-score", this.updateScore, this);

    this.scoreText = this.add.text(10, 10, "Score: 0", {
      fontFamily: "Arial Black",
      fontSize: 30,
      color: "#ffffff",
    });
  }
  updateScore(_parent: any, value: any) {
    console.log("updateScore executed", parent, value);
    this.scoreText.text = `Score ${value}`;
  }
}
