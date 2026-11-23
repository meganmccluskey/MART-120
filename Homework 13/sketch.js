 // x and y for my character
var characterX = 50;
var characterY = 300;

var w = 87;
var s = 83;
var a = 65;
var d = 68;

var shapeXs = [];
var shapeYs = [];
var diameters = [];

var shapeXSpeeds = [];
var shapeYSpeeds = [];

// create a shape when the mouse is clicked
var mouseShapeX = -100;
var mouseShapeY = -100;

// game status
var gameWon = false;

function setup()
{
    createCanvas(500, 600);

    // get a random speed when it first starts
    for(var i = 0; i < 5; i++)
    {
        shapeXSpeeds[i] = Math.floor(Math.random() * (Math.floor(Math.random() * 5)) + 1);
        shapeYSpeeds[i] = Math.floor(Math.random() * (Math.floor(Math.random() * 5)) + 1);

        shapeXs[i] = getRandomNumber(500);
        shapeYs[i] = getRandomNumber(600);
        diameters[i] = getRandomNumber(30);
    }

    createCharacter(50, 300);
}

function draw()
{
    background(220);
    stroke(0);
    fill(0);

    // CreateBorders function
    createBorders(10);

    // Creates the exit
    createExit();

    // Draws the character
    drawCharacter();

    // Moves the character
    if(gameWon == false)
    {
        characterMovement();
    }

    // Creates the obstacles
    createObstacles();

    // Moves the obstacles
    moveObstacles();

    // Creates the shape based on the mouse click
    drawMouseShape();

    // Check to see if character has left exit
    checkWin();

    // Display the winning message
    displayWinMessage();
}

// Creates the character
function createCharacter(x, y)
{
    characterX = x;
    characterY = y;
}

// Draws the character
function drawCharacter()
{
    fill(23, 40, 123);
    circle(characterX, characterY, 25);
}

// Move the character using keyboard
function characterMovement()
{
    // Handles the keys
    if(keyIsDown(w))
    {
        characterY -= 10;
    }

    if(keyIsDown(s))
    {
        characterY += 10;
    }

    if(keyIsDown(a))
    {
        characterX -= 10;
    }

    if(keyIsDown(d))
    {
        characterX += 10;
    }
}

// Detects keyboard presses
function keyPressed()
{
    if(keyCode == w || keyCode == s || keyCode == a || keyCode == d)
    {
        characterMovementKey();
    }
}

// Moves character when key is pressed
function characterMovementKey()
{
    if(keyCode == w)
    {
        characterY -= 10;
    }
    else if(keyCode == s)
    {
        characterY += 10;
    }
    else if(keyCode == a)
    {
        characterX -= 10;
    }
    else if(keyCode == d)
    {
        characterX += 10;
    }
}

// Create multiple obstacles
function createObstacles()
{
    for(var i = 0; i < shapeXs.length; i++)
    {
        // give the shapes different colors
        if(i == 0)
        {
            fill(255, 0, 0);
        }
        else if(i == 1)
        {
            fill(0, 0, 255);
        }
        else if(i == 2)
        {
            fill(255, 150, 0);
        }
        else if(i == 3)
        {
            fill(0, 180, 0);
        }
        else
        {
            fill(180, 0, 180);
        }

        // Draws the shapes
        circle(shapeXs[i], shapeYs[i], diameters[i]);
    }
}

// Moves the obstacles randomly around the screen
function moveObstacles()
{
    for(var i = 0; i < shapeXs.length; i++)
    {
        // Random speed
        shapeXSpeeds[i] = Math.floor(Math.random() * (Math.floor(Math.random() * 5)) + 1);
        shapeYSpeeds[i] = Math.floor(Math.random() * (Math.floor(Math.random() * 5)) + 1);

        // Moves the shape
        shapeXs[i] += shapeXSpeeds[i];
        shapeYs[i] += shapeYSpeeds[i];

        // Checks to see if the shape has gone out of bounds
        if(shapeXs[i] > width)
        {
            shapeXs[i] = 0;
        }

        if(shapeXs[i] < 0)
        {
            shapeXs[i] = width;
        }

        if(shapeYs[i] > height)
        {
            shapeYs[i] = 0;
        }

        if(shapeYs[i] < 0)
        {
            shapeYs[i] = height;
        }
    }
}

// Draws the shape based on the mouse click
function drawMouseShape()
{
    fill(120, 130, 140);
    circle(mouseShapeX, mouseShapeY, 25);
}

// Creates borders
function createBorders(thickness)
{
    // top border
    rect(0, 0, width, thickness);

    // left border
    rect(0, 0, thickness, height);

    // bottom border
    rect(0, height - thickness, width, thickness);

    // right upper border
    rect(width - thickness, 0, thickness, height - 100);
}

// Creates the exit
function createExit()
{
    fill(0, 200, 0);
    rect(width - 10, height - 100, 10, 100);

    fill(0);
    textSize(16);
    text("EXIT", width - 65, height - 110);
}

// Checks to see the character has reached exit
function checkWin()
{
    if(characterX > width && characterY > height - 100 && characterY < height - 10)
    {
        gameWon = true;
    }
}

// Displays winning message
function displayWinMessage()
{
    if(gameWon == true)
    {
        fill(0);
        stroke(5);
        textSize(26);
        text("You Win!", width / 2 - 50, height / 2 - 50);
    }
}

// Creates a shape when the mouse is clicked
function mouseClicked()
{
    mouseShapeX = mouseX;
    mouseShapeY = mouseY;
}

// Generates a random number
function getRandomNumber(number)
{
    return Math.floor(Math.random() * number) + 10;
}
