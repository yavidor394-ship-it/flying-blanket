// Marilyn - fan micro:bit (on USB to the computer, fan on the DFRobot IO extender, P0/P1/P2).
// Paste into makecode.microbit.org -> JavaScript tab, then Download and copy the .hex to the micro:bit.
//
// The fan runs while ANY of these is held:
//   - button A on the remote micro:bit (radio group 7, unchanged remote firmware)
//   - button A on this micro:bit
//   - the gold logo on this micro:bit (V2)
//   - "N" from the computer page (Space key test), with a 4 s fail-off watchdog; "F" stops it
// Every change, and once a second, it writes "1" (fan on) or "0" (fan off) over USB.
// The computer page forwards that to the phones through Ably.
radio.setGroup(7)
serial.redirectToUSB()
serial.setBaudRate(BaudRate.BaudRate115200)
let lastRadioOn = -10000
let lastSerialOn = -10000
let state = 0
let lastReport = 0
function setAll(v: number) {
    pins.digitalWritePin(DigitalPin.P0, v)
    pins.digitalWritePin(DigitalPin.P1, v)
    pins.digitalWritePin(DigitalPin.P2, v)
}
setAll(0)
radio.onReceivedNumber(function (value) {
    if (value > 0) {
        lastRadioOn = input.runningTime()
    } else {
        lastRadioOn = -10000
    }
})
serial.onDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    let cmd = serial.readUntil(serial.delimiters(Delimiters.NewLine))
    if (cmd.includes("N")) {
        lastSerialOn = input.runningTime()
    } else if (cmd.includes("F")) {
        lastSerialOn = -10000
    }
})
basic.forever(function () {
    let now = input.runningTime()
    let held = now - lastRadioOn < 350 || now - lastSerialOn < 4000 || input.buttonIsPressed(Button.A) || input.logoIsPressed()
    let want = held ? 1 : 0
    if (want != state || now - lastReport > 1000) {
        if (want != state) {
            state = want
            setAll(want)
            if (want == 1) {
                basic.showIcon(IconNames.Yes, 0)
            } else {
                basic.clearScreen()
            }
        }
        serial.writeLine("" + state)
        lastReport = now
    }
    basic.pause(15)
})
