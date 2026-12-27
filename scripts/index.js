$(() => {
  const keyboard = $("#keyboard")
  const wordCells = $("#word-cells")
  const hintToggleBtn = $("#hint-toggle-btn")
  const hintBtnLabel = $("#hint-btn-label")
  const hintBox = $("#hint-box")
  const hintText = $("#hint-text")

  const buildKeyBoard = () => {
    const keys = $.map(KEYBOARD.split(""), (letter) =>
      $("<button>").attr("type", "button").addClass("btn btn-key").text(letter)
    )
    // const keys = [...KEYBOARD].map((letter) =>
    //   $("<button>", {
    //     type: "button",
    //     class: "btn btn-key",
    //     text: letter,
    //   })
    // )

    keyboard.append(keys)
  }

  let remainingWords = []
  let currentWordObject

  const pickRandomWordObject = () => {
    if (remainingWords.length === 0) {
      remainingWords = WORDS
    }

    const randomIndex = Math.floor(Math.random() * remainingWords.length)
    const pickedWord = remainingWords[randomIndex]
    // remainingWords = remainingWords.filter((item) => item !== pickedWord)
    remainingWords = $.grep(remainingWords, (item) => item !== pickedWord)
    return pickedWord
  }

  const renderWord = () => {
    const cells = $.map(currentWordObject.word.split(""), () =>
      $("<div>").addClass("letter-cell is-empty")
    )
    // const cells = [...currentWordObject.word].map(() =>
    //   $("<div>", {
    //     class: "letter-cell is-empty",
    //   })
    // )
    wordCells.empty().append(cells)
  }

  const setHintOpen = (isOpen) => {
    if (isOpen) {
      hintBox.stop(true, true).slideDown(180)
      hintBtnLabel.text("Hide Hint")
    } else {
      hintBox.stop(true, true).slideUp(180)
      hintBtnLabel.text("Show Hint")
    }
    hintToggleBtn.attr("aria-expanded", String(isOpen))
  }

  hintToggleBtn.on("click", () => {
    const isClosed = hintToggleBtn.attr("aria-expanded") === "false"
    setHintOpen(isClosed)
  })

  const startRound = () => {
    currentWordObject = pickRandomWordObject()
    renderWord()
    hintText.text(currentWordObject.hint)
    setHintOpen(false)
    console.log(currentWordObject.word)
  }

  buildKeyBoard()
  startRound()
})
