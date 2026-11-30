
const API_URL = import.meta.env.VITE_API_URL

// Realiza o login da conta autorizada
export async function realizarLogin(email, senha) {
  const resposta = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, senha }),
  })

  const resultado = await resposta.json()

  if (!resposta.ok) {
    throw new Error(
      resultado.erro || 'Não foi possível realizar o login.',
    )
  }

  return resultado.dados
}

// Encerra a sessão
export async function realizarLogout(accessToken) {
  const resposta = await fetch(`${API_URL}/api/auth/logout`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  const resultado = await resposta.json()

  if (!resposta.ok) {
    throw new Error(
      resultado.erro || 'Não foi possível encerrar a sessão.',
    )
  }

  return resultado
}

// Busca os conteúdos publicados no portfólio
export async function listarConteudos() {
  const resposta = await fetch(`${API_URL}/api/portfolio/conteudo`)
  const resultado = await resposta.json()

  if (!resposta.ok) {
    throw new Error(
      resultado.erro || 'Não foi possível carregar os conteúdos.',
    )
  }

  return resultado.dados
}

// Cadastra uma publicação no portfólio
export async function criarConteudo(conteudo, accessToken) {
  const resposta = await fetch(`${API_URL}/api/portfolio/conteudo`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(conteudo),
  })

  const resultado = await resposta.json()

  if (!resposta.ok) {
    throw new Error(
      resultado.erro || 'Não foi possível cadastrar a publicação.',
    )
  }

  return resultado.dados
}

// Atualiza uma publicação existente
export async function atualizarConteudo(id, conteudo, accessToken) {
  const resposta = await fetch(`${API_URL}/api/portfolio/conteudo/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(conteudo),
  })

  const resultado = await resposta.json()

  if (!resposta.ok) {
    throw new Error(
      resultado.erro || 'Não foi possível atualizar a publicação.',
    )
  }

  return resultado.dados
}

// Exclui uma publicação existente
export async function excluirConteudo(id, accessToken) {
  const resposta = await fetch(`${API_URL}/api/portfolio/conteudo/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  if (!resposta.ok) {
    let mensagem = 'Não foi possível excluir a publicação.'

    try {
      const resultado = await resposta.json()
      mensagem = resultado.erro || mensagem
    } catch {
      // A resposta pode não conter um corpo.
    }

    throw new Error(mensagem)
  }
}

// Busca as imagens de uma publicação
export async function listarImagens(id) {
  const resposta = await fetch(
    `${API_URL}/api/portfolio/conteudo/${id}/imagens`,
  )

  const resultado = await resposta.json()

  if (!resposta.ok) {
    throw new Error(
      resultado.erro || 'Não foi possível carregar as imagens.',
    )
  }

  return resultado.dados
}

// Envia uma imagem para uma publicação
export async function enviarImagem(id, arquivo, accessToken) {
  const formulario = new FormData()
  formulario.append('imagem', arquivo)

  const resposta = await fetch(
    `${API_URL}/api/portfolio/conteudo/${id}/imagens`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formulario,
    },
  )

  const resultado = await resposta.json()

  if (!resposta.ok) {
    throw new Error(
      resultado.erro || 'Não foi possível enviar a imagem.',
    )
  }

  return resultado.dados
}

// Exclui uma imagem de uma publicação
export async function excluirImagem(id, idImagem, accessToken) {
  const resposta = await fetch(
    `${API_URL}/api/portfolio/conteudo/${id}/imagens/${idImagem}`,
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  )

  if (!resposta.ok) {
    let mensagem = 'Não foi possível excluir a imagem.'

    try {
      const resultado = await resposta.json()
      mensagem = resultado.erro || mensagem
    } catch {
      // A resposta pode não conter um corpo.
    }

    throw new Error(mensagem)
  }
}
