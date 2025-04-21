player.onChat("farm", function () {
    for (let index = 0; index < 9; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(RIGHT_TURN)
    for (let index = 0; index < 1; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(RIGHT_TURN)
    for (let index = 0; index < 8; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(LEFT_TURN)
    for (let index = 0; index < 1; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(LEFT_TURN)
    for (let index = 0; index < 8; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(RIGHT_TURN)
    for (let index = 0; index < 1; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(RIGHT_TURN)
    for (let index = 0; index < 8; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(LEFT_TURN)
    for (let index = 0; index < 1; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(LEFT_TURN)
    for (let index = 0; index < 8; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(RIGHT_TURN)
    for (let index = 0; index < 1; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(RIGHT_TURN)
    for (let index = 0; index < 8; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(LEFT_TURN)
    for (let index = 0; index < 1; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(LEFT_TURN)
    for (let index = 0; index < 8; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(RIGHT_TURN)
    for (let index = 0; index < 1; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(RIGHT_TURN)
    for (let index = 0; index < 8; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(LEFT_TURN)
    for (let index = 0; index < 1; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.turn(LEFT_TURN)
    for (let index = 0; index < 8; index++) {
        agent.setSlot(1)
        agent.till(FORWARD)
        agent.place(FORWARD)
        agent.setSlot(2)
        agent.place(FORWARD)
        agent.move(FORWARD, 1)
    }
    agent.move(LEFT, 4)
    agent.move(BACK, 4)
    agent.destroy(DOWN)
    agent.setSlot(3)
    agent.place(DOWN)
    agent.move(BACK, 5)
    agent.move(LEFT, 6)
    for (let index = 0; index < 4; index++) {
        agent.setItem(SPRUCE_FENCE, 64, 4)
        agent.setSlot(4)
        for (let index = 0; index < 11; index++) {
            agent.place(RIGHT)
            agent.move(FORWARD, 1)
        }
        agent.turn(RIGHT_TURN)
        agent.move(FORWARD, 1)
    }
})
player.onChat("tp", function () {
    agent.teleportToPlayer()
})
