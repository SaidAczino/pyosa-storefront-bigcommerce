// document.addEventListener('DOMContentLoaded', () => {
//     console.log('Script para vistas rápidas cargado');

//     // Observador para detectar cuando se abre una vista rápida
//     const quickViewObserver = new MutationObserver((mutations) => {
//         mutations.forEach((mutation) => {
//             // Verificar si se ha abierto una vista rápida
//             const quickViewModal = document.querySelector('.modal--quick-view, [data-product-id]');
//             if (quickViewModal && quickViewModal.offsetParent !== null) {
//                 console.log('Vista rápida detectada');
//                 // Esperar un momento para que el contenido se cargue completamente
//                 setTimeout(processQuickView, 500);
//             }
//         });
//     });

//     // Configurar el observador
//     quickViewObserver.observe(document.body, {
//         childList: true,
//         subtree: true,
//         attributes: true,
//         attributeFilter: ['class', 'style']
//     });

//     // Función para procesar la vista rápida
//     function processQuickView() {
//         console.log('Procesando vista rápida...');

//         // Buscar elementos dentro del modal de vista rápida
//         const quickViewContent = document.querySelector('.modal-body, .quick-view-content');
//         if (!quickViewContent) return;

//         // Detectar precio, grupo, si es commodity, contiene bulkpricing
//         const assignedPriceList = document.querySelector('.price.price--rrp');
//         const customerGroupName = document.querySelector('.pdp-customer_group_name');
//         const productCommodity = document.querySelector('.pdp-custom_field_commodity');
//         const containBulkPricing = document.querySelector('#bulk-pricing-pdp');
        
//         const hasPrice = assignedPriceList.textContent.trim();
//         const hasGroup = customerGroupName && customerGroupName.textContent.trim();
//         const isCommodity = productCommodity && productCommodity.textContent.trim();

//         console.log('Precio qv:', hasPrice ? assignedPriceList.textContent.trim() : '(no asignado)');
//         console.log('Grupo qv:', hasGroup ? customerGroupName.textContent.trim() : '(no existe)');
//         console.log('Commodity qv:', isCommodity ? productCommodity.textContent.trim() : '(no es commodity)');
//         console.log('BulkPricing qv:', containBulkPricing ? true : 'false');


//         // custom button for price list
//         // ==Business rule==
//         // Guest business rule 
//         // **Guest users cannot add items to their cart, but they can add items to quotes**
//         if(!hasPrice && !hasGroup) {
//             // Function to hide/remove the addToCart button
//             const hideAddToCartButton = () => {
//                 const btnAddToCart = document.querySelector('#form-action-addToCart');
//                 if (btnAddToCart) {
//                     btnAddToCart.style.display = 'none';
//                     console.log('Botón añadir al carrito ocultado en qv');
//                     return true;
//                 }
//                 return false;
//             };

//             // Intento inicial
//             if(!hideAddToCartButton()) {
//                 console.log('Botón cart qv aún no está en el DOM, observando…');

//                 // Observador para detectar cuando aparezca
//                 const observer = new MutationObserver(() => {
//                     if (hideAddToCartButton()) {
//                         observer.disconnect(); // detener observación una vez ocultado
//                     }
//                 });

//                 observer.observe(document.body, { childList: true, subtree: true });
//             }
//         }
        
//         // Buyer with registered price list "Registrado"
//         // **Users with registered list prices can purchase commodity products that are assigned to the price list and those not assigned to the price list.**
//         if(hasPrice && hasGroup === 'Registrado' && isCommodity && !containBulkPricing) {
//             // Función para ocultar/remover el botón
//             const hideQuoteButton = () => {
//                 const btnQuote = document.querySelector('.b2b-add-to-quote');
//                 if (btnQuote) {
//                     btnQuote.style.display = 'none';
//                     console.log('Botón de cotización qv ocultados');
//                     return true;
//                 }
//                 return false;
//             };

//             // Intento inicial
//             if (!hideQuoteButton()) {
//                 console.log('Botón aún no está en el DOM, observando…');

//                 // Observador para detectar cuando aparezca
//                 const observer = new MutationObserver(() => {
//                     if (hideQuoteButton()) {
//                         observer.disconnect(); // detener observación una vez ocultado
//                     }
//                 });

//                 observer.observe(document.body, { childList: true, subtree: true });
//             }
//         }
//         if(!hasPrice && hasGroup === 'Registrado' && isCommodity && !containBulkPricing) {
//             // Función para ocultar/remover el botón
//             const hideQuoteButton = () => {
//                 const btnQuote = document.querySelector('.b2b-add-to-quote');
//                 if (btnQuote) {
//                     btnQuote.style.display = 'none';
//                     console.log('Botón de cotización qv ocultados');
//                     return true;
//                 }
//                 return false;
//             };

//             // Intento inicial
//             if (!hideQuoteButton()) {
//                 console.log('Botón aún no está en el DOM, observando…');

//                 // Observador para detectar cuando aparezca
//                 const observer = new MutationObserver(() => {
//                     if (hideQuoteButton()) {
//                         observer.disconnect(); // detener observación una vez ocultado
//                     }
//                 });

//                 observer.observe(document.body, { childList: true, subtree: true });
//             }
//         }
//         if(!hasPrice && hasGroup === 'Registrado' && !isCommodity){
//             // Function to hide/remove the addToCart button
//             const hideAddToCartButton = () => {
//                 const btnAddToCart = document.querySelector('#form-action-addToCart');
//                 if (btnAddToCart) {
//                     btnAddToCart.style.display = 'none';
//                     console.log('Botón añadir al carrito qv ocultado');
//                     return true;
//                 }
//                 return false;
//             };

//             // Intento inicial
//             if (!hideAddToCartButton()) {
//                 console.log('Botón cart aún no está en el DOM, observando…');

//                 // Observador para detectar cuando aparezca
//                 const observer = new MutationObserver(() => {
//                     if (hideAddToCartButton()) {
//                         observer.disconnect(); // detener observación una vez ocultado
//                     }
//                 });

//                 observer.observe(document.body, { childList: true, subtree: true });
//             }
//         }

//         // Buyer with not equal registered price list
//         if (hasPrice && hasGroup !== 'Registrado' && hasGroup !== null && !isCommodity) {
//             // Función para ocultar/remover el botón
//             const hideQuoteButton = () => {
//                 const btnQuote = document.querySelector('.b2b-add-to-quote');
//                 if (btnQuote) {
//                     btnQuote.style.display = 'none'; // opción segura
//                     // o si prefieres eliminarlo:
//                     // btnQuote.remove();
//                     console.log('Botón de cotización qv ocultado');
//                     return true;
//                 }
//                 return false;
//             };

//             // Intento inicial
//             if (!hideQuoteButton()) {
//                 console.log('Botón aún no está en el DOM, observando…');

//                 // Observador para detectar cuando aparezca
//                 const observer = new MutationObserver(() => {
//                     if (hideQuoteButton()) {
//                         observer.disconnect(); // detener observación una vez ocultado
//                     }
//                 });

//                 observer.observe(document.body, { childList: true, subtree: true });
//             }
//         }else if(!hasPrice && hasGroup !== 'Registrado' && hasGroup !== null && !isCommodity){
//             // Function to hide/remove the addToCart button
//             const hideAddToCartButton = () => {
//                 const btnAddToCart = document.querySelector('#form-action-addToCart');
//                 if (btnAddToCart) {
//                     btnAddToCart.style.display = 'none';
//                     console.log('Botón añadir al carrito qv ocultado');
//                     return true;
//                 }
//                 return false;
//             };

//             // Intento inicial
//             if (!hideAddToCartButton()) {
//                 console.log('Botón cart qv aún no está en el DOM, observando…');

//                 // Observador para detectar cuando aparezca
//                 const observer = new MutationObserver(() => {
//                     if (hideAddToCartButton()) {
//                         observer.disconnect(); // detener observación una vez ocultado
//                     }
//                 });

//                 observer.observe(document.body, { childList: true, subtree: true });
//             }
//         }
//     }

//     // // Función para ocultar botones en vista rápida
//     // function hideButtonInQuickView(selector, message) {
//     //     const quickViewContent = document.querySelector('.modal-body, .quick-view-content');
//     //     if (!quickViewContent) return;

//     //     const button = quickViewContent.querySelector(selector);
//     //     if (button) {
//     //         button.style.display = 'none';
//     //         console.log(message);
//     //         return true;
//     //     }
        
//     //     // Si el botón no está todavía, observar cambios
//     //     const observer = new MutationObserver(() => {
//     //         const btn = quickViewContent.querySelector(selector);
//     //         if (btn) {
//     //             btn.style.display = 'none';
//     //             console.log(message + ' (via observer)');
//     //             observer.disconnect();
//     //         }
//     //     });

//     //     observer.observe(quickViewContent, {
//     //         childList: true,
//     //         subtree: true
//     //     });

//     //     return false;
//     // } 
// });

// document.addEventListener('DOMContentLoaded', () => {
//     console.log('Script para vistas rápidas cargado');

//     // Observador para detectar cuando se abre una vista rápida
//     const quickViewObserver = new MutationObserver((mutations) => {
//         mutations.forEach((mutation) => {
//             // Verificar si se ha abierto una vista rápida
//             const quickViewModal = document.querySelector('.modal--quick-view, [data-product-id]');
//             // const quickViewModal = document.querySelector('.modal-body, .quickView');
//             if (quickViewModal && quickViewModal.offsetParent !== null) {
//                 console.log('Vista rápida detectada');
//                 // Esperar un momento para que el contenido se cargue completamente
//                 setTimeout(processQuickView, 500);
//             }
//         });
//     });

//     // Configurar el observador
//     quickViewObserver.observe(document.body, {
//         childList: true,
//         subtree: true,
//         attributes: true,
//         attributeFilter: ['class', 'style']
//     });

//     // Función para procesar la vista rápida
//     function processQuickView() {
//         console.log('Procesando vista rápida...');

//         // Buscar elementos dentro del modal de vista rápida
//         // const quickViewContent = document.querySelector('.modal-body, .quick-view-content');
//         const quickViewContent = document.querySelector('.modal-body, .quickView');
//         if (!quickViewContent) return;

//         // Buscar elementos específicos en la vista rápida
//         const assignedPriceList = quickViewContent.querySelector('.price.price--rrp');
//         const customerGroupName = quickViewContent.querySelector('.pdp-customer_group_name');
//         const productCommodity = quickViewContent.querySelector('.pdp-custom_field_commodity');
//         const containBulkPricing = quickViewContent.querySelector('#bulk-pricing-pdp');

//         // Verificar si los elementos existen
//         const hasPrice = assignedPriceList && assignedPriceList.textContent.trim();
//         const hasGroup = customerGroupName && customerGroupName.textContent.trim();
//         const isCommodity = productCommodity && productCommodity.textContent.trim();
//         const hasBulkPricing = containBulkPricing ? true : false;

//         console.log('Quick View - Precio:', hasPrice || '(no asignado)');
//         console.log('Quick View - Grupo:', hasGroup || '(no existe)');
//         console.log('Quick View - Commodity:', isCommodity || '(no es commodity)');
//         console.log('Quick View - BulkPricing:', hasBulkPricing);

//         // Reglas de negocio
//         // Guest users
//         if (!hasPrice && !hasGroup) {
//             hideButtonInQuickView('#form-action-addToCart', 'Botón añadir al carrito ocultado en vista rápida');
//         }

//         // Buyer with registered price list "Registrado"
//         if (hasPrice && hasGroup !== '' && isCommodity && !hasBulkPricing) {
//             hideButtonInQuickView('.b2b-add-to-quote', 'Botón de cotización ocultado en vista rápida');
//         }

//         if(hasPrice && hasGroup !== '' && !isCommodity && !hasBulkPricing){
//             hideButtonInQuickView('.b2b-add-to-quote', 'Botón de cotización ocultado en vista rápida');
//         }

//         if (!hasPrice && hasGroup !== '' && isCommodity && !hasBulkPricing) {
//             hideButtonInQuickView('.b2b-add-to-quote', 'Botón de cotización ocultado en vista rápida');
//         }

//         if (!hasPrice && hasGroup !== '' && !isCommodity) {
//             hideButtonInQuickView('#form-action-addToCart', 'Botón añadir al carrito ocultado en vista rápida');
//         }

//         // // Buyer with not equal registered price list
//         // if (hasPrice && hasGroup !== 'Registrado' && hasGroup !== null && !isCommodity) {
//         //     hideButtonInQuickView('.b2b-add-to-quote', 'Botón de cotización ocultado en vista rápida');
//         // }
//         // if (!hasPrice && hasGroup !== 'Registrado' && hasGroup !== null && !isCommodity) {
//         //     hideButtonInQuickView('#form-action-addToCart', 'Botón añadir al carrito ocultado en vista rápida');
//         // }
//     }

//     // Función para ocultar botones en vista rápida
//     function hideButtonInQuickView(selector, message) {
//         const quickViewContent = document.querySelector('.modal-body, .quick-view-content');
//         if (!quickViewContent) return;

//         const button = quickViewContent.querySelector(selector);
//         if (button) {
//             button.style.display = 'none';
//             console.log(message);
//             return true;
//         }
        
//         // Si el botón no está todavía, observar cambios
//         const observer = new MutationObserver(() => {
//             const btn = quickViewContent.querySelector(selector);
//             if (btn) {
//                 btn.style.display = 'none';
//                 console.log(message + ' (via observer)');
//                 observer.disconnect();
//             }
//         });

//         observer.observe(quickViewContent, {
//             childList: true,
//             subtree: true
//         });

//         return false;
//     }
// });

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Script para vistas rápidas cargado');

    // Función para procesar la vista rápida
    function processQuickView() {
        // console.log('🔄 Procesando vista rápida...');

        // Buscar el modal de vista rápida activo
        const quickViewModal = document.querySelector('#modal.modal.open[style*="display: block"]');
        
        if (!quickViewModal) {
            console.log('No se encontró el modal de vista rápida');
            return;
        }

        console.log('✅ Modal de vista rápida encontrado');

        // Buscar el contenido dentro del modal
        const quickViewContent = quickViewModal.querySelector('.modal-body.quickView');
        
        if (!quickViewContent) {
            console.log('No se encontró el contenido de la vista rápida');
            return;
        }

        // Buscar los elementos del buyer portal DENTRO del contenido de la vista rápida
        const assignedPriceList = quickViewContent.querySelector('.price.price--rrp');
        const customerGroupName = quickViewContent.querySelector('.pdp-customer_group_name');
        const productCommodity = quickViewContent.querySelector('.pdp-custom_field_commodity');
        const containBulkPricing = quickViewContent.querySelector('#bulk-pricing-pdp');

        // Verificar si los elementos existen y tienen contenido
        const hasPrice = assignedPriceList && assignedPriceList.textContent.trim();
        const hasGroup = customerGroupName && customerGroupName.textContent.trim();
        const isCommodity = productCommodity && productCommodity.textContent.trim();
        const hasBulkPricing = containBulkPricing !== null;

        console.log('Vista Rápida - Precio:', hasPrice || '(no asignado)');
        console.log('Vista Rápida - Grupo:', hasGroup || '(no existe)');
        console.log('Vista Rápida - Commodity:', isCommodity || '(no es commodity)');
        console.log('Vista Rápida - BulkPricing:', hasBulkPricing);

        // ===== REGLAS DE NEGOCIO (basadas en tu código original) =====
        
        // Guest users - No pueden añadir al carrito
        if (!hasPrice && !hasGroup) {
            hideButtonInQuickView(quickViewContent, '#form-action-addToCart', '❌ Ocultado: Botón añadir al carrito (Guest)');
        }

        // Usuarios Registrados con commodity
        if (hasPrice && hasGroup !== '' && isCommodity && !hasBulkPricing) {
            hideButtonInQuickView(quickViewContent, '.b2b-add-to-quote', 'Botón de cotización ocultado en vista rápida');
        }

        if(hasPrice && hasGroup !== '' && !isCommodity && !hasBulkPricing){
            hideButtonInQuickView(quickViewContent, '.b2b-add-to-quote', 'Botón de cotización ocultado en vista rápida');
        }

        if (!hasPrice && hasGroup !== '' && isCommodity && !hasBulkPricing) {
            hideButtonInQuickView(quickViewContent, '.b2b-add-to-quote', 'Botón de cotización ocultado en vista rápida');
        }

        if (!hasPrice && hasGroup !== '' && !isCommodity) {
            hideButtonInQuickView(quickViewContent, '#form-action-addToCart', 'Botón añadir al carrito ocultado en vista rápida');
        }
    }

    // Función para ocultar botones DENTRO de la vista rápida
    function hideButtonInQuickView(container, selector, message) {
        const button = container.querySelector(selector);
        
        if (button) {
            button.style.display = 'none';
            // console.log(message);
            return true;
        }
        
        // console.log(`👀 Buscando ${selector} en vista rápida...`);
        
        // Observador para detectar cuando aparezca el botón
        const observer = new MutationObserver((mutations, obs) => {
            const btn = container.querySelector(selector);
            if (btn) {
                btn.style.display = 'none';
                // console.log(message + ' (detectado tarde)');
                obs.disconnect();
            }
        });

        observer.observe(container, { 
            childList: true, 
            subtree: true 
        });

        // Timeout de seguridad
        setTimeout(() => observer.disconnect(), 5000);

        return false;
    }

    // ===== DETECTOR DE APERTURA DE VISTA RÁPIDA =====
    
    // Opción 1: Detectar cuando el modal cambia a visible
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && (mutation.attributeName === 'style' || mutation.attributeName === 'class')) {
                const modal = document.querySelector('#modal.modal');
                if (modal && modal.classList.contains('open') && modal.style.display === 'block') {
                    // console.log('🔍 Vista rápida detectada por cambio de atributo');
                    setTimeout(processQuickView, 300);
                }
            }
        });
    });

    // Observar cambios en el modal
    const modal = document.querySelector('#modal.modal');
    if (modal) {
        observer.observe(modal, {
            attributes: true,
            attributeFilter: ['style', 'class']
        });
    } else {
        // Si el modal no existe aún, observar el body
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class']
        });
    }

    // Opción 2: Detectar clics en botones de vista rápida
    document.addEventListener('click', (e) => {
        const quickViewButton = e.target.closest(
            '[data-quick-view], ' +
            '.quickview, ' +
            '.quick-view, ' +
            '[data-reveal]'
        );
        
        if (quickViewButton) {
            // console.log('👆 Click en botón de vista rápida detectado');
            setTimeout(processQuickView, 500);
        }
    });

    // Opción 3: Verificar cuando se carga contenido nuevo (por si la vista rápida se carga vía AJAX)
    const contentObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.addedNodes.length > 0) {
                // Verificar si se agregó el modal
                const modal = document.querySelector('#modal.modal.open[style*="display: block"]');
                if (modal) {
                    // console.log('🔍 Vista rápida detectada por adición de nodo');
                    setTimeout(processQuickView, 300);
                }
            }
        });
    });

    contentObserver.observe(document.body, {
        childList: true,
        subtree: true
    });

    console.log('✅ Detectores de vistas rápidas configurados');
});
