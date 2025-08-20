import { Logger } from "./utils/logger.js";
import { Watch } from "./utils/watch.js";
import validator from "./utils/validator.js";

const input = document.getElementById('inputCep')
const button = document.getElementById("consultarButton")
const responseDataEstado = document.getElementById('responseDataEstado')
const responseDataCidade = document.getElementById('responseDataCidade')
const responseDataBairro = document.getElementById('responseDataBairro')
const responseDataRua = document.getElementById('responseDataRua')



const fetchBrasilApi = () => {

    responseDataEstado.textContent = ""
    responseDataCidade.textContent = ""
    responseDataBairro.textContent = ""
    responseDataRua.textContent = ""

    input.disabled  = true;
    button.disabled  = true;

    const logger = new Logger("fetchBrasilApi")

    const value = input.value

    if(!validator.validarCEP(value)){
        logger.warning("O CEP informado pelo usuário é invalido")
        alert("CEP invalido!")
        return
    }


    const url = `https://brasilapi.com.br/api/cep/v2/${value}`;


    fetch(url)
        .then(response => {
            if (!response.ok) {
                alert("Ocorreu um erro ao busar o CEP, verifique se o valor informato esta correto e tente novamente.")
                logger.error("A API retornou um erro", response)
                throw new Error("Erro na requisição", response);
            }
            return response.json(); // Converte para JSON
        })
        .then(data => {
            logger.log("Dados recebidos", data)
            responseDataEstado.textContent = data.state
            responseDataCidade.textContent = data.city
            responseDataBairro.textContent = data.neighborhood
            responseDataRua.textContent = data.street
        })
        .catch(error => {
            alert("Ocorreu um erro inesperado, tente novamente mais tarde")
            logger.error("Ocorreu um erro ao tentar chamar o serviço", error)
            throw("Erro:", error);
        }).finally(() => {
            input.disabled  = false;
            button.disabled  = false;
        }); 
}

new Watch('consultarButton', 'click', fetchBrasilApi)