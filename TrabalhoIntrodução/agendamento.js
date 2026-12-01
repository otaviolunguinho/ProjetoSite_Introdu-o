const formAgenda = document.getElementById("form-agendar");
const passaporteAgenda = document.getElementById("passaporte");
const cepInput = document.getElementById("agenda-cep");

let cidadeEstado = "";


cepInput.addEventListener("blur", async () => {
  const cep = cepInput.value.replace(/\D/g, "");
  if (cep.length !== 8) return;

  try {
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const d = await res.json();
    if (!d.erro) {
      cidadeEstado = `${d.localidade}/${d.uf}`;
    }
  } catch {
    cidadeEstado = "";
  }
});

formAgenda.addEventListener("submit", function (evento) {
  evento.preventDefault();

  document.getElementById("pass-nome").textContent = "Trilheiro: " + document.getElementById("agenda-nome").value;
  document.getElementById("pass-trilha").textContent = "Trilha: " + document.getElementById("agenda-trilha").value;
  document.getElementById("pass-data").textContent = "Data: " + document.getElementById("agenda-data").value;
  

  const textoOrigem = cidadeEstado ? ` | Origem: ${cidadeEstado}` : "";
  document.getElementById("pass-dias").textContent = `Agendado com sucesso! 🎉${textoOrigem}`;
  
  document.getElementById("pass-dica").textContent = "Dica: Divirta-se na trilha!";

  passaporteAgenda.classList.add("aberto");
  formAgenda.reset();
  cidadeEstado = "";
});