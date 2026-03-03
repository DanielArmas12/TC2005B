/*
 * Simple animation on the HTML canvas
 *
 * Daniel Armas
 * 2025-02-19
 */

"use strict";

// Global variables
const canvasWidth = 800;
const canvasHeight = 600;

// Context of the Canvas
let ctx;

let angle = 0;
let radius = 100;

// Variable for the time
let oldTime = 0;

// An object to represent the box to be displayed
const box = {
    color: "red",
    size: 50,
    x: canvasWidth / 2 - 25,
    y: canvasHeight / 2 - 25,
};

function main() {
    const canvas = document.getElementById("canvas");
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    ctx = canvas.getContext("2d");

    drawScene(0);
}

function drawScene(newTime) {
    let deltaTime = newTime - oldTime;
    console.log(`Old: ${oldTime}, New: ${newTime}, Delta: ${deltaTime}`);

    // Clean the canvas
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    drawAxes();

    // Center of rotation
    let offsetX = canvasWidth / 2;
    let offsetY = canvasHeight / 2;

    // Draw the box
    ctx.fillStyle = box.color;
    ctx.fillRect(box.x + offsetX, box.y + offsetY, box.size, box.size);

    // Update position
    angle += 0.001 * deltaTime;
    box.x = radius * Math.cos(angle);
    box.y = radius * Math.sin(angle);

    oldTime = newTime;

    requestAnimationFrame(drawScene);
}

// Draw reference axes
function drawAxes() {
    ctx.beginPath();

    // X axis
    ctx.moveTo(0, canvasHeight / 2);
    ctx.lineTo(canvasWidth, canvasHeight / 2);

    // Y axis
    ctx.moveTo(canvasWidth / 2, 0);
    ctx.lineTo(canvasWidth / 2, canvasHeight);

    ctx.stroke();
}