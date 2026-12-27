$(() => {
  const keyboard = $("#keyboard")

  function buildKeyBoard() {
    keyboard.empty()

    const keys = [...KEYBOARD].map((letter) =>
      $("<button>", {
        type: "button",
        class: "btn btn-key",
        text: letter,
      })
    )

    keyboard.append(keys)
  }

  buildKeyBoard()
})
