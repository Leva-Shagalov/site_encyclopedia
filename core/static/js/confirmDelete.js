const buttonConfirm = document.querySelector("#button-confirm");

buttonConfirm.addEventListener("click", function (event) {
  const answer = confirm("Вы действительно желате удалить свой аккаунт?");

  if (!answer) {
    event.preventDefault();
  } else {
    const answer2 = confirm(
      "Вы точно не ошиблись? После этого вы больше не сможете воспользоваться данным аккаунтом!",
    );

    if (!answer2) {
      event.preventDefault();
    }
  }
});
