$(() => {
  const keyboard = $("#keyboard")

  function buildKeyBoard() {
    keyboard.empty()

    const rows = KEYBOARD_ROWS.map((letters) => {
      const row = $("<div>", {
        class: `keyboard-row keyboard-row-${letters.length}`,
      })
      const keys = letters.map((letter) =>
        $("<button>", {
          type: "button",
          class: "btn btn-key",
          text: letter,
        })
      )
      return row.append(keys)
    })
    keyboard.append(rows)
  }

  buildKeyBoard()
})
