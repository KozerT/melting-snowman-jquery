$(() => {
  const keyboard = $("#keyboard")
  const wordCells = $("#word-cells")
  const hintToggleBtn = $("#hint-toggle-btn")
  const hintBtnLabel = $("#hint-btn-label")
  const hintBox = $("#hint-box")
  const hintText = $("#hint-text")

  let remainingWords = []
  let guessedLetters = []
  let currentWordObject

  const buildKeyBoard = () => {
    const keys = $.map([...KEYBOARD], (letter) =>
      $("<button>", {
        type: "button",
        class: "btn btn-key",
        text: letter,
      })
    )

    keyboard.append(keys)
  }

  const pickRandomWordObject = () => {
    if (remainingWords.length === 0) {
      remainingWords = WORDS
    }

    const randomIndex = Math.floor(Math.random() * remainingWords.length)
    const pickedWord = remainingWords[randomIndex]
    remainingWords = remainingWords.filter((item) => item !== pickedWord)
    return pickedWord
  }

  const renderWord = () => {
    const cells = $.map([...currentWordObject.word], (letter) => {
      const isGuessed = guessedLetters.includes(letter)

      return $("<div>", {
        class: isGuessed ? "letter-cell is-revealed" : "letter-cell is-empty",
        text: isGuessed ? letter : "",
      })
    })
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

  keyboard.on("click", ".btn-key", (event) => {
    const key = $(event.currentTarget)
    const letter = key.text()
    const isHit = currentWordObject.word.includes(letter)
    key.addClass(isHit ? "is-correct" : "is-wrong").prop("disabled", true)
    guessedLetters.push(letter)
    renderWord()
  })

  const startRound = () => {
    currentWordObject = pickRandomWordObject()
    guessedLetters = []
    renderWord()
    hintText.text(currentWordObject.hint)
    setHintOpen(false)
    console.log(currentWordObject.word)
  }

  buildKeyBoard()
  startRound()
})
