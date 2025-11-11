let dobás = 0
input.onGesture(Gesture.Shake, function () {
    dobás = randint(1, 6)
    basic.showNumber(dobás)
})
