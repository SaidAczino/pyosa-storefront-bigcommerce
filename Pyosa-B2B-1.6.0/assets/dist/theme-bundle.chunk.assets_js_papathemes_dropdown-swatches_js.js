"use strict";
(self["webpackChunkpapathemes_beautify"] = self["webpackChunkpapathemes_beautify"] || []).push([["assets_js_papathemes_dropdown-swatches_js"],{

/***/ "./assets/js/papathemes/dropdown-swatches.js"
/*!***************************************************!*\
  !*** ./assets/js/papathemes/dropdown-swatches.js ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var selectize__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! selectize */ "./node_modules/selectize/dist/js/standalone/selectize.min.js");
/* harmony import */ var selectize__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(selectize__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var selectize_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! selectize-css */ "./node_modules/selectize/dist/css/selectize.css");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");


/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__(product, _temp) {
  var _ref = _temp === void 0 ? {} : _temp,
    _ref$swatchFieldSelec = _ref.swatchFieldSelector,
    swatchFieldSelector = _ref$swatchFieldSelec === void 0 ? 'form[data-cart-item-add] [data-product-option-change] [data-product-attribute="swatch"]' : _ref$swatchFieldSelec,
    _ref$getSwatchLabelFr = _ref.getSwatchLabelFromInput,
    getSwatchLabelFromInput = _ref$getSwatchLabelFr === void 0 ? function (inputEl) {
      return $(inputEl).next().children().first().attr('title');
    } : _ref$getSwatchLabelFr,
    _ref$getSwatchImageHT = _ref.getSwatchImageHTMLFromInput,
    getSwatchImageHTMLFromInput = _ref$getSwatchImageHT === void 0 ? function (inputEl) {
      return $(inputEl).next().html();
    } : _ref$getSwatchImageHT,
    _ref$isSwatchHidden = _ref.isSwatchHidden,
    isSwatchHidden = _ref$isSwatchHidden === void 0 ? function (inputEl) {
      return $(inputEl).next().is(':hidden');
    } : _ref$isSwatchHidden,
    _ref$isSwatchUnavaila = _ref.isSwatchUnavailable,
    isSwatchUnavailable = _ref$isSwatchUnavaila === void 0 ? function (inputEl) {
      return $(inputEl).next().hasClass('unavailable');
    } : _ref$isSwatchUnavaila,
    _ref$renderSelect = _ref.renderSelect,
    renderSelect = _ref$renderSelect === void 0 ? function ($formField, $select) {
      return $formField.find('.form-label').first().after($select);
    } : _ref$renderSelect,
    _ref$hideOriginalSwat = _ref.hideOriginalSwatches,
    hideOriginalSwatches = _ref$hideOriginalSwat === void 0 ? false : _ref$hideOriginalSwat,
    _ref$hideOriginalSwat2 = _ref.hideOriginalSwatchesFunc,
    hideOriginalSwatchesFunc = _ref$hideOriginalSwat2 === void 0 ? function ($formField) {
      return $formField.children('.form-option-swatch, .form-radio').css({
        position: 'absolute',
        // visibility: 'hidden',
        opacity: 0,
        height: 0,
        width: 0,
        overflow: 'hidden',
        margin: 0,
        padding: 0
      });
    } : _ref$hideOriginalSwat2;
  product.$scope.find(swatchFieldSelector).not('._dropdownSwatchesLoaded').addClass('_dropdownSwatchesLoaded').get().map(function (el) {
    return $(el);
  }).forEach(function ($formField) {
    var $inputs = $formField.find('input');
    var selectId = "chiara__dropdownSwatches-" + String($inputs.first().attr('name')).replace(/attribute\[(.*)\]/, 'attribute_$1');

    // Hidden select for initializing Selectize
    var $select = $("<select class=\"chiara__dropdownSwatches\" id=\"" + selectId + "\"><option value=\"\">" + product.context.txtSelectOne + "</option></select>").hide().on('change', function (event) {
      // Stop the form's change event
      event.preventDefault();
      event.stopPropagation();
    });

    // Populate the hidden select options
    $inputs.each(function (i, el) {
      var label = getSwatchLabelFromInput(el);
      $select.append("<option value=\"" + $(el).attr('value') + "\" title=\"" + label + "\" " + (el.checked ? 'selected' : '') + ">" + label + "</option>");
    });

    // Insert the hidden select to the form field
    renderSelect($formField, $select);

    // Hide the original swatches if specified
    if (hideOriginalSwatches) {
      hideOriginalSwatchesFunc($formField);
    }

    // Add label for accessibility compliance
    $select.after("<label class=\"is-srOnly\" for=\"" + selectId + "-selectized\">" + product.context.txtSelectOne + "</label>");

    // Initialize 'Selectize' select box
    $select.selectize({
      copyClassesToDropdown: true,
      render: {
        item: function item(_item, escape) {
          var $input = $inputs.filter("[value=\"" + _item.value + "\"]");
          return "\n                            <div class=\"_item " + (isSwatchUnavailable($input) ? 'unavailable' : '') + "\" " + (isSwatchHidden($input) ? 'style="display:none"' : '') + ">\n                                <span class=\"_img\">" + getSwatchImageHTMLFromInput($input) + "</span>\n                                <span class=\"_text\">" + escape(_item.text) + "</span>\n                            </div>\n                        ";
        },
        option: function option(item, escape) {
          var $input = $inputs.filter("[value=\"" + item.value + "\"]");
          return "\n                            <div class=\"_option " + (isSwatchUnavailable($input) ? 'unavailable' : '') + "\" " + (isSwatchHidden($input) ? 'style="display:none"' : '') + ">\n                                <span class=\"_img\">" + getSwatchImageHTMLFromInput($input) + "</span>\n                                <span class=\"_text\">" + escape(item.text) + "</span>\n                            </div>\n                        ";
        }
      }
    });
    var selectize = $select[0].selectize;

    // Select the original swatch when the dropdown swatch selected
    selectize.on('change', function () {
      // console.log('selectize change');
      $inputs.filter("[value=\"" + $select.val() + "\"]").trigger('click');
    });

    // Select the dropdown swatch when the original swatch selected
    product.$scope.find('[data-product-option-change]').on('change', function (event) {
      // console.log('data-product-option-change change');
      var value = $inputs.filter(':checked').val();
      selectize.setValue(value, true);
    });

    // Update 'Selectize' options when the availablity of the original swatches changed
    product.$scope.first().on('updateProductAttributes', function () {
      // console.log('updateProductAttributes');
      var value = $inputs.filter(':checked').val();
      selectize.clearCache();
      selectize.clear(true);
      selectize.setValue(value, true);
      selectize.refreshOptions(false);
    });
  });
}

/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc19wYXBhdGhlbWVzX2Ryb3Bkb3duLXN3YXRjaGVzX2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQW1CO0FBQ0k7QUFFdkIsNkJBQWUsb0NBQVNBLE9BQU8sRUFBQUMsS0FBQSxFQWtCdkI7RUFBQSxJQUFBQyxJQUFBLEdBQUFELEtBQUEsY0FBSixDQUFDLENBQUMsR0FBQUEsS0FBQTtJQUFBRSxxQkFBQSxHQUFBRCxJQUFBLENBakJGRSxtQkFBbUI7SUFBbkJBLG1CQUFtQixHQUFBRCxxQkFBQSxjQUFHLHlGQUF5RixHQUFBQSxxQkFBQTtJQUFBRSxxQkFBQSxHQUFBSCxJQUFBLENBQy9HSSx1QkFBdUI7SUFBdkJBLHVCQUF1QixHQUFBRCxxQkFBQSxjQUFHLFVBQUFFLE9BQU87TUFBQSxPQUFJQyxDQUFDLENBQUNELE9BQU8sQ0FBQyxDQUFDRSxJQUFJLENBQUMsQ0FBQyxDQUFDQyxRQUFRLENBQUMsQ0FBQyxDQUFDQyxLQUFLLENBQUMsQ0FBQyxDQUFDQyxJQUFJLENBQUMsT0FBTyxDQUFDO0lBQUEsSUFBQVAscUJBQUE7SUFBQVEscUJBQUEsR0FBQVgsSUFBQSxDQUN2RlksMkJBQTJCO0lBQTNCQSwyQkFBMkIsR0FBQUQscUJBQUEsY0FBRyxVQUFBTixPQUFPO01BQUEsT0FBSUMsQ0FBQyxDQUFDRCxPQUFPLENBQUMsQ0FBQ0UsSUFBSSxDQUFDLENBQUMsQ0FBQ00sSUFBSSxDQUFDLENBQUM7SUFBQSxJQUFBRixxQkFBQTtJQUFBRyxtQkFBQSxHQUFBZCxJQUFBLENBQ2pFZSxjQUFjO0lBQWRBLGNBQWMsR0FBQUQsbUJBQUEsY0FBRyxVQUFBVCxPQUFPO01BQUEsT0FBSUMsQ0FBQyxDQUFDRCxPQUFPLENBQUMsQ0FBQ0UsSUFBSSxDQUFDLENBQUMsQ0FBQ1MsRUFBRSxDQUFDLFNBQVMsQ0FBQztJQUFBLElBQUFGLG1CQUFBO0lBQUFHLHFCQUFBLEdBQUFqQixJQUFBLENBQzNEa0IsbUJBQW1CO0lBQW5CQSxtQkFBbUIsR0FBQUQscUJBQUEsY0FBRyxVQUFBWixPQUFPO01BQUEsT0FBSUMsQ0FBQyxDQUFDRCxPQUFPLENBQUMsQ0FBQ0UsSUFBSSxDQUFDLENBQUMsQ0FBQ1ksUUFBUSxDQUFDLGFBQWEsQ0FBQztJQUFBLElBQUFGLHFCQUFBO0lBQUFHLGlCQUFBLEdBQUFwQixJQUFBLENBQzFFcUIsWUFBWTtJQUFaQSxZQUFZLEdBQUFELGlCQUFBLGNBQUcsVUFBQ0UsVUFBVSxFQUFFQyxPQUFPO01BQUEsT0FBS0QsVUFBVSxDQUFDRSxJQUFJLENBQUMsYUFBYSxDQUFDLENBQUNmLEtBQUssQ0FBQyxDQUFDLENBQUNnQixLQUFLLENBQUNGLE9BQU8sQ0FBQztJQUFBLElBQUFILGlCQUFBO0lBQUFNLHFCQUFBLEdBQUExQixJQUFBLENBQzdGMkIsb0JBQW9CO0lBQXBCQSxvQkFBb0IsR0FBQUQscUJBQUEsY0FBRyxLQUFLLEdBQUFBLHFCQUFBO0lBQUFFLHNCQUFBLEdBQUE1QixJQUFBLENBQzVCNkIsd0JBQXdCO0lBQXhCQSx3QkFBd0IsR0FBQUQsc0JBQUEsY0FBRyxVQUFBTixVQUFVO01BQUEsT0FBSUEsVUFBVSxDQUFDZCxRQUFRLENBQUMsa0NBQWtDLENBQUMsQ0FBQ3NCLEdBQUcsQ0FBQztRQUNqR0MsUUFBUSxFQUFFLFVBQVU7UUFDcEI7UUFDQUMsT0FBTyxFQUFFLENBQUM7UUFDVkMsTUFBTSxFQUFFLENBQUM7UUFDVEMsS0FBSyxFQUFFLENBQUM7UUFDUkMsUUFBUSxFQUFFLFFBQVE7UUFDbEJDLE1BQU0sRUFBRSxDQUFDO1FBQ1RDLE9BQU8sRUFBRTtNQUNiLENBQUMsQ0FBQztJQUFBLElBQUFULHNCQUFBO0VBRUY5QixPQUFPLENBQUN3QyxNQUFNLENBQUNkLElBQUksQ0FBQ3RCLG1CQUFtQixDQUFDLENBQUNxQyxHQUFHLENBQUMsMEJBQTBCLENBQUMsQ0FDbkVDLFFBQVEsQ0FBQyx5QkFBeUIsQ0FBQyxDQUNuQ0MsR0FBRyxDQUFDLENBQUMsQ0FDTEMsR0FBRyxDQUFDLFVBQUFDLEVBQUU7SUFBQSxPQUFJckMsQ0FBQyxDQUFDcUMsRUFBRSxDQUFDO0VBQUEsRUFBQyxDQUNoQkMsT0FBTyxDQUFDLFVBQUF0QixVQUFVLEVBQUk7SUFDbkIsSUFBTXVCLE9BQU8sR0FBR3ZCLFVBQVUsQ0FBQ0UsSUFBSSxDQUFDLE9BQU8sQ0FBQztJQUN4QyxJQUFNc0IsUUFBUSxpQ0FBK0JDLE1BQU0sQ0FBQ0YsT0FBTyxDQUFDcEMsS0FBSyxDQUFDLENBQUMsQ0FBQ0MsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUNzQyxPQUFPLENBQUMsbUJBQW1CLEVBQUUsY0FBYyxDQUFHOztJQUVoSTtJQUNBLElBQU16QixPQUFPLEdBQUdqQixDQUFDLHNEQUFpRHdDLFFBQVEsOEJBQXNCaEQsT0FBTyxDQUFDbUQsT0FBTyxDQUFDQyxZQUFZLHVCQUFvQixDQUFDLENBQzVJQyxJQUFJLENBQUMsQ0FBQyxDQUNOQyxFQUFFLENBQUMsUUFBUSxFQUFFLFVBQUFDLEtBQUssRUFBSTtNQUNuQjtNQUNBQSxLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO01BQ3RCRCxLQUFLLENBQUNFLGVBQWUsQ0FBQyxDQUFDO0lBQzNCLENBQUMsQ0FBQzs7SUFFTjtJQUNBVixPQUFPLENBQUNXLElBQUksQ0FBQyxVQUFDQyxDQUFDLEVBQUVkLEVBQUUsRUFBSztNQUNwQixJQUFNZSxLQUFLLEdBQUd0RCx1QkFBdUIsQ0FBQ3VDLEVBQUUsQ0FBQztNQUN6Q3BCLE9BQU8sQ0FBQ29DLE1BQU0sc0JBQW1CckQsQ0FBQyxDQUFDcUMsRUFBRSxDQUFDLENBQUNqQyxJQUFJLENBQUMsT0FBTyxDQUFDLG1CQUFZZ0QsS0FBSyxZQUFLZixFQUFFLENBQUNpQixPQUFPLEdBQUcsVUFBVSxHQUFHLEVBQUUsVUFBSUYsS0FBSyxjQUFXLENBQUM7SUFDL0gsQ0FBQyxDQUFDOztJQUVGO0lBQ0FyQyxZQUFZLENBQUNDLFVBQVUsRUFBRUMsT0FBTyxDQUFDOztJQUVqQztJQUNBLElBQUlJLG9CQUFvQixFQUFFO01BQ3RCRSx3QkFBd0IsQ0FBQ1AsVUFBVSxDQUFDO0lBQ3hDOztJQUVBO0lBQ0FDLE9BQU8sQ0FBQ0UsS0FBSyx1Q0FBa0NxQixRQUFRLHNCQUFnQmhELE9BQU8sQ0FBQ21ELE9BQU8sQ0FBQ0MsWUFBWSxhQUFVLENBQUM7O0lBRTlHO0lBQ0EzQixPQUFPLENBQUNzQyxTQUFTLENBQUM7TUFDZEMscUJBQXFCLEVBQUUsSUFBSTtNQUMzQkMsTUFBTSxFQUFFO1FBQ0pDLElBQUksRUFBRSxTQUFOQSxJQUFJQSxDQUFHQSxLQUFJLEVBQUVDLE1BQU0sRUFBSztVQUNwQixJQUFNQyxNQUFNLEdBQUdyQixPQUFPLENBQUNzQixNQUFNLGVBQVlILEtBQUksQ0FBQ0ksS0FBSyxRQUFJLENBQUM7VUFDeEQsOERBQ3dCbEQsbUJBQW1CLENBQUNnRCxNQUFNLENBQUMsR0FBRyxhQUFhLEdBQUcsRUFBRSxhQUFLbkQsY0FBYyxDQUFDbUQsTUFBTSxDQUFDLEdBQUcsc0JBQXNCLEdBQUcsRUFBRSxpRUFDcEd0RCwyQkFBMkIsQ0FBQ3NELE1BQU0sQ0FBQyx1RUFDbENELE1BQU0sQ0FBQ0QsS0FBSSxDQUFDSyxJQUFJLENBQUM7UUFHbkQsQ0FBQztRQUNEQyxNQUFNLEVBQUUsU0FBUkEsTUFBTUEsQ0FBR04sSUFBSSxFQUFFQyxNQUFNLEVBQUs7VUFDdEIsSUFBTUMsTUFBTSxHQUFHckIsT0FBTyxDQUFDc0IsTUFBTSxlQUFZSCxJQUFJLENBQUNJLEtBQUssUUFBSSxDQUFDO1VBQ3hELGdFQUMwQmxELG1CQUFtQixDQUFDZ0QsTUFBTSxDQUFDLEdBQUcsYUFBYSxHQUFHLEVBQUUsYUFBS25ELGNBQWMsQ0FBQ21ELE1BQU0sQ0FBQyxHQUFHLHNCQUFzQixHQUFHLEVBQUUsaUVBQ3RHdEQsMkJBQTJCLENBQUNzRCxNQUFNLENBQUMsdUVBQ2xDRCxNQUFNLENBQUNELElBQUksQ0FBQ0ssSUFBSSxDQUFDO1FBR25EO01BQ0o7SUFDSixDQUFDLENBQUM7SUFFRixJQUFNUixTQUFTLEdBQUd0QyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUNzQyxTQUFTOztJQUV0QztJQUNBQSxTQUFTLENBQUNULEVBQUUsQ0FBQyxRQUFRLEVBQUUsWUFBTTtNQUN6QjtNQUNBUCxPQUFPLENBQUNzQixNQUFNLGVBQVk1QyxPQUFPLENBQUNnRCxHQUFHLENBQUMsQ0FBQyxRQUFJLENBQUMsQ0FBQ0MsT0FBTyxDQUFDLE9BQU8sQ0FBQztJQUNqRSxDQUFDLENBQUM7O0lBRUY7SUFDQTFFLE9BQU8sQ0FBQ3dDLE1BQU0sQ0FBQ2QsSUFBSSxDQUFDLDhCQUE4QixDQUFDLENBQUM0QixFQUFFLENBQUMsUUFBUSxFQUFFLFVBQUFDLEtBQUssRUFBSTtNQUN0RTtNQUNBLElBQU1lLEtBQUssR0FBR3ZCLE9BQU8sQ0FBQ3NCLE1BQU0sQ0FBQyxVQUFVLENBQUMsQ0FBQ0ksR0FBRyxDQUFDLENBQUM7TUFDOUNWLFNBQVMsQ0FBQ1ksUUFBUSxDQUFDTCxLQUFLLEVBQUUsSUFBSSxDQUFDO0lBQ25DLENBQUMsQ0FBQzs7SUFFRjtJQUNBdEUsT0FBTyxDQUFDd0MsTUFBTSxDQUFDN0IsS0FBSyxDQUFDLENBQUMsQ0FBQzJDLEVBQUUsQ0FBQyx5QkFBeUIsRUFBRSxZQUFNO01BQ3ZEO01BQ0EsSUFBTWdCLEtBQUssR0FBR3ZCLE9BQU8sQ0FBQ3NCLE1BQU0sQ0FBQyxVQUFVLENBQUMsQ0FBQ0ksR0FBRyxDQUFDLENBQUM7TUFDOUNWLFNBQVMsQ0FBQ2EsVUFBVSxDQUFDLENBQUM7TUFDdEJiLFNBQVMsQ0FBQ2MsS0FBSyxDQUFDLElBQUksQ0FBQztNQUNyQmQsU0FBUyxDQUFDWSxRQUFRLENBQUNMLEtBQUssRUFBRSxJQUFJLENBQUM7TUFDL0JQLFNBQVMsQ0FBQ2UsY0FBYyxDQUFDLEtBQUssQ0FBQztJQUNuQyxDQUFDLENBQUM7RUFDTixDQUFDLENBQUM7QUFDVixDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcGFwYXRoZW1lcy1iZWF1dGlmeS8uL2Fzc2V0cy9qcy9wYXBhdGhlbWVzL2Ryb3Bkb3duLXN3YXRjaGVzLmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCAnc2VsZWN0aXplJztcbmltcG9ydCAnc2VsZWN0aXplLWNzcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uKHByb2R1Y3QsIHtcbiAgICBzd2F0Y2hGaWVsZFNlbGVjdG9yID0gJ2Zvcm1bZGF0YS1jYXJ0LWl0ZW0tYWRkXSBbZGF0YS1wcm9kdWN0LW9wdGlvbi1jaGFuZ2VdIFtkYXRhLXByb2R1Y3QtYXR0cmlidXRlPVwic3dhdGNoXCJdJyxcbiAgICBnZXRTd2F0Y2hMYWJlbEZyb21JbnB1dCA9IGlucHV0RWwgPT4gJChpbnB1dEVsKS5uZXh0KCkuY2hpbGRyZW4oKS5maXJzdCgpLmF0dHIoJ3RpdGxlJyksXG4gICAgZ2V0U3dhdGNoSW1hZ2VIVE1MRnJvbUlucHV0ID0gaW5wdXRFbCA9PiAkKGlucHV0RWwpLm5leHQoKS5odG1sKCksXG4gICAgaXNTd2F0Y2hIaWRkZW4gPSBpbnB1dEVsID0+ICQoaW5wdXRFbCkubmV4dCgpLmlzKCc6aGlkZGVuJyksXG4gICAgaXNTd2F0Y2hVbmF2YWlsYWJsZSA9IGlucHV0RWwgPT4gJChpbnB1dEVsKS5uZXh0KCkuaGFzQ2xhc3MoJ3VuYXZhaWxhYmxlJyksXG4gICAgcmVuZGVyU2VsZWN0ID0gKCRmb3JtRmllbGQsICRzZWxlY3QpID0+ICRmb3JtRmllbGQuZmluZCgnLmZvcm0tbGFiZWwnKS5maXJzdCgpLmFmdGVyKCRzZWxlY3QpLFxuICAgIGhpZGVPcmlnaW5hbFN3YXRjaGVzID0gZmFsc2UsXG4gICAgaGlkZU9yaWdpbmFsU3dhdGNoZXNGdW5jID0gJGZvcm1GaWVsZCA9PiAkZm9ybUZpZWxkLmNoaWxkcmVuKCcuZm9ybS1vcHRpb24tc3dhdGNoLCAuZm9ybS1yYWRpbycpLmNzcyh7XG4gICAgICAgIHBvc2l0aW9uOiAnYWJzb2x1dGUnLFxuICAgICAgICAvLyB2aXNpYmlsaXR5OiAnaGlkZGVuJyxcbiAgICAgICAgb3BhY2l0eTogMCxcbiAgICAgICAgaGVpZ2h0OiAwLFxuICAgICAgICB3aWR0aDogMCxcbiAgICAgICAgb3ZlcmZsb3c6ICdoaWRkZW4nLFxuICAgICAgICBtYXJnaW46IDAsXG4gICAgICAgIHBhZGRpbmc6IDAsXG4gICAgfSksXG59ID0ge30pIHtcbiAgICBwcm9kdWN0LiRzY29wZS5maW5kKHN3YXRjaEZpZWxkU2VsZWN0b3IpLm5vdCgnLl9kcm9wZG93blN3YXRjaGVzTG9hZGVkJylcbiAgICAgICAgLmFkZENsYXNzKCdfZHJvcGRvd25Td2F0Y2hlc0xvYWRlZCcpXG4gICAgICAgIC5nZXQoKVxuICAgICAgICAubWFwKGVsID0+ICQoZWwpKVxuICAgICAgICAuZm9yRWFjaCgkZm9ybUZpZWxkID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICRpbnB1dHMgPSAkZm9ybUZpZWxkLmZpbmQoJ2lucHV0Jyk7XG4gICAgICAgICAgICBjb25zdCBzZWxlY3RJZCA9IGBjaGlhcmFfX2Ryb3Bkb3duU3dhdGNoZXMtJHtTdHJpbmcoJGlucHV0cy5maXJzdCgpLmF0dHIoJ25hbWUnKSkucmVwbGFjZSgvYXR0cmlidXRlXFxbKC4qKVxcXS8sICdhdHRyaWJ1dGVfJDEnKX1gO1xuXG4gICAgICAgICAgICAvLyBIaWRkZW4gc2VsZWN0IGZvciBpbml0aWFsaXppbmcgU2VsZWN0aXplXG4gICAgICAgICAgICBjb25zdCAkc2VsZWN0ID0gJChgPHNlbGVjdCBjbGFzcz1cImNoaWFyYV9fZHJvcGRvd25Td2F0Y2hlc1wiIGlkPVwiJHtzZWxlY3RJZH1cIj48b3B0aW9uIHZhbHVlPVwiXCI+JHtwcm9kdWN0LmNvbnRleHQudHh0U2VsZWN0T25lfTwvb3B0aW9uPjwvc2VsZWN0PmApXG4gICAgICAgICAgICAgICAgLmhpZGUoKVxuICAgICAgICAgICAgICAgIC5vbignY2hhbmdlJywgZXZlbnQgPT4ge1xuICAgICAgICAgICAgICAgICAgICAvLyBTdG9wIHRoZSBmb3JtJ3MgY2hhbmdlIGV2ZW50XG4gICAgICAgICAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICAgICAgICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAvLyBQb3B1bGF0ZSB0aGUgaGlkZGVuIHNlbGVjdCBvcHRpb25zXG4gICAgICAgICAgICAkaW5wdXRzLmVhY2goKGksIGVsKSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgbGFiZWwgPSBnZXRTd2F0Y2hMYWJlbEZyb21JbnB1dChlbCk7XG4gICAgICAgICAgICAgICAgJHNlbGVjdC5hcHBlbmQoYDxvcHRpb24gdmFsdWU9XCIkeyQoZWwpLmF0dHIoJ3ZhbHVlJyl9XCIgdGl0bGU9XCIke2xhYmVsfVwiICR7ZWwuY2hlY2tlZCA/ICdzZWxlY3RlZCcgOiAnJ30+JHtsYWJlbH08L29wdGlvbj5gKTtcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAvLyBJbnNlcnQgdGhlIGhpZGRlbiBzZWxlY3QgdG8gdGhlIGZvcm0gZmllbGRcbiAgICAgICAgICAgIHJlbmRlclNlbGVjdCgkZm9ybUZpZWxkLCAkc2VsZWN0KTtcblxuICAgICAgICAgICAgLy8gSGlkZSB0aGUgb3JpZ2luYWwgc3dhdGNoZXMgaWYgc3BlY2lmaWVkXG4gICAgICAgICAgICBpZiAoaGlkZU9yaWdpbmFsU3dhdGNoZXMpIHtcbiAgICAgICAgICAgICAgICBoaWRlT3JpZ2luYWxTd2F0Y2hlc0Z1bmMoJGZvcm1GaWVsZCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIEFkZCBsYWJlbCBmb3IgYWNjZXNzaWJpbGl0eSBjb21wbGlhbmNlXG4gICAgICAgICAgICAkc2VsZWN0LmFmdGVyKGA8bGFiZWwgY2xhc3M9XCJpcy1zck9ubHlcIiBmb3I9XCIke3NlbGVjdElkfS1zZWxlY3RpemVkXCI+JHtwcm9kdWN0LmNvbnRleHQudHh0U2VsZWN0T25lfTwvbGFiZWw+YCk7XG5cbiAgICAgICAgICAgIC8vIEluaXRpYWxpemUgJ1NlbGVjdGl6ZScgc2VsZWN0IGJveFxuICAgICAgICAgICAgJHNlbGVjdC5zZWxlY3RpemUoe1xuICAgICAgICAgICAgICAgIGNvcHlDbGFzc2VzVG9Ecm9wZG93bjogdHJ1ZSxcbiAgICAgICAgICAgICAgICByZW5kZXI6IHtcbiAgICAgICAgICAgICAgICAgICAgaXRlbTogKGl0ZW0sIGVzY2FwZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgJGlucHV0ID0gJGlucHV0cy5maWx0ZXIoYFt2YWx1ZT1cIiR7aXRlbS52YWx1ZX1cIl1gKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBgXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIl9pdGVtICR7aXNTd2F0Y2hVbmF2YWlsYWJsZSgkaW5wdXQpID8gJ3VuYXZhaWxhYmxlJyA6ICcnfVwiICR7aXNTd2F0Y2hIaWRkZW4oJGlucHV0KSA/ICdzdHlsZT1cImRpc3BsYXk6bm9uZVwiJyA6ICcnfT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJfaW1nXCI+JHtnZXRTd2F0Y2hJbWFnZUhUTUxGcm9tSW5wdXQoJGlucHV0KX08L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiX3RleHRcIj4ke2VzY2FwZShpdGVtLnRleHQpfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIGA7XG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIG9wdGlvbjogKGl0ZW0sIGVzY2FwZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgJGlucHV0ID0gJGlucHV0cy5maWx0ZXIoYFt2YWx1ZT1cIiR7aXRlbS52YWx1ZX1cIl1gKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBgXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIl9vcHRpb24gJHtpc1N3YXRjaFVuYXZhaWxhYmxlKCRpbnB1dCkgPyAndW5hdmFpbGFibGUnIDogJyd9XCIgJHtpc1N3YXRjaEhpZGRlbigkaW5wdXQpID8gJ3N0eWxlPVwiZGlzcGxheTpub25lXCInIDogJyd9PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIl9pbWdcIj4ke2dldFN3YXRjaEltYWdlSFRNTEZyb21JbnB1dCgkaW5wdXQpfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJfdGV4dFwiPiR7ZXNjYXBlKGl0ZW0udGV4dCl9PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgYDtcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIGNvbnN0IHNlbGVjdGl6ZSA9ICRzZWxlY3RbMF0uc2VsZWN0aXplO1xuXG4gICAgICAgICAgICAvLyBTZWxlY3QgdGhlIG9yaWdpbmFsIHN3YXRjaCB3aGVuIHRoZSBkcm9wZG93biBzd2F0Y2ggc2VsZWN0ZWRcbiAgICAgICAgICAgIHNlbGVjdGl6ZS5vbignY2hhbmdlJywgKCkgPT4ge1xuICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKCdzZWxlY3RpemUgY2hhbmdlJyk7XG4gICAgICAgICAgICAgICAgJGlucHV0cy5maWx0ZXIoYFt2YWx1ZT1cIiR7JHNlbGVjdC52YWwoKX1cIl1gKS50cmlnZ2VyKCdjbGljaycpO1xuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIC8vIFNlbGVjdCB0aGUgZHJvcGRvd24gc3dhdGNoIHdoZW4gdGhlIG9yaWdpbmFsIHN3YXRjaCBzZWxlY3RlZFxuICAgICAgICAgICAgcHJvZHVjdC4kc2NvcGUuZmluZCgnW2RhdGEtcHJvZHVjdC1vcHRpb24tY2hhbmdlXScpLm9uKCdjaGFuZ2UnLCBldmVudCA9PiB7XG4gICAgICAgICAgICAgICAgLy8gY29uc29sZS5sb2coJ2RhdGEtcHJvZHVjdC1vcHRpb24tY2hhbmdlIGNoYW5nZScpO1xuICAgICAgICAgICAgICAgIGNvbnN0IHZhbHVlID0gJGlucHV0cy5maWx0ZXIoJzpjaGVja2VkJykudmFsKCk7XG4gICAgICAgICAgICAgICAgc2VsZWN0aXplLnNldFZhbHVlKHZhbHVlLCB0cnVlKTtcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAvLyBVcGRhdGUgJ1NlbGVjdGl6ZScgb3B0aW9ucyB3aGVuIHRoZSBhdmFpbGFibGl0eSBvZiB0aGUgb3JpZ2luYWwgc3dhdGNoZXMgY2hhbmdlZFxuICAgICAgICAgICAgcHJvZHVjdC4kc2NvcGUuZmlyc3QoKS5vbigndXBkYXRlUHJvZHVjdEF0dHJpYnV0ZXMnLCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgLy8gY29uc29sZS5sb2coJ3VwZGF0ZVByb2R1Y3RBdHRyaWJ1dGVzJyk7XG4gICAgICAgICAgICAgICAgY29uc3QgdmFsdWUgPSAkaW5wdXRzLmZpbHRlcignOmNoZWNrZWQnKS52YWwoKTtcbiAgICAgICAgICAgICAgICBzZWxlY3RpemUuY2xlYXJDYWNoZSgpO1xuICAgICAgICAgICAgICAgIHNlbGVjdGl6ZS5jbGVhcih0cnVlKTtcbiAgICAgICAgICAgICAgICBzZWxlY3RpemUuc2V0VmFsdWUodmFsdWUsIHRydWUpO1xuICAgICAgICAgICAgICAgIHNlbGVjdGl6ZS5yZWZyZXNoT3B0aW9ucyhmYWxzZSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG59XG4iXSwibmFtZXMiOlsicHJvZHVjdCIsIl90ZW1wIiwiX3JlZiIsIl9yZWYkc3dhdGNoRmllbGRTZWxlYyIsInN3YXRjaEZpZWxkU2VsZWN0b3IiLCJfcmVmJGdldFN3YXRjaExhYmVsRnIiLCJnZXRTd2F0Y2hMYWJlbEZyb21JbnB1dCIsImlucHV0RWwiLCIkIiwibmV4dCIsImNoaWxkcmVuIiwiZmlyc3QiLCJhdHRyIiwiX3JlZiRnZXRTd2F0Y2hJbWFnZUhUIiwiZ2V0U3dhdGNoSW1hZ2VIVE1MRnJvbUlucHV0IiwiaHRtbCIsIl9yZWYkaXNTd2F0Y2hIaWRkZW4iLCJpc1N3YXRjaEhpZGRlbiIsImlzIiwiX3JlZiRpc1N3YXRjaFVuYXZhaWxhIiwiaXNTd2F0Y2hVbmF2YWlsYWJsZSIsImhhc0NsYXNzIiwiX3JlZiRyZW5kZXJTZWxlY3QiLCJyZW5kZXJTZWxlY3QiLCIkZm9ybUZpZWxkIiwiJHNlbGVjdCIsImZpbmQiLCJhZnRlciIsIl9yZWYkaGlkZU9yaWdpbmFsU3dhdCIsImhpZGVPcmlnaW5hbFN3YXRjaGVzIiwiX3JlZiRoaWRlT3JpZ2luYWxTd2F0MiIsImhpZGVPcmlnaW5hbFN3YXRjaGVzRnVuYyIsImNzcyIsInBvc2l0aW9uIiwib3BhY2l0eSIsImhlaWdodCIsIndpZHRoIiwib3ZlcmZsb3ciLCJtYXJnaW4iLCJwYWRkaW5nIiwiJHNjb3BlIiwibm90IiwiYWRkQ2xhc3MiLCJnZXQiLCJtYXAiLCJlbCIsImZvckVhY2giLCIkaW5wdXRzIiwic2VsZWN0SWQiLCJTdHJpbmciLCJyZXBsYWNlIiwiY29udGV4dCIsInR4dFNlbGVjdE9uZSIsImhpZGUiLCJvbiIsImV2ZW50IiwicHJldmVudERlZmF1bHQiLCJzdG9wUHJvcGFnYXRpb24iLCJlYWNoIiwiaSIsImxhYmVsIiwiYXBwZW5kIiwiY2hlY2tlZCIsInNlbGVjdGl6ZSIsImNvcHlDbGFzc2VzVG9Ecm9wZG93biIsInJlbmRlciIsIml0ZW0iLCJlc2NhcGUiLCIkaW5wdXQiLCJmaWx0ZXIiLCJ2YWx1ZSIsInRleHQiLCJvcHRpb24iLCJ2YWwiLCJ0cmlnZ2VyIiwic2V0VmFsdWUiLCJjbGVhckNhY2hlIiwiY2xlYXIiLCJyZWZyZXNoT3B0aW9ucyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9
