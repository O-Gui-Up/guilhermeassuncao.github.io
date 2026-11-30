
import { useEffect, useState } from 'react'
import {
  realizarLogin,
  realizarLogout,
  listarConteudos,
  criarConteudo,
  atualizarConteudo,
  excluirConteudo,
  listarImagens,
  enviarImagem,
  excluirImagem,
} from './services/api.js'
import './App.css'

const secoesAnuais = [
  {
    titulo: 'Reflexão Crítica',
    descricao:
      'Momentos desafiadores ao longo da trajetória escolar e como essas experiências fortaleceram a resiliência, paciência e capacidade de solucionar problemas.',
    adesivo: '✦',
    classeAdesivo: 'adesivo-reflexao',
  },
  {
    titulo: 'Conexões Interdisciplinares',
    descricao:
      'Como os conteúdos vistos em sala se relacionam com outras disciplinas ou áreas do conhecimento?',
    adesivo: '♡',
    classeAdesivo: 'adesivo-conexoes',
  },
  {
    titulo: 'Aprendizados da Escola para a Vida',
    descricao:
      'Reflexão sobre como as experiências vividas na escola contribuirão para a vida em sociedade.',
    adesivo: '💾',
    classeAdesivo: 'adesivo-aprendizados',
  },
]

const secoesBimestrais = [
  {
    titulo: 'Fundamentos Teóricos',
    descricao:
      'Resumo das principais teorias, conceitos e metodologias aprendidas.',
    adesivo: '📖',
    classeAdesivo: 'adesivo-fundamentos',
  },
  {
    titulo: 'Participação em Sala de Aula',
    descricao:
      'Registro das discussões, atividades e principais temas abordados.',
    adesivo: '☻',
    classeAdesivo: 'adesivo-participacao',
  },
  {
    titulo: 'Projetos e Trabalhos Desenvolvidos',
    descricao:
      'Descrição de atividades práticas, trabalhos e pesquisas realizadas com evidências visuais.',
    adesivo: '🎨',
    classeAdesivo: 'adesivo-projetos',
  },
]

const materiasInformatica = [
  'Banco de Dados',
  'Codificação para Back-end',
  'Desenvolvimento de APIs',
  'Interação com APIs',
  'Projeto de Back-end',
  'Projeto de Front-end',
  'Testes de Back-end',
  'Testes de Front-end',
]

const areasConhecimento = [
  'Humanas',
  'Linguagens',
  'Matemática',
  'Natureza',
]

const bimestres = [
  { numero: 1, nome: '1º Bimestre' },
  { numero: 2, nome: '2º Bimestre' },
  { numero: 3, nome: '3º Bimestre' },
  { numero: 4, nome: '4º Bimestre' },
]

const musicas = [
  {
    artista: 'Radiohead',
    titulo: 'Idioteque (Live in Oxford)',
    videoId: 'nNlMFkrFffQ',
  },
  {
    artista: 'Marina Sena',
    titulo: 'Amiúde (MoV.Cidade 2021)',
    videoId: '6cBc2N3xk6I',
  },
  {
    artista: 'Mariya Takeuchi',
    titulo: 'Plastic Love',
    videoId: 'T_lC2O1oIew',
  },
  {
    artista: 'SPEED',
    titulo: 'Steady',
    videoId: 'xm8Hyk3oGS4',
  },
  {
    artista: 'Gal Costa',
    titulo: 'Divino Maravilhoso (4º Festival de MPB TV Record 1968)',
    videoId: 'mB0ubulCAYM',
  },
]

function App() {
  const [paginaAtual, setPaginaAtual] = useState('home')
  const [modalAberto, setModalAberto] = useState(null)

  const [bimestreSelecionado, setBimestreSelecionado] = useState(null)
  const [areaSelecionada, setAreaSelecionada] = useState(null)
  const [materiaSelecionada, setMateriaSelecionada] = useState(null)

  const [secaoSelecionada, setSecaoSelecionada] = useState(null)
  const [origemSecao, setOrigemSecao] = useState(null)
  const [historicoPaginas, setHistoricoPaginas] = useState([])

  const [musicaSelecionada, setMusicaSelecionada] = useState(musicas[0])

  const [usuarioAutenticado, setUsuarioAutenticado] = useState(null)
const [accessToken, setAccessToken] = useState(null)

const [emailLogin, setEmailLogin] = useState('')
const [senhaLogin, setSenhaLogin] = useState('')

const [erroLogin, setErroLogin] = useState('')
const [carregandoLogin, setCarregandoLogin] = useState(false)

const [conteudos, setConteudos] = useState([])
const [carregandoConteudos, setCarregandoConteudos] = useState(false)
const [erroConteudos, setErroConteudos] = useState('')

const [formularioPublicacaoAberto, setFormularioPublicacaoAberto] = useState(false)
const [descricaoPublicacao, setDescricaoPublicacao] = useState('')
const [carregandoPublicacao, setCarregandoPublicacao] = useState(false)
const [erroPublicacao, setErroPublicacao] = useState('')

const [conteudoEmEdicao, setConteudoEmEdicao] = useState(null)
const [descricaoEdicao, setDescricaoEdicao] = useState('')
const [carregandoEdicao, setCarregandoEdicao] = useState(false)
const [erroEdicao, setErroEdicao] = useState('')

const [excluindoConteudoId, setExcluindoConteudoId] = useState(null)
const [erroExclusao, setErroExclusao] = useState('')

const [imagensPorConteudo, setImagensPorConteudo] = useState({})
const [imagemEmProcessamentoId, setImagemEmProcessamentoId] = useState(null)
const [imagemEmExclusaoId, setImagemEmExclusaoId] = useState(null)
const [erroImagens, setErroImagens] = useState('')

useEffect(() => {
  if (paginaAtual !== 'secao') {
    return
  }

  let requisicaoAtiva = true

  async function carregarConteudos() {
    setCarregandoConteudos(true)
    setErroConteudos('')
    setConteudos([])
    setImagensPorConteudo({})

    try {
      const dados = await listarConteudos()

      if (!requisicaoAtiva) return

      setConteudos(dados)

      if (secaoSelecionada !== 'Projetos e Trabalhos Desenvolvidos') {
        return
      }

      const conteudosDaSecao = dados.filter((conteudo) => {
        if (conteudo.secao !== secaoSelecionada) return false

        if (origemSecao === 'anual') {
          return (
            conteudo.area_conhecimento === areaSelecionada &&
            conteudo.bimestre === null
          )
        }

        if (origemSecao === 'bimestre') {
          return (
            conteudo.area_conhecimento === areaSelecionada &&
            conteudo.bimestre === bimestreSelecionado
          )
        }

        if (origemSecao === 'informatica') {
          return (
            conteudo.area_conhecimento === 'Informática' &&
            conteudo.materia === materiaSelecionada
          )
        }

        return false
      })

      const resultados = await Promise.all(
        conteudosDaSecao.map(async (conteudo) => {
          try {
            const imagens = await listarImagens(conteudo.id)
            return [conteudo.id, imagens]
          } catch (erro) {
            console.error(
              `Erro ao carregar imagens da publicação ${conteudo.id}:`,
              erro,
            )
            return [conteudo.id, []]
          }
        }),
      )

      if (requisicaoAtiva) {
        setImagensPorConteudo(Object.fromEntries(resultados))
      }
    } catch (erro) {
      if (requisicaoAtiva) {
        setErroConteudos(erro.message)
      }
    } finally {
      if (requisicaoAtiva) {
        setCarregandoConteudos(false)
      }
    }
  }

  carregarConteudos()

  return () => {
    requisicaoAtiva = false
  }
}, [
  paginaAtual,
  secaoSelecionada,
  origemSecao,
  areaSelecionada,
  bimestreSelecionado,
  materiaSelecionada,
])

  function obterPaginaAtual() {
    return {
      paginaAtual,
      bimestreSelecionado,
      areaSelecionada,
      materiaSelecionada,
      secaoSelecionada,
      origemSecao,
    }
  }

  function voltarPagina() {
    if (historicoPaginas.length === 0) {
      return
    }

    const paginaAnterior = historicoPaginas[historicoPaginas.length - 1]

    setPaginaAtual(paginaAnterior.paginaAtual)
    setBimestreSelecionado(paginaAnterior.bimestreSelecionado)
    setAreaSelecionada(paginaAnterior.areaSelecionada)
    setMateriaSelecionada(paginaAnterior.materiaSelecionada)
    setSecaoSelecionada(paginaAnterior.secaoSelecionada)
    setOrigemSecao(paginaAnterior.origemSecao)

    setHistoricoPaginas(historicoPaginas.slice(0, -1))
    setModalAberto(null)
  }

  function renderizarBotaoVoltar() {
    if (historicoPaginas.length === 0) {
      return null
    }

    return (
      <button
        className="botao-voltar"
        type="button"
        onClick={voltarPagina}
      >
        ← Voltar
      </button>
    )
  }

  function abrirModalBimestre(numero) {
    setBimestreSelecionado(numero)
    setModalAberto('bimestre')
  }

  function abrirModalInformatica() {
    setModalAberto('informatica')
  }

  function selecionarArea(area) {
    setHistoricoPaginas([
      ...historicoPaginas,
      obterPaginaAtual(),
    ])

    setAreaSelecionada(area)
    setPaginaAtual('bimestre')
    setModalAberto(null)
  }

  function selecionarMateria(materia) {
    setHistoricoPaginas([
      ...historicoPaginas,
      obterPaginaAtual(),
    ])

    setMateriaSelecionada(materia)
    setPaginaAtual('informatica')
    setModalAberto(null)
  }

  function abrirModalSecaoAnual(secao) {
    setSecaoSelecionada(secao)
    setOrigemSecao('anual')
    setModalAberto('secao-anual')
  }

  function selecionarAreaDaSecao(area) {
    setHistoricoPaginas([
      ...historicoPaginas,
      obterPaginaAtual(),
    ])

    setAreaSelecionada(area)
    setPaginaAtual('secao')
    setModalAberto(null)
  }

  function abrirSecaoContextual(secao) {
    setHistoricoPaginas([
      ...historicoPaginas,
      obterPaginaAtual(),
    ])

    setSecaoSelecionada(secao)
    setOrigemSecao(paginaAtual)
    setPaginaAtual('secao')
  }

  function abrirSobreMim() {
    setHistoricoPaginas([
      ...historicoPaginas,
      obterPaginaAtual(),
    ])

    setPaginaAtual('sobre-mim')
    setModalAberto(null)
  }


function abrirModalLogin() {
  setErroLogin('')
  setModalAberto('login')
}

async function entrar() {
  setErroLogin('')
  setCarregandoLogin(true)

  try {
    const dados = await realizarLogin(emailLogin, senhaLogin)

    setUsuarioAutenticado(dados.usuario)
    setAccessToken(dados.sessao.access_token)

    setEmailLogin('')
    setSenhaLogin('')
    setModalAberto(null)
  } catch (erro) {
    setErroLogin(erro.message)
  } finally {
    setCarregandoLogin(false)
  }
}

async function sair() {
  try {
    await realizarLogout(accessToken)
  } catch (erro) {
    console.error(
      'Erro ao encerrar sessão no servidor:',
      erro,
    )
  } finally {
    setUsuarioAutenticado(null)
    setAccessToken(null)
    setEmailLogin('')
    setSenhaLogin('')
    setErroLogin('')
    setModalAberto(null)
  }
}

async function publicarConteudo(evento) {
  evento.preventDefault()

  setErroPublicacao('')
  setCarregandoPublicacao(true)

  const novoConteudo = {
    secao: secaoSelecionada,

    bimestre:
      origemSecao === 'bimestre'
        ? bimestreSelecionado
        : null,

    area_conhecimento:
      origemSecao === 'informatica'
        ? 'Informática'
        : areaSelecionada,

    materia:
      origemSecao === 'informatica'
        ? materiaSelecionada
        : null,

    descricao: descricaoPublicacao.trim(),
  }

  try {
    await criarConteudo(novoConteudo, accessToken)

    const dados = await listarConteudos()
    setConteudos(dados)

    setDescricaoPublicacao('')
    setFormularioPublicacaoAberto(false)
  } catch (erro) {
    setErroPublicacao(erro.message)
  } finally {
    setCarregandoPublicacao(false)
  }
}
function iniciarEdicao(conteudo) {
  setConteudoEmEdicao(conteudo.id)
  setDescricaoEdicao(conteudo.descricao)
  setErroEdicao('')
  setErroExclusao('')
}

function cancelarEdicao() {
  setConteudoEmEdicao(null)
  setDescricaoEdicao('')
  setErroEdicao('')
}

async function salvarEdicao(evento, conteudo) {
  evento.preventDefault()

  if (!descricaoEdicao.trim()) {
    setErroEdicao('A descrição não pode ficar vazia.')
    return
  }

  setCarregandoEdicao(true)
  setErroEdicao('')

  const dadosAtualizados = {
    secao: conteudo.secao,
    bimestre: conteudo.bimestre,
    area_conhecimento: conteudo.area_conhecimento,
    materia: conteudo.materia ?? null,
    descricao: descricaoEdicao.trim(),
  }

  try {
    await atualizarConteudo(
      conteudo.id,
      dadosAtualizados,
      accessToken,
    )

    const dados = await listarConteudos()
    setConteudos(dados)

    cancelarEdicao()
  } catch (erro) {
    setErroEdicao(erro.message)
  } finally {
    setCarregandoEdicao(false)
  }
}

async function removerConteudo(conteudo) {
  const confirmar = window.confirm(
    'Tem certeza de que deseja excluir esta publicação?',
  )

  if (!confirmar) return

  setExcluindoConteudoId(conteudo.id)
  setErroExclusao('')

  try {
    await excluirConteudo(conteudo.id, accessToken)

    setConteudos((atuais) =>
      atuais.filter((item) => item.id !== conteudo.id),
    )

    if (conteudoEmEdicao === conteudo.id) {
      cancelarEdicao()
    }
  } catch (erro) {
    setErroExclusao(erro.message)
  } finally {
    setExcluindoConteudoId(null)
  }
}

async function adicionarImagem(evento, conteudo) {
  const campoArquivo = evento.target
  const arquivo = campoArquivo.files[0]

  if (!arquivo) return

  setErroImagens('')
  setImagemEmProcessamentoId(conteudo.id)

  try {
    await enviarImagem(conteudo.id, arquivo, accessToken)

    const imagens = await listarImagens(conteudo.id)

    setImagensPorConteudo((atuais) => ({
      ...atuais,
      [conteudo.id]: imagens,
    }))
  } catch (erro) {
    setErroImagens(erro.message)
  } finally {
    setImagemEmProcessamentoId(null)
    campoArquivo.value = ''
  }
}

async function removerImagem(conteudo, imagem) {
  const confirmar = window.confirm(
    'Tem certeza de que deseja excluir esta imagem?',
  )

  if (!confirmar) return

  setErroImagens('')
  setImagemEmExclusaoId(imagem.id)

  try {
    await excluirImagem(
      conteudo.id,
      imagem.id,
      accessToken,
    )

    setImagensPorConteudo((atuais) => ({
      ...atuais,
      [conteudo.id]: (atuais[conteudo.id] || []).filter(
        (item) => item.id !== imagem.id,
      ),
    }))
  } catch (erro) {
    setErroImagens(erro.message)
  } finally {
    setImagemEmExclusaoId(null)
  }
}

  function voltarParaInicio() {
    setPaginaAtual('home')
    setModalAberto(null)
    setHistoricoPaginas([])
  }

  function renderizarSecoes(secoes, aoClicar) {
    return (
      <section className="lista-secoes">
        {secoes.map((secao) => (
          <article className="item-secao" key={secao.titulo}>
            <h2>
              <button
                className="botao-titulo-secao"
                type="button"
                onClick={() => aoClicar(secao.titulo)}
              >
                {secao.titulo}
              </button>
            </h2>

            <div className="conteudo-secao">
<div
  className={`espaco-imagem ${secao.classeAdesivo}`}
  aria-hidden="true"
>
  <span>{secao.adesivo}</span>
</div>

              {secao.descricao && (
                <p>{secao.descricao}</p>
              )}
            </div>
          </article>
        ))}
      </section>
    )
  }

  function renderizarPaginaSobreMim() {
    return (
      <div className="conteudo-inicial">
        <section className="conteudo-pagina pagina-sobre-mim">
          {renderizarBotaoVoltar()}

          <h2 className="titulo-pagina-conteudo">
            Sobre Mim
          </h2>

          <section className="janela-apresentacao">
            <h3>Um pouquinho sobre mim...</h3>

            <p>
              Sou o Guilherme Assunção dos Santos, tenho 17 anos.
              Gosto de música e novelas. A maior parte das minhas
              leituras deste ano foram mangás de comédia, romance
              e drama, e livros de suspense e terror. Eu escrevo
              também... tenho um livro com quase 20 mil palavras.
              Sempre que posso, escrevo um capítulo novo dele e
              posto na internet.
            </p>
          </section>

          <section className="secao-fita-musical">
            <h3>Minha fita musical</h3>

            <p>
              Algumas músicas que escolhi para compartilhar!
            </p>

            <div className="fita-cassete">
              <div className="etiqueta-fita">
                <span className="titulo-etiqueta">
                  MY MIXTAPE
                </span>

                <span className="subtitulo-etiqueta">
                  LADO A — PLAYLIST
                </span>

                <ol className="lista-musicas">
                  {musicas.map((musica, indice) => (
                    <li key={musica.videoId}>
                      <button
                        type="button"
                        className={
                          musicaSelecionada.videoId === musica.videoId
                            ? 'musica-selecionada'
                            : ''
                        }
                        onClick={() => setMusicaSelecionada(musica)}
                        aria-pressed={
                          musicaSelecionada.videoId === musica.videoId
                        }
                      >
                        <span>{indice + 1}.</span>
                        <span>
                          <strong>{musica.artista}</strong>
                          {' — '}
                          {musica.titulo}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="detalhes-fita" aria-hidden="true">
                <div className="rolo-fita rolo-esquerdo">
                  <span />
                </div>

                <div className="janela-fita">
                  <span>♪</span>
                  <span>♫</span>
                </div>

                <div className="rolo-fita rolo-direito">
                  <span />
                </div>
              </div>
            </div>

            <div className="player-musica">
              <h4>
                Tocando: {musicaSelecionada.artista} —{' '}
                {musicaSelecionada.titulo}
              </h4>

              <div className="video-youtube">
                <iframe
                  key={musicaSelecionada.videoId}
                  src={`https://www.youtube-nocookie.com/embed/${musicaSelecionada.videoId}`}
                  title={`Vídeo de ${musicaSelecionada.artista} - ${musicaSelecionada.titulo}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </section>
        </section>
      </div>
    )
  }

  function renderizarConteudo() {
    if (paginaAtual === 'sobre-mim') {
      return renderizarPaginaSobreMim()
    }

    if (paginaAtual === 'bimestre') {
      return (
        <div className="conteudo-inicial">
          <section className="conteudo-pagina">
            {renderizarBotaoVoltar()}
            <h2 className="titulo-pagina-conteudo">
              {bimestres.find(
                (bimestre) => bimestre.numero === bimestreSelecionado,
              )?.nome} — {areaSelecionada}
            </h2>

            {renderizarSecoes(
              secoesBimestrais,
              abrirSecaoContextual,
            )}
          </section>
        </div>
      )
    }

    if (paginaAtual === 'informatica') {
      return (
        <div className="conteudo-inicial">
          <section className="conteudo-pagina">
            {renderizarBotaoVoltar()}
            <h2 className="titulo-pagina-conteudo">
              {materiaSelecionada}
            </h2>

            {renderizarSecoes(
              [...secoesAnuais, ...secoesBimestrais],
              abrirSecaoContextual,
            )}
          </section>
        </div>
      )
    }

if (paginaAtual === 'secao') {
  let contexto = ''

  if (origemSecao === 'anual') {
    contexto = `Área do conhecimento: ${areaSelecionada}`
  } else if (origemSecao === 'bimestre') {
    const nomeBimestre = bimestres.find(
      (bimestre) => bimestre.numero === bimestreSelecionado,
    )?.nome

    contexto = `${nomeBimestre} — ${areaSelecionada}`
  } else if (origemSecao === 'informatica') {
    contexto = `Matéria: ${materiaSelecionada}`
  }

  const conteudosDaSecao = conteudos.filter((conteudo) => {
    if (conteudo.secao !== secaoSelecionada) {
      return false
    }

    if (origemSecao === 'anual') {
      return (
        conteudo.area_conhecimento === areaSelecionada &&
        conteudo.bimestre === null
      )
    }

    if (origemSecao === 'bimestre') {
      return (
        conteudo.area_conhecimento === areaSelecionada &&
        conteudo.bimestre === bimestreSelecionado
      )
    }

    if (origemSecao === 'informatica') {
      return (
        conteudo.area_conhecimento === 'Informática' &&
        conteudo.materia === materiaSelecionada
      )
    }

    return false
  })

  return (
    <div className="conteudo-inicial">
      <section className="conteudo-pagina">
        {renderizarBotaoVoltar()}

        <h2 className="titulo-pagina-conteudo">
          {secaoSelecionada}
        </h2>

        <p className="contexto-pagina-conteudo">
          {contexto}
        </p>

        {usuarioAutenticado && (
  <section className="formulario-publicacao">
    {!formularioPublicacaoAberto ? (
      <button
        type="button"
        className="botao-opcao-modal"
        onClick={() => {
          setErroPublicacao('')
          setFormularioPublicacaoAberto(true)
        }}
      >
        Adicionar publicação
      </button>
    ) : (
      <form onSubmit={publicarConteudo}>
        <label htmlFor="descricao-publicacao">
          Texto da publicação
        </label>

        <textarea
          id="descricao-publicacao"
          value={descricaoPublicacao}
          onChange={(evento) =>
            setDescricaoPublicacao(evento.target.value)
          }
          placeholder="Escreva sobre seus aprendizados e experiências..."
          rows={6}
          required
        />

        {erroPublicacao && (
          <p role="alert">{erroPublicacao}</p>
        )}

        <button
          type="submit"
          className="botao-opcao-modal"
          disabled={carregandoPublicacao}
        >
          {carregandoPublicacao
            ? 'Publicando...'
            : 'Publicar'}
        </button>

        <button
          type="button"
          className="botao-opcao-modal"
          onClick={() => {
            setFormularioPublicacaoAberto(false)
            setDescricaoPublicacao('')
            setErroPublicacao('')
          }}
        >
          Cancelar
        </button>
      </form>
    )}
  </section>
)}

        {carregandoConteudos && (
          <p>Carregando publicações...</p>
        )}

        {erroConteudos && (
          <p role="alert">
            Não foi possível carregar as publicações: {erroConteudos}
          </p>
        )}

        {!carregandoConteudos &&
          !erroConteudos &&
          conteudosDaSecao.length === 0 && (
            <p>
              Ainda não há publicações nesta seção.
            </p>
          )}

        {!carregandoConteudos &&
          !erroConteudos &&
          conteudosDaSecao.length > 0 && (
            <section className="lista-secoes">
              {conteudosDaSecao.map((conteudo) => {
                const nomeBimestre = bimestres.find(
                  (bimestre) => bimestre.numero === conteudo.bimestre,
                )?.nome

                return (
                  <article
                    className="item-secao"
                    key={conteudo.id}
                  >
<div className="conteudo-secao">
  {conteudoEmEdicao === conteudo.id ? (
    <form onSubmit={(evento) => salvarEdicao(evento, conteudo)}>
      <label htmlFor={`edicao-${conteudo.id}`}>
        Editar publicação
      </label>

      <textarea
        id={`edicao-${conteudo.id}`}
        value={descricaoEdicao}
        onChange={(evento) => setDescricaoEdicao(evento.target.value)}
        rows={6}
        required
      />

      {erroEdicao && (
        <p role="alert">{erroEdicao}</p>
      )}

      <button
        type="submit"
        className="botao-opcao-modal"
        disabled={carregandoEdicao}
      >
        {carregandoEdicao ? 'Salvando...' : 'Salvar alterações'}
      </button>

      <button
        type="button"
        className="botao-opcao-modal"
        onClick={cancelarEdicao}
      >
        Cancelar
      </button>
    </form>
  ) : (
    <p>{conteudo.descricao}</p>
  )}

    {secaoSelecionada === 'Projetos e Trabalhos Desenvolvidos' && (
    <div className="galeria-imagens-publicacao">
      {(imagensPorConteudo[conteudo.id] || []).map((imagem) => (
        <figure key={imagem.id}>
          <img
            src={imagem.url}
            alt="Imagem do projeto ou trabalho desenvolvido"
          />

          {usuarioAutenticado && (
            <button
              type="button"
              className="botao-opcao-modal"
              onClick={() => removerImagem(conteudo, imagem)}
              disabled={imagemEmExclusaoId === imagem.id}
            >
              {imagemEmExclusaoId === imagem.id
                ? 'Excluindo...'
                : 'Excluir foto'}
            </button>
          )}
        </figure>
      ))}
    </div>
  )}

  {usuarioAutenticado &&
    secaoSelecionada === 'Projetos e Trabalhos Desenvolvidos' && (
      <div className="gerenciamento-imagens">
        <label htmlFor={`imagem-${conteudo.id}`}>
          Adicionar foto ao projeto
        </label>

        <input
          id={`imagem-${conteudo.id}`}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(evento) => adicionarImagem(evento, conteudo)}
          disabled={imagemEmProcessamentoId === conteudo.id}
        />

        {imagemEmProcessamentoId === conteudo.id && (
          <p>Enviando imagem...</p>
        )}
      </div>
    )}

  {erroImagens && (
    <p role="alert">{erroImagens}</p>
  )}

  {usuarioAutenticado && conteudoEmEdicao !== conteudo.id && (
    <div className="acoes-publicacao">
      <button
        type="button"
        className="botao-opcao-modal"
        onClick={() => iniciarEdicao(conteudo)}
      >
        Editar
      </button>

      <button
        type="button"
        className="botao-opcao-modal"
        onClick={() => removerConteudo(conteudo)}
        disabled={excluindoConteudoId === conteudo.id}
      >
        {excluindoConteudoId === conteudo.id
          ? 'Excluindo...'
          : 'Excluir'}
      </button>
    </div>
  )}

  {erroExclusao && (
    <p role="alert">{erroExclusao}</p>
  )}
</div>
                  </article>
                )
              })}
            </section>
          )}
      </section>
    </div>
  )
}

    return (
      <>
        <div className="conteudo-inicial">
          {renderizarSecoes(
            secoesAnuais,
            abrirModalSecaoAnual,
          )}


<aside className="lista-bimestres">
  <h2>Bimestres</h2>

  {bimestres.map((bimestre) => (
    <button
      className="botao-bimestre"
      type="button"
      key={bimestre.numero}
      onClick={() => abrirModalBimestre(bimestre.numero)}
      aria-label={bimestre.nome}
    >
      <img
        src={`/gifs/bimestre-${bimestre.numero}.gif`}
        alt=""
        aria-hidden="true"
      />
      <span>{bimestre.nome}</span>
    </button>
  ))}
</aside>

        </div>

        <div className="area-botao-informatica">
          <button
            className="botao-informatica"
            type="button"
            onClick={abrirModalInformatica}
          >
            Informática
          </button>
        </div>
      </>
    )
  }

  return (
    <div className="pagina">
      <h1 className="titulo-principal">Portfólio</h1>

      <main className="painel-principal">
        <header className="janela-boas-vindas">
          <div className="barra-janela">
            <span>portfolio_escolar.exe</span>

            <div className="controles-janela" aria-hidden="true">
              <span>_</span>
              <span>□</span>
              <span>×</span>
            </div>
          </div>


<div className="conteudo-boas-vindas">
  <div className="mensagem-boas-vindas">
    <h2>Bem-vindo(a) ao meu Portfólio!</h2>
    <p>Um espaço para compartilhar minhas reflexões, projetos e aprendizados ao longo do ano letivo.</p>
  </div>
</div>

        </header>

        <nav className="menu-principal" aria-label="Menu principal">
          <button type="button" onClick={voltarParaInicio}>
            Home
          </button>

          <button type="button" onClick={abrirSobreMim}>
            Sobre Mim
          </button>


<button
  type="button"
  onClick={usuarioAutenticado ? sair : abrirModalLogin}
>
  {usuarioAutenticado ? 'Sair' : 'Entrar'}
</button>

        </nav>

        {renderizarConteudo()}
      </main>

      {modalAberto === 'bimestre' && (
        <div
          className="modal-fundo"
          onClick={() => setModalAberto(null)}
        >
          <section
            className="modal-conteudo"
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-modal-bimestre"
            onClick={(evento) => evento.stopPropagation()}
          >
            <div className="modal-cabecalho">
              <h2 id="titulo-modal-bimestre">
                Escolha uma área do conhecimento
              </h2>

              <button
                className="botao-fechar-modal"
                type="button"
                onClick={() => setModalAberto(null)}
                aria-label="Fechar janela"
              >
                ×
              </button>
            </div>

            <p>
              Selecione a área para visualizar o conteúdo do{' '}
              {bimestres.find(
                (bimestre) => bimestre.numero === bimestreSelecionado,
              )?.nome}.
            </p>

            <div className="lista-opcoes-modal">
              {areasConhecimento.map((area) => (
                <button
                  className="botao-opcao-modal"
                  type="button"
                  key={area}
                  onClick={() => selecionarArea(area)}
                >
                  {area}
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {modalAberto === 'informatica' && (
        <div
          className="modal-fundo"
          onClick={() => setModalAberto(null)}
        >
          <section
            className="modal-conteudo"
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-modal-informatica"
            onClick={(evento) => evento.stopPropagation()}
          >
            <div className="modal-cabecalho">
              <h2 id="titulo-modal-informatica">
                Matérias de Informática
              </h2>

              <button
                className="botao-fechar-modal"
                type="button"
                onClick={() => setModalAberto(null)}
                aria-label="Fechar janela"
              >
                ×
              </button>
            </div>

            <div className="lista-opcoes-modal">
              {materiasInformatica.map((materia) => (
                <button
                  className="botao-opcao-modal"
                  type="button"
                  key={materia}
                  onClick={() => selecionarMateria(materia)}
                >
                  {materia}
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {modalAberto === 'secao-anual' && (
        <div
          className="modal-fundo"
          onClick={() => setModalAberto(null)}
        >
          <section
            className="modal-conteudo"
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-modal-secao"
            onClick={(evento) => evento.stopPropagation()}
          >
            <div className="modal-cabecalho">
              <h2 id="titulo-modal-secao">
                Escolha uma área do conhecimento
              </h2>

              <button
                className="botao-fechar-modal"
                type="button"
                onClick={() => setModalAberto(null)}
                aria-label="Fechar janela"
              >
                ×
              </button>
            </div>

            <p>
              Selecione a área para acessar a seção:
              {' '}{secaoSelecionada}.
            </p>

            <div className="lista-opcoes-modal">
              {areasConhecimento.map((area) => (
                <button
                  className="botao-opcao-modal"
                  type="button"
                  key={area}
                  onClick={() => selecionarAreaDaSecao(area)}
                >
                  {area}
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

{modalAberto === 'login' && (
  <div
    className="modal-fundo"
    onClick={() => setModalAberto(null)}
  >
    <section
      className="modal-conteudo"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-modal-login"
      onClick={(evento) => evento.stopPropagation()}
    >
      <div className="modal-cabecalho">
        <h2 id="titulo-modal-login">
          Acesso do administrador
        </h2>

        <button
          className="botao-fechar-modal"
          type="button"
          onClick={() => setModalAberto(null)}
          aria-label="Fechar janela"
        >
          ×
        </button>
      </div>

      <p>
        Entre com sua conta autorizada para gerenciar o portfólio.
      </p>

      <form
        className="formulario-login"
        onSubmit={(evento) => {
          evento.preventDefault()
          entrar()
        }}
      >
        <label htmlFor="email-login">
          E-mail
        </label>

        <input
          id="email-login"
          type="email"
          value={emailLogin}
          onChange={(evento) => setEmailLogin(evento.target.value)}
          placeholder="Digite seu e-mail"
          autoComplete="username"
          required
        />

        <label htmlFor="senha-login">
          Senha
        </label>

        <input
          id="senha-login"
          type="password"
          value={senhaLogin}
          onChange={(evento) => setSenhaLogin(evento.target.value)}
          placeholder="Digite sua senha"
          autoComplete="current-password"
          required
        />

        {erroLogin && (
          <p className="erro-login" role="alert">
            {erroLogin}
          </p>
        )}

        <button
          className="botao-opcao-modal"
          type="submit"
          disabled={carregandoLogin}
        >
          {carregandoLogin ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </section>
  </div>
)}

    </div>
  )
}

export default App
