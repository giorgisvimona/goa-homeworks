
    let num = 10

    let int = setInterval(() => {
    num--
    console.log(num)

    if (num === 0) {
        console.log("BOOOM!!!!")
        clearInterval(int)
    }
    }, 1000)
