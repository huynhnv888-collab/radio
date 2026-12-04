// TODO: Thêm lệnh rẽ trái tại đây
function reTrai () {
    basic.showArrow(ArrowNames.West)
}
// TODO: Thêm lệnh chạy tiến 2 động cơ tại đây
function chayTien () {
    basic.showArrow(ArrowNames.North)
}
radio.onReceivedString(function (receivedString) {
    if (receivedString == "F") {
        chayTien()
    } else if (receivedString == "B") {
        chayLui()
    } else if (receivedString == "L") {
        reTrai()
    } else if (receivedString == "R") {
        rePhai()
    } else if (receivedString == "S") {
        dungXe()
    }
})
// TODO: Thêm lệnh chạy lùi 2 động cơ tại đây
function chayLui () {
    basic.showArrow(ArrowNames.South)
}
// TODO: Thêm lệnh rẽ phải tại đây
function rePhai () {
    basic.showArrow(ArrowNames.East)
}
// TODO: Thêm lệnh dừng 2 động cơ của bo MakeBit tại đây (nếu dùng chân/thư viện động cơ)
function dungXe () {
    basic.showIcon(IconNames.No)
}
radio.sendNumber(1)
radio.setGroup(1)
basic.showIcon(IconNames.Rollerskate)
basic.forever(function () {
	
})
