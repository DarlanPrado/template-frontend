import { Logger } from "./logger.js"


const logger = new Logger("Watch")
/**
 * @class Watch
 */
export class Watch {
    componentId
    event
    func
    component
    callback

    /**
    * @param {string} componentId indenficador do componente a ser utilizado
    * @param {string} event tipo de evento que deve ser considerado
    * @param {Function} func função a ser executada
    */
    constructor(componentId, event, func) {
        this.componentId = componentId
        this.event = event
        this.func = func

        if (!componentId || typeof componentId != 'string' || !event || typeof event != 'string' || !func || typeof func != 'function') {
            throw new Error("Parametros incorretos")
        }

        this.component = document.getElementById(this.componentId)


        this.callback = () => {
            logger.info(`${this.componentId}: execution`, {
                componentId: this.componentId,
                action: 'execution',
                function: func
            })
            func()
        }

        logger.info(`${this.componentId}: instance`, {
            componentId: this.componentId,
            action: 'instance',
        })
        this.component.addEventListener(this.event, this.callback)
    }


    stop() {
        if (this.component && this.callback) {
            this.component.removeEventListener(this.event, this.callback)
            logger.info(`${this.componentId}: remove`, {
                componentId: this.componentId,
                action: 'remove',
            })
        }
    }
}
