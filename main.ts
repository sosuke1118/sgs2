let 途中 = 0
let 出目21の位 = 0
let 出目210の位 = 0
let 出目2100の位 = 0
let 出目2 = 0
let 出目11の位 = 0
let 出目110の位 = 0
let 出目1100の位 = 0
let 出目1 = 0
input.onButtonPressed(Button.A, function () {
    途中 = 1
    出目21の位 = randint(4, 6)
    出目210の位 = randint(4, 6)
    出目2100の位 = randint(4, 6)
    basic.pause(2000)
    途中 = 0
    出目2 = 出目21の位 + 出目210の位 * 10 + 出目2100の位 * 100
    basic.pause(100)
    basic.showString("" + (出目2))
})
input.onGesture(Gesture.Shake, function () {
    途中 = 1
    出目11の位 = randint(1, 6)
    出目110の位 = randint(1, 6)
    出目1100の位 = randint(1, 6)
    basic.pause(2000)
    途中 = 0
    出目1 = 出目11の位 + 出目110の位 * 10 + 出目1100の位 * 100
    basic.pause(100)
    basic.showString("" + (出目1))
})
basic.forever(function () {
    if (途中 == 1) {
        for (let index = 0; index < 2; index++) {
            basic.showLeds(`
                . . . . .
                . . . . .
                # . . . .
                . . . . .
                . . . . .
                `)
            basic.pause(100)
            basic.showLeds(`
                . . . . .
                . . . . .
                # . # . .
                . . . . .
                . . . . .
                `)
            basic.pause(100)
            basic.showLeds(`
                . . . . .
                . . . . .
                # . # . #
                . . . . .
                . . . . .
                `)
            basic.pause(100)
        }
    }
    if (途中 == 0) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
})
