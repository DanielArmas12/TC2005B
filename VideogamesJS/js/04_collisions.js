/*
 * Detection of collisions between boxes
 *
 * Daniel Armas
 * 2025-03-13
 */

"use strict";

// Global variables
const canvasWidth = 800;
const canvasHeight = 600;

// Context of the Canvas
let ctx;

// A variable to store the game object
let game;

// Variable to store the time at the previous frame
let oldTime = 0;

let playerSpeed = 0.8;

// Class for the main character in the game
class Player extends GameObject {
    constructor(position, width, height, color, sheetCols) {
        super(position, width, height, color, "player", sheetCols);
        this.velocity = new Vector(0, 0);
    }

    update(deltaTime) {
        // Normalize the velocity vector to use the same speed on the diagonals
        this.velocity = this.velocity.normalize().times(playerSpeed);
        this.position = this.position.plus(this.velocity.times(deltaTime));

        this.clampWithinCanvas();
    }

    clampWithinCanvas() {
        // Top border
        if (this.position.y - this.halfSize.y < 0) {
            this.position.y = this.halfSize.y;
        }

        // Bottom border
        if (this.position.y + this.halfSize.y > canvasHeight) {
            this.position.y = canvasHeight - this.halfSize.y;
        }

        // Left border
        if (this.position.x - this.halfSize.x < 0) {
            this.position.x = this.halfSize.x;
        }

        // Right border
        if (this.position.x + this.halfSize.x > canvasWidth) {
            this.position.x = canvasWidth - this.halfSize.x;
        }
    }
}

// Class to keep track of all the events and objects in the game
class Game {
    constructor() {
        this.createEventListeners();
        this.initObjects();
    }

    initObjects() {
        this.player = new Player(
            new Vector(canvasWidth / 2, canvasHeight / 2),
            60,
            60,
            "red"
        );

        this.actors = [];

        const box1 = new GameObject(new Vector(300, 300), 80, 80, "grey");
        this.actors.push(box1);

        const box2 = new GameObject(new Vector(600, 500), 80, 80, "grey");
        this.actors.push(box2);
    }

    draw(ctx) {
        for (let actor of this.actors) {
            actor.draw(ctx);
        }
        this.player.draw(ctx);
    }

    update(deltaTime) {
        this.player.update(deltaTime);

        for (let actor of this.actors) {
            if (boxOverlap(this.player, actor)) {
                actor.color = "yellow";
            } else {
                actor.color = "grey";
            }
        }
    }

    createEventListeners() {
        window.addEventListener("keydown", (event) => {
            if (event.key == "w") {
                this.player.velocity.y = -1;
            } else if (event.key == "a") {
                this.player.velocity.x = -1;
            } else if (event.key == "s") {
                this.player.velocity.y = 1;
            } else if (event.key == "d") {
                this.player.velocity.x = 1;
            }
        });

        window.addEventListener("keyup", (event) => {
            if (event.key == "w") {
                this.player.velocity.y = 0;
            } else if (event.key == "a") {
                this.player.velocity.x = 0;
            } else if (event.key == "s") {
                this.player.velocity.y = 0;
            } else if (event.key == "d") {
                this.player.velocity.x = 0;
            }
        });
    }
}

// Starting function called from the HTML page
function main() {
    const canvas = document.getElementById("canvas");
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    ctx = canvas.getContext("2d");

    game = new Game();

    drawScene(0);
}

// Main loop function
function drawScene(newTime) {
    let deltaTime = newTime - oldTime;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    game.update(deltaTime);
    game.draw(ctx);

    oldTime = newTime;
    requestAnimationFrame(drawScene);
}