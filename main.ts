let Сума = 0
let Стоп = 0
input.onButtonPressed(Button.A, function () {
    Сума = input.runningTime()
    basic.showLeds(`
        . . # . .
        . # . # .
        # # # # #
        # . # . #
        # . # # #
        `)
})
input.onButtonPressed(Button.B, function () {
    let Старт = 0
    Стоп = input.runningTime() - Старт
    basic.showNumber(Стоп)
})
