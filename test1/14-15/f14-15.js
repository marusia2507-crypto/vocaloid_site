function find_edit() {
  const name_node = document.getElementById("name_id");
  console.log(name_node.innerHTML);
  name_node.innerHTML = "Maria";
  console.log(name_node.innerHTML);

  const surname_node = document.getElementById("surname_id");
  console.log(surname_node.innerHTML);
  surname_node.innerHTML = "Agafonova";
  console.log(surname_node.innerHTML);

  const year_node = document.getElementById("birthYear");
console.log(year_node.innerHTML);
}

const node_for_click = document.getElementById("for_click");
node_for_click.addEventListener("click", find_edit);
