import { Scene, Math } from "phaser";

export class MainGame extends Scene {
  player: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  platforms: any;
  stars: any;
  saws: any;
  saw: any;

  isGameOver: boolean = false;
  //used for keyboard input
  cursors: any;

  constructor() {
    super("MainGame");

    console.log("MainGame constuctor");
  }

  init() {
    this.registry.set("score", 0);
  }

  // provided by phaser, preloads assets like images
  preload() {
    this.load.image("sky", "assets/sky.png");
    this.load.image("ground", "assets/platform.png");
    this.load.image("star", "assets/star.png");
    this.load.spritesheet("dude", "assets/dude.png", {
      frameWidth: 32,
      frameHeight: 48,
    });

    this.load.atlas("blocks", "assets/blocks.png", "assets/blocks.json");
  }

  create() {
    this.add.image(400, 300, "sky");

    this.platforms = this.physics.add.staticGroup();
    this.platforms.create(400, 568, "ground").setScale(2).refreshBody();
    this.platforms.create(400, 400, "ground");
    this.platforms.create(0, 300, "ground");
    this.platforms.create(-100, 190, "ground");

    this.stars = this.physics.add.group({
      key: "star",
      repeat: 11,
      setXY: { x: 12, y: 0, stepX: 70 },
    });

    for (const star of this.stars.getChildren()) {
      star.setBounceY(Math.FloatBetween(0.4, 0.8));
    }

    this.saws = this.physics.add.group();
    this.spawnSaw();

    // this.saw = this.physics.add.sprite(400, 200, "blocks", "saw");
    // this.saw.setScale(0.3);
    // this.saw.setCollideWorldBounds(true);
    // this.saw.body.setAllowGravity(false);
    // this.saw.setVelocityX(Math.Between(-300, 300));
    // this.saw.setVelocityY(Math.Between(-300, 300));
    // this.saw.setBounce(1);

    this.player = this.physics.add.sprite(400, 400, "dude");
    this.player.setBounce(0.3);
    this.player.setCollideWorldBounds(true);

    this.anims.create({
      key: "left",
      frames: this.anims.generateFrameNumbers("dude", {
        start: 0,
        end: 3,
      }),
      repeat: -1,
      frameRate: 5,
    });

    this.anims.create({
      key: "right",
      frames: this.anims.generateFrameNumbers("dude", {
        start: 5,
        end: 8,
      }),
      repeat: -1,
      frameRate: 5,
    });

    this.anims.create({
      key: "stop",
      frames: this.anims.generateFrameNumbers("dude", {
        start: 4,
        end: 4,
      }),
      repeat: -1,
      frameRate: 1,
    });

    this.cursors = this.input.keyboard?.createCursorKeys();

    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.stars, this.platforms);
    this.physics.add.collider(this.saws, this.platforms);

    this.physics.add.overlap(
      this.player,
      this.stars,
      this.collectStar,
      undefined,
      this,
    );

    this.physics.add.overlap(
      this.player,
      this.saws,
      this.playerHit,
      undefined,
      this,
    );

    this.scene.launch("GameUi");
  }

  update(_time: number, _delta: number): void {
    if (this.isGameOver) {
      this.scene.start("GameOver");
    }

    this.updatePlayer();
  }

  private updatePlayer() {
    const { left, right, up } = this.cursors;

    if (left.isDown) {
      this.player.setVelocityX(-160);
      this.player.anims.play("left", true);
    } else if (right.isDown) {
      this.player.setVelocityX(160);
      this.player.anims.play("right", true);
    } else {
      this.player.setVelocityX(0);
      this.player.anims.play("stop", true);
    }
    if (up.isDown && this.player.body.touching.down) {
      this.player.setVelocityY(-330);
    }
  }

  collectStar(_player: any, star: any): void {
    this.registry.inc("score", 1);
    star.destroy(true, true);
  }

  playerHit(_player: any, _enemy: any) {
    console.log("Player hit!");
    this.isGameOver = true;
  }

  spawnSaw(): void {
    const saw = this.saws.create(400, 200, "blocks", "saw");
    saw
      .setScale(0.25)
      .setCollideWorldBounds(true)
      .setVelocityX(Math.Between(-300, 300))
      .setVelocityY(Math.Between(-300, 300))
      .setBounce(1);

    saw.body.setAllowGravity(false);
  }

  createPlayer() {
    
  }
}
