document.addEventListener('DOMContentLoaded', function() {
    let bulkPricingPdp = document.querySelector('#bulk-pricing-pdp');
    let arrowBulkPricing = document.querySelector('.showHideTable');

    if(bulkPricingPdp){
        let bodyBulkPricing = bulkPricingPdp.querySelector('.modal-body');
        let footerBulkPricing = bulkPricingPdp.querySelector('.modal-footer');
        if(arrowBulkPricing){            
            // Estado inicial
            let isExpanded = false;
            
            arrowBulkPricing.addEventListener('click', () => {
                if(isExpanded) {
                    // Ocultar con transición suave
                    bodyBulkPricing.classList.remove('expanded');
                    footerBulkPricing.classList.remove('expanded');
                    arrowBulkPricing.classList.add('collapsed');
                    isExpanded = false;
                } else {
                    // Mostrar con transición suave
                    bodyBulkPricing.classList.add('expanded');
                    footerBulkPricing.classList.add('expanded');
                    arrowBulkPricing.classList.remove('collapsed');
                    isExpanded = true;
                }
            });
        }
    }
});
