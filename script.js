var tabAcab = [
  ["", "", "Vazio_150", ""],
  ["Ilumi/Stylus", "Placa 4x4", "Stylus2tomadas", 4],
  ["Ilumi/Stylus", "Tomada", "stylusTomada", 6],
  ["Ilumi/Stylus", "Interruptor", "stylusInterruptor", 6],
  ["Ilumi/Slim", "Placa 4x2", "SlimPlaca4x2", 4],
  ["Ilumi/Slim", "Módulo Tomada", "SlimModuloTomada", 5],
  ["Ilumi/Slim", "Módulo Interruptor", "SlimModuloInterruptor", 4]
];

function ShowAcab(ind) {
  var nome = document.getElementById("NomeDes");
  var foto = document.getElementById("ImgDes");
  var preco = document.getElementById("PrcDes");

  nome.innerHTML = "<h3>" + tabAcab[ind][0] + "</h3><p>" + tabAcab[ind][1] + "</p>";
  foto.src = "Imagens/" + tabAcab[ind][2] + ".png";
  preco.innerHTML = "<p>Preço: R$ <span class='preco'>" + tabAcab[ind][3] + ",00</span></p>";
}

function validaTelefone(campo, isCelular) {
  let valor = campo.value.trim();

  if (!/^\d+$/.test(valor)) {
    alert("Digite apenas números no " + (isCelular ? "celular" : "telefone"));
    campo.focus();
    return false;
  }

  if (isCelular && valor.length !== 9) {
    alert("Celular tem de ter 9 dígitos!");
    campo.focus();
    return false;
  }

  if (!isCelular && valor.length !== 8) {
    alert("Telefone tem de ter 8 dígitos!");
    campo.focus();
    return false;
  }

  return true;
}

const produtos = {
  "Placa 4x4": 8.5,
  "Tomada": 5.0,
  "Interruptor": 6.0,
  "Placa 4x2": 7.0,
  "Módulo Tomada": 4.5,
  "Módulo Interruptor": 5.5,
  "Sil Preto 2,5mm (100m)": 200.0,
  "Cobrecom Azul 2,5mm(100m)": 220.0,
  "Sil verde 2,5mm(50m)": 120.0,
  "2,5mm (100 peças)": 30.0,
  "4mm(200 peças)": 50.0,
  'Plastilt 1/2" 25m': 90.0,
  'Plastilt 3/4" 50m': 150.0,
};

let total = 0;

window.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const campoTotal = document.getElementById("TxtTotal");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (total === 0) {
      alert("Nenhum produto selecionado!");
      return;
    }
    alert("Pedido finalizado! Total: R$ " + total.toFixed(2));
    campoTotal.value = total.toFixed(2);
    total = 0;
  });
});

function IncluiLista(select) {
  const produtoSel = select.value;
  const txtArea = document.querySelector("textarea[name='listaPedidos']");
  const campoTotal = document.getElementById("TxtTotal");

  if (produtos[produtoSel]) {
    const preco = produtos[produtoSel];
    txtArea.value += produtoSel + " - R$ " + preco.toFixed(2) + "\n";

    total += preco;
    campoTotal.value = total.toFixed(2);

    select.value = ""; 
  }
}


