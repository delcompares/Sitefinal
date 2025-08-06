function verificar() {
  const senha = document.getElementById('senha').value;
  const erro = document.getElementById('erro');
  const senhaCorreta = "virada2025"; // Altere se quiser

  if (senha === senhaCorreta) {
    sessionStorage.setItem('acessoPermitido', 'true');
    window.location.href = 'area.html';
  } else {
    erro.style.display = 'block';
  }
}

