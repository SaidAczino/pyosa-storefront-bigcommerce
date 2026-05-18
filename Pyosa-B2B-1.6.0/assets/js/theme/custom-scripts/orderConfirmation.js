console.log('script order confirmation');
// Agregar este código en la página de confirmación de BigCommerce
document.addEventListener('DOMContentLoaded', function() {
    let customerId = document.querySelector('#customerId').textContent;
    // let customerId = "62";
    // console.log(customerId);

    fetch(`https://api.pyosa.com/api/customers/bigcommerce/${customerId}/credit`, {
    // fetch(`https://pyosa.edgebound.net/api/customers/bigcommerce/62/credit`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`Error en la solicitud: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log('Respuesta del API:', data);

        // Validar condiciones
        if (data.hasCredit && data.hasOverdueCredit) {
            // Mostrar modal
            const modal = document.getElementById('creditModal');
            modal.style.display = 'flex';

            // Cerrar modal
            document.getElementById('closeModal').addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }
    })
    .catch(error => {
        console.error('Hubo un problema con la solicitud:', error);
    });
});
