"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validarNombre = validarNombre;
exports.validarEmail = validarEmail;
exports.validarFormulario = validarFormulario;
function validarNombre(nombre) {
    const errores = [];
    if (!nombre || nombre.trim() === '') {
        errores.push('El nombre no puede estar vacio');
    }
    else if (nombre.trim().length < 2) {
        errores.push('El nombre debe tener al menos 2 caracteres');
    }
    return errores;
}
function validarEmail(email) {
    const errores = [];
    if (!email || email.trim() === '') {
        errores.push('El email no puede estar vacio');
    }
    else {
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            errores.push('El email debe tener un formato valido');
        }
    }
    return errores;
}
function validarFormulario(nombre, email) {
    const errores = [];
    errores.push(...validarNombre(nombre));
    errores.push(...validarEmail(email));
    return errores;
}
