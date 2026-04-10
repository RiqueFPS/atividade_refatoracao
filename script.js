// sistema.js
// Gerenciador de playlist de músicas (refatorado)

let playlist = []
let duracaoTotal = 0
let relatorioCache = ""


function tempoParaSegundos(min, seg) {
  return min * 60 + seg
}


function segundosParaTempo(segundos) {
  const min = Math.floor(segundos / 60)
  const seg = segundos % 60
  return seg < 10 ? `${min}:0${seg}` : `${min}:${seg}`
}

function buscarPorNome(nome) {
  return playlist.find(m => m.nome === nome) || null
}


function validarValor(v) {
  return typeof v === "number" && v >= 0 && v <= 100
}


function calcularDuracaoTotal() {
  duracaoTotal = playlist.reduce((total, m) => total + m.duracao, 0)
  return duracaoTotal
}


function toggleFavorito(index) {
  if (index >= 0 && index < playlist.length) {
    playlist[index].fav = !playlist[index].fav
  }
}


function filtrarPorArtista(artista) {
  return playlist.filter(m => m.artista === artista)
}


function filtrarPorGenero(genero) {
  return playlist.filter(m => m.genero === genero)
}

function contarFavoritas() {
  return playlist.filter(m => m.fav).length
}

function ordenarPorNome() {
  return [...playlist].sort((a, b) => a.nome.localeCompare(b.nome))
}


function trocarPosicoes(p1, p2) {
  if (
    p1 < 0 || p1 >= playlist.length ||
    p2 < 0 || p2 >= playlist.length
  ) return

  [playlist[p1], playlist[p2]] = [playlist[p2], playlist[p1]]
}


function filtrarPorDuracao(maxDuracao) {
  return playlist.filter(m => m.duracao <= maxDuracao)
}

function adicionarMusica(nome, artista, genero, min, seg) {
  playlist.push({
    nome,
    artista,
    genero,
    duracao: tempoParaSegundos(min, seg),
    fav: false
  })
}


function mostrarMusicas() {
  playlist.forEach((m, i) => {
    const el = document.getElementById(`musica${i}`)
    if (el) {
      el.innerHTML = `${m.nome} - ${m.artista} (${segundosParaTempo(m.duracao)})`
    }
  })
}


function gerarRelatorio() {
  let s = "=== RELATORIO DA PLAYLIST ===\n"
  s += `Total de músicas: ${playlist.length}\n`
  s += `Favoritas: ${contarFavoritas()}\n`
  s += `Duração total: ${segundosParaTempo(calcularDuracaoTotal())}\n\n`

  playlist.forEach((m, i) => {
    const fav = m.fav ? " [FAVORITA]" : ""
    s += `${i + 1}. ${m.nome} - ${m.artista} (${segundosParaTempo(m.duracao)})${fav}\n`
  })

  relatorioCache = s
  console.log(s)
  return s
}