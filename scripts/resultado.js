const params = new URLSearchParams(window.location.search);
const contenedor = document.getElementById('resultado');

const etiquetas = {
    nombre: 'Nombre',
    email: 'Email',
    edad: 'Edad',
    pais: 'País',
    terminos: 'Términos aceptados'
};

if ([...params].length === 0) {
    contenedor.innerHTML = '<p style="color: white;">No se recibieron datos.</p>';
} else {
    params.forEach((valor, clave) => {
        const etiqueta = etiquetas[clave] || clave;
        let valorMostrado = valor || '—';
        if (clave === 'terminos') valorMostrado = valor === 'true' ? 'Sí' : 'No';

        const fila = document.createElement('div');
        fila.className = 'linea-formulario';
        fila.innerHTML = `
            <label>${etiqueta}:</label>
            <span style="color: white;">${valorMostrado}</span>
        `;
        contenedor.appendChild(fila);
    });
}
