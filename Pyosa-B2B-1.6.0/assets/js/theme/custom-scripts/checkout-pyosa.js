(function(win) {
    'use strict';
    
    var listeners = [], 
    doc = win.document, 
    MutationObserver = win.MutationObserver || win.WebKitMutationObserver,
    observer;
    
    function ready(selector, fn) {
        // Store the selector and callback to be monitored
        listeners.push({
            selector: selector,
            fn: fn
        });
        if (!observer) {
            // Watch for changes in the document
            observer = new MutationObserver(check);
            observer.observe(doc.documentElement, {
                childList: true,
                subtree: true
            });
        }
        // Check if the element is currently in the DOM
        check();
    }
        
    function check() {
        // Check the DOM for elements matching a stored selector
        for (var i = 0, len = listeners.length, listener, elements; i < len; i++) {
            listener = listeners[i];
            // Query for elements matching the specified selector
            elements = doc.querySelectorAll(listener.selector);
            for (var j = 0, jLen = elements.length, element; j < jLen; j++) {
                element = elements[j];
                // Make sure the callback isn't invoked with the 
                // same element more than once
                if (!element.ready) {
                    element.ready = true;
                    // Invoke the callback with the element
                    listener.fn.call(element, element);
                }
            }
        }
    }

    // Expose `ready`
    win.ready = ready;
            
})(this);

function changeAddressFormShipping() {
    setTimeout(() => {
        // labels a cambiar
        const container = document.querySelector('#checkoutShippingAddress .dropdownTrigger');
        const anchor = container?.querySelector("a#addressToggle");
        // Forzar texto personalizado con CSS (más robusto que cambiar el DOM)
        if (anchor) {
            // Inyectar CSS que oculte el texto original y muestre el personalizado
            const style = document.createElement('style');
            style.textContent = `
                a#addressToggle {
                    font-size: 0 !important;
                }
                a#addressToggle::before {
                    content: 'Selecciona una dirección';
                    font-size: 1rem !important;
                }
            `;
            if (!document.querySelector('#addressToggle-custom-text')) {
                style.id = 'addressToggle-custom-text';
                document.head.appendChild(style);
            }
            container.addEventListener('click', () => {
                // console.log('Searching for input');
                let interations = 0;
                const interval = setInterval(() => {
                    // console.log('Interation', interations);
                    const input = document.querySelector(
                        ".b3-address-search-container input"
                    );
                    if (input) {
                        input.placeholder = "Buscar dirección";
                        clearInterval(interval);
                    }
                    interations++;
                    if (interations > 10) {
                        clearInterval(interval);
                    }
                }, 5);
            });
        }
    }, 1000);
}

function changeAddressFormBilling() {
    setTimeout(() => {
        // labels a cambiar
        const container = document.querySelector('#checkoutBillingAddress .dropdownTrigger');
        const anchor = container?.querySelector("a#addressToggle");
        // Forzar texto personalizado con CSS (más robusto que cambiar el DOM)
        if (anchor) {
            // Inyectar CSS que oculte el texto original y muestre el personalizado
            const style = document.createElement('style');
            style.textContent = `
                a#addressToggle {
                    font-size: 0 !important;
                }
                a#addressToggle::before {
                    content: 'Selecciona una dirección';
                    font-size: 1rem !important;
                }
            `;
            if (!document.querySelector('#addressToggle-custom-text')) {
                style.id = 'addressToggle-custom-text';
                document.head.appendChild(style);
            }
            container.addEventListener('click', () => {
                // console.log('Searching for input');
                let interations = 0;
                const interval = setInterval(() => {
                    // console.log('Interation', interations);
                    const input = document.querySelector(
                        ".b3-address-search-container input"
                    );
                    if (input) {
                        input.placeholder = "Buscar dirección";
                        clearInterval(interval);
                    }
                    interations++;
                    if (interations > 10) {
                        clearInterval(interval);
                    }
                }, 5);
            });
        }
    }, 1000);
}


ready('#checkoutShippingAddress', function(element) {
    changeAddressFormShipping();
    let newAddress = document.querySelector('#checkoutShippingAddress > div > p > a');
    newAddress.textContent = "Ingresa una nueva dirección";
});

ready('#checkoutBillingAddress', function(element) {
    changeAddressFormBilling();
    let newAddress = document.querySelector('#checkoutBillingAddress > div > p > a');
    newAddress.textContent = "Ingresa una nueva dirección";
});
