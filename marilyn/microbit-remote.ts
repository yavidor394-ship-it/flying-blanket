// Remote micro:bit (battery). While A is held it keeps sending 1; on release it sends 0.
radio.setGroup(7)
let last = 0
basic.forever(function () {
    let now = input.buttonIsPressed(Button.A) ? 1 : 0
    if (now == 1) {
        radio.sendNumber(1)
    }
    if (now != last) {
        last = now
        if (now == 1) {
            basic.showIcon(IconNames.Heart, 0)
        } else {
            radio.sendNumber(0)
            radio.sendNumber(0)
            radio.sendNumber(0)
            basic.clearScreen()
        }
    }
    basic.pause(50)
})
