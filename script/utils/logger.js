export class Logger {
  /**
   * @param {string} contexto - contexto do logger, tipo 'App', 'UserModule', etc
   */
  constructor(contexto) {
    this.contexto = contexto
  }

  /**
   * Formata a hora atual
   */
  _getHora() {
    const agora = new Date()
    return agora.toLocaleTimeString()
  }

  /**
   * Formata o log para exibir
   * @param {string} nivel - 'LOG', 'ERROR', etc
   * @param {string} mensagem
   * @param {any} body
   */
  _formatar(nivel, mensagem, body) {
    let linha = "N/A"
    try {
      throw new Error()
    } catch (err) {
      // Pega a linha do erro do stack
      // stack geralmente vem como: "Error\n at ... (arquivo.js:linha:coluna)"
      const stack = err.stack.split("\n")[2] || ""
      const match = stack.match(/:(\d+):\d+\)?$/)
      if (match) linha = match[1]
    }

    return `[${this._getHora()}] [${nivel}] [${this.contexto}] [linha: ${linha}] - ${mensagem}` + (body ? `\n${JSON.stringify(body, null, 2)}` : "")
  }

  log(mensagem, body = null) {
    console.log(this._formatar("LOG", mensagem), body || null)
  }

  error(mensagem, body = null) {
    console.error(this._formatar("ERROR", mensagem), body || "")
  }

  success(mensagem, body = null) {
    console.log("%c" + this._formatar("SUCCESS", mensagem), "color: green;", body || null)
  }

  info(mensagem, body = null) {
    console.info(this._formatar("INFO", mensagem), body || null)
  }

  warning(mensagem, body = null) {
    console.warn(this._formatar("WARNING", mensagem, body), body || null)
  }
}
