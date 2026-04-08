/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Daniel Brushett
 * Created on: March 10th 2026
 * TEJ2O - #2-03
 * This program does mathematic equations (all 4)
*/

// variable
const number1 = 8
const number2 = 2
let answer = 0

basic.showIcon(IconNames.Happy)

// Addition
input.onButtonPressed(Button.A, function () {
    answer = number1 + number2
    basic.showString("Adding")
    basic.showNumber(answer)
})

// Subtraction
input.onButtonPressed(Button.B, function () {
    answer = number1 - number2
    basic.showString("Subtract")
    basic.showNumber(answer)
})

// Multiplication
input.onButtonPressed(Button.AB, function () {
    answer = number1 * number2
    basic.showString("Multiply")
    basic.showNumber(answer)
})
// Division
input.onGesture(Gesture.Shake, function () {
    answer = number1 / number2
    basic.showString("Divide")
    basic.showNumber(answer)
})
