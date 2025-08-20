/**
 *  @class
 */
class Validator {

    /**
     * 
     * @param {string | number} cep 
     * @returns TRUE | FALSE - caso seja valido retorna TRUE
     */
    validarCEP(cep)  {
        const regex = /^\d{5}-?\d{3}$/
        return regex.test(cep)
    }
}

export default new Validator()