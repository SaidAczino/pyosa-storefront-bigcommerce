"use strict";
(self["webpackChunkpapathemes_beautify"] = self["webpackChunkpapathemes_beautify"] || []).push([["assets_js_theme_compare_js"],{

/***/ "./assets/js/papathemes/compare-products.js"
/*!**************************************************!*\
  !*** ./assets/js/papathemes/compare-products.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ compareProducts)
/* harmony export */ });
/* harmony import */ var mustache__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! mustache */ "./node_modules/mustache/mustache.min.js");
/* harmony import */ var mustache__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(mustache__WEBPACK_IMPORTED_MODULE_0__);
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");

var singleton;
var compareListTmpl = "\n    <div class=\"supermarket-compareList-panel-wrapper is-empty\" id=\"supermarketCompareList\">\n        <div class=\"supermarket-compareList-panel\">\n            <div class=\"supermarket-compareList-panel-body\">\n                <div class=\"supermarket-compareList\" data-compare-product-list>{{{renderItems}}}</div>\n                <div class=\"supermarket-compareList-actions\">\n                    <a href=\"{{compare_url}}\" class=\"button button--primary button--small button--compare\" data-compare-product-button>{{compare}}</a>\n                    <button type=\"button\" class=\"button button--plain button--small button--clearAll\" data-compare-product-clearall>{{clear_all}}</button>\n                </div>\n            </div>\n            <button type=\"button\" class=\"button button--close\" data-compare-product-toggle><i class=\"fa fa-chevron-down\"></i><span class=\"is-srOnly\">Close</span></button>\n            <button type=\"button\" class=\"button button--open\" data-compare-product-toggle><i class=\"fa fa-chevron-up\"></i><span class=\"is-srOnly\">Open</span></button>\n        </div>\n    </div>\n";
var compareListItemTmpl = "\n    <div class=\"supermarket-compareList-item\" data-compare-product-item=\"{{id}}\">\n        <img class=\"supermarket-compareList-img\" src=\"{{image}}\" alt=\"{{alt}}\" title=\"{{alt}}\">\n        <button type=\"button\" class=\"supermarket-compareList-quickview quickview\" data-product-id=\"{{id}}\"><i class=\"fa fa-search-plus\"></i><span class=\"is-srOnly\">{{quick_view}}</span></button>\n        <button type=\"button\" class=\"supermarket-compareList-remove\" data-compare-product-remove=\"{{id}}\"><i class=\"fa fa-trash\"></i><span class=\"is-srOnly\">{{remove}}</span></button>\n    </div>\n";
var CompareProducts = /*#__PURE__*/function () {
  function CompareProducts(context) {
    var _this = this;
    this.context = context;
    this.animationTime = 300;
    this.$body = $('body');
    this.products = this.loadProductsFromLocalStorage() || [];
    this.$scope = $(mustache__WEBPACK_IMPORTED_MODULE_0___default().render(compareListTmpl, {
      compare: context.compareAddonLang_compare,
      clear_all: context.compareAddonLang_clear_all,
      renderItems: function renderItems() {
        return _this.products.map(function (product) {
          return _this.renderItem(product);
        }).join('');
      }
    }));
    if (this.products.length === 0) {
      this.$scope.addClass('is-empty').hide();
    } else {
      this.$scope.removeClass('is-empty').show();
    }
    this.$body.append(this.$scope);
    this.$productList = this.$scope.find('[data-compare-product-list]');
    this.$compareButton = this.$scope.find('[data-compare-product-button]');
    this.updateCompareUrl();
    this.bindEvents();
  }
  var _proto = CompareProducts.prototype;
  _proto.loadProductsFromLocalStorage = function loadProductsFromLocalStorage() {
    if (!window.localStorage) {
      return;
    }
    var s = window.localStorage.getItem('compareProducts');
    if (s) {
      try {
        return JSON.parse(s);
      } catch (e) {
        return null;
      }
    } else {
      return null;
    }
  };
  _proto.saveProductsToLocalStorage = function saveProductsToLocalStorage() {
    if (!window.localStorage) {
      return;
    }
    window.localStorage.setItem('compareProducts', JSON.stringify(this.products));
  };
  _proto.bindEvents = function bindEvents() {
    var _this2 = this;
    this.$body.on('click', '[data-compare-id]', function (event) {
      event.preventDefault();
      var $el = $(event.currentTarget);
      var id = Number($el.data('compareId'));
      if (_this2.products.filter(function (item) {
        return item.id === id;
      }).length === 0) {
        _this2.addProduct({
          image: $el.data('compareImage'),
          alt: $el.data('compareTitle'),
          id: id
        });
      }
      _this2.$scope.removeClass('is-closed');
    });
    this.$scope.on('click', '[data-compare-product-remove]', function (event) {
      event.preventDefault();
      var $el = $(event.currentTarget);
      var id = Number($el.data('compareProductRemove'));
      _this2.removeProduct(id);
      _this2.$scope.removeClass('is-closed');
    });
    this.$scope.find('[data-compare-product-toggle]').on('click', function (event) {
      event.preventDefault();
      _this2.$scope.toggleClass('is-closed');
    });
    this.$scope.find('[data-compare-product-clearall]').on('click', function (event) {
      event.preventDefault();
      _this2.clearAllProducts();
    });
  };
  _proto.addProduct = function addProduct(product) {
    var _this3 = this;
    this.products.push(product);
    this.saveProductsToLocalStorage();
    this.updateCompareUrl();
    var $el = $(this.renderItem(product)).hide();
    this.$productList.append($el);
    $el.show(this.animationTime, function () {
      _this3.$scope.removeClass('is-empty').fadeIn(_this3.animationTime);
    });
  };
  _proto.removeProduct = function removeProduct(id) {
    var _this4 = this;
    this.products = this.products.filter(function (item) {
      return item.id !== id;
    });
    this.saveProductsToLocalStorage();
    this.updateCompareUrl();
    var $el = this.$scope.find("[data-compare-product-item=" + id + "]");
    $el.fadeOut(this.animationTime, function () {
      $el.remove();
      if (_this4.products.length === 0) {
        _this4.$scope.addClass('is-empty').fadeOut(_this4.animationTime);
      }
    });
  };
  _proto.clearAllProducts = function clearAllProducts() {
    var _this5 = this;
    this.products = [];
    this.saveProductsToLocalStorage();
    this.updateCompareUrl();
    var $el = this.$scope.find('[data-compare-product-item]');
    $el.fadeOut(this.animationTime, function () {
      $el.remove();
      _this5.$scope.addClass('is-empty').fadeOut(_this5.animationTime);
    });
  };
  _proto.updateCompareUrl = function updateCompareUrl() {
    var path = this.products.map(function (product) {
      return product.id;
    }).join('/');
    this.$compareButton.attr('href', this.context.urls.compare + "/" + path);
  };
  _proto.renderItem = function renderItem(item) {
    return mustache__WEBPACK_IMPORTED_MODULE_0___default().render(compareListItemTmpl, Object.assign({}, item, {
      quick_view: this.context.compareAddonLang_quick_view,
      remove: this.context.compareAddonLang_remove
    }));
  };
  return CompareProducts;
}();
function compareProducts(context) {
  if (!singleton) {
    singleton = new CompareProducts(context);
  }
  return singleton;
}

/***/ },

/***/ "./assets/js/theme/compare.js"
/*!************************************!*\
  !*** ./assets/js/theme/compare.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Compare)
/* harmony export */ });
/* harmony import */ var _page_manager__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../page-manager */ "./assets/js/page-manager.js");
/* harmony import */ var _global_modal__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./global/modal */ "./assets/js/theme/global/modal.js");
/* harmony import */ var _papathemes_compare_products__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../papathemes/compare-products */ "./assets/js/papathemes/compare-products.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }


// Supermarket Mod
// import compareProducts from './global/compare-products';

var Compare = /*#__PURE__*/function (_PageManager) {
  function Compare() {
    return _PageManager.apply(this, arguments) || this;
  }
  _inheritsLoose(Compare, _PageManager);
  var _proto = Compare.prototype;
  _proto.onReady = function onReady() {
    var _this = this;
    // Supermarket Mod
    // compareProducts(this.context.urls);
    (0,_papathemes_compare_products__WEBPACK_IMPORTED_MODULE_2__["default"])(this.context);
    var message = this.context.compareRemoveMessage;
    $('body').on('click', '[data-comparison-remove]', function (event) {
      if (_this.context.comparisons.length <= 2) {
        (0,_global_modal__WEBPACK_IMPORTED_MODULE_1__.showAlertModal)(message);
        event.preventDefault();
      }
    });
  };
  return Compare;
}(_page_manager__WEBPACK_IMPORTED_MODULE_0__["default"]);


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9jb21wYXJlX2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBZ0M7QUFFaEMsSUFBSUMsU0FBUztBQUViLElBQU1DLGVBQWUsbW5DQWNwQjtBQUVELElBQU1DLG1CQUFtQixvbUJBTXhCO0FBQUMsSUFFSUMsZUFBZTtFQUNqQixTQUFBQSxnQkFBWUMsT0FBTyxFQUFFO0lBQUEsSUFBQUMsS0FBQTtJQUNqQixJQUFJLENBQUNELE9BQU8sR0FBR0EsT0FBTztJQUN0QixJQUFJLENBQUNFLGFBQWEsR0FBRyxHQUFHO0lBQ3hCLElBQUksQ0FBQ0MsS0FBSyxHQUFHQyxDQUFDLENBQUMsTUFBTSxDQUFDO0lBRXRCLElBQUksQ0FBQ0MsUUFBUSxHQUFHLElBQUksQ0FBQ0MsNEJBQTRCLENBQUMsQ0FBQyxJQUFJLEVBQUU7SUFFekQsSUFBSSxDQUFDQyxNQUFNLEdBQUdILENBQUMsQ0FBQ1Qsc0RBQWUsQ0FBQ0UsZUFBZSxFQUFFO01BQzdDWSxPQUFPLEVBQUVULE9BQU8sQ0FBQ1Usd0JBQXdCO01BQ3pDQyxTQUFTLEVBQUVYLE9BQU8sQ0FBQ1ksMEJBQTBCO01BQzdDQyxXQUFXLEVBQUUsU0FBYkEsV0FBV0EsQ0FBQTtRQUFBLE9BQVFaLEtBQUksQ0FBQ0ksUUFBUSxDQUFDUyxHQUFHLENBQUMsVUFBQUMsT0FBTztVQUFBLE9BQUlkLEtBQUksQ0FBQ2UsVUFBVSxDQUFDRCxPQUFPLENBQUM7UUFBQSxFQUFDLENBQUNFLElBQUksQ0FBQyxFQUFFLENBQUM7TUFBQTtJQUN0RixDQUFDLENBQUMsQ0FBQztJQUVILElBQUksSUFBSSxDQUFDWixRQUFRLENBQUNhLE1BQU0sS0FBSyxDQUFDLEVBQUU7TUFDNUIsSUFBSSxDQUFDWCxNQUFNLENBQUNZLFFBQVEsQ0FBQyxVQUFVLENBQUMsQ0FBQ0MsSUFBSSxDQUFDLENBQUM7SUFDM0MsQ0FBQyxNQUFNO01BQ0gsSUFBSSxDQUFDYixNQUFNLENBQUNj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RUFBRTtJQUNaQSxTQUFTLEdBQUcsSUFBSUcsZUFBZSxDQUFDQyxPQUFPLENBQUM7RUFDNUM7RUFDQSxPQUFPSixTQUFTO0FBQ3BCLEM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDbEwwQztBQUNNO0FBQ2hEO0FBQ0E7QUFDNkQ7QUFBQSxJQUV4Q2dGLE9BQU8sMEJBQUFDLFlBQUE7RUFBQSxTQUFBRCxRQUFBO0lBQUEsT0FBQUMsWUFBQSxDQUFBQyxLQUFBLE9BQUFDLFNBQUE7RUFBQTtFQUFBQyxjQUFBLENBQUFKLE9BQUEsRUFBQUMsWUFBQTtFQUFBLElBQUFoRCxNQUFBLEdBQUErQyxPQUFBLENBQUE5QyxTQUFBO0VBQUFELE1BQUEsQ0FDeEJvRCxPQUFPLEdBQVAsU0FBQUEsT0FBT0EsQ0FBQSxFQUFHO0lBQUEsSUFBQWhGLEtBQUE7SUFDTjtJQUNBO0lBQ0F3RSx3RUFBZSxDQUFDLElBQUksQ0FBQ3pFLE9BQU8sQ0FBQztJQUU3QixJQUFNa0YsT0FBTyxHQUFHLElBQUksQ0FBQ2xGLE9BQU8sQ0FBQ21GLG9CQUFvQjtJQUVqRC9FLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQ3NDLEVBQUUsQ0FBQyxPQUFPLEVBQUUsMEJBQTBCLEVBQUUsVUFBQUMsS0FBSyxFQUFJO01BQ3ZELElBQUkxQyxLQUFJLENBQUNELE9BQU8sQ0FBQ29GLFdBQVcsQ0FBQ2xFLE1BQU0sSUFBSSxDQUFDLEVBQUU7UUFDdEN5RCw2REFBYyxDQUFDTyxPQUFPLENBQUM7UUFDdkJ2QyxLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO01BQzFCO0lBQ0osQ0FBQyxDQUFDO0VBQ04sQ0FBQztFQUFBLE9BQUFnQyxPQUFBO0FBQUEsRUFkZ0NGLHFEQUFXIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcGFwYXRoZW1lcy1iZWF1dGlmeS8uL2Fzc2V0cy9qcy9wYXBhdGhlbWVzL2NvbXBhcmUtcHJvZHVjdHMuanMiLCJ3ZWJwYWNrOi8vcGFwYXRoZW1lcy1iZWF1dGlmeS8uL2Fzc2V0cy9qcy90aGVtZS9jb21wYXJlLmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBNdXN0YWNoZSBmcm9tICdtdXN0YWNoZSc7XG5cbmxldCBzaW5nbGV0b247XG5cbmNvbnN0IGNvbXBhcmVMaXN0VG1wbCA9IGBcbiAgICA8ZGl2IGNsYXNzPVwic3VwZXJtYXJrZXQtY29tcGFyZUxpc3QtcGFuZWwtd3JhcHBlciBpcy1lbXB0eVwiIGlkPVwic3VwZXJtYXJrZXRDb21wYXJlTGlzdFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3VwZXJtYXJrZXQtY29tcGFyZUxpc3QtcGFuZWxcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdXBlcm1hcmtldC1jb21wYXJlTGlzdC1wYW5lbC1ib2R5XCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1cGVybWFya2V0LWNvbXBhcmVMaXN0XCIgZGF0YS1jb21wYXJlLXByb2R1Y3QtbGlzdD57e3tyZW5kZXJJdGVtc319fTwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdXBlcm1hcmtldC1jb21wYXJlTGlzdC1hY3Rpb25zXCI+XG4gICAgICAgICAgICAgICAgICAgIDxhIGhyZWY9XCJ7e2NvbXBhcmVfdXJsfX1cIiBjbGFzcz1cImJ1dHRvbiBidXR0b24tLXByaW1hcnkgYnV0dG9uLS1zbWFsbCBidXR0b24tLWNvbXBhcmVcIiBkYXRhLWNvbXBhcmUtcHJvZHVjdC1idXR0b24+e3tjb21wYXJlfX08L2E+XG4gICAgICAgICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnV0dG9uIGJ1dHRvbi0tcGxhaW4gYnV0dG9uLS1zbWFsbCBidXR0b24tLWNsZWFyQWxsXCIgZGF0YS1jb21wYXJlLXByb2R1Y3QtY2xlYXJhbGw+e3tjbGVhcl9hbGx9fTwvYnV0dG9uPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ1dHRvbiBidXR0b24tLWNsb3NlXCIgZGF0YS1jb21wYXJlLXByb2R1Y3QtdG9nZ2xlPjxpIGNsYXNzPVwiZmEgZmEtY2hldnJvbi1kb3duXCI+PC9pPjxzcGFuIGNsYXNzPVwiaXMtc3JPbmx5XCI+Q2xvc2U8L3NwYW4+PC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ1dHRvbiBidXR0b24tLW9wZW5cIiBkYXRhLWNvbXBhcmUtcHJvZHVjdC10b2dnbGU+PGkgY2xhc3M9XCJmYSBmYS1jaGV2cm9uLXVwXCI+PC9pPjxzcGFuIGNsYXNzPVwiaXMtc3JPbmx5XCI+T3Blbjwvc3Bhbj48L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG5gO1xuXG5jb25zdCBjb21wYXJlTGlzdEl0ZW1UbXBsID0gYFxuICAgIDxkaXYgY2xhc3M9XCJzdXBlcm1hcmtldC1jb21wYXJlTGlzdC1pdGVtXCIgZGF0YS1jb21wYXJlLXByb2R1Y3QtaXRlbT1cInt7aWR9fVwiPlxuICAgICAgICA8aW1nIGNsYXNzPVwic3VwZXJtYXJrZXQtY29tcGFyZUxpc3QtaW1nXCIgc3JjPVwie3tpbWFnZX19XCIgYWx0PVwie3thbHR9fVwiIHRpdGxlPVwie3thbHR9fVwiPlxuICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInN1cGVybWFya2V0LWNvbXBhcmVMaXN0LXF1aWNrdmlldyBxdWlja3ZpZXdcIiBkYXRhLXByb2R1Y3QtaWQ9XCJ7e2lkfX1cIj48aSBjbGFzcz1cImZhIGZhLXNlYXJjaC1wbHVzXCI+PC9pPjxzcGFuIGNsYXNzPVwiaXMtc3JPbmx5XCI+e3txdWlja192aWV3fX08L3NwYW4+PC9idXR0b24+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwic3VwZXJtYXJrZXQtY29tcGFyZUxpc3QtcmVtb3ZlXCIgZGF0YS1jb21wYXJlLXByb2R1Y3QtcmVtb3ZlPVwie3tpZH19XCI+PGkgY2xhc3M9XCJmYSBmYS10cmFzaFwiPjwvaT48c3BhbiBjbGFzcz1cImlzLXNyT25seVwiPnt7cmVtb3ZlfX08L3NwYW4+PC9idXR0b24+XG4gICAgPC9kaXY+XG5gO1xuXG5jbGFzcyBDb21wYXJlUHJvZHVjdHMge1xuICAgIGNvbnN0cnVjdG9yKGNvbnRleHQpIHtcbiAgICAgICAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgICAgICAgdGhpcy5hbmltYXRpb25UaW1lID0gMzAwO1xuICAgICAgICB0aGlzLiRib2R5ID0gJCgnYm9keScpO1xuXG4gICAgICAgIHRoaXMucHJvZHVjdHMgPSB0aGlzLmxvYWRQcm9kdWN0c0Zyb21Mb2NhbFN0b3JhZ2UoKSB8fCBbXTtcblxuICAgICAgICB0aGlzLiRzY29wZSA9ICQoTXVzdGFjaGUucmVuZGVyKGNvbXBhcmVMaXN0VG1wbCwge1xuICAgICAgICAgICAgY29tcGFyZTogY29udGV4dC5jb21wYXJlQWRkb25MYW5nX2NvbXBhcmUsXG4gICAgICAgICAgICBjbGVhcl9hbGw6IGNvbnRleHQuY29tcGFyZUFkZG9uTGFuZ19jbGVhcl9hbGwsXG4gICAgICAgICAgICByZW5kZXJJdGVtczogKCkgPT4gdGhpcy5wcm9kdWN0cy5tYXAocHJvZHVjdCA9PiB0aGlzLnJlbmRlckl0ZW0ocHJvZHVjdCkpLmpvaW4oJycpLFxuICAgICAgICB9KSk7XG5cbiAgICAgICAgaWYgKHRoaXMucHJvZHVjdHMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICB0aGlzLiRzY29wZS5hZGRDbGFzcygnaXMtZW1wdHknKS5oaWRlKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLiRzY29wZS5yZW1vdmVDbGFzcygnaXMtZW1wdHknKS5zaG93KCk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLiRib2R5LmFwcGVuZCh0aGlzLiRzY29wZSk7XG5cbiAgICAgICAgdGhpcy4kcHJvZHVjdExpc3QgPSB0aGlzLiRzY29wZS5maW5kKCdbZGF0YS1jb21wYXJlLXByb2R1Y3QtbGlzdF0nKTtcbiAgICAgICAgdGhpcy4kY29tcGFyZUJ1dHRvbiA9IHRoaXMuJHNjb3BlLmZpbmQoJ1tkYXRhLWNvbXBhcmUtcHJvZHVjdC1idXR0b25dJyk7XG5cbiAgICAgICAgdGhpcy51cGRhdGVDb21wYXJlVXJsKCk7XG5cbiAgICAgICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgfVxuXG4gICAgbG9hZFByb2R1Y3RzRnJvbUxvY2FsU3RvcmFnZSgpIHtcbiAgICAgICAgaWYgKCF3aW5kb3cubG9jYWxTdG9yYWdlKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgcyA9IHdpbmRvdy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnY29tcGFyZVByb2R1Y3RzJyk7XG4gICAgICAgIGlmIChzKSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIHJldHVybiBKU09OLnBhcnNlKHMpO1xuICAgICAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBzYXZlUHJvZHVjdHNUb0xvY2FsU3RvcmFnZSgpIHtcbiAgICAgICAgaWYgKCF3aW5kb3cubG9jYWxTdG9yYWdlKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKCdjb21wYXJlUHJvZHVjdHMnLCBKU09OLnN0cmluZ2lmeSh0aGlzLnByb2R1Y3RzKSk7XG4gICAgfVxuXG4gICAgYmluZEV2ZW50cygpIHtcbiAgICAgICAgdGhpcy4kYm9keS5vbignY2xpY2snLCAnW2RhdGEtY29tcGFyZS1pZF0nLCBldmVudCA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgY29uc3QgJGVsID0gJChldmVudC5jdXJyZW50VGFyZ2V0KTtcbiAgICAgICAgICAgIGNvbnN0IGlkID0gTnVtYmVyKCRlbC5kYXRhKCdjb21wYXJlSWQnKSk7XG5cbiAgICAgICAgICAgIGlmICh0aGlzLnByb2R1Y3RzLmZpbHRlcihpdGVtID0+IGl0ZW0uaWQgPT09IGlkKS5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgICAgICB0aGlzLmFkZFByb2R1Y3Qoe1xuICAgICAgICAgICAgICAgICAgICBpbWFnZTogJGVsLmRhdGEoJ2NvbXBhcmVJbWFnZScpLFxuICAgICAgICAgICAgICAgICAgICBhbHQ6ICRlbC5kYXRhKCdjb21wYXJlVGl0bGUnKSxcbiAgICAgICAgICAgICAgICAgICAgaWQsXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHRoaXMuJHNjb3BlLnJlbW92ZUNsYXNzKCdpcy1jbG9zZWQnKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgdGhpcy4kc2NvcGUub24oJ2NsaWNrJywgJ1tkYXRhLWNvbXBhcmUtcHJvZHVjdC1yZW1vdmVdJywgZXZlbnQgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIGNvbnN0ICRlbCA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XG4gICAgICAgICAgICBjb25zdCBpZCA9IE51bWJlcigkZWwuZGF0YSgnY29tcGFyZVByb2R1Y3RSZW1vdmUnKSk7XG4gICAgICAgICAgICB0aGlzLnJlbW92ZVByb2R1Y3QoaWQpO1xuXG4gICAgICAgICAgICB0aGlzLiRzY29wZS5yZW1vdmVDbGFzcygnaXMtY2xvc2VkJyk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuJHNjb3BlLmZpbmQoJ1tkYXRhLWNvbXBhcmUtcHJvZHVjdC10b2dnbGVdJykub24oJ2NsaWNrJywgZXZlbnQgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIHRoaXMuJHNjb3BlLnRvZ2dsZUNsYXNzKCdpcy1jbG9zZWQnKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgdGhpcy4kc2NvcGUuZmluZCgnW2RhdGEtY29tcGFyZS1wcm9kdWN0LWNsZWFyYWxsXScpLm9uKCdjbGljaycsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICB0aGlzLmNsZWFyQWxsUHJvZHVjdHMoKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgYWRkUHJvZHVjdChwcm9kdWN0KSB7XG4gICAgICAgIHRoaXMucHJvZHVjdHMucHVzaChwcm9kdWN0KTtcbiAgICAgICAgdGhpcy5zYXZlUHJvZHVjdHNUb0xvY2FsU3RvcmFnZSgpO1xuICAgICAgICB0aGlzLnVwZGF0ZUNvbXBhcmVVcmwoKTtcblxuICAgICAgICBjb25zdCAkZWwgPSAkKHRoaXMucmVuZGVySXRlbShwcm9kdWN0KSkuaGlkZSgpO1xuXG4gICAgICAgIHRoaXMuJHByb2R1Y3RMaXN0LmFwcGVuZCgkZWwpO1xuXG4gICAgICAgICRlbC5zaG93KHRoaXMuYW5pbWF0aW9uVGltZSwgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy4kc2NvcGUucmVtb3ZlQ2xhc3MoJ2lzLWVtcHR5JykuZmFkZUluKHRoaXMuYW5pbWF0aW9uVGltZSk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHJlbW92ZVByb2R1Y3QoaWQpIHtcbiAgICAgICAgdGhpcy5wcm9kdWN0cyA9IHRoaXMucHJvZHVjdHMuZmlsdGVyKGl0ZW0gPT4gaXRlbS5pZCAhPT0gaWQpO1xuICAgICAgICB0aGlzLnNhdmVQcm9kdWN0c1RvTG9jYWxTdG9yYWdlKCk7XG4gICAgICAgIHRoaXMudXBkYXRlQ29tcGFyZVVybCgpO1xuXG4gICAgICAgIGNvbnN0ICRlbCA9IHRoaXMuJHNjb3BlLmZpbmQoYFtkYXRhLWNvbXBhcmUtcHJvZHVjdC1pdGVtPSR7aWR9XWApO1xuICAgICAgICAkZWwuZmFkZU91dCh0aGlzLmFuaW1hdGlvblRpbWUsICgpID0+IHtcbiAgICAgICAgICAgICRlbC5yZW1vdmUoKTtcblxuICAgICAgICAgICAgaWYgKHRoaXMucHJvZHVjdHMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICAgICAgdGhpcy4kc2NvcGUuYWRkQ2xhc3MoJ2lzLWVtcHR5JykuZmFkZU91dCh0aGlzLmFuaW1hdGlvblRpbWUpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBjbGVhckFsbFByb2R1Y3RzKCkge1xuICAgICAgICB0aGlzLnByb2R1Y3RzID0gW107XG4gICAgICAgIHRoaXMuc2F2ZVByb2R1Y3RzVG9Mb2NhbFN0b3JhZ2UoKTtcbiAgICAgICAgdGhpcy51cGRhdGVDb21wYXJlVXJsKCk7XG5cbiAgICAgICAgY29uc3QgJGVsID0gdGhpcy4kc2NvcGUuZmluZCgnW2RhdGEtY29tcGFyZS1wcm9kdWN0LWl0ZW1dJyk7XG4gICAgICAgICRlbC5mYWRlT3V0KHRoaXMuYW5pbWF0aW9uVGltZSwgKCkgPT4ge1xuICAgICAgICAgICAgJGVsLnJlbW92ZSgpO1xuICAgICAgICAgICAgdGhpcy4kc2NvcGUuYWRkQ2xhc3MoJ2lzLWVtcHR5JykuZmFkZU91dCh0aGlzLmFuaW1hdGlvblRpbWUpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICB1cGRhdGVDb21wYXJlVXJsKCkge1xuICAgICAgICBjb25zdCBwYXRoID0gdGhpcy5wcm9kdWN0cy5tYXAocHJvZHVjdCA9PiBwcm9kdWN0LmlkKS5qb2luKCcvJyk7XG4gICAgICAgIHRoaXMuJGNvbXBhcmVCdXR0b24uYXR0cignaHJlZicsIGAke3RoaXMuY29udGV4dC51cmxzLmNvbXBhcmV9LyR7cGF0aH1gKTtcbiAgICB9XG5cbiAgICByZW5kZXJJdGVtKGl0ZW0pIHtcbiAgICAgICAgcmV0dXJuIE11c3RhY2hlLnJlbmRlcihjb21wYXJlTGlzdEl0ZW1UbXBsLCB7XG4gICAgICAgICAgICAuLi5pdGVtLFxuICAgICAgICAgICAgcXVpY2tfdmlldzogdGhpcy5jb250ZXh0LmNvbXBhcmVBZGRvbkxhbmdfcXVpY2tfdmlldyxcbiAgICAgICAgICAgIHJlbW92ZTogdGhpcy5jb250ZXh0LmNvbXBhcmVBZGRvbkxhbmdfcmVtb3ZlLFxuICAgICAgICB9KTtcbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGNvbXBhcmVQcm9kdWN0cyhjb250ZXh0KSB7XG4gICAgaWYgKCFzaW5nbGV0b24pIHtcbiAgICAgICAgc2luZ2xldG9uID0gbmV3IENvbXBhcmVQcm9kdWN0cyhjb250ZXh0KTtcbiAgICB9XG4gICAgcmV0dXJuIHNpbmdsZXRvbjtcbn1cbiIsImltcG9ydCBQYWdlTWFuYWdlciBmcm9tICcuLi9wYWdlLW1hbmFnZXInO1xuaW1wb3J0IHsgc2hvd0FsZXJ0TW9kYWwgfSBmcm9tICcuL2dsb2JhbC9tb2RhbCc7XG4vLyBTdXBlcm1hcmtldCBNb2Rcbi8vIGltcG9ydCBjb21wYXJlUHJvZHVjdHMgZnJvbSAnLi9nbG9iYWwvY29tcGFyZS1wcm9kdWN0cyc7XG5pbXBvcnQgY29tcGFyZVByb2R1Y3RzIGZyb20gJy4uL3BhcGF0aGVtZXMvY29tcGFyZS1wcm9kdWN0cyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbXBhcmUgZXh0ZW5kcyBQYWdlTWFuYWdlciB7XG4gICAgb25SZWFkeSgpIHtcbiAgICAgICAgLy8gU3VwZXJtYXJrZXQgTW9kXG4gICAgICAgIC8vIGNvbXBhcmVQcm9kdWN0cyh0aGlzLmNvbnRleHQudXJscyk7XG4gICAgICAgIGNvbXBhcmVQcm9kdWN0cyh0aGlzLmNvbnRleHQpO1xuXG4gICAgICAgIGNvbnN0IG1lc3NhZ2UgPSB0aGlzLmNvbnRleHQuY29tcGFyZVJlbW92ZU1lc3NhZ2U7XG5cbiAgICAgICAgJCgnYm9keScpLm9uKCdjbGljaycsICdbZGF0YS1jb21wYXJpc29uLXJlbW92ZV0nLCBldmVudCA9PiB7XG4gICAgICAgICAgICBpZiAodGhpcy5jb250ZXh0LmNvbXBhcmlzb25zLmxlbmd0aCA8PSAyKSB7XG4gICAgICAgICAgICAgICAgc2hvd0FsZXJ0TW9kYWwobWVzc2FnZSk7XG4gICAgICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxufVxuIl0sIm5hbWVzIjpbIk11c3RhY2hlIiwic2luZ2xldG9uIiwiY29tcGFyZUxpc3RUbXBsIiwiY29tcGFyZUxpc3RJdGVtVG1wbCIsIkNvbXBhcmVQcm9kdWN0cyIsImNvbnRleHQiLCJfdGhpcyIsImFuaW1hdGlvblRpbWUiLCIkYm9keSIsIiQiLCJwcm9kdWN0cyIsImxvYWRQcm9kdWN0c0Zyb21Mb2NhbFN0b3JhZ2UiLCIkc2NvcGUiLCJyZW5kZXIiLCJjb21wYXJlIiwiY29tcGFyZUFkZG9uTGFuZ19jb21wYXJlIiwiY2xlYXJfYWxsIiwiY29tcGFyZUFkZG9uTGFuZ19jbGVhcl9hbGwiLCJyZW5kZXJJdGVtcyIsIm1hcCIsInByb2R1Y3QiLCJyZW5kZXJJdGVtIiwiam9pbiIsImxlbmd0aCIsImFkZENsYXNzIiwiaGlkZSIsInJlbW92ZUNsYXNzIiwic2hvdyIsImFwcGVuZCIsIiRwcm9kdWN0TGlzdCIsImZpbmQiLCIkY29tcGFyZUJ1dHRvbiIsInVwZGF0ZUNvbXBhcmVVcmwiLCJiaW5kRXZlbnRzIiwiX3Byb3RvIiwicHJvdG90eXBlIiwid2luZG93IiwibG9jYWxTdG9yYWdlIiwicyIsImdldEl0ZW0iLCJKU09OIiwicGFyc2UiLCJlIiwic2F2ZVByb2R1Y3RzVG9Mb2NhbFN0b3JhZ2UiLCJzZXRJdGVtIiwic3RyaW5naWZ5IiwiX3RoaXMyIiwib24iLCJldmVudCIsInByZXZlbnREZWZhdWx0IiwiJGVsIiwiY3VycmVudFRhcmdldCIsImlkIiwiTnVtYmVyIiwiZGF0YSIsImZpbHRlciIsIml0ZW0iLCJhZGRQcm9kdWN0IiwiaW1hZ2UiLCJhbHQiLCJyZW1vdmVQcm9kdWN0IiwidG9nZ2xlQ2xhc3MiLCJjbGVhckFsbFByb2R1Y3RzIiwiX3RoaXMzIiwicHVzaCIsImZhZGVJbiIsIl90aGlzNCIsImZhZGVPdXQiLCJyZW1vdmUiLCJfdGhpczUiLCJwYXRoIiwiYXR0ciIsInVybHMiLCJPYmplY3QiLCJhc3NpZ24iLCJxdWlja192aWV3IiwiY29tcGFyZUFkZG9uTGFuZ19xdWlja192aWV3IiwiY29tcGFyZUFkZG9uTGFuZ19yZW1vdmUiLCJjb21wYXJlUHJvZHVjdHMiLCJQYWdlTWFuYWdlciIsInNob3dBbGVydE1vZGFsIiwiQ29tcGFyZSIsIl9QYWdlTWFuYWdlciIsImFwcGx5IiwiYXJndW1lbnRzIiwiX2luaGVyaXRzTG9vc2UiLCJvblJlYWR5IiwibWVzc2FnZSIsImNvbXBhcmVSZW1vdmVNZXNzYWdlIiwiY29tcGFyaXNvbnMiLCJkZWZhdWx0Il0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=
