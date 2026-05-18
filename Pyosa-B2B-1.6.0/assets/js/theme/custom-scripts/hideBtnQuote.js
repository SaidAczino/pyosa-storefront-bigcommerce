document.addEventListener('DOMContentLoaded', () => {
    console.log('carga de datos en pdp');

    // Detectar precio, grupo, si es commodity, contiene bulkpricing
    const assignedPriceList = document.querySelector('.price.price--rrp');
    const customerGroupName = document.querySelector('.pdp-customer_group_name');
    const productCommodity = document.querySelector('.pdp-custom_field_commodity');
    const containBulkPricing = document.querySelector('#bulk-pricing-pdp');

    const hasPrice = assignedPriceList.textContent.trim();
    const hasGroup = customerGroupName && customerGroupName.textContent.trim();
    const isCommodity = productCommodity && productCommodity.textContent.trim();

    console.log('Precio:', hasPrice ? assignedPriceList.textContent.trim() : '(no asignado)');
    console.log('Grupo:', hasGroup ? customerGroupName.textContent.trim() : '(no existe)');
    console.log('Commodity:', isCommodity ? productCommodity.textContent.trim() : '(no es commodity)');
    console.log('BulkPricing:', containBulkPricing ? true : false);


    // custom button for price list
    // ==Business rule==
    // Guest business rule
    // **Guest users cannot add items to their cart, but they can add items to quotes**
    if(!hasPrice && !hasGroup) {
            // Function to hide/remove the addToCart button
            const hideAddToCartButton = () => {
                const btnAddToCart = document.querySelector('#form-action-addToCart');
                if (btnAddToCart) {
                    btnAddToCart.style.display = 'none';
                    console.log('Botón añadir al carrito ocultado');
                    return true;
                }
                return false;
            };
    
            // Intento inicial
            if(!hideAddToCartButton()) {
                console.log('Botón cart aún no está en el DOM, observando…');
    
                // Observador para detectar cuando aparezca
                const observer = new MutationObserver(() => {
                    if (hideAddToCartButton()) {
                        observer.disconnect(); // detener observación una vez ocultado
                    }
                });
    
                observer.observe(document.body, { childList: true, subtree: true });
            }
    }

    // Buyer with registered price list "Registrado"
    // **Users with registered list prices can purchase commodity products that are assigned to the price list and those not assigned to the price list.**
    if(hasPrice && hasGroup !== '' && isCommodity && !containBulkPricing) {
        // Función para ocultar/remover el botón
        const hideQuoteButton = () => {
            const btnQuote = document.querySelector('.b2b-add-to-quote');
            if (btnQuote) {
                btnQuote.style.display = 'none';
                console.log('Botón de cotización ocultados');
                return true;
            }
            return false;
        };

        // Intento inicial
        if (!hideQuoteButton()) {
            console.log('Botón aún no está en el DOM, observando…');

            // Observador para detectar cuando aparezca
            const observer = new MutationObserver(() => {
                if (hideQuoteButton()) {
                    observer.disconnect(); // detener observación una vez ocultado
                }
            });

            observer.observe(document.body, { childList: true, subtree: true });
        }
    }
    if(hasPrice && hasGroup !== '' && !isCommodity && !containBulkPricing){
        // Función para ocultar/remover el botón
        const hideQuoteButton = () => {
            const btnQuote = document.querySelector('.b2b-add-to-quote');
            if (btnQuote) {
                btnQuote.style.display = 'none';
                console.log('Botón de cotización ocultados');
                return true;
            }
            return false;
        };

        // Intento inicial
        if (!hideQuoteButton()) {
            console.log('Botón aún no está en el DOM, observando…');

            // Observador para detectar cuando aparezca
            const observer = new MutationObserver(() => {
                if (hideQuoteButton()) {
                    observer.disconnect(); // detener observación una vez ocultado
                }
            });

            observer.observe(document.body, { childList: true, subtree: true });
        }
    }
    if(!hasPrice && hasGroup !== '' && isCommodity && !containBulkPricing) {
        // Función para ocultar/remover el botón
        const hideQuoteButton = () => {
            const btnQuote = document.querySelector('.b2b-add-to-quote');
            if (btnQuote) {
                btnQuote.style.display = 'none';
                console.log('Botón de cotización ocultados');
                return true;
            }
            return false;
        };

        // Intento inicial
        if (!hideQuoteButton()) {
            console.log('Botón aún no está en el DOM, observando…');

            // Observador para detectar cuando aparezca
            const observer = new MutationObserver(() => {
                if (hideQuoteButton()) {
                    observer.disconnect(); // detener observación una vez ocultado
                }
            });

            observer.observe(document.body, { childList: true, subtree: true });
        }
    }
    if(!hasPrice && hasGroup !== '' && !isCommodity){
            // Function to hide/remove the addToCart button
        const hideAddToCartButton = () => {
            const btnAddToCart = document.querySelector('#form-action-addToCart');
            if (btnAddToCart) {
                btnAddToCart.style.display = 'none';
                console.log('Botón añadir al carrito ocultado');
                return true;
            }
            return false;
        };

        // Intento inicial
        if (!hideAddToCartButton()) {
            console.log('Botón cart aún no está en el DOM, observando…');

            // Observador para detectar cuando aparezca
            const observer = new MutationObserver(() => {
                if (hideAddToCartButton()) {
                    observer.disconnect(); // detener observación una vez ocultado
                }
            });

            observer.observe(document.body, { childList: true, subtree: true });
        }
    }

});
