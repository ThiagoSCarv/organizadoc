import { DomainError } from '../../shared/errors/domain-error.js'

// Lançado quando a data informada do backup é posterior ao momento atual 
export class BackupInFutureError extends DomainError {
  constructor() {
    super('A data do backup não pode estar no futuro')
  }
}
