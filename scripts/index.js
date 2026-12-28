$(() => {
  const appContainer = $("#app-container")
  const stage = $("#snowman-stage")
  const snowmanImage = $("#snowman-img")
  const keyboard = $("#keyboard")
  const wordCells = $("#word-cells")
  const wordDescription = $("#word-description")
  const hintToggleBtn = $("#hint-toggle-btn")
  const hintBtnLabel = $("#hint-btn-label")
  const hintBox = $("#hint-box")
  const hintText = $("#hint-text")
  const gameModal = $("#game-modal")
  const modalTittle = $("#modal-tittle")
  const modalDesc = $("#modal-desc")
  const modalWord = $("#modal-word")
  const playAgainBtn = $("#play-again-btn")
  const modalCloseBtn = $("#modal-close-btn")
  const statWins = $("#stat-wins")
  const statLosses = $("#stat-losses")

  let wrongCount = 0
  let remainingWords = []
  let guessedLetters = []
  let currentWordObject
  let wins = 0
  let losses = 0

  const fadeBackground = () => {
    const fade = $("<div>", { class: "bg-fade" })

    fade
      .css("background-image", appContainer.css("background-image"))
      .prependTo(appContainer)
      .fadeOut(1000, () => {
        $(this).remove()
      })
  }

  const renderStage = () => {
    fadeBackground()
    snowmanImage.attr(
      "src",
      `./assets/snowman/snowman_stage_${wrongCount}.webp`
    )
    appContainer.attr("class", `app-container is-stage-${wrongCount}`)

    stage.attr("class", `snowman-stage is-stage-${wrongCount}`)
  }

  const buildKeyBoard = () => {
    const keys = $.map([...KEYBOARD], (letter) =>
      $("<button>", {
        id: `key-${letter}`,
        type: "button",
        class: "btn btn-key",
        text: letter,
      })
    )

    keyboard.empty().append(keys)
  }

  const closeModal = () => {
    if (!gameModal.hasClass("is-open")) return

    gameModal.removeClass("is-open")
    startRound()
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

    if (!isHit) {
      wrongCount += 1
      renderStage()
    }

    const isWon = [...currentWordObject.word].every((item) =>
      guessedLetters.includes(item)
    )

    const isLost = wrongCount === MAX_WRONG_GUESSES

    if (isWon) {
      endRound("won")
    } else if (isLost) {
      endRound("lost")
    }
  })

  playAgainBtn.on("click", closeModal)
  modalCloseBtn.on("click", closeModal)

  $(document).on("keydown", (event) => {
    if (event.ctrKey || event.metaKey || event.altKey) return
    if (event.key === "Escape") closeModal()

    const letter = event.key.toUpperCase()

    if (/^[A-Z]$/.test(letter)) {
      $(`#key-${letter}`).trigger("click")
    }
  })

  const addResults = (result) => {
    if (result === "won") {
      wins += 1
      statWins.text(wins)
    } else {
      losses += 1
      statLosses.text(losses)
    }
  }

  const endRound = (result) => {
    addResults(result)
    keyboard.find(".btn-key").prop("disabled", true)

    if (result === "won") {
      snowmanImage.attr("src", "./assets/snowman/snowman_stage_win.webp")
      appContainer.attr("class", "app-container is-win")
      stage.attr("class", "snowman-stage is-win")
    }

    modalTittle.text(GAME_OUTCOMES[result].title)
    modalTittle.toggleClass("is-won", result === "won")
    modalTittle.toggleClass("is-loss", result === "lost")
    modalDesc.text(GAME_OUTCOMES[result].description)
    modalWord.text(currentWordObject.word)
    gameModal.addClass("is-open")
  }

  const startRound = () => {
    buildKeyBoard()
    currentWordObject = pickRandomWordObject()
    guessedLetters = []
    wrongCount = 0
    renderWord()
    renderStage()
    wordDescription.text(currentWordObject.description)
    hintText.text(currentWordObject.hint)
    setHintOpen(false)
  }
  startRound()
})
