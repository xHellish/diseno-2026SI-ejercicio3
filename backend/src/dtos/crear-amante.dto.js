export class CrearAmanteDTO {
  constructor({ nombre, edad, intereses }) {
    this._validarNombre(nombre);
    this._validarEdad(edad);
    this._validarIntereses(intereses);

    this.nombre = nombre.trim();
    this.edad = Number(edad);
    this.intereses = intereses.map((i) => i.trim().toLowerCase()).filter((i) => i.length > 0);
  }

  _validarNombre(nombre) {
    if (!nombre || typeof nombre !== 'string' || nombre.trim().length === 0) {
      const error = new Error('El nombre es obligatorio y no puede estar vacío');
      error.statusCode = 400;
      throw error;
    }
    if (nombre.trim().length > 100) {
      const error = new Error('El nombre no puede superar los 100 caracteres');
      error.statusCode = 400;
      throw error;
    }
  }

  _validarEdad(edad) {
    const edadNum = Number(edad);
    if (edad === undefined || edad === null || edad === '' || isNaN(edadNum)) {
      const error = new Error('La edad es obligatoria y debe ser un número');
      error.statusCode = 400;
      throw error;
    }
    if (!Number.isInteger(edadNum)) {
      const error = new Error('La edad debe ser un número entero');
      error.statusCode = 400;
      throw error;
    }
    if (edadNum < 18 || edadNum > 120) {
      const error = new Error('La edad debe ser un número entero entre 18 y 120');
      error.statusCode = 400;
      throw error;
    }
  }

  _validarIntereses(intereses) {
    if (!Array.isArray(intereses) || intereses.length === 0) {
      const error = new Error('Los intereses deben ser un array con al menos un elemento');
      error.statusCode = 400;
      throw error;
    }
    const validos = intereses.filter((i) => typeof i === 'string' && i.trim().length > 0);
    if (validos.length === 0) {
      const error = new Error('Cada interés debe ser una cadena de texto no vacía');
      error.statusCode = 400;
      throw error;
    }
  }
}
