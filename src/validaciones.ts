
export function validarNombre(nombre: string): string[] {
    const errores: string[] = [];
    
    if (!nombre || nombre.trim() === '') {
        errores.push('El nombre no puede estar vacio');
    } else if (nombre.trim().length < 2) {
        errores.push('El nombre debe tener al menos 2 caracteres');
    }
    
    return errores;
}


export function validarEmail(email: string): string[] {
    const errores: string[] = [];
    
    if (!email || email.trim() === '') {
        errores.push('El email no puede estar vacio');
    } else {
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            errores.push('El email debe tener un formato valido');
        }
    }
    
    return errores;
}


export function validarFormulario(nombre: string, email: string): string[] {
    const errores: string[] = [];
    
    errores.push(...validarNombre(nombre));
    errores.push(...validarEmail(email));
    
    return errores;
}


