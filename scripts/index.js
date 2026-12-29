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

  const state = {
    wrongCount: 0,
    remainingWords: [],
    guessedLetters: [],
    currentWordObject: null,
    wins: 0,
    losses: 0,
  }

  const fadeBackground = () => {
    const fade = $("<div>", { class: "bg-fade" })

    fade
      .css("background-image", appContainer.css("background-image"))
      .prependTo(appContainer)
      .fadeOut(1000, () => {
        fade.remove()
      })
  }

  const shakeLetters = (letterKey) => {
    letterKey
      .animate({ left: -4 }, 60)
      .animate({ left: 4 }, 60)
      .animate({ left: 0 }, 60)
  }

  const renderStage = (stageName) => {
    fadeBackground()
    snowmanImage.attr("src", `./assets/snowman/snowman_stage_${stageName}.webp`)
    appContainer.attr("class", `app-container is-stage-${stageName}`)

    stage.attr("class", `snowman-stage is-stage-${stageName}`)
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
    if (state.remainingWords.length === 0) {
      state.remainingWords = WORDS
    }

    const randomIndex = Math.floor(Math.random() * state.remainingWords.length)
    const pickedWord = state.remainingWords[randomIndex]
    state.remainingWords = state.remainingWords.filter(
      (item) => item !== pickedWord
    )
    return pickedWord
  }

  const renderWord = () => {
    const cells = $.map([...state.currentWordObject.word], (letter) => {
      const isGuessed = state.guessedLetters.includes(letter)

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
    const isHit = state.currentWordObject.word.includes(letter)

    key.addClass(isHit ? "is-correct" : "is-wrong").prop("disabled", true)
    state.guessedLetters.push(letter)
    renderWord()

    if (!isHit) {
      state.wrongCount += 1
      renderStage(state.wrongCount)
      shakeLetters(key)
    }

    const isWon = [...state.currentWordObject.word].every((item) =>
      state.guessedLetters.includes(item)
    )

    const isLost = state.wrongCount === MAX_WRONG_GUESSES

    if (isWon) {
      endRound("won")
    } else if (isLost) {
      endRound("lost")
    }
  })

  playAgainBtn.on("click", closeModal)
  modalCloseBtn.on("click", closeModal)

  $(document).on("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (event.key === "Escape") closeModal()

    const letter = event.key.toUpperCase()

    if (/^[A-ZÅÄÖ]$/.test(letter)) {
      $(`#key-${letter}`).trigger("click")
    }
  })

  const addResults = (result) => {
    if (result === "won") {
      state.wins += 1
      statWins.text(state.wins)
    } else {
      state.losses += 1
      statLosses.text(state.losses)
    }
  }

  const endRound = (result) => {
    addResults(result)
    keyboard.find(".btn-key").prop("disabled", true)

    if (result === "won") {
      renderStage("win")
      snowmanImage.hide().fadeIn(600)
    }

    if (result === "lost") {
      $(".letter-cell").each((index, element) => {
        const cell = $(element)
        cell.text(state.currentWordObject.word[index])
        if (cell.hasClass("is-empty")) {
          cell.removeClass("is-empty").addClass("is-missed")
        }
      })
    }

    modalTittle
      .text(GAME_OUTCOMES[result].title)
      .toggleClass("is-won", result === "won")
      .toggleClass("is-loss", result === "lost")
    modalDesc.text(GAME_OUTCOMES[result].description)
    modalWord.text(state.currentWordObject.word)
    setTimeout(() => gameModal.addClass("is-open"), 1200)
  }

  const startRound = () => {
    buildKeyBoard()
    state.currentWordObject = pickRandomWordObject()
    state.guessedLetters = []
    state.wrongCount = 0
    renderWord()
    renderStage(state.wrongCount)
    wordDescription.text(state.currentWordObject.description)
    hintText.text(state.currentWordObject.hint)
    setHintOpen(false)
  }
  startRound()
})
