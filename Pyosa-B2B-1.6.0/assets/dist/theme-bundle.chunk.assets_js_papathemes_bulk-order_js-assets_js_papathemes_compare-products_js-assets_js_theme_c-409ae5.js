(self["webpackChunkpapathemes_beautify"] = self["webpackChunkpapathemes_beautify"] || []).push([["assets_js_papathemes_bulk-order_js-assets_js_papathemes_compare-products_js-assets_js_theme_c-409ae5"],{

/***/ "./assets/js/beautify/shop-by-price-slider.js"
/*!****************************************************!*\
  !*** ./assets/js/beautify/shop-by-price-slider.js ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
var ShopByPriceSlider = /*#__PURE__*/function () {
  function ShopByPriceSlider($scope) {
    var _this = this;
    if ($scope.data('beautifyShopByPriceSliderInstance')) {
      return;
    }
    $scope.data('beautifyShopByPriceSliderInstance', this);
    this.onPriceInput = this.onPriceInput.bind(this);
    this.$scope = $scope;
    this.$slider = $('[data-slider]', $scope);
    this.$min = $('input[name="min_price"], input[data-input-min]', $scope);
    this.$max = $('input[name="max_price"], input[data-input-max]', $scope);
    this.$cancel = $('[data-cancel]', $scope);
    this.$clear = $('[data-clear]', $scope);
    this.$form = $('form', $scope).not('[data-faceted-search-range]'); // exclude faceted form
    this.$apply = $('[data-apply]', $scope);
    this.shopByPrice = $scope.data('beautifyShopByPrice');
    var min = this.shopByPrice[0].low.value;
    var max = this.shopByPrice[this.shopByPrice.length - 1].high.value;
    var params = new URLSearchParams(window.location.search);
    var values = [params.get('price_min') || params.get('min_price') || min, params.get('price_max') || params.get('max_price') || max];
    if (params.has('price_min') || params.has('min_price') || params.has('price_max') || params.has('max_price')) {
      this.$clear.show();
    } else {
      this.$clear.hide();
    }
    this.originalValues = values;
    this.$slider.slider({
      range: true,
      min: min,
      max: max,
      values: values,
      slide: function slide(event, ui) {
        _this.$min.val(ui.values[0]);
        _this.$max.val(ui.values[1]);
        if (ui.values[0] != _this.originalValues[0] || ui.values[1] != _this.originalValues[1]) {
          _this.$cancel.show();
        }
      }
    });
    this.$min.attr({
      min: min,
      max: max,
      value: params.get('price_min') || params.get('min_price') || ''
    }).on('input', this.onPriceInput);
    this.$max.attr({
      min: min,
      max: max,
      value: params.get('price_max') || params.get('max_price') || ''
    }).on('input', this.onPriceInput);
    this.$cancel.on('click', function () {
      event.preventDefault();
      _this.$slider.slider('values', _this.originalValues);
      _this.$min.val(_this.originalValues[0]);
      _this.$max.val(_this.originalValues[1]);
      _this.$cancel.hide();
    });
    this.$form.on('submit', function (event) {
      event.preventDefault();
      _this.apply();
    });
    this.$apply.on('click', function (event) {
      event.preventDefault();
      _this.apply();
    });
  }
  var _proto = ShopByPriceSlider.prototype;
  _proto.apply = function apply() {
    var _this$$slider$slider = this.$slider.slider('values'),
      slideMin = _this$$slider$slider[0],
      slideMax = _this$$slider$slider[1];
    var min = Number(this.$min.val()) || slideMin;
    var max = Number(this.$max.val()) || slideMax;
    var params = new URLSearchParams(window.location.search);
    params.set('price_min', min);
    params.set('price_max', max);
    window.location = window.location.pathname + "?" + params.toString();
  };
  _proto.onPriceInput = function onPriceInput(event) {
    var val = Number(event.target.value) || 0;
    var min = Number(this.$min.prop('min')) || 0;
    var max = Number(this.$min.prop('max')) || 0;
    var curMin = Number(this.$min.val()) || this.originalValues[0];
    var curMax = Number(this.$max.val()) || this.originalValues[1];
    if (val < min) {
      val = min;
    }
    if (val > max) {
      val = max;
    }
    if (this.$min.is(event.target) && curMax > 0 && val > curMax) {
      val = curMax;
    }
    if (this.$max.is(event.target) && curMin > 0 && val < curMin) {
      val = curMin;
    }
    event.target.value = val;
    var newMin = Number(this.$min.val()) || this.originalValues[0];
    var newMax = Number(this.$max.val()) || this.originalValues[1];
    this.$slider.slider('values', [newMin, newMax]);
    if (newMin != this.originalValues[0] || newMax != this.originalValues[1]) {
      this.$cancel.show();
    } else {
      this.$cancel.hide();
    }
  };
  return ShopByPriceSlider;
}();
/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__(selector) {
  if (selector === void 0) {
    selector = '[data-beautify-shop-by-price]';
  }
  $(selector).each(function (i, el) {
    return new ShopByPriceSlider($(el));
  });
}

/***/ },

/***/ "./assets/js/papathemes/action-bar.js"
/*!********************************************!*\
  !*** ./assets/js/papathemes/action-bar.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ actionBarFactory)
/* harmony export */ });
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var url__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! url */ "./node_modules/url/url.js");
/* harmony import */ var _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../theme/common/utils/url-utils */ "./assets/js/theme/common/utils/url-utils.js");



var instantloadBinded = false;
var actionBar;
function removeModeClass(index, className) {
  return (className.match(/(^|\s)mode-\S+/g) || []).join(' ');
}
var ActionBar = /*#__PURE__*/function () {
  function ActionBar(options) {
    if (options === void 0) {
      options = {};
    }
    // console.log('actionbar constructor');
    this.onModeChange = this.onModeChange.bind(this);
    this.options = options;
    this.init();
  }
  var _proto = ActionBar.prototype;
  _proto.init = function init() {
    this.$sortBy = jquery__WEBPACK_IMPORTED_MODULE_0___default()('[data-sort-by]');
    if (!this.$sortBy.length) {
      return;
    }
    var $limit = this.$sortBy.find('[name=limit]');
    var $mode = this.$sortBy.find('input[name=mode]');
    var url = url__WEBPACK_IMPORTED_MODULE_1__.parse(window.location.href, true);
    if (url.query.limit) {
      $limit.val(url.query.limit);
    }
    if (url.query.mode) {
      $mode.prop('checked', false).filter("[value=" + url.query.mode + "]").prop('checked', true);
    }

    // Stop action bar if the page is category bulk order custom template
    var $body = jquery__WEBPACK_IMPORTED_MODULE_0___default()('body');
    if ($body.hasClass('supermarket-page--pages-custom-category-bulk-order') || $body.hasClass('supermarket-page--pages-custom-brand-bulk-order')) {
      return;
    }
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('#product-listing-container').removeClass(removeModeClass).addClass("mode-" + $mode.filter(':checked').val());
    this.unbindEvents();
    this.bindEvents();
  };
  _proto.reinit = function reinit(newOptions) {
    // console.log('actionbar reinit');
    if (newOptions) {
      this.options = newOptions;
    }
    this.init();
  };
  _proto.destroy = function destroy() {
    // console.log('actionbar destroyed');
    this.unbindEvents();
  };
  _proto.bindEvents = function bindEvents() {
    this.$sortBy.find('input[name=mode]').on('change', this.onModeChange);
  };
  _proto.unbindEvents = function unbindEvents() {
    this.$sortBy.find('input[name=mode]').off('change', this.onModeChange);
  };
  _proto.onModeChange = function onModeChange(event) {
    event.preventDefault();
    var mode = jquery__WEBPACK_IMPORTED_MODULE_0___default()(event.target).val();
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('#product-listing-container').removeClass(removeModeClass).addClass("mode-" + mode);
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('#product-listing-container .pagination-link').each(function (i, el) {
      var $a = jquery__WEBPACK_IMPORTED_MODULE_0___default()(el);
      var url = _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_2__["default"].replaceParams($a.attr('href'), {
        mode: mode
      });
      $a.attr('href', url);
    });
    var url = url__WEBPACK_IMPORTED_MODULE_1__.parse(window.location.href, true);
    url.query.mode = mode;
    window.history.pushState({}, document.title, url__WEBPACK_IMPORTED_MODULE_1__.format({
      pathname: url.pathname,
      search: _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_2__["default"].buildQueryString(url.query)
    }));
  };
  return ActionBar;
}();
/**
 * Call this function when:
 * - Page is loaded
 * - Ajax page returned
 */
function actionBarFactory(options) {
  if (actionBar) {
    actionBar.reinit(options);
  } else {
    actionBar = new ActionBar(options);
  }

  // Destroy actionBar when loading new page
  if (!instantloadBinded) {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('body').on('beforeload.instantload', function () {
      if (actionBar) {
        actionBar.destroy();
        actionBar = null;
      }
    });
    instantloadBinded = true;
  }
}

/***/ },

/***/ "./assets/js/papathemes/bulk-order.js"
/*!********************************************!*\
  !*** ./assets/js/papathemes/bulk-order.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BulkOrder: () => (/* binding */ BulkOrder),
/* harmony export */   "default": () => (/* binding */ bulkOrderFactory)
/* harmony export */ });
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _theme_global_sweet_alert__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../theme/global/sweet-alert */ "./assets/js/theme/global/sweet-alert.js");
/* harmony import */ var _theme_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./theme-utils */ "./assets/js/papathemes/theme-utils.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }





//
// https://javascript.info/task/delay-promise
//
function delay(ms) {
  return new Promise(function (resolve) {
    return setTimeout(resolve, ms);
  });
}

//
// https://hackernoon.com/functional-javascript-resolving-promises-sequentially-7aac18c4431e
//
function promiseSerial(funcs) {
  return funcs.reduce(function (promise, func) {
    return promise.then(function (result) {
      return func().then(Array.prototype.concat.bind(result));
    });
  }, Promise.resolve([]));
}
var BulkOrder = /*#__PURE__*/function () {
  function BulkOrder(context, $scope) {
    var _this = this;
    this.context = context || {};
    this.$body = jquery__WEBPACK_IMPORTED_MODULE_0___default()('body');
    this.$scope = $scope;
    this.itemCount = 0;
    this.progressCurrent = 0;
    this.progressTotal = 0;
    this.onQuantityChange = this.onQuantityChange.bind(this);
    this.onQuantityButtonClick = this.onQuantityButtonClick.bind(this);
    this.onProductAdded = this.onProductAdded.bind(this);
    this.onAddAllClick = this.onAddAllClick.bind(this);
    this.onCartQtyChange = this.onCartQtyChange.bind(this);
    this.onProgressPopupCloseClick = this.onProgressPopupCloseClick.bind(this);
    this.reinit();

    // Supermarket
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('body').on('beforeload.instantload', function () {
      return _this.unbindEvents();
    });
  }
  var _proto = BulkOrder.prototype;
  _proto.reinit = function reinit() {
    this.$progressPopup = jquery__WEBPACK_IMPORTED_MODULE_0___default()('.bulkOrder-progressModal', this.$scope);
    this.$progressBar = jquery__WEBPACK_IMPORTED_MODULE_0___default()('.progressBar', this.$progressPopup);
    this.$progressPopupCurrent = jquery__WEBPACK_IMPORTED_MODULE_0___default()('.bulkOrder-progressModal-current', this.$scope);
    this.$progressPopupActions = jquery__WEBPACK_IMPORTED_MODULE_0___default()('.bulkOrder-progressModal-actions', this.$scope);
    this.$progressPopupClose = jquery__WEBPACK_IMPORTED_MODULE_0___default()('[data-close]', this.$scope);
    this.unbindEvents();
    this.bindEvents();
    this.calculate();
    if (this.context.cartId) {
      this.updateQtyInCart();
    }
  };
  _proto.bindEvents = function bindEvents() {
    this.$scope.on('change', '[data-bulkorder-qty-id]', this.onQuantityChange);
    this.$scope.on('click', '[data-quantity-change] button', this.onQuantityButtonClick);
    this.$scope.on('click', '[data-bulkorder-add-all]', this.onAddAllClick);
    this.$body.on('ajax-addtocart-item-added', this.onProductAdded);
    this.$body.on('cart-quantity-update', this.onCartQtyChange);
    this.$progressPopupClose.on('click', this.onProgressPopupCloseClick);
  };
  _proto.unbindEvents = function unbindEvents() {
    this.$scope.off('change', '[data-bulkorder-qty-id]', this.onQuantityChange);
    this.$scope.off('click', '[data-quantity-change] button', this.onQuantityButtonClick);
    this.$scope.off('click', '[data-bulkorder-add-all]', this.onAddAllClick);
    this.$body.off('ajax-addtocart-item-added', this.onProductAdded);
    this.$body.off('cart-quantity-update', this.onCartQtyChange);
    this.$progressPopupClose.off('click', this.onProgressPopupCloseClick);
  };
  _proto.onProgressPopupCloseClick = function onProgressPopupCloseClick(event) {
    event.preventDefault();
    this.hideProgressPopup();
  };
  _proto.onCartQtyChange = function onCartQtyChange() {
    this.updateQtyInCart();
  };
  _proto.showProgressPopup = function showProgressPopup() {
    this.$progressPopupActions.addClass('u-hiddenVisually');
    this.$progressPopup.addClass('is-open');
  };
  _proto.hideProgressPopup = function hideProgressPopup() {
    this.$progressPopupCurrent.css('width', 0);
    this.$progressPopupActions.addClass('u-hiddenVisually');
    this.$progressPopup.removeClass('is-open');
  };
  _proto.updateProgressPopup = function updateProgressPopup() {
    if (this.progressTotal > 0) {
      this.$progressPopupCurrent.css('width', this.progressCurrent / this.progressTotal * 100 + "%");
    } else {
      this.$progressPopupCurrent.css('width', 0);
    }
  };
  _proto.showProgressPopupActions = function showProgressPopupActions() {
    this.$progressPopupActions.removeClass('u-hiddenVisually');
  };
  _proto.showProgressBar = function showProgressBar() {
    this.$progressBar.removeClass('u-hiddenVisually');
  };
  _proto.hideProgressBar = function hideProgressBar() {
    this.$progressBar.addClass('u-hiddenVisually');
  };
  _proto.onAddAllClick = function onAddAllClick(event) {
    event.preventDefault();
    if (this.itemCount === 0) {
      _theme_global_sweet_alert__WEBPACK_IMPORTED_MODULE_2__["default"].fire({
        text: this.context.bulkOrderEnterQty || 'Please enter product quantity',
        icon: 'error'
      });
      return;
    }
    this.addAllProducts();
  };
  _proto.onProductAdded = function onProductAdded(event, productId) {
    this.$scope.find("[data-bulkorder-qty-id='" + productId + "']").val(0);
    this.calculate();
  };
  _proto.onQuantityButtonClick = function onQuantityButtonClick(event) {
    event.preventDefault();
    var $target = jquery__WEBPACK_IMPORTED_MODULE_0___default()(event.currentTarget);
    var $input = $target.closest('[data-quantity-change]').find('input');
    var quantityMin = parseInt($input.data('quantityMin'), 10);
    var quantityMax = parseInt($input.data('quantityMax'), 10);
    var qty = parseInt($input.val(), 10);

    // If action is incrementing
    if ($target.data('action') === 'inc') {
      // If quantity max option is set
      if (quantityMax > 0) {
        // Check quantity does not exceed max
        if (qty + 1 <= quantityMax) {
          qty++;
        }
      } else {
        qty++;
      }
    } else if (qty > 0) {
      // If quantity min option is set
      if (quantityMin > 0) {
        // Check quantity does not fall below min
        if (qty - 1 >= quantityMin) {
          qty--;
        } else {
          qty = 0;
        }
      } else {
        qty--;
      }
    }
    $input.val(qty);
    if (qty <= 0) {
      this.clearErrorMsg($input[0]);
    }
    this.calculate();
  };
  _proto.onQuantityChange = function onQuantityChange(event) {
    var qty = parseInt(event.currentTarget.value, 10);
    if (qty <= 0) {
      this.clearErrorMsg(event.currentTarget);
    }
    this.calculate();
  };
  _proto.clearErrorMsg = function clearErrorMsg(input) {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(input).closest('.card').find('[data-bulkorder-options] .alertBox').remove();
  };
  _proto.calculate = function calculate() {
    var _this2 = this;
    var total = 0;
    var count = 0;
    var money;
    this.$scope.find('[data-bulkorder-qty-id]').each(function (i, el) {
      var $input = jquery__WEBPACK_IMPORTED_MODULE_0___default()(el);
      var qty = parseInt($input.val(), 10);
      var productId = $input.data('bulkorderQtyId');
      var $price = _this2.$scope.find("[data-bulkorder-price-id='" + productId + "']");
      var priceVal = parseFloat($price.data('bulkorderPriceValue'));
      var priceFmt = $price.data('bulkorderPriceFormatted');
      var subtotal = priceVal ? Math.round(priceVal * qty * 100) / 100 : 0;
      var $subtotal = _this2.$scope.find("[data-bulkorder-subtotal-id='" + productId + "']");
      if (priceFmt) {
        money = (0,_theme_utils__WEBPACK_IMPORTED_MODULE_3__.extractMoney)(priceFmt);
      }
      $subtotal.html(priceFmt ? (0,_theme_utils__WEBPACK_IMPORTED_MODULE_3__.currencyFormat)(subtotal, money) : '');
      total += subtotal;
      count += qty;
    });
    this.itemCount = count;
    this.$scope.find('[data-bulkorder-total-count]').html(count);
    this.$scope.find('[data-bulkorder-total-amount]').html((0,_theme_utils__WEBPACK_IMPORTED_MODULE_3__.currencyFormat)(Math.round(total * 100) / 100, money));
  };
  _proto.addAllProducts = function addAllProducts() {
    var _this3 = this;
    var valid = true;

    // check products which have options much choose options before add to cart
    this.$scope.find('[data-bulkorder-options]').each(function (i, el) {
      var $el = jquery__WEBPACK_IMPORTED_MODULE_0___default()(el);
      var qty = Number($el.closest('.card').find('[data-bulkorder-qty-id]').val()) || 0;
      if (qty > 0 && $el.find('form').length === 0) {
        $el.html("\n                    <div class=\"alertBox alertBox--error\">\n                        <div class=\"alertBox-column alertBox-icon\">\n                            <icon glyph=\"ic-error\" class=\"icon\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\"><path d=\"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z\"></path></svg></icon>\n                        </div>\n                        <p class=\"alertBox-column alertBox-message\">\n                            <span>" + _this3.context.bulkOrderChooseOptions + "</span>\n                        </p>\n                    </div>\n                ");
        $el.find('.alertBox').hide().fadeIn(300);
        valid = false;
      }
    });
    if (!valid) return;
    var promises = [];
    this.progressCurrent = 0;
    this.$scope.find('[data-bulkorder-qty-id]').each(function (i, el) {
      var $input = jquery__WEBPACK_IMPORTED_MODULE_0___default()(el);
      var qty = parseInt($input.val(), 10);
      var productId = $input.data('bulkorderQtyId');
      var form = $input.closest('.card').find('[data-bulkorder-options] form')[0];
      if (qty > 0) {
        promises.push(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
          return _regenerator().w(function (_context) {
            while (1) switch (_context.n) {
              case 0:
                _this3.progressCurrent++;
                _this3.updateProgressPopup();
                _context.n = 1;
                return _this3.addProduct(productId, qty, form);
              case 1:
                // eslint-disable-line no-unused-expressions

                $input.val(0);
                _this3.calculate();

                // wait 1s before adding to cart a new item in order to avoid request failed.
                _context.n = 2;
                return delay(1000);
              case 2:
                return _context.a(2);
            }
          }, _callee);
        })));
      }
    });
    this.progressTotal = promises.length;
    this.showProgressPopup();
    this.showProgressBar();
    promiseSerial(promises).then(function () {
      _this3.showProgressPopupActions();
      _this3.hideProgressBar();
      // this.updateQtyInCart();
      _this3.updateCartCounter();
    });
  };
  _proto.addProduct = /*#__PURE__*/function () {
    var _addProduct = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(productId, qty, form) {
      var _this4 = this;
      var formData, promise;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (form === void 0) {
              form = undefined;
            }
            if (!(window.FormData === undefined)) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            formData = new FormData(form || undefined);
            formData.set('product_id', productId);
            formData.set('qty[]', qty);
            promise = new Promise(function (resolve) {
              _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__["default"].api.cart.itemAdd(formData, function (err, response) {
                var _response$data, _response$data2;
                var errorMessage = err || response.data.error;
                if (response != null && (_response$data = response.data) != null && (_response$data = _response$data.error) != null && _response$data.minqty) {
                  errorMessage = _this4.context.txtMinQty.replace('%qty%', response.data.error.minqty);
                }
                if (response != null && (_response$data2 = response.data) != null && (_response$data2 = _response$data2.error) != null && _response$data2.maxqty) {
                  errorMessage = _this4.context.txtMaxQty.replace('%qty%', response.data.error.maxqty);
                }

                // Guard statement
                if (errorMessage) {
                  // Strip the HTML from the error message
                  var tmp = document.createElement('DIV');
                  tmp.innerHTML = errorMessage;
                  alert(tmp.textContent || tmp.innerText);
                }
                resolve();
              });
            });
            _context2.n = 2;
            return promise;
          case 2:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    function addProduct(_x, _x2, _x3) {
      return _addProduct.apply(this, arguments);
    }
    return addProduct;
  }();
  _proto.updateQtyInCart = function updateQtyInCart() {
    var _this5 = this;
    jquery__WEBPACK_IMPORTED_MODULE_0___default().get('/api/storefront/cart', function (data) {
      if (!data.length) {
        return;
      }
      var qtys = {};
      data[0].lineItems.physicalItems.forEach(function (item) {
        if (typeof qtys[item.productId] !== 'undefined') {
          qtys[item.productId] += item.quantity;
        } else {
          qtys[item.productId] = item.quantity;
        }
      });
      jquery__WEBPACK_IMPORTED_MODULE_0___default()('[data-bulkorder-cart-qty-id]', _this5.$scope).each(function (i, el) {
        var $el = jquery__WEBPACK_IMPORTED_MODULE_0___default()(el);
        var productId = parseInt($el.data('bulkorderCartQtyId'), 10);
        if (qtys[productId]) {
          $el.html(qtys[productId]);
          $el.closest('._qtyInCartWrapper').show();
        } else {
          $el.html('0');
          $el.closest('._qtyInCartWrapper').hide();
        }
      });
    });
  };
  _proto.updateCartCounter = function updateCartCounter() {
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__["default"].api.cart.getContent({
      template: 'cart/preview'
    }, function (err, resp) {
      if (err) {
        return;
      }

      // Update cart counter
      var $body = jquery__WEBPACK_IMPORTED_MODULE_0___default()('body');
      var $cartQuantity = jquery__WEBPACK_IMPORTED_MODULE_0___default()('[data-cart-quantity]', resp);
      var $cartCounter = jquery__WEBPACK_IMPORTED_MODULE_0___default()('.navUser-action .cart-count');
      var quantity = $cartQuantity.data('cart-quantity') || 0;
      $cartCounter.addClass('cart-count--positive');
      $body.trigger('cart-quantity-update', quantity);
    });
  };
  return BulkOrder;
}();
function bulkOrderFactory(context, selector) {
  if (context === void 0) {
    context = null;
  }
  if (selector === void 0) {
    selector = '#product-listing-container';
  }
  var $selector = jquery__WEBPACK_IMPORTED_MODULE_0___default()(selector);
  var bulkOrder = $selector.data('bulkOrderInstance');
  if (!(bulkOrder instanceof BulkOrder)) {
    bulkOrder = new BulkOrder(context, $selector);
    $selector.data('bulkOrderInstance', bulkOrder);
  }
  return bulkOrder;
}

/***/ },

/***/ "./assets/js/papathemes/compare-products.js"
/*!**************************************************!*\
  !*** ./assets/js/papathemes/compare-products.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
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

/***/ "./assets/js/theme/catalog.js"
/*!************************************!*\
  !*** ./assets/js/theme/catalog.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CatalogPage)
/* harmony export */ });
/* harmony import */ var _page_manager__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../page-manager */ "./assets/js/page-manager.js");
/* harmony import */ var _common_utils_url_utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./common/utils/url-utils */ "./assets/js/theme/common/utils/url-utils.js");
/* harmony import */ var url__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! url */ "./node_modules/url/url.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }



var CatalogPage = /*#__PURE__*/function (_PageManager) {
  function CatalogPage() {
    return _PageManager.apply(this, arguments) || this;
  }
  _inheritsLoose(CatalogPage, _PageManager);
  var _proto = CatalogPage.prototype;
  _proto.onSortBySubmit = function onSortBySubmit(event, currentTarget) {
    var url = url__WEBPACK_IMPORTED_MODULE_2__.parse(window.location.href, true);
    /* MOD by papathemes - supermarket
    ---
    const queryParams = $(currentTarget).serialize().split('=');
     url.query[queryParams[0]] = queryParams[1];
    ---
    */
    var queryParams = $(currentTarget).serializeArray();
    queryParams.forEach(function (param) {
      url.query[param.name] = param.value;
    });
    /* END MOD */
    delete url.query.page;
    event.preventDefault();
    event.isDefaultPrevented = true; /* eslint-disable-line */ // papathemes-supermarket: quickfix stop stencil-utils SortByHook submitting the form when select changed
    window.location = url__WEBPACK_IMPORTED_MODULE_2__.format({
      pathname: url.pathname,
      search: _common_utils_url_utils__WEBPACK_IMPORTED_MODULE_1__["default"].buildQueryString(url.query)
    });
  };
  return CatalogPage;
}(_page_manager__WEBPACK_IMPORTED_MODULE_0__["default"]);


/***/ },

/***/ "./assets/js/theme/common/faceted-search.js"
/*!**************************************************!*\
  !*** ./assets/js/theme/common/faceted-search.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash_union__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/union */ "./node_modules/lodash/union.js");
/* harmony import */ var lodash_union__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_union__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash_without__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash/without */ "./node_modules/lodash/without.js");
/* harmony import */ var lodash_without__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_without__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash_extend__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash/extend */ "./node_modules/lodash/extend.js");
/* harmony import */ var lodash_extend__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash_extend__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var url__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! url */ "./node_modules/url/url.js");
/* harmony import */ var _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils/url-utils */ "./assets/js/theme/common/utils/url-utils.js");
/* harmony import */ var _global_modal__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../global/modal */ "./assets/js/theme/global/modal.js");
/* harmony import */ var _collapsible__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./collapsible */ "./assets/js/theme/common/collapsible.js");
/* harmony import */ var _utils_form_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./utils/form-utils */ "./assets/js/theme/common/utils/form-utils.js");
/* harmony import */ var _nod__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./nod */ "./assets/js/theme/common/nod.js");
/* harmony import */ var _papathemes_action_bar__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../papathemes/action-bar */ "./assets/js/papathemes/action-bar.js");
/* harmony import */ var _beautify_shop_by_price_slider__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../beautify/shop-by-price-slider */ "./assets/js/beautify/shop-by-price-slider.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");










 // Papathemes - Supermarket


/**
 * Faceted search view component
 */
var FacetedSearch = /*#__PURE__*/function () {
  /**
   * @param {object} requestOptions - Object with options for the ajax requests
   * @param {function} callback - Function to execute after fetching templates
   * @param {object} options - Configurable options
   * @example
   *
   * let requestOptions = {
   *      templates: {
   *          productListing: 'category/product-listing',
   *          sidebar: 'category/sidebar'
   *     }
   * };
   *
   * let templatesDidLoad = function(content) {
   *     $productListingContainer.html(content.productListing);
   *     $facetedSearchContainer.html(content.sidebar);
   * };
   *
   * let facetedSearch = new FacetedSearch(requestOptions, templatesDidLoad);
   */
  function FacetedSearch(requestOptions, callback, options) {
    var _this = this;
    var defaultOptions = {
      accordionToggleSelector: '#facetedSearch .accordion-navigation, #facetedSearch .facetedSearch-toggle',
      blockerSelector: '#facetedSearch .blocker, #beautify__findGate-sidebar .blocker',
      // papathemes-beautify edited
      clearFacetSelector: '#facetedSearch .facetedSearch-clearLink',
      componentSelector: '#facetedSearch-navList',
      facetNavListSelector: '#facetedSearch .navList',
      priceRangeErrorSelector: '#facet-range-form .form-inlineMessage',
      priceRangeFieldsetSelector: '#facet-range-form .form-fieldset',
      priceRangeFormSelector: '#facet-range-form',
      priceRangeMaxPriceSelector: '#facet-range-form [name=max_price]',
      priceRangeMinPriceSelector: '#facet-range-form [name=min_price]',
      showMoreToggleSelector: '#facetedSearch ._accordion-content .toggleLink',
      // papathemes-beautify edited
      facetedSearchFilterItems: '#facetedSearch-filterItems .form-input',
      modal: (0,_global_modal__WEBPACK_IMPORTED_MODULE_6__["default"])('#modal')[0],
      modalOpen: false
    };

    // Private properties
    this.requestOptions = requestOptions;
    this.callback = callback;
    this.options = lodash_extend__WEBPACK_IMPORTED_MODULE_2___default()({}, defaultOptions, options);
    this.collapsedFacets = [];
    this.collapsedFacetItems = [];

    // Init collapsibles
    (0,_collapsible__WEBPACK_IMPORTED_MODULE_7__["default"])();

    // Init price validator
    this.initPriceValidator();

    // papathemes-beautify
    this.initPriceSlider();

    // Show limited items by default
    $(this.options.facetNavListSelector).each(function (index, navList) {
      _this.collapseFacetItems($(navList));
    });

    // Mark initially collapsed accordions
    $(this.options.accordionToggleSelector).each(function (index, accordionToggle) {
      var $accordionToggle = $(accordionToggle);
      var collapsible = $accordionToggle.data('collapsibleInstance');
      if (collapsible.isCollapsed) {
        _this.collapsedFacets.push(collapsible.targetId);
      }
    });

    // Collapse all facets if initially hidden
    // NOTE: Need to execute after Collapsible gets bootstrapped
    setTimeout(function () {
      if ($(_this.options.componentSelector).is(':hidden')) {
        _this.collapseAllFacets();
      }
    });

    // Observe user events
    this.onStateChange = this.onStateChange.bind(this);
    this.onPopState = this.onPopState.bind(this);
    this.onToggleClick = this.onToggleClick.bind(this);
    this.onAccordionToggle = this.onAccordionToggle.bind(this);
    this.onClearFacet = this.onClearFacet.bind(this);
    this.onFacetClick = this.onFacetClick.bind(this);
    this.onRangeSubmit = this.onRangeSubmit.bind(this);
    this.onSortBySubmit = this.onSortBySubmit.bind(this);
    this.filterFacetItems = this.filterFacetItems.bind(this);
    this.bindEvents();

    // Supermarket
    $('body').one('beforeload.instantload', function () {
      return _this.unbindEvents();
    });

    // papathemes-beautify
    this.initFindGate();
  }

  // papathemes-beautify
  var _proto = FacetedSearch.prototype;
  _proto.initFindGate = function initFindGate() {
    var url = url__WEBPACK_IMPORTED_MODULE_4__.parse(_utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].getUrl(), true);
    if (url.query._bs_width) {
      var width = Number(url.query._bs_width);
      this.findGate(width);
    }
  };
  _proto.findGate = function findGate(width) {
    var _this2 = this;
    var url = url__WEBPACK_IMPORTED_MODULE_4__.parse(_utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].getUrl(), true);
    delete url.query._bs_width;
    delete url.query['Minimum Gate Width'];
    delete url.query['Minimum Gate Width[]'];
    delete url.query['Maximum Gate Width'];
    delete url.query['Maximum Gate Width[]'];
    if (width) {
      var showMoreUrl = url__WEBPACK_IMPORTED_MODULE_4__.format({
        pathname: url.pathname,
        search: _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].buildQueryString(url.query)
      });
      var minWidthPromise = new Promise(function (resolve) {
        var findMinWidthValues = function findMinWidthValues($scope) {
          return $scope.find('[data-faceted-search-facet]').get().map(function (el) {
            var _url = url__WEBPACK_IMPORTED_MODULE_4__.parse($(el).attr('href'), true);
            return Number(_url.query['Minimum Gate Width']);
          });
        };
        var $minWidth = $('#facetedSearch [data-facet="Minimum Gate Width"]');
        if ($minWidth.data('hasMoreResults')) {
          _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__.api.getPage(showMoreUrl, {
            template: _this2.requestOptions.showMore,
            params: {
              list_all: 'Minimum Gate Width'
            }
          }, function (err, resp) {
            resolve(findMinWidthValues($(resp)));
          });
        } else {
          resolve(findMinWidthValues($minWidth));
        }
      });
      var maxWidthPromise = new Promise(function (resolve) {
        var findMaxWidthValues = function findMaxWidthValues($scope) {
          return $scope.find('[data-faceted-search-facet]').get().map(function (el) {
            var _url = url__WEBPACK_IMPORTED_MODULE_4__.parse($(el).attr('href'), true);
            return Number(_url.query['Maximum Gate Width']);
          });
        };
        var $maxWidth = $('#facetedSearch [data-facet="Maximum Gate Width"]');
        if ($maxWidth.data('hasMoreResults')) {
          _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__.api.getPage(showMoreUrl, {
            template: _this2.requestOptions.showMore,
            params: {
              list_all: 'Maximum Gate Width'
            }
          }, function (err, resp) {
            resolve(findMaxWidthValues($(resp)));
          });
        } else {
          resolve(findMaxWidthValues($maxWidth));
        }
      });
      Promise.all([minWidthPromise, maxWidthPromise]).then(function (_ref) {
        var minWidthArr = _ref[0],
          maxWidthArr = _ref[1];
        url.query._bs_width = width;
        url.query['Minimum Gate Width[]'] = minWidthArr.filter(function (val) {
          return val <= width;
        });
        url.query['Maximum Gate Width[]'] = maxWidthArr.filter(function (val) {
          return val >= width;
        });
        if (url.query['Minimum Gate Width[]'].length === minWidthArr.length) {
          delete url.query['Minimum Gate Width[]'];
        }
        if (url.query['Maximum Gate Width[]'].length === maxWidthArr.length) {
          delete url.query['Maximum Gate Width[]'];
        }
        _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].goToUrl(url__WEBPACK_IMPORTED_MODULE_4__.format({
          pathname: url.pathname,
          search: _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].buildQueryString(url.query)
        }));
      });
    } else {
      _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].goToUrl(url__WEBPACK_IMPORTED_MODULE_4__.format({
        pathname: url.pathname,
        search: _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].buildQueryString(url.query)
      }));
    }
  }

  // Supermarket
  ;
  _proto.destroy = function destroy() {
    this.unbindEvents();
  }

  // Public methods
  ;
  _proto.refreshView = function refreshView(content) {
    if (content) {
      this.callback(content);
    }
    (0,_papathemes_action_bar__WEBPACK_IMPORTED_MODULE_10__["default"])(); // Papathemes - Supermarket

    // Init collapsibles
    (0,_collapsible__WEBPACK_IMPORTED_MODULE_7__["default"])();

    // Init price validator
    this.initPriceValidator();

    // papathemes-beautify
    this.initPriceSlider();

    // Restore view state
    this.restoreCollapsedFacets();
    this.restoreCollapsedFacetItems();

    // Bind events
    this.bindEvents();
  };
  _proto.updateView = function updateView() {
    var _this3 = this;
    // Supermarket
    if (this.updateViewCallback) {
      return this.updateViewCallback();
    }
    $(this.options.blockerSelector).show();
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__.api.getPage(_utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].getUrl(), this.requestOptions, function (err, content) {
      $(_this3.options.blockerSelector).hide();
      if (err) {
        throw new Error(err);
      }

      // Refresh view with new content
      _this3.refreshView(content);
    });
  };
  _proto.expandFacetItems = function expandFacetItems($navList) {
    var id = $navList.attr('id');

    // Remove
    this.collapsedFacetItems = lodash_without__WEBPACK_IMPORTED_MODULE_1___default()(this.collapsedFacetItems, id);
  };
  _proto.collapseFacetItems = function collapseFacetItems($navList) {
    var id = $navList.attr('id');
    var hasMoreResults = $navList.data('hasMoreResults');
    if (hasMoreResults) {
      this.collapsedFacetItems = lodash_union__WEBPACK_IMPORTED_MODULE_0___default()(this.collapsedFacetItems, [id]);
    } else {
      this.collapsedFacetItems = lodash_without__WEBPACK_IMPORTED_MODULE_1___default()(this.collapsedFacetItems, id);
    }
  };
  _proto.toggleFacetItems = function toggleFacetItems($navList) {
    var id = $navList.attr('id');

    // Toggle depending on `collapsed` flag
    if (this.collapsedFacetItems.includes(id)) {
      this.getMoreFacetResults($navList);
      return true;
    }
    this.collapseFacetItems($navList);
    return false;
  };
  _proto.getMoreFacetResults = function getMoreFacetResults($navList) {
    var _this4 = this;
    var facet = $navList.data('facet');
    var facetUrl = _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].getUrl();
    if (this.requestOptions.showMore) {
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__.api.getPage(facetUrl, {
        template: this.requestOptions.showMore,
        params: {
          list_all: facet
        }
      }, function (err, response) {
        if (err) {
          throw new Error(err);
        }
        _this4.options.modal.open();
        _this4.options.modalOpen = true;
        _this4.options.modal.updateContent(response);
      });
    }
    this.collapseFacetItems($navList);
    return false;
  };
  _proto.filterFacetItems = function filterFacetItems(event) {
    var $items = $('.navList-item');
    var query = $(event.currentTarget).val().toLowerCase();
    $items.each(function (index, element) {
      var text = $(element).text().toLowerCase();
      if (text.indexOf(query) !== -1) {
        $(element).show();
      } else {
        $(element).hide();
      }
    });
  };
  _proto.expandFacet = function expandFacet($accordionToggle) {
    var collapsible = $accordionToggle.data('collapsibleInstance');
    collapsible.open();
  };
  _proto.collapseFacet = function collapseFacet($accordionToggle) {
    var collapsible = $accordionToggle.data('collapsibleInstance');
    collapsible.close();
  };
  _proto.collapseAllFacets = function collapseAllFacets() {
    var _this5 = this;
    var $accordionToggles = $(this.options.accordionToggleSelector);
    $accordionToggles.each(function (index, accordionToggle) {
      var $accordionToggle = $(accordionToggle);
      _this5.collapseFacet($accordionToggle);
    });
  };
  _proto.expandAllFacets = function expandAllFacets() {
    var _this6 = this;
    var $accordionToggles = $(this.options.accordionToggleSelector);
    $accordionToggles.each(function (index, accordionToggle) {
      var $accordionToggle = $(accordionToggle);
      _this6.expandFacet($accordionToggle);
    });
  }

  // Private methods
  ;
  _proto.initPriceValidator = function initPriceValidator() {
    if ($(this.options.priceRangeFormSelector).length === 0) {
      return;
    }
    var validator = (0,_nod__WEBPACK_IMPORTED_MODULE_9__["default"])();
    var selectors = {
      errorSelector: this.options.priceRangeErrorSelector,
      fieldsetSelector: this.options.priceRangeFieldsetSelector,
      formSelector: this.options.priceRangeFormSelector,
      maxPriceSelector: this.options.priceRangeMaxPriceSelector,
      minPriceSelector: this.options.priceRangeMinPriceSelector
    };
    _utils_form_utils__WEBPACK_IMPORTED_MODULE_8__.Validators.setMinMaxPriceValidation(validator, selectors, this.options.validationErrorMessages);
    this.priceRangeValidator = validator;
  };
  _proto.restoreCollapsedFacetItems = function restoreCollapsedFacetItems() {
    var _this7 = this;
    var $navLists = $(this.options.facetNavListSelector);

    // Restore collapsed state for each facet
    $navLists.each(function (index, navList) {
      var $navList = $(navList);
      var id = $navList.attr('id');
      var shouldCollapse = _this7.collapsedFacetItems.includes(id);
      if (shouldCollapse) {
        _this7.collapseFacetItems($navList);
      } else {
        _this7.expandFacetItems($navList);
      }
    });
  };
  _proto.restoreCollapsedFacets = function restoreCollapsedFacets() {
    var _this8 = this;
    var $accordionToggles = $(this.options.accordionToggleSelector);
    $accordionToggles.each(function (index, accordionToggle) {
      var $accordionToggle = $(accordionToggle);
      var collapsible = $accordionToggle.data('collapsibleInstance');
      var id = collapsible.targetId;
      var shouldCollapse = _this8.collapsedFacets.includes(id);
      if (shouldCollapse) {
        _this8.collapseFacet($accordionToggle);
      } else {
        _this8.expandFacet($accordionToggle);
      }
    });
  };
  _proto.bindEvents = function bindEvents() {
    var _this9 = this;
    // Clean-up
    this.unbindEvents();

    // DOM events
    $(window).on('statechange', this.onStateChange);
    $(window).on('popstate', this.onPopState);
    $(document).on('click', this.options.showMoreToggleSelector, this.onToggleClick);
    $(document).on('toggle.collapsible', this.options.accordionToggleSelector, this.onAccordionToggle);
    $(document).on('keyup', this.options.facetedSearchFilterItems, this.filterFacetItems);
    $(this.options.clearFacetSelector).on('click', this.onClearFacet);

    // papathemes-beautify {{{
    var $minMaxFacets = $('#facetedSearch-navList--maximum-gate-width, #facetedSearch-content--minimum-gate-width');
    if ($minMaxFacets.length > 0) {
      $('.sidebarBlock--findGate').show();
      $minMaxFacets.closest('._accordion-block').hide();
    } else {
      $('.sidebarBlock--findGate').hide();
    }
    var url = url__WEBPACK_IMPORTED_MODULE_4__.parse(_utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].getUrl(), true);
    if (url.query._bs_width) {
      var width = Number(url.query._bs_width);
      $('#beautify__findGate-sidebar form [name=_bs_width]').val(width);
    }
    $('#beautify__findGate-sidebar form').off('submit').on('submit', function (event) {
      event.preventDefault();
      _this9.findGate($(event.target).find('[name=_bs_width]').val());
    });
    // }}}

    // Hooks
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__.hooks.on('facetedSearch-facet-clicked', this.onFacetClick);
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__.hooks.on('facetedSearch-range-submitted', this.onRangeSubmit);
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__.hooks.on('sortBy-submitted', this.onSortBySubmit);
  };
  _proto.unbindEvents = function unbindEvents() {
    // DOM events
    $(window).off('statechange', this.onStateChange);
    $(window).off('popstate', this.onPopState);
    $(document).off('click', this.options.showMoreToggleSelector, this.onToggleClick);
    $(document).off('toggle.collapsible', this.options.accordionToggleSelector, this.onAccordionToggle);
    $(document).off('keyup', this.options.facetedSearchFilterItems, this.filterFacetItems);
    $(this.options.clearFacetSelector).off('click', this.onClearFacet);

    // Hooks
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__.hooks.off('facetedSearch-facet-clicked', this.onFacetClick);
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__.hooks.off('facetedSearch-range-submitted', this.onRangeSubmit);
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__.hooks.off('sortBy-submitted', this.onSortBySubmit);
  };
  _proto.onClearFacet = function onClearFacet(event) {
    var $link = $(event.currentTarget);
    var url = $link.attr('href');
    event.preventDefault();
    event.stopPropagation();

    // Update URL
    /* MOD by papathemes - supermarket
    ---
    urlUtils.goToUrl(url);
    ---
    */
    var winUrl = url__WEBPACK_IMPORTED_MODULE_4__.parse(window.location.href, true);
    var facetUrl = url__WEBPACK_IMPORTED_MODULE_4__.parse(url, true);
    if (winUrl.query.mode) {
      facetUrl.query.mode = winUrl.query.mode;
    }
    if (winUrl.query.limit) {
      facetUrl.query.limit = winUrl.query.limit;
    }
    _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].goToUrl(url__WEBPACK_IMPORTED_MODULE_4__.format({
      pathname: facetUrl.pathname,
      search: _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].buildQueryString(facetUrl.query)
    }));
    /* END MOD */
  };
  _proto.onToggleClick = function onToggleClick(event) {
    var $toggle = $(event.currentTarget);
    var $navList = $($toggle.attr('href'));

    // Prevent default
    event.preventDefault();

    // Toggle visible items
    this.toggleFacetItems($navList);
  };
  _proto.onFacetClick = function onFacetClick(event, currentTarget) {
    var $link = $(currentTarget);
    var url = $link.attr('href');
    event.preventDefault();
    $link.toggleClass('is-selected');

    // Update URL
    /* MOD by papathemes - supermarket
    ---
    urlUtils.goToUrl(url);
    ---
    */
    var winUrl = url__WEBPACK_IMPORTED_MODULE_4__.parse(window.location.href, true);
    var facetUrl = url__WEBPACK_IMPORTED_MODULE_4__.parse(url, true);
    if (winUrl.query.mode) {
      facetUrl.query.mode = winUrl.query.mode;
    }
    if (winUrl.query.limit) {
      facetUrl.query.limit = winUrl.query.limit;
    }
    _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].goToUrl(url__WEBPACK_IMPORTED_MODULE_4__.format({
      pathname: facetUrl.pathname,
      search: _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].buildQueryString(facetUrl.query)
    }));
    /* END MOD */

    if (this.options.modalOpen) {
      this.options.modal.close();
    }
  };
  _proto.onSortBySubmit = function onSortBySubmit(event, currentTarget) {
    var url = url__WEBPACK_IMPORTED_MODULE_4__.parse(window.location.href, true);
    /* MOD by papathemes - supermarket
    ---
    const queryParams = $(currentTarget).serialize().split('=');
     url.query[queryParams[0]] = queryParams[1];
    ---
    */
    var queryParams = $(currentTarget).serializeArray();
    queryParams.forEach(function (param) {
      url.query[param.name] = param.value;
    });
    /* END MOD */
    delete url.query.page;
    event.preventDefault();
    // eslint-disable-next-line no-param-reassign
    event.isDefaultPrevented = true; // papathemes-supermarket: quick-fixed stencil-utils for sorting ajax request

    _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].goToUrl(url__WEBPACK_IMPORTED_MODULE_4__.format({
      pathname: url.pathname,
      search: _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].buildQueryString(url.query)
    }));
  };
  _proto.onRangeSubmit = function onRangeSubmit(event, currentTarget) {
    event.preventDefault();
    if (!this.priceRangeValidator.areAll(_nod__WEBPACK_IMPORTED_MODULE_9__["default"].constants.VALID)) {
      return;
    }

    /* MOD by papathemes - supermarket
    ---
    const url = Url.parse(window.location.href);
    const queryParams = decodeURI($(currentTarget).serialize());
    ---
    */
    var url = url__WEBPACK_IMPORTED_MODULE_4__.parse(window.location.href, true);
    var queryParamsArray = $(currentTarget).serializeArray();
    queryParamsArray.forEach(function (param) {
      url.query[param.name] = param.value;
    });
    var queryParams = _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].buildQueryString(url.query);
    /* END MOD */

    _utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].goToUrl(url__WEBPACK_IMPORTED_MODULE_4__.format({
      pathname: url.pathname,
      search: "?" + queryParams
    }));
  };
  _proto.onStateChange = function onStateChange() {
    this.updateView();
  };
  _proto.onAccordionToggle = function onAccordionToggle(event) {
    var $accordionToggle = $(event.currentTarget);
    var collapsible = $accordionToggle.data('collapsibleInstance');
    if (!collapsible) return; // papathemes-supermarket: fix issue when adding disabled-breakpoint to #facetedSearch-navList
    var id = collapsible.targetId;
    if (collapsible.isCollapsed) {
      this.collapsedFacets = lodash_union__WEBPACK_IMPORTED_MODULE_0___default()(this.collapsedFacets, [id]);
    } else {
      this.collapsedFacets = lodash_without__WEBPACK_IMPORTED_MODULE_1___default()(this.collapsedFacets, id);
    }
  };
  _proto.onPopState = function onPopState() {
    var currentUrl = window.location.href;
    var searchParams = new URLSearchParams(currentUrl);
    // If searchParams does not contain a page value then modify url query string to have page=1
    if (!searchParams.has('page')) {
      var linkUrl = $('.pagination-link').attr('href');
      if (linkUrl) {
        // Supermarket Fix undefined
        var re = /page=[0-9]+/i;
        var updatedLinkUrl = linkUrl.replace(re, 'page=1');
        window.history.replaceState({}, document.title, updatedLinkUrl);
      }
    }
    $(window).trigger('statechange');
  }

  // papathemes-beautify
  ;
  _proto.initPriceSlider = function initPriceSlider() {
    $('#facetedSearch[data-beautify-faceted-shop-by-price]').get().map(function (el) {
      return $(el);
    }).forEach(function ($facetedSearch) {
      var $shopByPrice = $facetedSearch.find('#facetedSearch-content--price');
      $shopByPrice.data('beautifyShopByPrice', $facetedSearch.data('beautifyFacetedShopByPrice'));
      (0,_beautify_shop_by_price_slider__WEBPACK_IMPORTED_MODULE_11__["default"])($shopByPrice);
    });
  };
  return FacetedSearch;
}();
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FacetedSearch);

/***/ },

/***/ "./assets/js/theme/common/utils/translations-utils.js"
/*!************************************************************!*\
  !*** ./assets/js/theme/common/utils/translations-utils.js ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createTranslationDictionary: () => (/* binding */ createTranslationDictionary)
/* harmony export */ });
var TRANSLATIONS = 'translations';
var isTranslationDictionaryNotEmpty = function isTranslationDictionaryNotEmpty(dictionary) {
  return !!Object.keys(dictionary[TRANSLATIONS]).length;
};
var chooseActiveDictionary = function chooseActiveDictionary() {
  for (var i = 0; i < arguments.length; i++) {
    var dictionary = JSON.parse(i < 0 || arguments.length <= i ? undefined : arguments[i]);
    if (isTranslationDictionaryNotEmpty(dictionary)) {
      return dictionary;
    }
  }
};

/**
 * defines Translation Dictionary to use
 * @param context provides access to 3 validation JSONs from en.json:
 * validation_messages, validation_fallback_messages and default_messages
 * @returns {Object}
 */
var createTranslationDictionary = function createTranslationDictionary(context) {
  var validationDictionaryJSON = context.validationDictionaryJSON,
    validationFallbackDictionaryJSON = context.validationFallbackDictionaryJSON,
    validationDefaultDictionaryJSON = context.validationDefaultDictionaryJSON;
  var activeDictionary = chooseActiveDictionary(validationDictionaryJSON, validationFallbackDictionaryJSON, validationDefaultDictionaryJSON);
  var localizations = Object.values(activeDictionary[TRANSLATIONS]);
  var translationKeys = Object.keys(activeDictionary[TRANSLATIONS]).map(function (key) {
    return key.split('.').pop();
  });
  return translationKeys.reduce(function (acc, key, i) {
    acc[key] = localizations[i];
    return acc;
  }, {});
};

/***/ },

/***/ "./assets/js/theme/common/utils/url-utils.js"
/*!***************************************************!*\
  !*** ./assets/js/theme/common/utils/url-utils.js ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var url__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! url */ "./node_modules/url/url.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");

var urlUtils = {
  getUrl: function getUrl() {
    return "" + window.location.pathname + window.location.search;
  },
  goToUrl: function goToUrl(url) {
    window.history.pushState({}, document.title, url);
    $(window).trigger('statechange');
  },
  replaceParams: function replaceParams(url, params) {
    var parsed = url__WEBPACK_IMPORTED_MODULE_0__.parse(url, true);
    var param;

    // Let the formatter use the query object to build the new url
    parsed.search = null;
    for (param in params) {
      if (params.hasOwnProperty(param)) {
        parsed.query[param] = params[param];
      }
    }

    // supermarket: Fix url encode RFC 3986
    if (parsed.query) {
      parsed.search = urlUtils.buildQueryString(parsed.query);
      delete parsed.query;
    }
    return url__WEBPACK_IMPORTED_MODULE_0__.format(parsed);
  },
  // Supermarket
  removeParams: function removeParams(url, params) {
    var parsed = url__WEBPACK_IMPORTED_MODULE_0__.parse(url, true);

    // Let the formatter use the query object to build the new url
    parsed.search = null;
    if (typeof params === 'string') {
      if (parsed.query.hasOwnProperty(params)) {
        parsed.query[params] = null;
        delete parsed.query[params];
      }
    } else if (typeof params === 'object') {
      params.forEach(function (param) {
        if (parsed.query.hasOwnProperty(param)) {
          parsed.query[param] = null;
          delete parsed.query[param];
        }
      });
    }

    // supermarket: Fix url encode RFC 3986
    if (parsed.query) {
      parsed.search = urlUtils.buildQueryString(parsed.query);
      delete parsed.query;
    }
    return url__WEBPACK_IMPORTED_MODULE_0__.format(parsed);
  },
  // supermarket: Fix faceted value contains both + and a spacing character (ie. "DVD+R DL")
  encodeParam: function encodeParam(val) {
    return encodeURIComponent(val).split('%20').join('+').replace(/[!'()*]/g, function (c) {
      return "%" + c.charCodeAt(0).toString(16);
    });
  },
  buildQueryString: function buildQueryString(_queryData) {
    var queryData = Object.assign({}, _queryData); // papathemes: fix queryData.hasOwnProperty is not a function
    var out = '';
    var key;
    for (key in queryData) {
      if (queryData.hasOwnProperty(key)) {
        if (Array.isArray(queryData[key])) {
          var ndx = void 0;
          for (ndx in queryData[key]) {
            if (queryData[key].hasOwnProperty(ndx)) {
              out += "&" + urlUtils.encodeParam(key) + "=" + urlUtils.encodeParam(queryData[key][ndx]); // supermarket mod
            }
          }
        } else {
          out += "&" + urlUtils.encodeParam(key) + "=" + urlUtils.encodeParam(queryData[key]); // supermarket mod
        }
      }
    }
    return out.substring(1);
  }
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (urlUtils);

/***/ },

/***/ "?4f7e"
/*!********************************!*\
  !*** ./util.inspect (ignored) ***!
  \********************************/
() {

/* (ignored) */

/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc19wYXBhdGhlbWVzX2J1bGstb3JkZXJfanMtYXNzZXRzX2pzX3BhcGF0aGVtZXNfY29tcGFyZS1wcm9kdWN0c19qcy1hc3NldHNfanNfdGhlbWVfYy00MDlhZTUuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7SUFBTUEsaUJBQWlCO0VBQ25CLFNBQUFBLGtCQUFZQyxNQUFNLEVBQUU7SUFBQSxJQUFBQyxLQUFBO0lBQ2hCLElBQUlELE1BQU0sQ0FBQ0UsSUFBSSxDQUFDLG1DQUFtQyxDQUFDLEVBQUU7TUFDbEQ7SUFDSjtJQUVBRixNQUFNLENBQUNFLElBQUksQ0FBQyxtQ0FBbUMsRUFBRSxJQUFJLENBQUM7SUFFdEQsSUFBSSxDQUFDQyxZQUFZLEdBQUcsSUFBSSxDQUFDQSxZQUFZLENBQUNDLElBQUksQ0FBQyxJQUFJLENBQUM7SUFFaEQsSUFBSSxDQUFDSixNQUFNLEdBQUdBLE1BQU07SUFDcEIsSUFBSSxDQUFDSyxPQUFPLEdBQUdDLENBQUMsQ0FBQyxlQUFlLEVBQUVOLE1BQU0sQ0FBQztJQUN6QyxJQUFJLENBQUNPLElBQUksR0FBR0QsQ0FBQyxDQUFDLGdEQUFnRCxFQUFFTixNQUFNLENBQUM7SUFDdkUsSUFBSSxDQUFDUSxJQUFJLEdBQUdGLENBQUMsQ0FBQyxnREFBZ0QsRUFBRU4sTUFBTSxDQUFDO0lBQ3ZFLElBQUksQ0FBQ1MsT0FBTyxHQUFHSCxDQUFDLENBQUMsZUFBZSxFQUFFTixNQUFNLENBQUM7SUFDekMsSUFBSSxDQUFDVSxNQUFNLEdBQUdKLENBQUMsQ0FBQyxjQUFjLEVBQUVOLE1BQU0sQ0FBQztJQUN2QyxJQUFJLENBQUNXLEtBQUssR0FBR0wsQ0FBQyxDQUFDLE1BQU0sRUFBRU4sTUFBTSxDQUFDLENBQUNZLEdBQUcsQ0FBQyw2QkFBNkIsQ0FBQyxDQUFDLENBQUM7SUFDbkUsSUFBSSxDQUFDQyxNQUFNLEdBQUdQLENBQUMsQ0FBQyxjQUFjLEVBQUVOLE1BQU0sQ0FBQztJQUN2QyxJQUFJLENBQUNjLFdBQVcsR0FBR2QsTUFBTSxDQUFDRSxJQUFJLENBQUMscUJBQXFCLENBQUM7SUFFckQsSUFBTWEsR0FBRyxHQUFHLElBQUksQ0FBQ0QsV0FBVyxDQUFDLENBQUMsQ0FBQyxDQUFDRSxHQUFHLENBQUNDLEtBQUs7SUFDekMsSUFBTUMsR0FBRyxHQUFHLElBQUksQ0FBQ0osV0FBVyxDQUFDLElBQUksQ0FBQ0EsV0FBVyxDQUFDSyxNQUFNLEdBQUcsQ0FBQyxDQUFDLENBQUNDLElBQUksQ0FBQ0gsS0FBSztJQUVwRSxJQUFNSSxNQUFNLEdBQUcsSUFBSUMsZUFBZSxDQUFDQyxNQUFNLENBQUNDLFFBQVEsQ0FBQ0MsTUFBTSxDQUFDO0lBQzFELElBQU1DLE1BQU0sR0FBRyxDQUNYTCxNQUFNLENBQUNNLEdBQUcsQ0FBQyxXQUFXLENBQUMsSUFBSU4sTUFBTSxDQUFDTSxHQUFHLENBQUMsV0FBVyxDQUFDLElBQUlaLEdBQUcsRUFDekRNLE1BQU0sQ0FBQ00sR0FBRyxDQUFDLFdBQVcsQ0FBQyxJQUFJTixNQUFNLENBQUNNLEdBQUcsQ0FBQyxXQUFXLENBQUMsSUFBSVQsR0FBRyxDQUM1RDtJQUVELElBQUlHLE1BQU0sQ0FBQ08sR0FBRyxDQUFDLFdBQVcsQ0FBQyxJQUFJUCxNQUFNLENBQUNPLEdBQUcsQ0FBQyxXQUFXLENBQUMsSUFBSVAsTUFBTSxDQUFDTyxHQUFHLENBQUMsV0FBVyxDQUFDLElBQUlQLE1BQU0sQ0FBQ08sR0FBRyxDQUFDLFdBQVcsQ0FBQyxFQUFFO01BQzFHLElBQUksQ0FBQ2xCLE1BQU0sQ0FBQ21CLElBQUksQ0FBQyxDQUFDO0lBQ3RCLENBQUMsTUFBTTtNQUNILElBQUksQ0FBQ25CLE1BQU0sQ0FBQ29CLElBQUksQ0FBQyxDQUFDO0lBQ3RCO0lBRUEsSUFBSSxDQUFDQyxjQUFjLEdBQUdMLE1BQU07SUFFNUIsSUFBSSxDQUFDckIsT0FBTyxDQUFDMkIsTUFBTSxDQUFDO01BQ2hCQyxLQUFLLEVBQUUsSUFBSTtNQUNYbEIsR0FBRyxFQUFIQSxHQUFHO01BQ0hHLEdBQUcsRUFBSEEsR0FBRztNQUNIUSxNQUFNLEVBQU5BLE1BQU07TUFDTlEsS0FBSyxFQUFFLFNBQVBBLEtBQUtBLENBQUdDLEtBQUssRUFBRUMsRUFBRSxFQUFLO1FBQ2xCbkMsS0FBSSxDQUFDTSxJQUFJLENBQUM4QixHQUFHLENBQUNELEVBQUUsQ0FBQ1YsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQzNCekIsS0FBSSxDQUFDTyxJQUFJLENBQUM2QixHQUFHLENBQUNELEVBQUUsQ0FBQ1YsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQzNCLElBQUlVLEVBQUUsQ0FBQ1YsTUFBTSxDQUFDLENBQUMsQ0FBQyxJQUFJekIsS0FBSSxDQUFDOEIsY0FBYyxDQUFDLENBQUMsQ0FBQyxJQUFJSyxFQUFFLENBQUNWLE1BQU0sQ0FBQyxDQUFDLENBQUMsSUFBSXpCLEtBQUksQ0FBQzhCLGNBQWMsQ0FBQyxDQUFDLENBQUMsRUFBRTtVQUNsRjlCLEtBQUksQ0FBQ1EsT0FBTyxDQUFDb0IsSUFBSSxDQUFDLENBQUM7UUFDdkI7TUFDSjtJQUNKLENBQUMsQ0FBQztJQUVGLElBQUksQ0FBQ3RCLElBQUksQ0FBQytCLElBQUksQ0FBQztNQUFFdkIsR0FBRyxFQUFIQSxHQUFHO01BQUVHLEdBQUcsRUFBSEEsR0FBRztNQUFFRCxLQUFLLEVBQUVJLE1BQU0sQ0FBQ00sR0FBRyxDQUFDLFdBQVcsQ0FBQyxJQUFJTixNQUFNLENBQUNNLEdBQUcsQ0FBQyxXQUFXLENBQUMsSUFBSTtJQUFHLENBQUMsQ0FBQyxDQUFDWSxFQUFFLENBQUMsT0FBTyxFQUFFLElBQUksQ0FBQ3BDLFlBQVksQ0FBQztJQUM1SCxJQUFJLENBQUNLLElBQUksQ0FBQzhCLElBQUksQ0FBQztNQUFFdkIsR0FBRyxFQUFIQSxHQUFHO01BQUVHLEdBQUcsRUFBSEEsR0FBRztNQUFFRCxLQUFLLEVBQUVJLE1BQU0sQ0FBQ00sR0FBRyxDQUFDLFdBQVcsQ0FBQyxJQUFJTixNQUFNLENBQUNNLEdBQUcsQ0FBQyxXQUFXLENBQUMsSUFBSTtJQUFHLENBQUMsQ0FBQyxDQUFDWSxFQUFFLENBQUMsT0FBTyxFQUFFLElBQUksQ0FBQ3BDLFlBQVksQ0FBQztJQUU1SCxJQUFJLENBQUNNLE9BQU8sQ0FBQzhCLEVBQUUsQ0FBQyxPQUFPLEVBQUUsWUFBTTtNQUMzQkosS0FBSyxDQUFDSyxjQUFjLENBQUMsQ0FBQztNQUN0QnZDLEtBQUksQ0FBQ0ksT0FBTyxDQUFDMkIsTUFBTSxDQUFDLFFBQVEsRUFBRS9CLEtBQUksQ0FBQzhCLGNBQWMsQ0FBQztNQUNsRDlCLEtBQUksQ0FBQ00sSUFBSSxDQUFDOEIsR0FBRyxDQUFDcEMsS0FBSSxDQUFDOEIsY0FBYyxDQUFDLENBQUMsQ0FBQyxDQUFDO01BQ3JDOUIsS0FBSSxDQUFDTyxJQUFJLENBQUM2QixHQUFHLENBQUNwQyxLQUFJLENBQUM4QixjQUFjLENBQUMsQ0FBQyxDQUFDLENBQUM7TUFDckM5QixLQUFJLENBQUNRLE9BQU8sQ0FBQ3FCLElBQUksQ0FBQyxDQUFDO0lBQ3ZCLENBQUMsQ0FBQztJQUVGLElBQUksQ0FBQ25CLEtBQUssQ0FBQzRCLEVBQUUsQ0FBQyxRQUFRLEVBQUUsVUFBQUosS0FBSyxFQUFJO01BQzdCQSxLQUFLLENBQUNLLGNBQWMsQ0FBQyxDQUFDO01BQ3RCdkMsS0FBSSxDQUFDd0MsS0FBSyxDQUFDLENBQUM7SUFDaEIsQ0FBQyxDQUFDO0lBRUYsSUFBSSxDQUFDNUIsTUFBTSxDQUFDMEIsRUFBRSxDQUFDLE9BQU8sRUFBRSxVQUFBSixLQUFLLEVBQUk7TUFDN0JBLEtBQUssQ0FBQ0ssY0FBYyxDQUFDLENBQUM7TUFDdEJ2QyxLQUFJLENBQUN3QyxLQUFLLENBQUMsQ0FBQztJQUNoQixDQUFDLENBQUM7RUFDTjtFQUFDLElBQUFDLE1BQUEsR0FBQTNDLGlCQUFBLENBQUE0QyxTQUFBO0VBQUFELE1BQUEsQ0FFREQsS0FBSyxHQUFMLFNBQUFBLEtBQUtBLENBQUEsRUFBRztJQUNKLElBQUFHLG9CQUFBLEdBQTZCLElBQUksQ0FBQ3ZDLE9BQU8sQ0FBQzJCLE1BQU0sQ0FBQyxRQUFRLENBQUM7TUFBbkRhLFFBQVEsR0FBQUQsb0JBQUE7TUFBRUUsUUFBUSxHQUFBRixvQkFBQTtJQUN6QixJQUFNN0IsR0FBRyxHQUFHZ0MsTUFBTSxDQUFDLElBQUksQ0FBQ3hDLElBQUksQ0FBQzhCLEdBQUcsQ0FBQyxDQUFDLENBQUMsSUFBSVEsUUFBUTtJQUMvQyxJQUFNM0IsR0FBRyxHQUFHNkIsTUFBTSxDQUFDLElBQUksQ0FBQ3ZDLElBQUksQ0FBQzZCLEdBQUcsQ0FBQyxDQUFDLENBQUMsSUFBSVMsUUFBUTtJQUMvQyxJQUFNekIsTUFBTSxHQUFHLElBQUlDLGVBQWUsQ0FBQ0MsTUFBTSxDQUFDQyxRQUFRLENBQUNDLE1BQU0sQ0FBQztJQUMxREosTUFBTSxDQUFDMkIsR0FBRyxDQUFDLFdBQVcsRUFBRWpDLEdBQUcsQ0FBQztJQUM1Qk0sTUFBTSxDQUFDMkIsR0FBRyxDQUFDLFdBQVcsRUFBRTlCLEdBQUcsQ0FBQztJQUM1QkssTUFBTSxDQUFDQyxRQUFRLEdBQU1ELE1BQU0sQ0FBQ0MsUUFBUSxDQUFDeUIsUUFBUSxTQUFJNUIsTUFBTSxDQUFDNkIsUUFBUSxDQUFDLENBQUc7RUFDeEUsQ0FBQztFQUFBUixNQUFBLENBRUR2QyxZQUFZLEdBQVosU0FBQUEsWUFBWUEsQ0FBQ2dDLEtBQUssRUFBRTtJQUNoQixJQUFJRSxHQUFHLEdBQUdVLE1BQU0sQ0FBQ1osS0FBSyxDQUFDZ0IsTUFBTSxDQUFDbEMsS0FBSyxDQUFDLElBQUksQ0FBQztJQUN6QyxJQUFNRixHQUFHLEdBQUdnQyxNQUFNLENBQUMsSUFBSSxDQUFDeEMsSUFBSSxDQUFDNkMsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLElBQUksQ0FBQztJQUM5QyxJQUFNbEMsR0FBRyxHQUFHNkIsTUFBTSxDQUFDLElBQUksQ0FBQ3hDLElBQUksQ0FBQzZDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxJQUFJLENBQUM7SUFFOUMsSUFBTUMsTUFBTSxHQUFHTixNQUFNLENBQUMsSUFBSSxDQUFDeEMsSUFBSSxDQUFDOEIsR0FBRyxDQUFDLENBQUMsQ0FBQyxJQUFJLElBQUksQ0FBQ04sY0FBYyxDQUFDLENBQUMsQ0FBQztJQUNoRSxJQUFNdUIsTUFBTSxHQUFHUCxNQUFNLENBQUMsSUFBSSxDQUFDdkMsSUFBSSxDQUFDNkIsR0FBRyxDQUFDLENBQUMsQ0FBQyxJQUFJLElBQUksQ0FBQ04sY0FBYyxDQUFDLENBQUMsQ0FBQztJQUVoRSxJQUFJTSxHQUFHLEdBQUd0QixHQUFHLEVBQUU7TUFDWHNCLEdBQUcsR0FBR3RCLEdBQUc7SUFDYjtJQUNBLElBQUlzQixHQUFHLEdBQUduQixHQUFHLEVBQUU7TUFDWG1CLEdBQUcsR0FBR25CLEdBQUc7SUFDYjtJQUVBLElBQUksSUFBSSxDQUFDWCxJQUFJLENBQUNnRCxFQUFFLENBQUNwQixLQUFLLENBQUNnQixNQUFNLENBQUMsSUFBSUcsTUFBTSxHQUFHLENBQUMsSUFBSWpCLEdBQUcsR0FBR2lCLE1BQU0sRUFBRTtNQUMxRGpCLEdBQUcsR0FBR2lCLE1BQU07SUFDaEI7SUFFQSxJQUFJLElBQUksQ0FBQzlDLElBQUksQ0FBQytDLEVBQUUsQ0FBQ3BCLEtBQUssQ0FBQ2dCLE1BQU0sQ0FBQyxJQUFJRSxNQUFNLEdBQUcsQ0FBQyxJQUFJaEIsR0FBRyxHQUFHZ0IsTUFBTSxFQUFFO01BQzFEaEIsR0FBRyxHQUFHZ0IsTUFBTTtJQUNoQjtJQUVBbEIsS0FBSyxDQUFDZ0IsTUFBTSxDQUFDbEMsS0FBSyxHQUFHb0IsR0FBRztJQUV4QixJQUFNbUIsTUFBTSxHQUFHVCxNQUFNLENBQUMsSUFBSSxDQUFDeEMsSUFBSSxDQUFDOEIsR0FBRyxDQUFDLENBQUMsQ0FBQyxJQUFJLElBQUksQ0FBQ04sY0FBYyxDQUFDLENBQUMsQ0FBQztJQUNoRSxJQUFNMEIsTUFBTSxHQUFHVixNQUFNLENBQUMsSUFBSSxDQUFDdkMsSUFBSSxDQUFDNkIsR0FBRyxDQUFDLENBQUMsQ0FBQyxJQUFJLElBQUksQ0FBQ04sY0FBYyxDQUFDLENBQUMsQ0FBQztJQUVoRSxJQUFJLENBQUMxQixPQUFPLENBQUMyQixNQUFNLENBQUMsUUFBUSxFQUFFLENBQUN3QixNQUFNLEVBQUVDLE1BQU0sQ0FBQyxDQUFDO0lBRS9DLElBQUlELE1BQU0sSUFBSSxJQUFJLENBQUN6QixjQUFjLENBQUMsQ0FBQyxDQUFDLElBQUkwQixNQUFNLElBQUksSUFBSSxDQUFDMUIsY0FBYyxDQUFDLENBQUMsQ0FBQyxFQUFFO01BQ3RFLElBQUksQ0FBQ3RCLE9BQU8sQ0FBQ29CLElBQUksQ0FBQyxDQUFDO0lBQ3ZCLENBQUMsTUFBTTtNQUNILElBQUksQ0FBQ3BCLE9BQU8sQ0FBQ3FCLElBQUksQ0FBQyxDQUFDO0lBQ3ZCO0VBQ0osQ0FBQztFQUFBLE9BQUEvQixpQkFBQTtBQUFBO0FBR0wsNkJBQWUsb0NBQVUyRCxRQUFRLEVBQW9DO0VBQUEsSUFBNUNBLFFBQVE7SUFBUkEsUUFBUSxHQUFHLCtCQUErQjtFQUFBO0VBQy9EcEQsQ0FBQyxDQUFDb0QsUUFBUSxDQUFDLENBQUNDLElBQUksQ0FBQyxVQUFDQyxDQUFDLEVBQUVDLEVBQUU7SUFBQSxPQUFLLElBQUk5RCxpQkFBaUIsQ0FBQ08sQ0FBQyxDQUFDdUQsRUFBRSxDQUFDLENBQUM7RUFBQSxFQUFDO0FBQzdELEM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUMzSHVCO0FBQ0Q7QUFDaUM7QUFFdkQsSUFBSUcsaUJBQWlCLEdBQUcsS0FBSztBQUM3QixJQUFJQyxTQUFTO0FBRWIsU0FBU0MsZUFBZUEsQ0FBQ0MsS0FBSyxFQUFFQyxTQUFTLEVBQUU7RUFDdkMsT0FBTyxDQUFDQSxTQUFTLENBQUNDLEtBQUssQ0FBQyxpQkFBaUIsQ0FBQyxJQUFJLEVBQUUsRUFBRUMsSUFBSSxDQUFDLEdBQUcsQ0FBQztBQUMvRDtBQUFDLElBRUtDLFNBQVM7RUFDWCxTQUFBQSxVQUFZQyxPQUFPLEVBQU87SUFBQSxJQUFkQSxPQUFPO01BQVBBLE9BQU8sR0FBRyxDQUFDLENBQUM7SUFBQTtJQUNwQjtJQUNBLElBQUksQ0FBQ0MsWUFBWSxHQUFHLElBQUksQ0FBQ0EsWUFBWSxDQUFDckUsSUFBSSxDQUFDLElBQUksQ0FBQztJQUNoRCxJQUFJLENBQUNvRSxPQUFPLEdBQUdBLE9BQU87SUFDdEIsSUFBSSxDQUFDRSxJQUFJLENBQUMsQ0FBQztFQUNmO0VBQUMsSUFBQWhDLE1BQUEsR0FBQTZCLFNBQUEsQ0FBQTVCLFNBQUE7RUFBQUQsTUFBQSxDQUVEZ0MsSUFBSSxHQUFKLFNBQUFBLElBQUlBLENBQUEsRUFBRztJQUNILElBQUksQ0FBQ0MsT0FBTyxHQUFHckUsNkNBQUMsQ0FBQyxnQkFBZ0IsQ0FBQztJQUVsQyxJQUFJLENBQUMsSUFBSSxDQUFDcUUsT0FBTyxDQUFDeEQsTUFBTSxFQUFFO01BQ3RCO0lBQ0o7SUFFQSxJQUFNeUQsTUFBTSxHQUFHLElBQUksQ0FBQ0QsT0FBTyxDQUFDRSxJQUFJLENBQUMsY0FBYyxDQUFDO0lBQ2hELElBQU1DLEtBQUssR0FBRyxJQUFJLENBQUNILE9BQU8sQ0FBQ0UsSUFBSSxDQUFDLGtCQUFrQixDQUFDO0lBQ25ELElBQU1FLEdBQUcsR0FBR2pCLHNDQUFTLENBQUN2QyxNQUFNLENBQUNDLFFBQVEsQ0FBQ3lELElBQUksRUFBRSxJQUFJLENBQUM7SUFFakQsSUFBSUYsR0FBRyxDQUFDRyxLQUFLLENBQUNDLEtBQUssRUFBRTtNQUNqQlAsTUFBTSxDQUFDdkMsR0FBRyxDQUFDMEMsR0FBRyxDQUFDRyxLQUFLLENBQUNDLEtBQUssQ0FBQztJQUMvQjtJQUVBLElBQUlKLEdBQUcsQ0FBQ0csS0FBSyxDQUFDRSxJQUFJLEVBQUU7TUFDaEJOLEtBQUssQ0FBQzFCLElBQUksQ0FBQyxTQUFTLEVBQUUsS0FBSyxDQUFDLENBQ3ZCaUMsTUFBTSxhQUFXTixHQUFHLENBQUNHLEtBQUssQ0FBQ0UsSUFBSSxNQUFHLENBQUMsQ0FBQ2hDLElBQUksQ0FBQyxTQUFTLEVBQUUsSUFBSSxDQUFDO0lBQ2xFOztJQUVBO0lBQ0EsSUFBTWtDLEtBQUssR0FBR2hGLDZDQUFDLENBQUMsTUFBTSxDQUFDO0lBQ3ZCLElBQUlnRixLQUFLLENBQUNDLFFBQVEsQ0FBQyxvREFBb0QsQ0FBQyxJQUFJRCxLQUFLLENBQUNDLFFBQVEsQ0FBQyxpREFBaUQsQ0FBQyxFQUFFO01BQzNJO0lBQ0o7SUFFQWpGLDZDQUFDLENBQUMsNEJBQTRCLENBQUMsQ0FDMUJrRixXQUFXLENBQUN0QixlQUFlLENBQUMsQ0FDNUJ1QixRQUFRLFdBQVNYLEtBQUssQ0FBQ08sTUFBTSxDQUFDLFVBQVUsQ0FBQyxDQUFDaEQsR0FBRyxDQUFDLENBQUcsQ0FBQztJQUV2RCxJQUFJLENBQUNxRCxZQUFZLENBQUMsQ0FBQztJQUNuQixJQUFJLENBQUNDLFVBQVUsQ0FBQyxDQUFDO0VBQ3JCLENBQUM7RUFBQWpELE1BQUEsQ0FFRGtELE1BQU0sR0FBTixTQUFBQSxNQUFNQSxDQUFDQyxVQUFVLEVBQUU7SUFDZjtJQUNBLElBQUlBLFVBQVUsRUFBRTtNQUNaLElBQUksQ0FBQ3JCLE9BQU8sR0FBR3FCLFVBQVU7SUFDN0I7SUFDQSxJQUFJLENBQUNuQixJQUFJLENBQUMsQ0FBQztFQUNmLENBQUM7RUFBQWhDLE1BQUEsQ0FFRG9ELE9BQU8sR0FBUCxTQUFBQSxPQUFPQSxDQUFBLEVBQUc7SUFDTjtJQUNBLElBQUksQ0FBQ0osWUFBWSxDQUFDLENBQUM7RUFDdkIsQ0FBQztFQUFBaEQsTUFBQSxDQUVEaUQsVUFBVSxHQUFWLFNBQUFBLFVBQVVBLENBQUEsRUFBRztJQUNULElBQUksQ0FBQ2hCLE9BQU8sQ0FBQ0UsSUFBSSxDQUFDLGtCQUFrQixDQUFDLENBQUN0QyxFQUFFLENBQUMsUUFBUSxFQUFFLElBQUksQ0FBQ2tDLFlBQVksQ0FBQztFQUN6RSxDQUFDO0VBQUEvQixNQUFBLENBRURnRCxZQUFZLEdBQVosU0FBQUEsWUFBWUEsQ0FBQSxFQUFHO0lBQ1gsSUFBSSxDQUFDZixPQUFPLENBQUNFLElBQUksQ0FBQyxrQkFBa0IsQ0FBQyxDQUFDa0IsR0FBRyxDQUFDLFFBQVEsRUFBRSxJQUFJLENBQUN0QixZQUFZLENBQUM7RUFDMUUsQ0FBQztFQUFBL0IsTUFBQSxDQUVEK0IsWUFBWSxHQUFaLFNBQUFBLFlBQVlBLENBQUN0QyxLQUFLLEVBQUU7SUFDaEJBLEtBQUssQ0FBQ0ssY0FBYyxDQUFDLENBQUM7SUFFdEIsSUFBTTRDLElBQUksR0FBRzlFLDZDQUFDLENBQUM2QixLQUFLLENBQUNnQixNQUFNLENBQUMsQ0FBQ2QsR0FBRyxDQUFDLENBQUM7SUFFbEMvQiw2Q0FBQyxDQUFDLDRCQUE0QixDQUFDLENBQzFCa0YsV0FBVyxDQUFDdEIsZUFBZSxDQUFDLENBQzVCdUIsUUFBUSxXQUFTTCxJQUFNLENBQUM7SUFFN0I5RSw2Q0FBQyxDQUFDLDZDQUE2QyxDQUFDLENBQUNxRCxJQUFJLENBQUMsVUFBQ0MsQ0FBQyxFQUFFQyxFQUFFLEVBQUs7TUFDN0QsSUFBTW1DLEVBQUUsR0FBRzFGLDZDQUFDLENBQUN1RCxFQUFFLENBQUM7TUFDaEIsSUFBTWtCLEdBQUcsR0FBR2hCLHFFQUFRLENBQUNrQyxhQUFhLENBQUNELEVBQUUsQ0FBQzFELElBQUksQ0FBQyxNQUFNLENBQUMsRUFBRTtRQUFFOEMsSUFBSSxFQUFKQTtNQUFLLENBQUMsQ0FBQztNQUM3RFksRUFBRSxDQUFDMUQsSUFBSSxDQUFDLE1BQU0sRUFBRXlDLEdBQUcsQ0FBQztJQUN4QixDQUFDLENBQUM7SUFFRixJQUFNQSxHQUFHLEdBQUdqQixzQ0FBUyxDQUFDdkMsTUFBTSxDQUFDQyxRQUFRLENBQUN5RCxJQUFJLEVBQUUsSUFBSSxDQUFDO0lBQ2pERixHQUFHLENBQUNHLEtBQUssQ0FBQ0UsSUFBSSxHQUFHQSxJQUFJO0lBQ3JCN0QsTUFBTSxDQUFDMkUsT0FBTyxDQUFDQyxTQUFTLENBQUMsQ0FBQyxDQUFDLEVBQUVDLFFBQVEsQ0FBQ0MsS0FBSyxFQUFFdkMsdUNBQVUsQ0FBQztNQUFFYixRQUFRLEVBQUU4QixHQUFHLENBQUM5QixRQUFRO01BQUV4QixNQUFNLEVBQUVzQyxxRUFBUSxDQUFDd0MsZ0JBQWdCLENBQUN4QixHQUFHLENBQUNHLEtBQUs7SUFBRSxDQUFDLENBQUMsQ0FBQztFQUN0SSxDQUFDO0VBQUEsT0FBQVgsU0FBQTtBQUFBO0FBR0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNlLFNBQVNpQyxnQkFBZ0JBLENBQUNoQyxPQUFPLEVBQUU7RUFDOUMsSUFBSVAsU0FBUyxFQUFFO0lBQ1hBLFNBQVMsQ0FBQzJCLE1BQU0sQ0FBQ3BCLE9BQU8sQ0FBQztFQUM3QixDQUFDLE1BQU07SUFDSFAsU0FBUyxHQUFHLElBQUlNLFNBQVMsQ0FBQ0MsT0FBTyxDQUFDO0VBQ3RDOztFQUVBO0VBQ0EsSUFBSSxDQUFDUixpQkFBaUIsRUFBRTtJQUNwQjFELDZDQUFDLENBQUMsTUFBTSxDQUFDLENBQUNpQyxFQUFFLENBQUMsd0JBQXdCLEVBQUUsWUFBTTtNQUN6QyxJQUFJMEIsU0FBUyxFQUFFO1FBQ1hBLFNBQVMsQ0FBQzZCLE9BQU8sQ0FBQyxDQUFDO1FBQ25CN0IsU0FBUyxHQUFHLElBQUk7TUFDcEI7SUFDSixDQUFDLENBQUM7SUFDRkQsaUJBQWlCLEdBQUcsSUFBSTtFQUM1QjtBQUNKLEM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzswQkNwSEEsdUtBQUF5QyxDQUFBLEVBQUFDLENBQUEsRUFBQUMsQ0FBQSx3QkFBQUMsTUFBQSxHQUFBQSxNQUFBLE9BQUFDLENBQUEsR0FBQUYsQ0FBQSxDQUFBRyxRQUFBLGtCQUFBQyxDQUFBLEdBQUFKLENBQUEsQ0FBQUssV0FBQSw4QkFBQXBELEVBQUErQyxDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBbkQsQ0FBQSxRQUFBcUQsQ0FBQSxHQUFBSixDQUFBLElBQUFBLENBQUEsQ0FBQWxFLFNBQUEsWUFBQXVFLFNBQUEsR0FBQUwsQ0FBQSxHQUFBSyxTQUFBLEVBQUFDLENBQUEsR0FBQUMsTUFBQSxDQUFBQyxNQUFBLENBQUFKLENBQUEsQ0FBQXRFLFNBQUEsVUFBQTJFLG1CQUFBLENBQUFILENBQUEsdUJBQUFSLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFuRCxDQUFBLEVBQUFxRCxDQUFBLEVBQUFFLENBQUEsRUFBQUksQ0FBQSxNQUFBQyxDQUFBLEdBQUFULENBQUEsUUFBQVUsQ0FBQSxPQUFBQyxDQUFBLEtBQUFGLENBQUEsS0FBQVgsQ0FBQSxLQUFBYyxDQUFBLEVBQUFsQixDQUFBLEVBQUFtQixDQUFBLEVBQUFDLENBQUEsRUFBQU4sQ0FBQSxFQUFBTSxDQUFBLENBQUF6SCxJQUFBLENBQUFxRyxDQUFBLE1BQUFvQixDQUFBLFdBQUFBLEVBQUFuQixDQUFBLEVBQUFDLENBQUEsV0FBQS9DLENBQUEsR0FBQThDLENBQUEsRUFBQU8sQ0FBQSxNQUFBRSxDQUFBLEdBQUFWLENBQUEsRUFBQWlCLENBQUEsQ0FBQWIsQ0FBQSxHQUFBRixDQUFBLEVBQUFpQixDQUFBLGdCQUFBQyxFQUFBbEIsQ0FBQSxFQUFBRSxDQUFBLFNBQUFJLENBQUEsR0FBQU4sQ0FBQSxFQUFBUSxDQUFBLEdBQUFOLENBQUEsRUFBQUgsQ0FBQSxPQUFBZSxDQUFBLElBQUFGLENBQUEsS0FBQVIsQ0FBQSxJQUFBTCxDQUFBLEdBQUFjLENBQUEsQ0FBQXJHLE1BQUEsRUFBQXVGLENBQUEsVUFBQUssQ0FBQSxFQUFBbkQsQ0FBQSxHQUFBNEQsQ0FBQSxDQUFBZCxDQUFBLEdBQUFtQixDQUFBLEdBQUFILENBQUEsQ0FBQUYsQ0FBQSxFQUFBTSxDQUFBLEdBQUFsRSxDQUFBLEtBQUErQyxDQUFBLFFBQUFJLENBQUEsR0FBQWUsQ0FBQSxLQUFBakIsQ0FBQSxNQUFBTSxDQUFBLEdBQUF2RCxDQUFBLEVBQUFxRCxDQUFBLEdBQUFyRCxDQUFBLFlBQUFxRCxDQUFBLFdBQUFyRCxDQUFBLE1BQUFBLENBQUEsTUFBQTZDLENBQUEsSUFBQTdDLENBQUEsT0FBQWlFLENBQUEsTUFBQWQsQ0FBQSxHQUFBSixDQUFBLFFBQUFrQixDQUFBLEdBQUFqRSxDQUFBLFFBQUFxRCxDQUFBLE1BQUFTLENBQUEsQ0FBQUMsQ0FBQSxHQUFBZCxDQUFBLEVBQUFhLENBQUEsQ0FBQWIsQ0FBQSxHQUFBakQsQ0FBQSxPQUFBaUUsQ0FBQSxHQUFBQyxDQUFBLEtBQUFmLENBQUEsR0FBQUosQ0FBQSxRQUFBL0MsQ0FBQSxNQUFBaUQsQ0FBQSxJQUFBQSxDQUFBLEdBQUFpQixDQUFBLE1BQUFsRSxDQUFBLE1BQUErQyxDQUFBLEVBQUEvQyxDQUFBLE1BQUFpRCxDQUFBLEVBQUFhLENBQUEsQ0FBQWIsQ0FBQSxHQUFBaUIsQ0FBQSxFQUFBYixDQUFBLGNBQUFGLENBQUEsSUFBQUosQ0FBQSxhQUFBaUIsQ0FBQSxRQUFBSCxDQUFBLE9BQUFaLENBQUEscUJBQUFFLENBQUEsRUFBQVMsQ0FBQSxFQUFBTSxDQUFBLFFBQUFQLENBQUEsWUFBQVEsU0FBQSx1Q0FBQU4sQ0FBQSxVQUFBRCxDQUFBLElBQUFLLENBQUEsQ0FBQUwsQ0FBQSxFQUFBTSxDQUFBLEdBQUFiLENBQUEsR0FBQU8sQ0FBQSxFQUFBTCxDQUFBLEdBQUFXLENBQUEsR0FBQXBCLENBQUEsR0FBQU8sQ0FBQSxPQUFBUixDQUFBLEdBQUFVLENBQUEsTUFBQU0sQ0FBQSxLQUFBN0QsQ0FBQSxLQUFBcUQsQ0FBQSxHQUFBQSxDQUFBLFFBQUFBLENBQUEsU0FBQVMsQ0FBQSxDQUFBYixDQUFBLFFBQUFnQixDQUFBLENBQUFaLENBQUEsRUFBQUUsQ0FBQSxLQUFBTyxDQUFBLENBQUFiLENBQUEsR0FBQU0sQ0FBQSxHQUFBTyxDQUFBLENBQUFDLENBQUEsR0FBQVIsQ0FBQSxhQUFBSSxDQUFBLE1BQUEzRCxDQUFBLFFBQUFxRCxDQUFBLEtBQUFGLENBQUEsWUFBQUwsQ0FBQSxHQUFBOUMsQ0FBQSxDQUFBbUQsQ0FBQSxXQUFBTCxDQUFBLEdBQUFBLENBQUEsQ0FBQXNCLElBQUEsQ0FBQXBFLENBQUEsRUFBQXVELENBQUEsVUFBQVksU0FBQSwyQ0FBQXJCLENBQUEsQ0FBQXVCLElBQUEsU0FBQXZCLENBQUEsRUFBQVMsQ0FBQSxHQUFBVCxDQUFBLENBQUF6RixLQUFBLEVBQUFnRyxDQUFBLFNBQUFBLENBQUEsb0JBQUFBLENBQUEsS0FBQVAsQ0FBQSxHQUFBOUMsQ0FBQSxDQUFBc0UsTUFBQSxLQUFBeEIsQ0FBQSxDQUFBc0IsSUFBQSxDQUFBcEUsQ0FBQSxHQUFBcUQsQ0FBQSxTQUFBRSxDQUFBLEdBQUFZLFNBQUEsdUNBQUFoQixDQUFBLGdCQUFBRSxDQUFBLE9BQUFyRCxDQUFBLEdBQUE2QyxDQUFBLGNBQUFDLENBQUEsSUFBQWUsQ0FBQSxHQUFBQyxDQUFBLENBQUFiLENBQUEsUUFBQU0sQ0FBQSxHQUFBUixDQUFBLENBQUFxQixJQUFBLENBQUFuQixDQUFBLEVBQUFhLENBQUEsT0FBQUUsQ0FBQSxrQkFBQWxCLENBQUEsSUFBQTlDLENBQUEsR0FBQTZDLENBQUEsRUFBQVEsQ0FBQSxNQUFBRSxDQUFBLEdBQUFULENBQUEsY0FBQWEsQ0FBQSxtQkFBQXRHLEtBQUEsRUFBQXlGLENBQUEsRUFBQXVCLElBQUEsRUFBQVIsQ0FBQSxTQUFBZCxDQUFBLEVBQUFJLENBQUEsRUFBQW5ELENBQUEsUUFBQXVELENBQUEsUUFBQVMsQ0FBQSxnQkFBQVYsVUFBQSxjQUFBaUIsa0JBQUEsY0FBQUMsMkJBQUEsS0FBQTFCLENBQUEsR0FBQVUsTUFBQSxDQUFBaUIsY0FBQSxNQUFBcEIsQ0FBQSxNQUFBSixDQUFBLElBQUFILENBQUEsQ0FBQUEsQ0FBQSxJQUFBRyxDQUFBLFNBQUFTLG1CQUFBLENBQUFaLENBQUEsT0FBQUcsQ0FBQSxpQ0FBQUgsQ0FBQSxHQUFBUyxDQUFBLEdBQUFpQiwwQkFBQSxDQUFBekYsU0FBQSxHQUFBdUUsU0FBQSxDQUFBdkUsU0FBQSxHQUFBeUUsTUFBQSxDQUFBQyxNQUFBLENBQUFKLENBQUEsWUFBQU0sRUFBQWQsQ0FBQSxXQUFBVyxNQUFBLENBQUFrQixjQUFBLEdBQUFsQixNQUFBLENBQUFrQixjQUFBLENBQUE3QixDQUFBLEVBQUEyQiwwQkFBQSxLQUFBM0IsQ0FBQSxDQUFBOEIsU0FBQSxHQUFBSCwwQkFBQSxFQUFBZCxtQkFBQSxDQUFBYixDQUFBLEVBQUFNLENBQUEseUJBQUFOLENBQUEsQ0FBQTlELFNBQUEsR0FBQXlFLE1BQUEsQ0FBQUMsTUFBQSxDQUFBRixDQUFBLEdBQUFWLENBQUEsV0FBQTBCLGlCQUFBLENBQUF4RixTQUFBLEdBQUF5RiwwQkFBQSxFQUFBZCxtQkFBQSxDQUFBSCxDQUFBLGlCQUFBaUIsMEJBQUEsR0FBQWQsbUJBQUEsQ0FBQWMsMEJBQUEsaUJBQUFELGlCQUFBLEdBQUFBLGlCQUFBLENBQUFLLFdBQUEsd0JBQUFsQixtQkFBQSxDQUFBYywwQkFBQSxFQUFBckIsQ0FBQSx3QkFBQU8sbUJBQUEsQ0FBQUgsQ0FBQSxHQUFBRyxtQkFBQSxDQUFBSCxDQUFBLEVBQUFKLENBQUEsZ0JBQUFPLG1CQUFBLENBQUFILENBQUEsRUFBQU4sQ0FBQSxpQ0FBQVMsbUJBQUEsQ0FBQUgsQ0FBQSw4REFBQXNCLFlBQUEsWUFBQUEsYUFBQSxhQUFBQyxDQUFBLEVBQUE5RSxDQUFBLEVBQUErRSxDQUFBLEVBQUFwQixDQUFBO0FBQUEsU0FBQUQsb0JBQUFiLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFILENBQUEsUUFBQTlDLENBQUEsR0FBQXdELE1BQUEsQ0FBQXdCLGNBQUEsUUFBQWhGLENBQUEsdUJBQUE2QyxDQUFBLElBQUE3QyxDQUFBLFFBQUEwRCxtQkFBQSxZQUFBdUIsbUJBQUFwQyxDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBSCxDQUFBLGFBQUFLLEVBQUFKLENBQUEsRUFBQUUsQ0FBQSxJQUFBUyxtQkFBQSxDQUFBYixDQUFBLEVBQUFFLENBQUEsWUFBQUYsQ0FBQSxnQkFBQXFDLE9BQUEsQ0FBQW5DLENBQUEsRUFBQUUsQ0FBQSxFQUFBSixDQUFBLFNBQUFFLENBQUEsR0FBQS9DLENBQUEsR0FBQUEsQ0FBQSxDQUFBNkMsQ0FBQSxFQUFBRSxDQUFBLElBQUExRixLQUFBLEVBQUE0RixDQUFBLEVBQUFrQyxVQUFBLEdBQUFyQyxDQUFBLEVBQUFzQyxZQUFBLEdBQUF0QyxDQUFBLEVBQUF1QyxRQUFBLEdBQUF2QyxDQUFBLE1BQUFELENBQUEsQ0FBQUUsQ0FBQSxJQUFBRSxDQUFBLElBQUFFLENBQUEsYUFBQUEsQ0FBQSxjQUFBQSxDQUFBLG1CQUFBTyxtQkFBQSxDQUFBYixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBSCxDQUFBO0FBQUEsU0FBQXdDLG1CQUFBckMsQ0FBQSxFQUFBSCxDQUFBLEVBQUFELENBQUEsRUFBQUUsQ0FBQSxFQUFBSSxDQUFBLEVBQUFhLENBQUEsRUFBQVgsQ0FBQSxjQUFBckQsQ0FBQSxHQUFBaUQsQ0FBQSxDQUFBZSxDQUFBLEVBQUFYLENBQUEsR0FBQUUsQ0FBQSxHQUFBdkQsQ0FBQSxDQUFBM0MsS0FBQSxXQUFBNEYsQ0FBQSxnQkFBQUosQ0FBQSxDQUFBSSxDQUFBLEtBQUFqRCxDQUFBLENBQUFxRSxJQUFBLEdBQUF2QixDQUFBLENBQUFTLENBQUEsSUFBQWdDLE9BQUEsQ0FBQUMsT0FBQSxDQUFBakMsQ0FBQSxFQUFBa0MsSUFBQSxDQUFBMUMsQ0FBQSxFQUFBSSxDQUFBO0FBQUEsU0FBQXVDLGtCQUFBekMsQ0FBQSw2QkFBQUgsQ0FBQSxTQUFBRCxDQUFBLEdBQUE4QyxTQUFBLGFBQUFKLE9BQUEsV0FBQXhDLENBQUEsRUFBQUksQ0FBQSxRQUFBYSxDQUFBLEdBQUFmLENBQUEsQ0FBQXBFLEtBQUEsQ0FBQWlFLENBQUEsRUFBQUQsQ0FBQSxZQUFBK0MsTUFBQTNDLENBQUEsSUFBQXFDLGtCQUFBLENBQUF0QixDQUFBLEVBQUFqQixDQUFBLEVBQUFJLENBQUEsRUFBQXlDLEtBQUEsRUFBQUMsTUFBQSxVQUFBNUMsQ0FBQSxjQUFBNEMsT0FBQTVDLENBQUEsSUFBQXFDLGtCQUFBLENBQUF0QixDQUFBLEVBQUFqQixDQUFBLEVBQUFJLENBQUEsRUFBQXlDLEtBQUEsRUFBQUMsTUFBQSxXQUFBNUMsQ0FBQSxLQUFBMkMsS0FBQTtBQUR1QjtBQUN3QjtBQUNBO0FBQ2M7O0FBRTdEO0FBQ0E7QUFDQTtBQUNBLFNBQVNNLEtBQUtBLENBQUNDLEVBQUUsRUFBRTtFQUNmLE9BQU8sSUFBSVosT0FBTyxDQUFDLFVBQUFDLE9BQU87SUFBQSxPQUFJWSxVQUFVLENBQUNaLE9BQU8sRUFBRVcsRUFBRSxDQUFDO0VBQUEsRUFBQztBQUMxRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxTQUFTRSxhQUFhQSxDQUFDQyxLQUFLLEVBQUU7RUFDMUIsT0FBT0EsS0FBSyxDQUFDQyxNQUFNLENBQ2YsVUFBQ0MsT0FBTyxFQUFFQyxJQUFJO0lBQUEsT0FBS0QsT0FBTyxDQUFDZixJQUFJLENBQUMsVUFBQWlCLE1BQU07TUFBQSxPQUFJRCxJQUFJLENBQUMsQ0FBQyxDQUFDaEIsSUFBSSxDQUFDa0IsS0FBSyxDQUFDNUgsU0FBUyxDQUFDNkgsTUFBTSxDQUFDcEssSUFBSSxDQUFDa0ssTUFBTSxDQUFDLENBQUM7SUFBQSxFQUFDO0VBQUEsR0FDM0ZuQixPQUFPLENBQUNDLE9BQU8sQ0FBQyxFQUFFLENBQ3RCLENBQUM7QUFDTDtBQUVPLElBQU1xQixTQUFTO0VBQ2xCLFNBQUFBLFVBQVlDLE9BQU8sRUFBRTFLLE1BQU0sRUFBRTtJQUFBLElBQUFDLEtBQUE7SUFDekIsSUFBSSxDQUFDeUssT0FBTyxHQUFHQSxPQUFPLElBQUksQ0FBQyxDQUFDO0lBQzVCLElBQUksQ0FBQ3BGLEtBQUssR0FBR2hGLDZDQUFDLENBQUMsTUFBTSxDQUFDO0lBQ3RCLElBQUksQ0FBQ04sTUFBTSxHQUFHQSxNQUFNO0lBQ3BCLElBQUksQ0FBQzJLLFNBQVMsR0FBRyxDQUFDO0lBQ2xCLElBQUksQ0FBQ0MsZUFBZSxHQUFHLENBQUM7SUFDeEIsSUFBSSxDQUFDQyxhQUFhLEdBQUcsQ0FBQztJQUV0QixJQUFJLENBQUNDLGdCQUFnQixHQUFHLElBQUksQ0FBQ0EsZ0JBQWdCLENBQUMxSyxJQUFJLENBQUMsSUFBSSxDQUFDO0lBQ3hELElBQUksQ0FBQzJLLHFCQUFxQixHQUFHLElBQUksQ0FBQ0EscUJBQXFCLENBQUMzSyxJQUFJLENBQUMsSUFBSSxDQUFDO0lBQ2xFLElBQUksQ0FBQzRLLGNBQWMsR0FBRyxJQUFJLENBQUNBLGNBQWMsQ0FBQzVLLElBQUksQ0FBQyxJQUFJLENBQUM7SUFDcEQsSUFBSSxDQUFDNkssYUFBYSxHQUFHLElBQUksQ0FBQ0EsYUFBYSxDQUFDN0ssSUFBSSxDQUFDLElBQUksQ0FBQztJQUNsRCxJQUFJLENBQUM4SyxlQUFlLEdBQUcsSUFBSSxDQUFDQSxlQUFlLENBQUM5SyxJQUFJLENBQUMsSUFBSSxDQUFDO0lBQ3RELElBQUksQ0FBQytLLHlCQUF5QixHQUFHLElBQUksQ0FBQ0EseUJBQXlCLENBQUMvSyxJQUFJLENBQUMsSUFBSSxDQUFDO0lBRTFFLElBQUksQ0FBQ3dGLE1BQU0sQ0FBQyxDQUFDOztJQUViO0lBQ0F0Riw2Q0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDaUMsRUFBRSxDQUFDLHdCQUF3QixFQUFFO01BQUEsT0FBTXRDLEtBQUksQ0FBQ3lGLFlBQVksQ0FBQyxDQUFDO0lBQUEsRUFBQztFQUNyRTtFQUFDLElBQUFoRCxNQUFBLEdBQUErSCxTQUFBLENBQUE5SCxTQUFBO0VBQUFELE1BQUEsQ0FFRGtELE1BQU0sR0FBTixTQUFBQSxNQUFNQSxDQUFBLEVBQUc7SUFDTCxJQUFJLENBQUN3RixjQUFjLEdBQUc5Syw2Q0FBQyxDQUFDLDBCQUEwQixFQUFFLElBQUksQ0FBQ04sTUFBTSxDQUFDO0lBQ2hFLElBQUksQ0FBQ3FMLFlBQVksR0FBRy9LLDZDQUFDLENBQUMsY0FBYyxFQUFFLElBQUksQ0FBQzhLLGNBQWMsQ0FBQztJQUMxRCxJQUFJLENBQUNFLHFCQUFxQixHQUFHaEwsNkNBQUMsQ0FBQyxrQ0FBa0MsRUFBRSxJQUFJLENBQUNOLE1BQU0sQ0FBQztJQUMvRSxJQUFJLENBQUN1TCxxQkFBcUIsR0FBR2pMLDZDQUFDLENBQUMsa0NBQWtDLEVBQUUsSUFBSSxDQUFDTixNQUFNLENBQUM7SUFDL0UsSUFBSSxDQUFDd0wsbUJBQW1CLEdBQUdsTCw2Q0FBQyxDQUFDLGNBQWMsRUFBRSxJQUFJLENBQUNOLE1BQU0sQ0FBQztJQUV6RCxJQUFJLENBQUMwRixZQUFZLENBQUMsQ0FBQztJQUNuQixJQUFJLENBQUNDLFVBQVUsQ0FBQyxDQUFDO0lBRWpCLElBQUksQ0FBQzhGLFNBQVMsQ0FBQyxDQUFDO0lBQ2hCLElBQUksSUFBSSxDQUFDZixPQUFPLENBQUNnQixNQUFNLEVBQUU7TUFDckIsSUFBSSxDQUFDQyxlQUFlLENBQUMsQ0FBQztJQUMxQjtFQUNKLENBQUM7RUFBQWpKLE1BQUEsQ0FFRGlELFVBQVUsR0FBVixTQUFBQSxVQUFVQSxDQUFBLEVBQUc7SUFDVCxJQUFJLENBQUMzRixNQUFNLENBQUN1QyxFQUFFLENBQUMsUUFBUSxFQUFFLHlCQUF5QixFQUFFLElBQUksQ0FBQ3VJLGdCQUFnQixDQUFDO0lBQzFFLElBQUksQ0FBQzlLLE1BQU0sQ0FBQ3VDLEVBQUUsQ0FBQyxPQUFPLEVBQUUsK0JBQStCLEVBQUUsSUFBSSxDQUFDd0kscUJBQXFCLENBQUM7SUFDcEYsSUFBSSxDQUFDL0ssTUFBTSxDQUFDdUMsRUFBRSxDQUFDLE9BQU8sRUFBRSwwQkFBMEIsRUFBRSxJQUFJLENBQUMwSSxhQUFhLENBQUM7SUFDdkUsSUFBSSxDQUFDM0YsS0FBSyxDQUFDL0MsRUFBRSxDQUFDLDJCQUEyQixFQUFFLElBQUksQ0FBQ3lJLGNBQWMsQ0FBQztJQUMvRCxJQUFJLENBQUMxRixLQUFLLENBQUMvQyxFQUFFLENBQUMsc0JBQXNCLEVBQUUsSUFBSSxDQUFDMkksZUFBZSxDQUFDO0lBQzNELElBQUksQ0FBQ00sbUJBQW1CLENBQUNqSixFQUFFLENBQUMsT0FBTyxFQUFFLElBQUksQ0FBQzRJLHlCQUF5QixDQUFDO0VBQ3hFLENBQUM7RUFBQXpJLE1BQUEsQ0FFRGdELFlBQVksR0FBWixTQUFBQSxZQUFZQSxDQUFBLEVBQUc7SUFDWCxJQUFJLENBQUMxRixNQUFNLENBQUMrRixHQUFHLENBQUMsUUFBUSxFQUFFLHlCQUF5QixFQUFFLElBQUksQ0FBQytFLGdCQUFnQixDQUFDO0lBQzNFLElBQUksQ0FBQzlLLE1BQU0sQ0FBQytGLEdBQUcsQ0FBQyxPQUFPLEVBQUUsK0JBQStCLEVBQUUsSUFBSSxDQUFDZ0YscUJBQXFCLENBQUM7SUFDckYsSUFBSSxDQUFDL0ssTUFBTSxDQUFDK0YsR0FBRyxDQUFDLE9BQU8sRUFBRSwwQkFBMEIsRUFBRSxJQUFJLENBQUNrRixhQUFhLENBQUM7SUFDeEUsSUFBSSxDQUFDM0YsS0FBSyxDQUFDUyxHQUFHLENBQUMsMkJBQTJCLEVBQUUsSUFBSSxDQUFDaUYsY0FBYyxDQUFDO0lBQ2hFLElBQUksQ0FBQzFGLEtBQUssQ0FBQ1MsR0FBRyxDQUFDLHNCQUFzQixFQUFFLElBQUksQ0FBQ21GLGVBQWUsQ0FBQztJQUM1RCxJQUFJLENBQUNNLG1CQUFtQixDQUFDekYsR0FBRyxDQUFDLE9BQU8sRUFBRSxJQUFJLENBQUNvRix5QkFBeUIsQ0FBQztFQUN6RSxDQUFDO0VBQUF6SSxNQUFBLENBRUR5SSx5QkFBeUIsR0FBekIsU0FBQUEseUJBQXlCQSxDQUFDaEosS0FBSyxFQUFFO0lBQzdCQSxLQUFLLENBQUNLLGNBQWMsQ0FBQyxDQUFDO0lBQ3RCLElBQUksQ0FBQ29KLGlCQUFpQixDQUFDLENBQUM7RUFDNUIsQ0FBQztFQUFBbEosTUFBQSxDQUVEd0ksZUFBZSxHQUFmLFNBQUFBLGVBQWVBLENBQUEsRUFBRztJQUNkLElBQUksQ0FBQ1MsZUFBZSxDQUFDLENBQUM7RUFDMUIsQ0FBQztFQUFBakosTUFBQSxDQUVEbUosaUJBQWlCLEdBQWpCLFNBQUFBLGlCQUFpQkEsQ0FBQSxFQUFHO0lBQ2hCLElBQUksQ0FBQ04scUJBQXFCLENBQUM5RixRQUFRLENBQUMsa0JBQWtCLENBQUM7SUFDdkQsSUFBSSxDQUFDMkYsY0FBYyxDQUFDM0YsUUFBUSxDQUFDLFNBQVMsQ0FBQztFQUMzQyxDQUFDO0VBQUEvQyxNQUFBLENBRURrSixpQkFBaUIsR0FBakIsU0FBQUEsaUJBQWlCQSxDQUFBLEVBQUc7SUFDaEIsSUFBSSxDQUFDTixxQkFBcUIsQ0FBQ1EsR0FBRyxDQUFDLE9BQU8sRUFBRSxDQUFDLENBQUM7SUFDMUMsSUFBSSxDQUFDUCxxQkFBcUIsQ0FBQzlGLFFBQVEsQ0FBQyxrQkFBa0IsQ0FBQztJQUN2RCxJQUFJLENBQUMyRixjQUFjLENBQUM1RixXQUFXLENBQUMsU0FBUyxDQUFDO0VBQzlDLENBQUM7RUFBQTlDLE1BQUEsQ0FFRHFKLG1CQUFtQixHQUFuQixTQUFBQSxtQkFBbUJBLENBQUEsRUFBRztJQUNsQixJQUFJLElBQUksQ0FBQ2xCLGFBQWEsR0FBRyxDQUFDLEVBQUU7TUFDeEIsSUFBSSxDQUFDUyxxQkFBcUIsQ0FBQ1EsR0FBRyxDQUFDLE9BQU8sRUFBSyxJQUFJLENBQUNsQixlQUFlLEdBQUcsSUFBSSxDQUFDQyxhQUFhLEdBQUcsR0FBRyxNQUFHLENBQUM7SUFDbEcsQ0FBQyxNQUFNO01BQ0gsSUFBSSxDQUFDUyxxQkFBcUIsQ0FBQ1EsR0FBRyxDQUFDLE9BQU8sRUFBRSxDQUFDLENBQUM7SUFDOUM7RUFDSixDQUFDO0VBQUFwSixNQUFBLENBRURzSix3QkFBd0IsR0FBeEIsU0FBQUEsd0JBQXdCQSxDQUFBLEVBQUc7SUFDdkIsSUFBSSxDQUFDVCxxQkFBcUIsQ0FBQy9GLFdBQVcsQ0FBQyxrQkFBa0IsQ0FBQztFQUM5RCxDQUFDO0VBQUE5QyxNQUFBLENBRUR1SixlQUFlLEdBQWYsU0FBQUEsZUFBZUEsQ0FBQSxFQUFHO0lBQ2QsSUFBSSxDQUFDWixZQUFZLENBQUM3RixXQUFXLENBQUMsa0JBQWtCLENBQUM7RUFDckQsQ0FBQztFQUFBOUMsTUFBQSxDQUVEd0osZUFBZSxHQUFmLFNBQUFBLGVBQWVBLENBQUEsRUFBRztJQUNkLElBQUksQ0FBQ2IsWUFBWSxDQUFDNUYsUUFBUSxDQUFDLGtCQUFrQixDQUFDO0VBQ2xELENBQUM7RUFBQS9DLE1BQUEsQ0FFRHVJLGFBQWEsR0FBYixTQUFBQSxhQUFhQSxDQUFDOUksS0FBSyxFQUFFO0lBQ2pCQSxLQUFLLENBQUNLLGNBQWMsQ0FBQyxDQUFDO0lBRXRCLElBQUksSUFBSSxDQUFDbUksU0FBUyxLQUFLLENBQUMsRUFBRTtNQUN0QmhCLGlFQUFJLENBQUN3QyxJQUFJLENBQUM7UUFDTkMsSUFBSSxFQUFFLElBQUksQ0FBQzFCLE9BQU8sQ0FBQzJCLGlCQUFpQixJQUFJLCtCQUErQjtRQUN2RUMsSUFBSSxFQUFFO01BQ1YsQ0FBQyxDQUFDO01BQ0Y7SUFDSjtJQUVBLElBQUksQ0FBQ0MsY0FBYyxDQUFDLENBQUM7RUFDekIsQ0FBQztFQUFBN0osTUFBQSxDQUVEc0ksY0FBYyxHQUFkLFNBQUFBLGNBQWNBLENBQUM3SSxLQUFLLEVBQUVxSyxTQUFTLEVBQUU7SUFDN0IsSUFBSSxDQUFDeE0sTUFBTSxDQUFDNkUsSUFBSSw4QkFBNEIySCxTQUFTLE9BQUksQ0FBQyxDQUFDbkssR0FBRyxDQUFDLENBQUMsQ0FBQztJQUNqRSxJQUFJLENBQUNvSixTQUFTLENBQUMsQ0FBQztFQUNwQixDQUFDO0VBQUEvSSxNQUFBLENBRURxSSxxQkFBcUIsR0FBckIsU0FBQUEscUJBQXFCQSxDQUFDNUksS0FBSyxFQUFFO0lBQ3pCQSxLQUFLLENBQUNLLGNBQWMsQ0FBQyxDQUFDO0lBQ3RCLElBQU1pSyxPQUFPLEdBQUduTSw2Q0FBQyxDQUFDNkIsS0FBSyxDQUFDdUssYUFBYSxDQUFDO0lBQ3RDLElBQU1DLE1BQU0sR0FBR0YsT0FBTyxDQUFDRyxPQUFPLENBQUMsd0JBQXdCLENBQUMsQ0FBQy9ILElBQUksQ0FBQyxPQUFPLENBQUM7SUFDdEUsSUFBTWdJLFdBQVcsR0FBR0MsUUFBUSxDQUFDSCxNQUFNLENBQUN6TSxJQUFJLENBQUMsYUFBYSxDQUFDLEVBQUUsRUFBRSxDQUFDO0lBQzVELElBQU02TSxXQUFXLEdBQUdELFFBQVEsQ0FBQ0gsTUFBTSxDQUFDek0sSUFBSSxDQUFDLGFBQWEsQ0FBQyxFQUFFLEVBQUUsQ0FBQztJQUU1RCxJQUFJOE0sR0FBRyxHQUFHRixRQUFRLENBQUNILE1BQU0sQ0FBQ3RLLEdBQUcsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDOztJQUVwQztJQUNBLElBQUlvSyxPQUFPLENBQUN2TSxJQUFJLENBQUMsUUFBUSxDQUFDLEtBQUssS0FBSyxFQUFFO01BQ2xDO01BQ0EsSUFBSTZNLFdBQVcsR0FBRyxDQUFDLEVBQUU7UUFDakI7UUFDQSxJQUFLQyxHQUFHLEdBQUcsQ0FBQyxJQUFLRCxXQUFXLEVBQUU7VUFDMUJDLEdBQUcsRUFBRTtRQUNUO01BQ0osQ0FBQyxNQUFNO1FBQ0hBLEdBQUcsRUFBRTtNQUNUO0lBQ0osQ0FBQyxNQUFNLElBQUlBLEdBQUcsR0FBRyxDQUFDLEVBQUU7TUFDaEI7TUFDQSxJQUFJSCxXQUFXLEdBQUcsQ0FBQyxFQUFFO1FBQ2pCO1FBQ0EsSUFBS0csR0FBRyxHQUFHLENBQUMsSUFBS0gsV0FBVyxFQUFFO1VBQzFCRyxHQUFHLEVBQUU7UUFDVCxDQUFDLE1BQU07VUFDSEEsR0FBRyxHQUFHLENBQUM7UUFDWDtNQUNKLENBQUMsTUFBTTtRQUNIQSxHQUFHLEVBQUU7TUFDVDtJQUNKO0lBRUFMLE1BQU0sQ0FBQ3RLLEdBQUcsQ0FBQzJLLEdBQUcsQ0FBQztJQUVmLElBQUlBLEdBQUcsSUFBSSxDQUFDLEVBQUU7TUFDVixJQUFJLENBQUNDLGFBQWEsQ0FBQ04sTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDO0lBQ2pDO0lBRUEsSUFBSSxDQUFDbEIsU0FBUyxDQUFDLENBQUM7RUFDcEIsQ0FBQztFQUFBL0ksTUFBQSxDQUVEb0ksZ0JBQWdCLEdBQWhCLFNBQUFBLGdCQUFnQkEsQ0FBQzNJLEtBQUssRUFBRTtJQUNwQixJQUFNNkssR0FBRyxHQUFHRixRQUFRLENBQUMzSyxLQUFLLENBQUN1SyxhQUFhLENBQUN6TCxLQUFLLEVBQUUsRUFBRSxDQUFDO0lBQ25ELElBQUkrTCxHQUFHLElBQUksQ0FBQyxFQUFFO01BQ1YsSUFBSSxDQUFDQyxhQUFhLENBQUM5SyxLQUFLLENBQUN1SyxhQUFhLENBQUM7SUFDM0M7SUFFQSxJQUFJLENBQUNqQixTQUFTLENBQUMsQ0FBQztFQUNwQixDQUFDO0VBQUEvSSxNQUFBLENBRUR1SyxhQUFhLEdBQWIsU0FBQUEsYUFBYUEsQ0FBQ0MsS0FBSyxFQUFFO0lBQ2pCNU0sNkNBQUMsQ0FBQzRNLEtBQUssQ0FBQyxDQUFDTixPQUFPLENBQUMsT0FBTyxDQUFDLENBQUMvSCxJQUFJLENBQUMsb0NBQW9DLENBQUMsQ0FBQ3NJLE1BQU0sQ0FBQyxDQUFDO0VBQ2pGLENBQUM7RUFBQXpLLE1BQUEsQ0FFRCtJLFNBQVMsR0FBVCxTQUFBQSxTQUFTQSxDQUFBLEVBQUc7SUFBQSxJQUFBMkIsTUFBQTtJQUNSLElBQUlDLEtBQUssR0FBRyxDQUFDO0lBQ2IsSUFBSUMsS0FBSyxHQUFHLENBQUM7SUFDYixJQUFJQyxLQUFLO0lBRVQsSUFBSSxDQUFDdk4sTUFBTSxDQUFDNkUsSUFBSSxDQUFDLHlCQUF5QixDQUFDLENBQUNsQixJQUFJLENBQUMsVUFBQ0MsQ0FBQyxFQUFFQyxFQUFFLEVBQUs7TUFDeEQsSUFBTThJLE1BQU0sR0FBR3JNLDZDQUFDLENBQUN1RCxFQUFFLENBQUM7TUFDcEIsSUFBTW1KLEdBQUcsR0FBR0YsUUFBUSxDQUFDSCxNQUFNLENBQUN0SyxHQUFHLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQztNQUN0QyxJQUFNbUssU0FBUyxHQUFHRyxNQUFNLENBQUN6TSxJQUFJLENBQUMsZ0JBQWdCLENBQUM7TUFDL0MsSUFBTXNOLE1BQU0sR0FBR0osTUFBSSxDQUFDcE4sTUFBTSxDQUFDNkUsSUFBSSxnQ0FBOEIySCxTQUFTLE9BQUksQ0FBQztNQUMzRSxJQUFNaUIsUUFBUSxHQUFHQyxVQUFVLENBQUNGLE1BQU0sQ0FBQ3ROLElBQUksQ0FBQyxxQkFBcUIsQ0FBQyxDQUFDO01BQy9ELElBQU15TixRQUFRLEdBQUdILE1BQU0sQ0FBQ3ROLElBQUksQ0FBQyx5QkFBeUIsQ0FBQztNQUN2RCxJQUFNME4sUUFBUSxHQUFHSCxRQUFRLEdBQUdJLElBQUksQ0FBQ0MsS0FBSyxDQUFDTCxRQUFRLEdBQUdULEdBQUcsR0FBRyxHQUFHLENBQUMsR0FBRyxHQUFHLEdBQUcsQ0FBQztNQUN0RSxJQUFNZSxTQUFTLEdBQUdYLE1BQUksQ0FBQ3BOLE1BQU0sQ0FBQzZFLElBQUksbUNBQWlDMkgsU0FBUyxPQUFJLENBQUM7TUFFakYsSUFBSW1CLFFBQVEsRUFBRTtRQUNWSixLQUFLLEdBQUczRCwwREFBWSxDQUFDK0QsUUFBUSxDQUFDO01BQ2xDO01BRUFJLFNBQVMsQ0FBQ0MsSUFBSSxDQUFDTCxRQUFRLEdBQUc5RCw0REFBYyxDQUFDK0QsUUFBUSxFQUFFTCxLQUFLLENBQUMsR0FBRyxFQUFFLENBQUM7TUFFL0RGLEtBQUssSUFBSU8sUUFBUTtNQUNqQk4sS0FBSyxJQUFJTixHQUFHO0lBQ2hCLENBQUMsQ0FBQztJQUVGLElBQUksQ0FBQ3JDLFNBQVMsR0FBRzJDLEtBQUs7SUFFdEIsSUFBSSxDQUFDdE4sTUFBTSxDQUFDNkUsSUFBSSxDQUFDLDhCQUE4QixDQUFDLENBQUNtSixJQUFJLENBQUNWLEtBQUssQ0FBQztJQUM1RCxJQUFJLENBQUN0TixNQUFNLENBQUM2RSxJQUFJLENBQUMsK0JBQStCLENBQUMsQ0FBQ21KLElBQUksQ0FBQ25FLDREQUFjLENBQUNnRSxJQUFJLENBQUNDLEtBQUssQ0FBQ1QsS0FBSyxHQUFHLEdBQUcsQ0FBQyxHQUFHLEdBQUcsRUFBRUUsS0FBSyxDQUFDLENBQUM7RUFDaEgsQ0FBQztFQUFBN0ssTUFBQSxDQUVENkosY0FBYyxHQUFkLFNBQUFBLGNBQWNBLENBQUEsRUFBRztJQUFBLElBQUEwQixNQUFBO0lBQ2IsSUFBSUMsS0FBSyxHQUFHLElBQUk7O0lBRWhCO0lBQ0EsSUFBSSxDQUFDbE8sTUFBTSxDQUFDNkUsSUFBSSxDQUFDLDBCQUEwQixDQUFDLENBQUNsQixJQUFJLENBQUMsVUFBQ0MsQ0FBQyxFQUFFQyxFQUFFLEVBQUs7TUFDekQsSUFBTXNLLEdBQUcsR0FBRzdOLDZDQUFDLENBQUN1RCxFQUFFLENBQUM7TUFDakIsSUFBTW1KLEdBQUcsR0FBR2pLLE1BQU0sQ0FBQ29MLEdBQUcsQ0FBQ3ZCLE9BQU8sQ0FBQyxPQUFPLENBQUMsQ0FBQy9ILElBQUksQ0FBQyx5QkFBeUIsQ0FBQyxDQUFDeEMsR0FBRyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUM7TUFFbkYsSUFBSTJLLEdBQUcsR0FBRyxDQUFDLElBQUltQixHQUFHLENBQUN0SixJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMxRCxNQUFNLEtBQUssQ0FBQyxFQUFFO1FBQzFDZ04sR0FBRyxDQUFDSCxJQUFJLDhrQkFNWUMsTUFBSSxDQUFDdkQsT0FBTyxDQUFDMEQsc0JBQXNCLHdGQUd0RCxDQUFDO1FBQ0ZELEdBQUcsQ0FBQ3RKLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQy9DLElBQUksQ0FBQyxDQUFDLENBQUN1TSxNQUFNLENBQUMsR0FBRyxDQUFDO1FBQ3hDSCxLQUFLLEdBQUcsS0FBSztNQUNqQjtJQUNKLENBQUMsQ0FBQztJQUVGLElBQUksQ0FBQ0EsS0FBSyxFQUFFO0lBRVosSUFBTUksUUFBUSxHQUFHLEVBQUU7SUFDbkIsSUFBSSxDQUFDMUQsZUFBZSxHQUFHLENBQUM7SUFFeEIsSUFBSSxDQUFDNUssTUFBTSxDQUFDNkUsSUFBSSxDQUFDLHlCQUF5QixDQUFDLENBQUNsQixJQUFJLENBQUMsVUFBQ0MsQ0FBQyxFQUFFQyxFQUFFLEVBQUs7TUFDeEQsSUFBTThJLE1BQU0sR0FBR3JNLDZDQUFDLENBQUN1RCxFQUFFLENBQUM7TUFDcEIsSUFBTW1KLEdBQUcsR0FBR0YsUUFBUSxDQUFDSCxNQUFNLENBQUN0SyxHQUFHLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQztNQUN0QyxJQUFNbUssU0FBUyxHQUFHRyxNQUFNLENBQUN6TSxJQUFJLENBQUMsZ0JBQWdCLENBQUM7TUFDL0MsSUFBTXFPLElBQUksR0FBRzVCLE1BQU0sQ0FBQ0MsT0FBTyxDQUFDLE9BQU8sQ0FBQyxDQUFDL0gsSUFBSSxDQUFDLCtCQUErQixDQUFDLENBQUMsQ0FBQyxDQUFDO01BRTdFLElBQUltSSxHQUFHLEdBQUcsQ0FBQyxFQUFFO1FBQ1RzQixRQUFRLENBQUNFLElBQUksY0FBQWxGLGlCQUFBLGNBQUFiLFlBQUEsR0FBQUUsQ0FBQSxDQUFDLFNBQUE4RixRQUFBO1VBQUEsT0FBQWhHLFlBQUEsR0FBQUMsQ0FBQSxXQUFBZ0csUUFBQTtZQUFBLGtCQUFBQSxRQUFBLENBQUE3SCxDQUFBO2NBQUE7Z0JBQ1ZvSCxNQUFJLENBQUNyRCxlQUFlLEVBQUU7Z0JBQ3RCcUQsTUFBSSxDQUFDbEMsbUJBQW1CLENBQUMsQ0FBQztnQkFBQzJDLFFBQUEsQ0FBQTdILENBQUE7Z0JBQUEsT0FFckJvSCxNQUFJLENBQUNVLFVBQVUsQ0FBQ25DLFNBQVMsRUFBRVEsR0FBRyxFQUFFdUIsSUFBSSxDQUFDO2NBQUE7Z0JBQUU7O2dCQUU3QzVCLE1BQU0sQ0FBQ3RLLEdBQUcsQ0FBQyxDQUFDLENBQUM7Z0JBQ2I0TCxNQUFJLENBQUN4QyxTQUFTLENBQUMsQ0FBQzs7Z0JBRWhCO2dCQUFBaUQsUUFBQSxDQUFBN0gsQ0FBQTtnQkFBQSxPQUNNaUQsS0FBSyxDQUFDLElBQUksQ0FBQztjQUFBO2dCQUFBLE9BQUE0RSxRQUFBLENBQUE5RyxDQUFBO1lBQUE7VUFBQSxHQUFBNkcsT0FBQTtRQUFBLENBQ3BCLEdBQUM7TUFDTjtJQUNKLENBQUMsQ0FBQztJQUVGLElBQUksQ0FBQzVELGFBQWEsR0FBR3lELFFBQVEsQ0FBQ25OLE1BQU07SUFDcEMsSUFBSSxDQUFDMEssaUJBQWlCLENBQUMsQ0FBQztJQUN4QixJQUFJLENBQUNJLGVBQWUsQ0FBQyxDQUFDO0lBRXRCaEMsYUFBYSxDQUFDcUUsUUFBUSxDQUFDLENBQUNqRixJQUFJLENBQUMsWUFBTTtNQUMvQjRFLE1BQUksQ0FBQ2pDLHdCQUF3QixDQUFDLENBQUM7TUFDL0JpQyxNQUFJLENBQUMvQixlQUFlLENBQUMsQ0FBQztNQUN0QjtNQUNBK0IsTUFBSSxDQUFDVyxpQkFBaUIsQ0FBQyxDQUFDO0lBQzVCLENBQUMsQ0FBQztFQUNOLENBQUM7RUFBQWxNLE1BQUEsQ0FFS2lNLFVBQVU7SUFBQSxJQUFBRSxXQUFBLEdBQUF2RixpQkFBQSxjQUFBYixZQUFBLEdBQUFFLENBQUEsQ0FBaEIsU0FBQW1HLFNBQWlCdEMsU0FBUyxFQUFFUSxHQUFHLEVBQUV1QixJQUFJO01BQUEsSUFBQVEsTUFBQTtNQUFBLElBQUFDLFFBQUEsRUFBQTVFLE9BQUE7TUFBQSxPQUFBM0IsWUFBQSxHQUFBQyxDQUFBLFdBQUF1RyxTQUFBO1FBQUEsa0JBQUFBLFNBQUEsQ0FBQXBJLENBQUE7VUFBQTtZQUFBLElBQUowSCxJQUFJO2NBQUpBLElBQUksR0FBR1csU0FBUztZQUFBO1lBQUEsTUFFekMzTixNQUFNLENBQUM0TixRQUFRLEtBQUtELFNBQVM7Y0FBQUQsU0FBQSxDQUFBcEksQ0FBQTtjQUFBO1lBQUE7WUFBQSxPQUFBb0ksU0FBQSxDQUFBckgsQ0FBQTtVQUFBO1lBSTNCb0gsUUFBUSxHQUFHLElBQUlHLFFBQVEsQ0FBQ1osSUFBSSxJQUFJVyxTQUFTLENBQUM7WUFDaERGLFFBQVEsQ0FBQ2hNLEdBQUcsQ0FBQyxZQUFZLEVBQUV3SixTQUFTLENBQUM7WUFDckN3QyxRQUFRLENBQUNoTSxHQUFHLENBQUMsT0FBTyxFQUFFZ0ssR0FBRyxDQUFDO1lBRXBCNUMsT0FBTyxHQUFHLElBQUlqQixPQUFPLENBQUMsVUFBQ0MsT0FBTyxFQUFLO2NBQ3JDTSxzRUFBUyxDQUFDMkYsSUFBSSxDQUFDQyxPQUFPLENBQUNOLFFBQVEsRUFBRSxVQUFDTyxHQUFHLEVBQUVDLFFBQVEsRUFBSztnQkFBQSxJQUFBQyxjQUFBLEVBQUFDLGVBQUE7Z0JBQ2hELElBQUlDLFlBQVksR0FBR0osR0FBRyxJQUFJQyxRQUFRLENBQUN0UCxJQUFJLENBQUMwUCxLQUFLO2dCQUU3QyxJQUFJSixRQUFRLGFBQUFDLGNBQUEsR0FBUkQsUUFBUSxDQUFFdFAsSUFBSSxjQUFBdVAsY0FBQSxHQUFkQSxjQUFBLENBQWdCRyxLQUFLLGFBQXJCSCxjQUFBLENBQXVCSSxNQUFNLEVBQUU7a0JBQy9CRixZQUFZLEdBQUdaLE1BQUksQ0FBQ3JFLE9BQU8sQ0FBQ29GLFNBQVMsQ0FBQ0MsT0FBTyxDQUFDLE9BQU8sRUFBRVAsUUFBUSxDQUFDdFAsSUFBSSxDQUFDMFAsS0FBSyxDQUFDQyxNQUFNLENBQUM7Z0JBQ3RGO2dCQUVBLElBQUlMLFFBQVEsYUFBQUUsZUFBQSxHQUFSRixRQUFRLENBQUV0UCxJQUFJLGNBQUF3UCxlQUFBLEdBQWRBLGVBQUEsQ0FBZ0JFLEtBQUssYUFBckJGLGVBQUEsQ0FBdUJNLE1BQU0sRUFBRTtrQkFDL0JMLFlBQVksR0FBR1osTUFBSSxDQUFDckUsT0FBTyxDQUFDdUYsU0FBUyxDQUFDRixPQUFPLENBQUMsT0FBTyxFQUFFUCxRQUFRLENBQUN0UCxJQUFJLENBQUMwUCxLQUFLLENBQUNJLE1BQU0sQ0FBQztnQkFDdEY7O2dCQUVBO2dCQUNBLElBQUlMLFlBQVksRUFBRTtrQkFDZDtrQkFDQSxJQUFNTyxHQUFHLEdBQUc5SixRQUFRLENBQUMrSixhQUFhLENBQUMsS0FBSyxDQUFDO2tCQUN6Q0QsR0FBRyxDQUFDRSxTQUFTLEdBQUdULFlBQVk7a0JBRTVCVSxLQUFLLENBQUNILEdBQUcsQ0FBQ0ksV0FBVyxJQUFJSixHQUFHLENBQUNLLFNBQVMsQ0FBQztnQkFDM0M7Z0JBRUFuSCxPQUFPLENBQUMsQ0FBQztjQUNiLENBQUMsQ0FBQztZQUNOLENBQUMsQ0FBQztZQUFBNkYsU0FBQSxDQUFBcEksQ0FBQTtZQUFBLE9BRUl1RCxPQUFPO1VBQUE7WUFBQSxPQUFBNkUsU0FBQSxDQUFBckgsQ0FBQTtRQUFBO01BQUEsR0FBQWtILFFBQUE7SUFBQSxDQUNoQjtJQUFBLFNBcENLSCxVQUFVQSxDQUFBNkIsRUFBQSxFQUFBQyxHQUFBLEVBQUFDLEdBQUE7TUFBQSxPQUFBN0IsV0FBQSxDQUFBcE0sS0FBQSxPQUFBOEcsU0FBQTtJQUFBO0lBQUEsT0FBVm9GLFVBQVU7RUFBQTtFQUFBak0sTUFBQSxDQXNDaEJpSixlQUFlLEdBQWYsU0FBQUEsZUFBZUEsQ0FBQSxFQUFHO0lBQUEsSUFBQWdGLE1BQUE7SUFDZHJRLGlEQUFLLENBQUMsc0JBQXNCLEVBQUUsVUFBQUosSUFBSSxFQUFJO01BQ2xDLElBQUksQ0FBQ0EsSUFBSSxDQUFDaUIsTUFBTSxFQUFFO1FBQ2Q7TUFDSjtNQUVBLElBQU15UCxJQUFJLEdBQUcsQ0FBQyxDQUFDO01BRWYxUSxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMyUSxTQUFTLENBQUNDLGFBQWEsQ0FBQ0MsT0FBTyxDQUFDLFVBQUFDLElBQUksRUFBSTtRQUM1QyxJQUFJLE9BQU9KLElBQUksQ0FBQ0ksSUFBSSxDQUFDeEUsU0FBUyxDQUFDLEtBQUssV0FBVyxFQUFFO1VBQzdDb0UsSUFBSSxDQUFDSSxJQUFJLENBQUN4RSxTQUFTLENBQUMsSUFBSXdFLElBQUksQ0FBQ0MsUUFBUTtRQUN6QyxDQUFDLE1BQU07VUFDSEwsSUFBSSxDQUFDSSxJQUFJLENBQUN4RSxTQUFTLENBQUMsR0FBR3dFLElBQUksQ0FBQ0MsUUFBUTtRQUN4QztNQUNKLENBQUMsQ0FBQztNQUVGM1EsNkNBQUMsQ0FBQyw4QkFBOEIsRUFBRXFRLE1BQUksQ0FBQzNRLE1BQU0sQ0FBQyxDQUFDMkQsSUFBSSxDQUFDLFVBQUNDLENBQUMsRUFBRUMsRUFBRSxFQUFLO1FBQzNELElBQU1zSyxHQUFHLEdBQUc3Tiw2Q0FBQyxDQUFDdUQsRUFBRSxDQUFDO1FBQ2pCLElBQU0ySSxTQUFTLEdBQUdNLFFBQVEsQ0FBQ3FCLEdBQUcsQ0FBQ2pPLElBQUksQ0FBQyxvQkFBb0IsQ0FBQyxFQUFFLEVBQUUsQ0FBQztRQUM5RCxJQUFJMFEsSUFBSSxDQUFDcEUsU0FBUyxDQUFDLEVBQUU7VUFDakIyQixHQUFHLENBQUNILElBQUksQ0FBQzRDLElBQUksQ0FBQ3BFLFNBQVMsQ0FBQyxDQUFDO1VBQ3pCMkIsR0FBRyxDQUFDdkIsT0FBTyxDQUFDLG9CQUFvQixDQUFDLENBQUMvSyxJQUFJLENBQUMsQ0FBQztRQUM1QyxDQUFDLE1BQU07VUFDSHNNLEdBQUcsQ0FBQ0gsSUFBSSxDQUFDLEdBQUcsQ0FBQztVQUNiRyxHQUFHLENBQUN2QixPQUFPLENBQUMsb0JBQW9CLENBQUMsQ0FBQzlLLElBQUksQ0FBQyxDQUFDO1FBQzVDO01BQ0osQ0FBQyxDQUFDO0lBQ04sQ0FBQyxDQUFDO0VBQ04sQ0FBQztFQUFBWSxNQUFBLENBRURrTSxpQkFBaUIsR0FBakIsU0FBQUEsaUJBQWlCQSxDQUFBLEVBQUc7SUFDaEJsRixzRUFBUyxDQUFDMkYsSUFBSSxDQUFDNkIsVUFBVSxDQUFDO01BQUVDLFFBQVEsRUFBRTtJQUFlLENBQUMsRUFBRSxVQUFDNUIsR0FBRyxFQUFFNkIsSUFBSSxFQUFLO01BQ25FLElBQUk3QixHQUFHLEVBQUU7UUFDTDtNQUNKOztNQUVBO01BQ0EsSUFBTWpLLEtBQUssR0FBR2hGLDZDQUFDLENBQUMsTUFBTSxDQUFDO01BQ3ZCLElBQU0rUSxhQUFhLEdBQUcvUSw2Q0FBQyxDQUFDLHNCQUFzQixFQUFFOFEsSUFBSSxDQUFDO01BQ3JELElBQU1FLFlBQVksR0FBR2hSLDZDQUFDLENBQUMsNkJBQTZCLENBQUM7TUFDckQsSUFBTTJRLFFBQVEsR0FBR0ksYUFBYSxDQUFDblIsSUFBSSxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUM7TUFFekRvUixZQUFZLENBQUM3TCxRQUFRLENBQUMsc0JBQXNCLENBQUM7TUFDN0NILEtBQUssQ0FBQ2lNLE9BQU8sQ0FBQyxzQkFBc0IsRUFBRU4sUUFBUSxDQUFDO0lBQ25ELENBQUMsQ0FBQztFQUNOLENBQUM7RUFBQSxPQUFBeEcsU0FBQTtBQUFBO0FBR1UsU0FBUytHLGdCQUFnQkEsQ0FBQzlHLE9BQU8sRUFBU2hILFFBQVEsRUFBaUM7RUFBQSxJQUF6RGdILE9BQU87SUFBUEEsT0FBTyxHQUFHLElBQUk7RUFBQTtFQUFBLElBQUVoSCxRQUFRO0lBQVJBLFFBQVEsR0FBRyw0QkFBNEI7RUFBQTtFQUM1RixJQUFNK04sU0FBUyxHQUFHblIsNkNBQUMsQ0FBQ29ELFFBQVEsQ0FBQztFQUM3QixJQUFJZ08sU0FBUyxHQUFHRCxTQUFTLENBQUN2UixJQUFJLENBQUMsbUJBQW1CLENBQUM7RUFFbkQsSUFBSSxFQUFFd1IsU0FBUyxZQUFZakgsU0FBUyxDQUFDLEVBQUU7SUFDbkNpSCxTQUFTLEdBQUcsSUFBSWpILFNBQVMsQ0FBQ0MsT0FBTyxFQUFFK0csU0FBUyxDQUFDO0lBQzdDQSxTQUFTLENBQUN2UixJQUFJLENBQUMsbUJBQW1CLEVBQUV3UixTQUFTLENBQUM7RUFDbEQ7RUFFQSxPQUFPQSxTQUFTO0FBQ3BCLEM7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQy9YZ0M7QUFFaEMsSUFBSUUsU0FBUztBQUViLElBQU1DLGVBQWUsbW5DQWNwQjtBQUVELElBQU1DLG1CQUFtQixvbUJBTXhCO0FBQUMsSUFFSUMsZUFBZTtFQUNqQixTQUFBQSxnQkFBWXJILE9BQU8sRUFBRTtJQUFBLElBQUF6SyxLQUFBO0lBQ2pCLElBQUksQ0FBQ3lLLE9BQU8sR0FBR0EsT0FBTztJQUN0QixJQUFJLENBQUNzSCxhQUFhLEdBQUcsR0FBRztJQUN4QixJQUFJLENBQUMxTSxLQUFLLEdBQUdoRixDQUFDLENBQUMsTUFBTSxDQUFDO0lBRXRCLElBQUksQ0FBQzJSLFFBQVEsR0FBRyxJQUFJLENBQUNDLDRCQUE0QixDQUFDLENBQUMsSUFBSSxFQUFFO0lBRXpELElBQUksQ0FBQ2xTLE1BQU0sR0FBR00sQ0FBQyxDQUFDcVIsc0RBQWUsQ0FBQ0UsZUFBZSxFQUFFO01BQzdDTyxPQUFPLEVBQUUxSCxPQUFPLENBQUMySCx3QkFBd0I7TUFDekNDLFNBQVMsRUFBRTVILE9BQU8sQ0FBQzZILDBCQUEwQjtNQUM3Q0MsV0FBVyxFQUFFLFNBQWJBLFdBQVdBLENBQUE7UUFBQSxPQUFRdlMsS0FBSSxDQUFDZ1MsUUFBUSxDQUFDUSxHQUFHLENBQUMsVUFBQUMsT0FBTztVQUFBLE9BQUl6UyxLQUFJLENBQUMwUyxVQUFVLENBQUNELE9BQU8sQ0FBQztRQUFBLEVBQUMsQ0FBQ3BPLElBQUksQ0FBQyxFQUFFLENBQUM7TUFBQTtJQUN0RixDQUFDLENBQUMsQ0FBQztJQUVILElBQUksSUFBSSxDQUFDMk4sUUFBUSxDQUFDOVEsTUFBTSxLQUFLLENBQUMsRUFBRTtNQUM1QixJQUFJLENBQUNuQixNQUFNLENBQUN5RixRQUFRLENBQUMsVUFBVSxDQUFDLENBQUMzRCxJQUFJLENBQUMsQ0FBQztJQUMzQyxDQUFDLE1BQU07TUFDSCxJQUFJLENBQUM5QixNQUFNLENBQUN3RixXQUFXLENBQUMsVUFBVSxDQUFDLENBQUMzRCxJQUFJLENBQUMsQ0FBQztJQUM5QztJQUVBLElBQUksQ0FBQ3lELEtBQUssQ0FBQ3NOLE1BQU0sQ0FBQyxJQUFJLENBQUM1UyxNQUFNLENBQUM7SUFFOUIsSUFBSSxDQUFDNlMsWUFBWSxHQUFHLElBQUksQ0FBQzdTLE1BQU0sQ0FBQzZFLElBQUksQ0FBQyw2QkFBNkIsQ0FBQztJQUNuRSxJQUFJLENBQUNpTyxjQUFjLEdBQUcsSUFBSSxDQUFDOVMsTUFBTSxDQUFDNkUsSUFBSSxDQUFDLCtCQUErQixDQUFDO0lBRXZFLElBQUksQ0FBQ2tPLGdCQUFnQixDQUFDLENBQUM7SUFFdkIsSUFBSSxDQUFDcE4sVUFBVSxDQUFDLENBQUM7RUFDckI7RUFBQyxJQUFBakQsTUFBQSxHQUFBcVAsZUFBQSxDQUFBcFAsU0FBQTtFQUFBRCxNQUFBLENBRUR3UCw0QkFBNEIsR0FBNUIsU0FBQUEsNEJBQTRCQSxDQUFBLEVBQUc7SUFDM0IsSUFBSSxDQUFDM1EsTUFBTSxDQUFDeVIsWUFBWSxFQUFFO01BQ3RCO0lBQ0o7SUFDQSxJQUFNQyxDQUFDLEdBQUcxUixNQUFNLENBQUN5UixZQUFZLENBQUNFLE9BQU8sQ0FBQyxpQkFBaUIsQ0FBQztJQUN4RCxJQUFJRCxDQUFDLEVBQUU7TUFDSCxJQUFJO1FBQ0EsT0FBT0UsSUFBSSxDQUFDbk8sS0FBSyxDQUFDaU8sQ0FBQyxDQUFDO01BQ3hCLENBQUMsQ0FBQyxPQUFPeE0sQ0FBQyxFQUFFO1FBQ1IsT0FBTyxJQUFJO01BQ2Y7SUFDSixDQUFDLE1BQU07TUFDSCxPQUFPLElBQUk7SUFDZjtFQUNKLENBQUM7RUFBQS9ELE1BQUEsQ0FFRDBRLDBCQUEwQixHQUExQixTQUFBQSwwQkFBMEJBLENBQUEsRUFBRztJQUN6QixJQUFJLENBQUM3UixNQUFNLENBQUN5UixZQUFZLEVBQUU7TUFDdEI7SUFDSjtJQUNBelIsTUFBTSxDQUFDeVIsWUFBWSxDQUFDSyxPQUFPLENBQUMsaUJBQWlCLEVBQUVGLElBQUksQ0FBQ0csU0FBUyxDQUFDLElBQUksQ0FBQ3JCLFFBQVEsQ0FBQyxDQUFDO0VBQ2pGLENBQUM7RUFBQXZQLE1BQUEsQ0FFRGlELFVBQVUsR0FBVixTQUFBQSxVQUFVQSxDQUFBLEVBQUc7SUFBQSxJQUFBeUgsTUFBQTtJQUNULElBQUksQ0FBQzlILEtBQUssQ0FBQy9DLEVBQUUsQ0FBQyxPQUFPLEVBQUUsbUJBQW1CLEVBQUUsVUFBQUosS0FBSyxFQUFJO01BQ2pEQSxLQUFLLENBQUNLLGNBQWMsQ0FBQyxDQUFDO01BQ3RCLElBQU0yTCxHQUFHLEdBQUc3TixDQUFDLENBQUM2QixLQUFLLENBQUN1SyxhQUFhLENBQUM7TUFDbEMsSUFBTTZHLEVBQUUsR0FBR3hRLE1BQU0sQ0FBQ29MLEdBQUcsQ0FBQ2pPLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQztNQUV4QyxJQUFJa04sTUFBSSxDQUFDNkUsUUFBUSxDQUFDNU0sTUFBTSxDQUFDLFVBQUEyTCxJQUFJO1FBQUEsT0FBSUEsSUFBSSxDQUFDdUMsRUFBRSxLQUFLQSxFQUFFO01BQUEsRUFBQyxDQUFDcFMsTUFBTSxLQUFLLENBQUMsRUFBRTtRQUMzRGlNLE1BQUksQ0FBQ3VCLFVBQVUsQ0FBQztVQUNaNkUsS0FBSyxFQUFFckYsR0FBRyxDQUFDak8sSUFBSSxDQUFDLGNBQWMsQ0FBQztVQUMvQnVULEdBQUcsRUFBRXRGLEdBQUcsQ0FBQ2pPLElBQUksQ0FBQyxjQUFjLENBQUM7VUFDN0JxVCxFQUFFLEVBQUZBO1FBQ0osQ0FBQyxDQUFDO01BQ047TUFFQW5HLE1BQUksQ0FBQ3BOLE1BQU0sQ0FBQ3dGLFdBQVcsQ0FBQyxXQUFXLENBQUM7SUFDeEMsQ0FBQyxDQUFDO0lBRUYsSUFBSSxDQUFDeEYsTUFBTSxDQUFDdUMsRUFBRSxDQUFDLE9BQU8sRUFBRSwrQkFBK0IsRUFBRSxVQUFBSixLQUFLLEVBQUk7TUFDOURBLEtBQUssQ0FBQ0ssY0FBYyxDQUFDLENBQUM7TUFDdEIsSUFBTTJMLEdBQUcsR0FBRzdOLENBQUMsQ0FBQzZCLEtBQUssQ0FBQ3VLLGFBQWEsQ0FBQztNQUNsQyxJQUFNNkcsRUFBRSxHQUFHeFEsTUFBTSxDQUFDb0wsR0FBRyxDQUFDak8sSUFBSSxDQUFDLHNCQUFzQixDQUFDLENBQUM7TUFDbkRrTixNQUFJLENBQUNzRyxhQUFhLENBQUNILEVBQUUsQ0FBQztNQUV0Qm5HLE1BQUksQ0FBQ3BOLE1BQU0sQ0FBQ3dGLFdBQVcsQ0FBQyxXQUFXLENBQUM7SUFDeEMsQ0FBQyxDQUFDO0lBRUYsSUFBSSxDQUFDeEYsTUFBTSxDQUFDNkUsSUFBSSxDQUFDLCtCQUErQixDQUFDLENBQUN0QyxFQUFFLENBQUMsT0FBTyxFQUFFLFVBQUFKLEtBQUssRUFBSTtNQUNuRUEsS0FBSyxDQUFDSyxjQUFjLENBQUMsQ0FBQztNQUN0QjRLLE1BQUksQ0FBQ3BOLE1BQU0sQ0FBQzJULFdBQVcsQ0FBQyxXQUFXLENBQUM7SUFDeEMsQ0FBQyxDQUFDO0lBRUYsSUFBSSxDQUFDM1QsTUFBTSxDQUFDNkUsSUFBSSxDQUFDLGlDQUFpQyxDQUFDLENBQUN0QyxFQUFFLENBQUMsT0FBTyxFQUFFLFVBQUFKLEtBQUssRUFBSTtNQUNyRUEsS0FBSyxDQUFDSyxjQUFjLENBQUMsQ0FBQztNQUN0QjRLLE1BQUksQ0FBQ3dHLGdCQUFnQixDQUFDLENBQUM7SUFDM0IsQ0FBQyxDQUFDO0VBQ04sQ0FBQztFQUFBbFIsTUFBQSxDQUVEaU0sVUFBVSxHQUFWLFNBQUFBLFVBQVVBLENBQUMrRCxPQUFPLEVBQUU7SUFBQSxJQUFBekUsTUFBQTtJQUNoQixJQUFJLENBQUNnRSxRQUFRLENBQUN6RCxJQUFJLENBQUNrRSxPQUFPLENBQUM7SUFDM0IsSUFBSSxDQUFDVSwwQkFBMEIsQ0FBQyxDQUFDO0lBQ2pDLElBQUksQ0FBQ0wsZ0JBQWdCLENBQUMsQ0FBQztJQUV2QixJQUFNNUUsR0FBRyxHQUFHN04sQ0FBQyxDQUFDLElBQUksQ0FBQ3FTLFVBQVUsQ0FBQ0QsT0FBTyxDQUFDLENBQUMsQ0FBQzVRLElBQUksQ0FBQyxDQUFDO0lBRTlDLElBQUksQ0FBQytRLFlBQVksQ0FBQ0QsTUFBTSxDQUFDekUsR0FBRyxDQUFDO0lBRTdCQSxHQUFHLENBQUN0TSxJQUFJLENBQUMsSUFBSSxDQUFDbVEsYUFBYSxFQUFFLFlBQU07TUFDL0IvRCxNQUFJLENBQUNqTyxNQUFNLENBQUN3RixXQUFXLENBQUMsVUFBVSxDQUFDLENBQUM2SSxNQUFNLENBQUNKLE1BQUksQ0FBQytELGFBQWEsQ0FBQztJQUNsRSxDQUFDLENBQUM7RUFDTixDQUFDO0VBQUF0UCxNQUFBLENBRURnUixhQUFhLEdBQWIsU0FBQUEsYUFBYUEsQ0FBQ0gsRUFBRSxFQUFFO0lBQUEsSUFBQXhFLE1BQUE7SUFDZCxJQUFJLENBQUNrRCxRQUFRLEdBQUcsSUFBSSxDQUFDQSxRQUFRLENBQUM1TSxNQUFNLENBQUMsVUFBQTJMLElBQUk7TUFBQSxPQUFJQSxJQUFJLENBQUN1QyxFQUFFLEtBQUtBLEVBQUU7SUFBQSxFQUFDO0lBQzVELElBQUksQ0FBQ0gsMEJBQTBCLENBQUMsQ0FBQztJQUNqQyxJQUFJLENBQUNMLGdCQUFnQixDQUFDLENBQUM7SUFFdkIsSUFBTTVFLEdBQUcsR0FBRyxJQUFJLENBQUNuTyxNQUFNLENBQUM2RSxJQUFJLGlDQUErQjBPLEVBQUUsTUFBRyxDQUFDO0lBQ2pFcEYsR0FBRyxDQUFDMEYsT0FBTyxDQUFDLElBQUksQ0FBQzdCLGFBQWEsRUFBRSxZQUFNO01BQ2xDN0QsR0FBRyxDQUFDaEIsTUFBTSxDQUFDLENBQUM7TUFFWixJQUFJNEIsTUFBSSxDQUFDa0QsUUFBUSxDQUFDOVEsTUFBTSxLQUFLLENBQUMsRUFBRTtRQUM1QjROLE1BQUksQ0FBQy9PLE1BQU0sQ0FBQ3lGLFFBQVEsQ0FBQyxVQUFVLENBQUMsQ0FBQ29PLE9BQU8sQ0FBQzlFLE1BQUksQ0FBQ2lELGFBQWEsQ0FBQztNQUNoRTtJQUNKLENBQUMsQ0FBQztFQUNOLENBQUM7RUFBQXRQLE1BQUEsQ0FFRGtSLGdCQUFnQixHQUFoQixTQUFBQSxnQkFBZ0JBLENBQUEsRUFBRztJQUFBLElBQUFqRCxNQUFBO0lBQ2YsSUFBSSxDQUFDc0IsUUFBUSxHQUFHLEVBQUU7SUFDbEIsSUFBSSxDQUFDbUIsMEJBQTBCLENBQUMsQ0FBQztJQUNqQyxJQUFJLENBQUNMLGdCQUFnQixDQUFDLENBQUM7SUFFdkIsSUFBTTVFLEdBQUcsR0FBRyxJQUFJLENBQUNuTyxNQUFNLENBQUM2RSxJQUFJLENBQUMsNkJBQTZCLENBQUM7SUFDM0RzSixHQUFHLENBQUMwRixPQUFPLENBQUMsSUFBSSxDQUFDN0IsYUFBYSxFQUFFLFlBQU07TUFDbEM3RCxHQUFHLENBQUNoQixNQUFNLENBQUMsQ0FBQztNQUNad0QsTUFBSSxDQUFDM1EsTUFBTSxDQUFDeUYsUUFBUSxDQUFDLFVBQVUsQ0FBQyxDQUFDb08sT0FBTyxDQUFDbEQsTUFBSSxDQUFDcUIsYUFBYSxDQUFDO0lBQ2hFLENBQUMsQ0FBQztFQUNOLENBQUM7RUFBQXRQLE1BQUEsQ0FFRHFRLGdCQUFnQixHQUFoQixTQUFBQSxnQkFBZ0JBLENBQUEsRUFBRztJQUNmLElBQU1lLElBQUksR0FBRyxJQUFJLENBQUM3QixRQUFRLENBQUNRLEdBQUcsQ0FBQyxVQUFBQyxPQUFPO01BQUEsT0FBSUEsT0FBTyxDQUFDYSxFQUFFO0lBQUEsRUFBQyxDQUFDalAsSUFBSSxDQUFDLEdBQUcsQ0FBQztJQUMvRCxJQUFJLENBQUN3TyxjQUFjLENBQUN4USxJQUFJLENBQUMsTUFBTSxFQUFLLElBQUksQ0FBQ29JLE9BQU8sQ0FBQ3FKLElBQUksQ0FBQzNCLE9BQU8sU0FBSTBCLElBQU0sQ0FBQztFQUM1RSxDQUFDO0VBQUFwUixNQUFBLENBRURpUSxVQUFVLEdBQVYsU0FBQUEsVUFBVUEsQ0FBQzNCLElBQUksRUFBRTtJQUNiLE9BQU9XLHNEQUFlLENBQUNHLG1CQUFtQixFQUFBMUssTUFBQSxDQUFBNE0sTUFBQSxLQUNuQ2hELElBQUk7TUFDUGlELFVBQVUsRUFBRSxJQUFJLENBQUN2SixPQUFPLENBQUN3SiwyQkFBMkI7TUFDcEQvRyxNQUFNLEVBQUUsSUFBSSxDQUFDekMsT0FBTyxDQUFDeUo7SUFBdUIsRUFDL0MsQ0FBQztFQUNOLENBQUM7RUFBQSxPQUFBcEMsZUFBQTtBQUFBO0FBR1UsU0FBU3FDLGVBQWVBLENBQUMxSixPQUFPLEVBQUU7RUFDN0MsSUFBSSxDQUFDa0gsU0FBUyxFQUFFO0lBQ1pBLFNBQVMsR0FBRyxJQUFJRyxlQUFlLENBQUNySCxPQUFPLENBQUM7RUFDNUM7RUFDQSxPQUFPa0gsU0FBUztBQUNwQixDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNsTDBDO0FBQ007QUFDMUI7QUFBQSxJQUVEMEMsV0FBVywwQkFBQUMsWUFBQTtFQUFBLFNBQUFELFlBQUE7SUFBQSxPQUFBQyxZQUFBLENBQUE5UixLQUFBLE9BQUE4RyxTQUFBO0VBQUE7RUFBQWlMLGNBQUEsQ0FBQUYsV0FBQSxFQUFBQyxZQUFBO0VBQUEsSUFBQTdSLE1BQUEsR0FBQTRSLFdBQUEsQ0FBQTNSLFNBQUE7RUFBQUQsTUFBQSxDQUM1QitSLGNBQWMsR0FBZCxTQUFBQSxjQUFjQSxDQUFDdFMsS0FBSyxFQUFFdUssYUFBYSxFQUFFO0lBQ2pDLElBQU0zSCxHQUFHLEdBQUdqQixzQ0FBUyxDQUFDdkMsTUFBTSxDQUFDQyxRQUFRLENBQUN5RCxJQUFJLEVBQUUsSUFBSSxDQUFDO0lBQ2pEO0FBQ1I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtJQUVRLElBQU15UCxXQUFXLEdBQUdwVSxDQUFDLENBQUNvTSxhQUFhLENBQUMsQ0FBQ2lJLGNBQWMsQ0FBQyxDQUFDO0lBQ3JERCxXQUFXLENBQUMzRCxPQUFPLENBQUMsVUFBQTZELEtBQUssRUFBSTtNQUN6QjdQLEdBQUcsQ0FBQ0csS0FBSyxDQUFDMFAsS0FBSyxDQUFDQyxJQUFJLENBQUMsR0FBR0QsS0FBSyxDQUFDM1QsS0FBSztJQUN2QyxDQUFDLENBQUM7SUFDRjtJQUNBLE9BQU84RCxHQUFHLENBQUNHLEtBQUssQ0FBQzRQLElBQUk7SUFFckIzUyxLQUFLLENBQUNLLGNBQWMsQ0FBQyxDQUFDO0lBQ3RCTCxLQUFLLENBQUM0UyxrQkFBa0IsR0FBRyxJQUFJLENBQUMsQ0FBQywwQkFBMEI7SUFDM0R4VCxNQUFNLENBQUNDLFFBQVEsR0FBR3NDLHVDQUFVLENBQUM7TUFBRWIsUUFBUSxFQUFFOEIsR0FBRyxDQUFDOUIsUUFBUTtNQUFFeEIsTUFBTSxFQUFFc0MsK0RBQVEsQ0FBQ3dDLGdCQUFnQixDQUFDeEIsR0FBRyxDQUFDRyxLQUFLO0lBQUUsQ0FBQyxDQUFDO0VBQzFHLENBQUM7RUFBQSxPQUFBb1AsV0FBQTtBQUFBLEVBcEJvQ0QscURBQVc7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDSkk7QUFFbEM7QUFDbUI7QUFDRTtBQUNJO0FBQ0M7QUFDeEI7QUFDbUMsQ0FBQztBQUNZOztBQUV4RTtBQUNBO0FBQ0E7QUFGQSxJQUdNa0IsYUFBYTtFQUNmO0FBQ0o7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7RUFDSSxTQUFBQSxjQUFZQyxjQUFjLEVBQUVDLFFBQVEsRUFBRWpSLE9BQU8sRUFBRTtJQUFBLElBQUF2RSxLQUFBO0lBQzNDLElBQU15VixjQUFjLEdBQUc7TUFDbkJDLHVCQUF1QixFQUFFLDRFQUE0RTtNQUNyR0MsZUFBZSxFQUFFLCtEQUErRDtNQUFFO01BQ2xGQyxrQkFBa0IsRUFBRSx5Q0FBeUM7TUFDN0RDLGlCQUFpQixFQUFFLHdCQUF3QjtNQUMzQ0Msb0JBQW9CLEVBQUUseUJBQXlCO01BQy9DQyx1QkFBdUIsRUFBRSx1Q0FBdUM7TUFDaEVDLDBCQUEwQixFQUFFLGtDQUFrQztNQUM5REMsc0JBQXNCLEVBQUUsbUJBQW1CO01BQzNDQywwQkFBMEIsRUFBRSxvQ0FBb0M7TUFDaEVDLDBCQUEwQixFQUFFLG9DQUFvQztNQUNoRUMsc0JBQXNCLEVBQUUsZ0RBQWdEO01BQUU7TUFDMUVDLHdCQUF3QixFQUFFLHdDQUF3QztNQUNsRUMsS0FBSyxFQUFFckIseURBQVksQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLENBQUM7TUFDaENzQixTQUFTLEVBQUU7SUFDZixDQUFDOztJQUVEO0lBQ0EsSUFBSSxDQUFDaEIsY0FBYyxHQUFHQSxjQUFjO0lBQ3BDLElBQUksQ0FBQ0MsUUFBUSxHQUFHQSxRQUFRO0lBQ3hCLElBQUksQ0FBQ2pSLE9BQU8sR0FBR2lTLG9EQUFBLENBQVMsQ0FBQyxDQUFDLEVBQUVmLGNBQWMsRUFBRWxSLE9BQU8sQ0FBQztJQUNwRCxJQUFJLENBQUNrUyxlQUFlLEdBQUcsRUFBRTtJQUN6QixJQUFJLENBQUNDLG1CQUFtQixHQUFHLEVBQUU7O0lBRTdCO0lBQ0F4Qix3REFBa0IsQ0FBQyxDQUFDOztJQUVwQjtJQUNBLElBQUksQ0FBQ3lCLGtCQUFrQixDQUFDLENBQUM7O0lBRXpCO0lBQ0EsSUFBSSxDQUFDQyxlQUFlLENBQUMsQ0FBQzs7SUFFdEI7SUFDQXZXLENBQUMsQ0FBQyxJQUFJLENBQUNrRSxPQUFPLENBQUN1UixvQkFBb0IsQ0FBQyxDQUFDcFMsSUFBSSxDQUFDLFVBQUNRLEtBQUssRUFBRTJTLE9BQU8sRUFBSztNQUMxRDdXLEtBQUksQ0FBQzhXLGtCQUFrQixDQUFDelcsQ0FBQyxDQUFDd1csT0FBTyxDQUFDLENBQUM7SUFDdkMsQ0FBQyxDQUFDOztJQUVGO0lBQ0F4VyxDQUFDLENBQUMsSUFBSSxDQUFDa0UsT0FBTyxDQUFDbVIsdUJBQXVCLENBQUMsQ0FBQ2hTLElBQUksQ0FBQyxVQUFDUSxLQUFLLEVBQUU2UyxlQUFlLEVBQUs7TUFDckUsSUFBTUMsZ0JBQWdCLEdBQUczVyxDQUFDLENBQUMwVyxlQUFlLENBQUM7TUFDM0MsSUFBTUUsV0FBVyxHQUFHRCxnQkFBZ0IsQ0FBQy9XLElBQUksQ0FBQyxxQkFBcUIsQ0FBQztNQUVoRSxJQUFJZ1gsV0FBVyxDQUFDQyxXQUFXLEVBQUU7UUFDekJsWCxLQUFJLENBQUN5VyxlQUFlLENBQUNsSSxJQUFJLENBQUMwSSxXQUFXLENBQUNFLFFBQVEsQ0FBQztNQUNuRDtJQUNKLENBQUMsQ0FBQzs7SUFFRjtJQUNBO0lBQ0FwTixVQUFVLENBQUMsWUFBTTtNQUNiLElBQUkxSixDQUFDLENBQUNMLEtBQUksQ0FBQ3VFLE9BQU8sQ0FBQ3NSLGlCQUFpQixDQUFDLENBQUN2UyxFQUFFLENBQUMsU0FBUyxDQUFDLEVBQUU7UUFDakR0RCxLQUFJLENBQUNvWCxpQkFBaUIsQ0FBQyxDQUFDO01BQzVCO0lBQ0osQ0FBQyxDQUFDOztJQUVGO0lBQ0EsSUFBSSxDQUFDQyxhQUFhLEdBQUcsSUFBSSxDQUFDQSxhQUFhLENBQUNsWCxJQUFJLENBQUMsSUFBSSxDQUFDO0lBQ2xELElBQUksQ0FBQ21YLFVBQVUsR0FBRyxJQUFJLENBQUNBLFVBQVUsQ0FBQ25YLElBQUksQ0FBQyxJQUFJLENBQUM7SUFDNUMsSUFBSSxDQUFDb1gsYUFBYSxHQUFHLElBQUksQ0FBQ0EsYUFBYSxDQUFDcFgsSUFBSSxDQUFDLElBQUksQ0FBQztJQUNsRCxJQUFJLENBQUNxWCxpQkFBaUIsR0FBRyxJQUFJLENBQUNBLGlCQUFpQixDQUFDclgsSUFBSSxDQUFDLElBQUksQ0FBQztJQUMxRCxJQUFJLENBQUNzWCxZQUFZLEdBQUcsSUFBSSxDQUFDQSxZQUFZLENBQUN0WCxJQUFJLENBQUMsSUFBSSxDQUFDO0lBQ2hELElBQUksQ0FBQ3VYLFlBQVksR0FBRyxJQUFJLENBQUNBLFlBQVksQ0FBQ3ZYLElBQUksQ0FBQyxJQUFJLENBQUM7SUFDaEQsSUFBSSxDQUFDd1gsYUFBYSxHQUFHLElBQUksQ0FBQ0EsYUFBYSxDQUFDeFgsSUFBSSxDQUFDLElBQUksQ0FBQztJQUNsRCxJQUFJLENBQUNxVSxjQUFjLEdBQUcsSUFBSSxDQUFDQSxjQUFjLENBQUNyVSxJQUFJLENBQUMsSUFBSSxDQUFDO0lBQ3BELElBQUksQ0FBQ3lYLGdCQUFnQixHQUFHLElBQUksQ0FBQ0EsZ0JBQWdCLENBQUN6WCxJQUFJLENBQUMsSUFBSSxDQUFDO0lBRXhELElBQUksQ0FBQ3VGLFVBQVUsQ0FBQyxDQUFDOztJQUVqQjtJQUNBckYsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDd1gsR0FBRyxDQUFDLHdCQUF3QixFQUFFO01BQUEsT0FBTTdYLEtBQUksQ0FBQ3lGLFlBQVksQ0FBQyxDQUFDO0lBQUEsRUFBQzs7SUFFbEU7SUFDQSxJQUFJLENBQUNxUyxZQUFZLENBQUMsQ0FBQztFQUN2Qjs7RUFFQTtFQUFBLElBQUFyVixNQUFBLEdBQUE2UyxhQUFBLENBQUE1UyxTQUFBO0VBQUFELE1BQUEsQ0FDQXFWLFlBQVksR0FBWixTQUFBQSxZQUFZQSxDQUFBLEVBQUc7SUFDWCxJQUFNaFQsR0FBRyxHQUFHakIsc0NBQVMsQ0FBQ0Msd0RBQVEsQ0FBQ2lVLE1BQU0sQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDO0lBRTlDLElBQUlqVCxHQUFHLENBQUNHLEtBQUssQ0FBQytTLFNBQVMsRUFBRTtNQUNyQixJQUFNQyxLQUFLLEdBQUduVixNQUFNLENBQUNnQyxHQUFHLENBQUNHLEtBQUssQ0FBQytTLFNBQVMsQ0FBQztNQUN6QyxJQUFJLENBQUNFLFFBQVEsQ0FBQ0QsS0FBSyxDQUFDO0lBQ3hCO0VBQ0osQ0FBQztFQUFBeFYsTUFBQSxDQUVEeVYsUUFBUSxHQUFSLFNBQUFBLFFBQVFBLENBQUNELEtBQUssRUFBRTtJQUFBLElBQUE5SyxNQUFBO0lBQ1osSUFBTXJJLEdBQUcsR0FBR2pCLHNDQUFTLENBQUNDLHdEQUFRLENBQUNpVSxNQUFNLENBQUMsQ0FBQyxFQUFFLElBQUksQ0FBQztJQUU5QyxPQUFPalQsR0FBRyxDQUFDRyxLQUFLLENBQUMrUyxTQUFTO0lBQzFCLE9BQU9sVCxHQUFHLENBQUNHLEtBQUssQ0FBQyxvQkFBb0IsQ0FBQztJQUN0QyxPQUFPSCxHQUFHLENBQUNHLEtBQUssQ0FBQyxzQkFBc0IsQ0FBQztJQUN4QyxPQUFPSCxHQUFHLENBQUNHLEtBQUssQ0FBQyxvQkFBb0IsQ0FBQztJQUN0QyxPQUFPSCxHQUFHLENBQUNHLEtBQUssQ0FBQyxzQkFBc0IsQ0FBQztJQUV4QyxJQUFJZ1QsS0FBSyxFQUFFO01BQ1AsSUFBTUUsV0FBVyxHQUFHdFUsdUNBQVUsQ0FBQztRQUFFYixRQUFRLEVBQUU4QixHQUFHLENBQUM5QixRQUFRO1FBQUV4QixNQUFNLEVBQUVzQyx3REFBUSxDQUFDd0MsZ0JBQWdCLENBQUN4QixHQUFHLENBQUNHLEtBQUs7TUFBRSxDQUFDLENBQUM7TUFFeEcsSUFBTW1ULGVBQWUsR0FBRyxJQUFJbFAsT0FBTyxDQUFDLFVBQUFDLE9BQU8sRUFBSTtRQUMzQyxJQUFNa1Asa0JBQWtCLEdBQUcsU0FBckJBLGtCQUFrQkEsQ0FBR3RZLE1BQU07VUFBQSxPQUFJQSxNQUFNLENBQUM2RSxJQUFJLENBQUMsNkJBQTZCLENBQUMsQ0FBQ2xELEdBQUcsQ0FBQyxDQUFDLENBQUM4USxHQUFHLENBQUMsVUFBQTVPLEVBQUUsRUFBSTtZQUM1RixJQUFNMFUsSUFBSSxHQUFHelUsc0NBQVMsQ0FBQ3hELENBQUMsQ0FBQ3VELEVBQUUsQ0FBQyxDQUFDdkIsSUFBSSxDQUFDLE1BQU0sQ0FBQyxFQUFFLElBQUksQ0FBQztZQUNoRCxPQUFPUyxNQUFNLENBQUN3VixJQUFJLENBQUNyVCxLQUFLLENBQUMsb0JBQW9CLENBQUMsQ0FBQztVQUNuRCxDQUFDLENBQUM7UUFBQTtRQUNGLElBQU1zVCxTQUFTLEdBQUdsWSxDQUFDLENBQUMsa0RBQWtELENBQUM7UUFDdkUsSUFBSWtZLFNBQVMsQ0FBQ3RZLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxFQUFFO1VBQ2xDa1AsMkRBQUcsQ0FBQ3FKLE9BQU8sQ0FBQ0wsV0FBVyxFQUFFO1lBQ3JCakgsUUFBUSxFQUFFL0QsTUFBSSxDQUFDb0ksY0FBYyxDQUFDa0QsUUFBUTtZQUN0Q3JYLE1BQU0sRUFBRTtjQUNKc1gsUUFBUSxFQUFFO1lBQ2Q7VUFDSixDQUFDLEVBQUUsVUFBQ3BKLEdBQUcsRUFBRTZCLElBQUksRUFBSztZQUNkaEksT0FBTyxDQUFDa1Asa0JBQWtCLENBQUNoWSxDQUFDLENBQUM4USxJQUFJLENBQUMsQ0FBQyxDQUFDO1VBQ3hDLENBQUMsQ0FBQztRQUNOLENBQUMsTUFBTTtVQUNIaEksT0FBTyxDQUFDa1Asa0JBQWtCLENBQUNFLFNBQVMsQ0FBQyxDQUFDO1FBQzFDO01BQ0osQ0FBQyxDQUFDO01BRUYsSUFBTUksZUFBZSxHQUFHLElBQUl6UCxPQUFPLENBQUMsVUFBQUMsT0FBTyxFQUFJO1FBQzNDLElBQU15UCxrQkFBa0IsR0FBRyxTQUFyQkEsa0JBQWtCQSxDQUFHN1ksTUFBTTtVQUFBLE9BQUlBLE1BQU0sQ0FBQzZFLElBQUksQ0FBQyw2QkFBNkIsQ0FBQyxDQUFDbEQsR0FBRyxDQUFDLENBQUMsQ0FBQzhRLEdBQUcsQ0FBQyxVQUFBNU8sRUFBRSxFQUFJO1lBQzVGLElBQU0wVSxJQUFJLEdBQUd6VSxzQ0FBUyxDQUFDeEQsQ0FBQyxDQUFDdUQsRUFBRSxDQUFDLENBQUN2QixJQUFJLENBQUMsTUFBTSxDQUFDLEVBQUUsSUFBSSxDQUFDO1lBQ2hELE9BQU9TLE1BQU0sQ0FBQ3dWLElBQUksQ0FBQ3JULEtBQUssQ0FBQyxvQkFBb0IsQ0FBQyxDQUFDO1VBQ25ELENBQUMsQ0FBQztRQUFBO1FBQ0YsSUFBTTRULFNBQVMsR0FBR3hZLENBQUMsQ0FBQyxrREFBa0QsQ0FBQztRQUN2RSxJQUFJd1ksU0FBUyxDQUFDNVksSUFBSSxDQUFDLGdCQUFnQixDQUFDLEVBQUU7VUFDbENrUCwyREFBRyxDQUFDcUosT0FBTyxDQUFDTCxXQUFXLEVBQUU7WUFDckJqSCxRQUFRLEVBQUUvRCxNQUFJLENBQUNvSSxjQUFjLENBQUNrRCxRQUFRO1lBQ3RDclgsTUFBTSxFQUFFO2NBQ0pzWCxRQUFRLEVBQUU7WUFDZDtVQUNKLENBQUMsRUFBRSxVQUFDcEosR0FBRyxFQUFFNkIsSUFBSSxFQUFLO1lBQ2RoSSxPQUFPLENBQUN5UCxrQkFBa0IsQ0FBQ3ZZLENBQUMsQ0FBQzhRLElBQUksQ0FBQyxDQUFDLENBQUM7VUFDeEMsQ0FBQyxDQUFDO1FBQ04sQ0FBQyxNQUFNO1VBQ0hoSSxPQUFPLENBQUN5UCxrQkFBa0IsQ0FBQ0MsU0FBUyxDQUFDLENBQUM7UUFDMUM7TUFDSixDQUFDLENBQUM7TUFFRjNQLE9BQU8sQ0FBQzRQLEdBQUcsQ0FBQyxDQUFDVixlQUFlLEVBQUVPLGVBQWUsQ0FBQyxDQUFDLENBQUN2UCxJQUFJLENBQUMsVUFBQTJQLElBQUEsRUFBZ0M7UUFBQSxJQUE5QkMsV0FBVyxHQUFBRCxJQUFBO1VBQUVFLFdBQVcsR0FBQUYsSUFBQTtRQUMzRWpVLEdBQUcsQ0FBQ0csS0FBSyxDQUFDK1MsU0FBUyxHQUFHQyxLQUFLO1FBQzNCblQsR0FBRyxDQUFDRyxLQUFLLENBQUMsc0JBQXNCLENBQUMsR0FBRytULFdBQVcsQ0FBQzVULE1BQU0sQ0FBQyxVQUFBaEQsR0FBRztVQUFBLE9BQUlBLEdBQUcsSUFBSTZWLEtBQUs7UUFBQSxFQUFDO1FBQzNFblQsR0FBRyxDQUFDRyxLQUFLLENBQUMsc0JBQXNCLENBQUMsR0FBR2dVLFdBQVcsQ0FBQzdULE1BQU0sQ0FBQyxVQUFBaEQsR0FBRztVQUFBLE9BQUlBLEdBQUcsSUFBSTZWLEtBQUs7UUFBQSxFQUFDO1FBRTNFLElBQUluVCxHQUFHLENBQUNHLEtBQUssQ0FBQyxzQkFBc0IsQ0FBQyxDQUFDL0QsTUFBTSxLQUFLOFgsV0FBVyxDQUFDOVgsTUFBTSxFQUFFO1VBQ2pFLE9BQU80RCxHQUFHLENBQUNHLEtBQUssQ0FBQyxzQkFBc0IsQ0FBQztRQUM1QztRQUVBLElBQUlILEdBQUcsQ0FBQ0csS0FBSyxDQUFDLHNCQUFzQixDQUFDLENBQUMvRCxNQUFNLEtBQUsrWCxXQUFXLENBQUMvWCxNQUFNLEVBQUU7VUFDakUsT0FBTzRELEdBQUcsQ0FBQ0csS0FBSyxDQUFDLHNCQUFzQixDQUFDO1FBQzVDO1FBRUFuQix3REFBUSxDQUFDb1YsT0FBTyxDQUFDclYsdUNBQVUsQ0FBQztVQUFFYixRQUFRLEVBQUU4QixHQUFHLENBQUM5QixRQUFRO1VBQUV4QixNQUFNLEVBQUVzQyx3REFBUSxDQUFDd0MsZ0JBQWdCLENBQUN4QixHQUFHLENBQUNHLEtBQUs7UUFBRSxDQUFDLENBQUMsQ0FBQztNQUMxRyxDQUFDLENBQUM7SUFDTixDQUFDLE1BQU07TUFDSG5CLHdEQUFRLENBQUNvVixPQUFPLENBQUNyVix1Q0FBVSxDQUFDO1FBQUViLFFBQVEsRUFBRThCLEdBQUcsQ0FBQzlCLFFBQVE7UUFBRXhCLE1BQU0sRUFBRXNDLHdEQUFRLENBQUN3QyxnQkFBZ0IsQ0FBQ3hCLEdBQUcsQ0FBQ0csS0FBSztNQUFFLENBQUMsQ0FBQyxDQUFDO0lBQzFHO0VBRUo7O0VBR0E7RUFBQTtFQUFBeEMsTUFBQSxDQUNBb0QsT0FBTyxHQUFQLFNBQUFBLE9BQU9BLENBQUEsRUFBRztJQUNOLElBQUksQ0FBQ0osWUFBWSxDQUFDLENBQUM7RUFDdkI7O0VBRUE7RUFBQTtFQUFBaEQsTUFBQSxDQUNBMFcsV0FBVyxHQUFYLFNBQUFBLFdBQVdBLENBQUNDLE9BQU8sRUFBRTtJQUNqQixJQUFJQSxPQUFPLEVBQUU7TUFDVCxJQUFJLENBQUM1RCxRQUFRLENBQUM0RCxPQUFPLENBQUM7SUFDMUI7SUFFQTdTLG1FQUFnQixDQUFDLENBQUMsQ0FBQyxDQUFDOztJQUVwQjtJQUNBMk8sd0RBQWtCLENBQUMsQ0FBQzs7SUFFcEI7SUFDQSxJQUFJLENBQUN5QixrQkFBa0IsQ0FBQyxDQUFDOztJQUV6QjtJQUNBLElBQUksQ0FBQ0MsZUFBZSxDQUFDLENBQUM7O0lBRXRCO0lBQ0EsSUFBSSxDQUFDeUMsc0JBQXNCLENBQUMsQ0FBQztJQUM3QixJQUFJLENBQUNDLDBCQUEwQixDQUFDLENBQUM7O0lBRWpDO0lBQ0EsSUFBSSxDQUFDNVQsVUFBVSxDQUFDLENBQUM7RUFDckIsQ0FBQztFQUFBakQsTUFBQSxDQUVEOFcsVUFBVSxHQUFWLFNBQUFBLFVBQVVBLENBQUEsRUFBRztJQUFBLElBQUF2TCxNQUFBO0lBQ1Q7SUFDQSxJQUFJLElBQUksQ0FBQ3dMLGtCQUFrQixFQUFFO01BQ3pCLE9BQU8sSUFBSSxDQUFDQSxrQkFBa0IsQ0FBQyxDQUFDO0lBQ3BDO0lBRUFuWixDQUFDLENBQUMsSUFBSSxDQUFDa0UsT0FBTyxDQUFDb1IsZUFBZSxDQUFDLENBQUMvVCxJQUFJLENBQUMsQ0FBQztJQUV0Q3VOLDJEQUFHLENBQUNxSixPQUFPLENBQUMxVSx3REFBUSxDQUFDaVUsTUFBTSxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUN4QyxjQUFjLEVBQUUsVUFBQ2pHLEdBQUcsRUFBRThKLE9BQU8sRUFBSztNQUNsRS9ZLENBQUMsQ0FBQzJOLE1BQUksQ0FBQ3pKLE9BQU8sQ0FBQ29SLGVBQWUsQ0FBQyxDQUFDOVQsSUFBSSxDQUFDLENBQUM7TUFFdEMsSUFBSXlOLEdBQUcsRUFBRTtRQUNMLE1BQU0sSUFBSW1LLEtBQUssQ0FBQ25LLEdBQUcsQ0FBQztNQUN4Qjs7TUFFQTtNQUNBdEIsTUFBSSxDQUFDbUwsV0FBVyxDQUFDQyxPQUFPLENBQUM7SUFDN0IsQ0FBQyxDQUFDO0VBQ04sQ0FBQztFQUFBM1csTUFBQSxDQUVEaVgsZ0JBQWdCLEdBQWhCLFNBQUFBLGdCQUFnQkEsQ0FBQ0MsUUFBUSxFQUFFO0lBQ3ZCLElBQU1yRyxFQUFFLEdBQUdxRyxRQUFRLENBQUN0WCxJQUFJLENBQUMsSUFBSSxDQUFDOztJQUU5QjtJQUNBLElBQUksQ0FBQ3FVLG1CQUFtQixHQUFHa0QscURBQUEsQ0FBVSxJQUFJLENBQUNsRCxtQkFBbUIsRUFBRXBELEVBQUUsQ0FBQztFQUN0RSxDQUFDO0VBQUE3USxNQUFBLENBRURxVSxrQkFBa0IsR0FBbEIsU0FBQUEsa0JBQWtCQSxDQUFDNkMsUUFBUSxFQUFFO0lBQ3pCLElBQU1yRyxFQUFFLEdBQUdxRyxRQUFRLENBQUN0WCxJQUFJLENBQUMsSUFBSSxDQUFDO0lBQzlCLElBQU13WCxjQUFjLEdBQUdGLFFBQVEsQ0FBQzFaLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQztJQUV0RCxJQUFJNFosY0FBYyxFQUFFO01BQ2hCLElBQUksQ0FBQ25ELG1CQUFtQixHQUFHb0QsbURBQUEsQ0FBUSxJQUFJLENBQUNwRCxtQkFBbUIsRUFBRSxDQUFDcEQsRUFBRSxDQUFDLENBQUM7SUFDdEUsQ0FBQyxNQUFNO01BQ0gsSUFBSSxDQUFDb0QsbUJBQW1CLEdBQUdrRCxxREFBQSxDQUFVLElBQUksQ0FBQ2xELG1CQUFtQixFQUFFcEQsRUFBRSxDQUFDO0lBQ3RFO0VBQ0osQ0FBQztFQUFBN1EsTUFBQSxDQUVEc1gsZ0JBQWdCLEdBQWhCLFNBQUFBLGdCQUFnQkEsQ0FBQ0osUUFBUSxFQUFFO0lBQ3ZCLElBQU1yRyxFQUFFLEdBQUdxRyxRQUFRLENBQUN0WCxJQUFJLENBQUMsSUFBSSxDQUFDOztJQUU5QjtJQUNBLElBQUksSUFBSSxDQUFDcVUsbUJBQW1CLENBQUNzRCxRQUFRLENBQUMxRyxFQUFFLENBQUMsRUFBRTtNQUN2QyxJQUFJLENBQUMyRyxtQkFBbUIsQ0FBQ04sUUFBUSxDQUFDO01BRWxDLE9BQU8sSUFBSTtJQUNmO0lBRUEsSUFBSSxDQUFDN0Msa0JBQWtCLENBQUM2QyxRQUFRLENBQUM7SUFFakMsT0FBTyxLQUFLO0VBQ2hCLENBQUM7RUFBQWxYLE1BQUEsQ0FFRHdYLG1CQUFtQixHQUFuQixTQUFBQSxtQkFBbUJBLENBQUNOLFFBQVEsRUFBRTtJQUFBLElBQUE3SyxNQUFBO0lBQzFCLElBQU1vTCxLQUFLLEdBQUdQLFFBQVEsQ0FBQzFaLElBQUksQ0FBQyxPQUFPLENBQUM7SUFDcEMsSUFBTWthLFFBQVEsR0FBR3JXLHdEQUFRLENBQUNpVSxNQUFNLENBQUMsQ0FBQztJQUVsQyxJQUFJLElBQUksQ0FBQ3hDLGNBQWMsQ0FBQ2tELFFBQVEsRUFBRTtNQUM5QnRKLDJEQUFHLENBQUNxSixPQUFPLENBQUMyQixRQUFRLEVBQUU7UUFDbEJqSixRQUFRLEVBQUUsSUFBSSxDQUFDcUUsY0FBYyxDQUFDa0QsUUFBUTtRQUN0Q3JYLE1BQU0sRUFBRTtVQUNKc1gsUUFBUSxFQUFFd0I7UUFDZDtNQUNKLENBQUMsRUFBRSxVQUFDNUssR0FBRyxFQUFFQyxRQUFRLEVBQUs7UUFDbEIsSUFBSUQsR0FBRyxFQUFFO1VBQ0wsTUFBTSxJQUFJbUssS0FBSyxDQUFDbkssR0FBRyxDQUFDO1FBQ3hCO1FBRUFSLE1BQUksQ0FBQ3ZLLE9BQU8sQ0FBQytSLEtBQUssQ0FBQzhELElBQUksQ0FBQyxDQUFDO1FBQ3pCdEwsTUFBSSxDQUFDdkssT0FBTyxDQUFDZ1MsU0FBUyxHQUFHLElBQUk7UUFDN0J6SCxNQUFJLENBQUN2SyxPQUFPLENBQUMrUixLQUFLLENBQUMrRCxhQUFhLENBQUM5SyxRQUFRLENBQUM7TUFDOUMsQ0FBQyxDQUFDO0lBQ047SUFFQSxJQUFJLENBQUN1SCxrQkFBa0IsQ0FBQzZDLFFBQVEsQ0FBQztJQUVqQyxPQUFPLEtBQUs7RUFDaEIsQ0FBQztFQUFBbFgsTUFBQSxDQUVEbVYsZ0JBQWdCLEdBQWhCLFNBQUFBLGdCQUFnQkEsQ0FBQzFWLEtBQUssRUFBRTtJQUNwQixJQUFNb1ksTUFBTSxHQUFHamEsQ0FBQyxDQUFDLGVBQWUsQ0FBQztJQUNqQyxJQUFNNEUsS0FBSyxHQUFHNUUsQ0FBQyxDQUFDNkIsS0FBSyxDQUFDdUssYUFBYSxDQUFDLENBQUNySyxHQUFHLENBQUMsQ0FBQyxDQUFDbVksV0FBVyxDQUFDLENBQUM7SUFFeERELE1BQU0sQ0FBQzVXLElBQUksQ0FBQyxVQUFDUSxLQUFLLEVBQUVzVyxPQUFPLEVBQUs7TUFDNUIsSUFBTXJPLElBQUksR0FBRzlMLENBQUMsQ0FBQ21hLE9BQU8sQ0FBQyxDQUFDck8sSUFBSSxDQUFDLENBQUMsQ0FBQ29PLFdBQVcsQ0FBQyxDQUFDO01BQzVDLElBQUlwTyxJQUFJLENBQUNzTyxPQUFPLENBQUN4VixLQUFLLENBQUMsS0FBSyxDQUFDLENBQUMsRUFBRTtRQUM1QjVFLENBQUMsQ0FBQ21hLE9BQU8sQ0FBQyxDQUFDNVksSUFBSSxDQUFDLENBQUM7TUFDckIsQ0FBQyxNQUFNO1FBQ0h2QixDQUFDLENBQUNtYSxPQUFPLENBQUMsQ0FBQzNZLElBQUksQ0FBQyxDQUFDO01BQ3JCO0lBQ0osQ0FBQyxDQUFDO0VBQ04sQ0FBQztFQUFBWSxNQUFBLENBRURpWSxXQUFXLEdBQVgsU0FBQUEsV0FBV0EsQ0FBQzFELGdCQUFnQixFQUFFO0lBQzFCLElBQU1DLFdBQVcsR0FBR0QsZ0JBQWdCLENBQUMvVyxJQUFJLENBQUMscUJBQXFCLENBQUM7SUFFaEVnWCxXQUFXLENBQUNtRCxJQUFJLENBQUMsQ0FBQztFQUN0QixDQUFDO0VBQUEzWCxNQUFBLENBRURrWSxhQUFhLEdBQWIsU0FBQUEsYUFBYUEsQ0FBQzNELGdCQUFnQixFQUFFO0lBQzVCLElBQU1DLFdBQVcsR0FBR0QsZ0JBQWdCLENBQUMvVyxJQUFJLENBQUMscUJBQXFCLENBQUM7SUFFaEVnWCxXQUFXLENBQUMyRCxLQUFLLENBQUMsQ0FBQztFQUN2QixDQUFDO0VBQUFuWSxNQUFBLENBRUQyVSxpQkFBaUIsR0FBakIsU0FBQUEsaUJBQWlCQSxDQUFBLEVBQUc7SUFBQSxJQUFBMUcsTUFBQTtJQUNoQixJQUFNbUssaUJBQWlCLEdBQUd4YSxDQUFDLENBQUMsSUFBSSxDQUFDa0UsT0FBTyxDQUFDbVIsdUJBQXVCLENBQUM7SUFFakVtRixpQkFBaUIsQ0FBQ25YLElBQUksQ0FBQyxVQUFDUSxLQUFLLEVBQUU2UyxlQUFlLEVBQUs7TUFDL0MsSUFBTUMsZ0JBQWdCLEdBQUczVyxDQUFDLENBQUMwVyxlQUFlLENBQUM7TUFFM0NyRyxNQUFJLENBQUNpSyxhQUFhLENBQUMzRCxnQkFBZ0IsQ0FBQztJQUN4QyxDQUFDLENBQUM7RUFDTixDQUFDO0VBQUF2VSxNQUFBLENBRURxWSxlQUFlLEdBQWYsU0FBQUEsZUFBZUEsQ0FBQSxFQUFHO0lBQUEsSUFBQUMsTUFBQTtJQUNkLElBQU1GLGlCQUFpQixHQUFHeGEsQ0FBQyxDQUFDLElBQUksQ0FBQ2tFLE9BQU8sQ0FBQ21SLHVCQUF1QixDQUFDO0lBRWpFbUYsaUJBQWlCLENBQUNuWCxJQUFJLENBQUMsVUFBQ1EsS0FBSyxFQUFFNlMsZUFBZSxFQUFLO01BQy9DLElBQU1DLGdCQUFnQixHQUFHM1csQ0FBQyxDQUFDMFcsZUFBZSxDQUFDO01BRTNDZ0UsTUFBSSxDQUFDTCxXQUFXLENBQUMxRCxnQkFBZ0IsQ0FBQztJQUN0QyxDQUFDLENBQUM7RUFDTjs7RUFFQTtFQUFBO0VBQUF2VSxNQUFBLENBQ0FrVSxrQkFBa0IsR0FBbEIsU0FBQUEsa0JBQWtCQSxDQUFBLEVBQUc7SUFDakIsSUFBSXRXLENBQUMsQ0FBQyxJQUFJLENBQUNrRSxPQUFPLENBQUMwUixzQkFBc0IsQ0FBQyxDQUFDL1UsTUFBTSxLQUFLLENBQUMsRUFBRTtNQUNyRDtJQUNKO0lBRUEsSUFBTThaLFNBQVMsR0FBRzVGLGdEQUFHLENBQUMsQ0FBQztJQUN2QixJQUFNNkYsU0FBUyxHQUFHO01BQ2RDLGFBQWEsRUFBRSxJQUFJLENBQUMzVyxPQUFPLENBQUN3Uix1QkFBdUI7TUFDbkRvRixnQkFBZ0IsRUFBRSxJQUFJLENBQUM1VyxPQUFPLENBQUN5UiwwQkFBMEI7TUFDekRvRixZQUFZLEVBQUUsSUFBSSxDQUFDN1csT0FBTyxDQUFDMFIsc0JBQXNCO01BQ2pEb0YsZ0JBQWdCLEVBQUUsSUFBSSxDQUFDOVcsT0FBTyxDQUFDMlIsMEJBQTBCO01BQ3pEb0YsZ0JBQWdCLEVBQUUsSUFBSSxDQUFDL1csT0FBTyxDQUFDNFI7SUFDbkMsQ0FBQztJQUVEaEIseURBQVUsQ0FBQ29HLHdCQUF3QixDQUFDUCxTQUFTLEVBQUVDLFNBQVMsRUFBRSxJQUFJLENBQUMxVyxPQUFPLENBQUNpWCx1QkFBdUIsQ0FBQztJQUUvRixJQUFJLENBQUNDLG1CQUFtQixHQUFHVCxTQUFTO0VBQ3hDLENBQUM7RUFBQXZZLE1BQUEsQ0FFRDZXLDBCQUEwQixHQUExQixTQUFBQSwwQkFBMEJBLENBQUEsRUFBRztJQUFBLElBQUFvQyxNQUFBO0lBQ3pCLElBQU1DLFNBQVMsR0FBR3RiLENBQUMsQ0FBQyxJQUFJLENBQUNrRSxPQUFPLENBQUN1UixvQkFBb0IsQ0FBQzs7SUFFdEQ7SUFDQTZGLFNBQVMsQ0FBQ2pZLElBQUksQ0FBQyxVQUFDUSxLQUFLLEVBQUUyUyxPQUFPLEVBQUs7TUFDL0IsSUFBTThDLFFBQVEsR0FBR3RaLENBQUMsQ0FBQ3dXLE9BQU8sQ0FBQztNQUMzQixJQUFNdkQsRUFBRSxHQUFHcUcsUUFBUSxDQUFDdFgsSUFBSSxDQUFDLElBQUksQ0FBQztNQUM5QixJQUFNdVosY0FBYyxHQUFHRixNQUFJLENBQUNoRixtQkFBbUIsQ0FBQ3NELFFBQVEsQ0FBQzFHLEVBQUUsQ0FBQztNQUU1RCxJQUFJc0ksY0FBYyxFQUFFO1FBQ2hCRixNQUFJLENBQUM1RSxrQkFBa0IsQ0FBQzZDLFFBQVEsQ0FBQztNQUNyQyxDQUFDLE1BQU07UUFDSCtCLE1BQUksQ0FBQ2hDLGdCQUFnQixDQUFDQyxRQUFRLENBQUM7TUFDbkM7SUFDSixDQUFDLENBQUM7RUFDTixDQUFDO0VBQUFsWCxNQUFBLENBRUQ0VyxzQkFBc0IsR0FBdEIsU0FBQUEsc0JBQXNCQSxDQUFBLEVBQUc7SUFBQSxJQUFBd0MsTUFBQTtJQUNyQixJQUFNaEIsaUJBQWlCLEdBQUd4YSxDQUFDLENBQUMsSUFBSSxDQUFDa0UsT0FBTyxDQUFDbVIsdUJBQXVCLENBQUM7SUFFakVtRixpQkFBaUIsQ0FBQ25YLElBQUksQ0FBQyxVQUFDUSxLQUFLLEVBQUU2UyxlQUFlLEVBQUs7TUFDL0MsSUFBTUMsZ0JBQWdCLEdBQUczVyxDQUFDLENBQUMwVyxlQUFlLENBQUM7TUFDM0MsSUFBTUUsV0FBVyxHQUFHRCxnQkFBZ0IsQ0FBQy9XLElBQUksQ0FBQyxxQkFBcUIsQ0FBQztNQUNoRSxJQUFNcVQsRUFBRSxHQUFHMkQsV0FBVyxDQUFDRSxRQUFRO01BQy9CLElBQU15RSxjQUFjLEdBQUdDLE1BQUksQ0FBQ3BGLGVBQWUsQ0FBQ3VELFFBQVEsQ0FBQzFHLEVBQUUsQ0FBQztNQUV4RCxJQUFJc0ksY0FBYyxFQUFFO1FBQ2hCQyxNQUFJLENBQUNsQixhQUFhLENBQUMzRCxnQkFBZ0IsQ0FBQztNQUN4QyxDQUFDLE1BQU07UUFDSDZFLE1BQUksQ0FBQ25CLFdBQVcsQ0FBQzFELGdCQUFnQixDQUFDO01BQ3RDO0lBQ0osQ0FBQyxDQUFDO0VBQ04sQ0FBQztFQUFBdlUsTUFBQSxDQUVEaUQsVUFBVSxHQUFWLFNBQUFBLFVBQVVBLENBQUEsRUFBRztJQUFBLElBQUFvVyxNQUFBO0lBQ1Q7SUFDQSxJQUFJLENBQUNyVyxZQUFZLENBQUMsQ0FBQzs7SUFFbkI7SUFDQXBGLENBQUMsQ0FBQ2lCLE1BQU0sQ0FBQyxDQUFDZ0IsRUFBRSxDQUFDLGFBQWEsRUFBRSxJQUFJLENBQUMrVSxhQUFhLENBQUM7SUFDL0NoWCxDQUFDLENBQUNpQixNQUFNLENBQUMsQ0FBQ2dCLEVBQUUsQ0FBQyxVQUFVLEVBQUUsSUFBSSxDQUFDZ1YsVUFBVSxDQUFDO0lBQ3pDalgsQ0FBQyxDQUFDOEYsUUFBUSxDQUFDLENBQUM3RCxFQUFFLENBQUMsT0FBTyxFQUFFLElBQUksQ0FBQ2lDLE9BQU8sQ0FBQzZSLHNCQUFzQixFQUFFLElBQUksQ0FBQ21CLGFBQWEsQ0FBQztJQUNoRmxYLENBQUMsQ0FBQzhGLFFBQVEsQ0FBQyxDQUFDN0QsRUFBRSxDQUFDLG9CQUFvQixFQUFFLElBQUksQ0FBQ2lDLE9BQU8sQ0FBQ21SLHVCQUF1QixFQUFFLElBQUksQ0FBQzhCLGlCQUFpQixDQUFDO0lBQ2xHblgsQ0FBQyxDQUFDOEYsUUFBUSxDQUFDLENBQUM3RCxFQUFFLENBQUMsT0FBTyxFQUFFLElBQUksQ0FBQ2lDLE9BQU8sQ0FBQzhSLHdCQUF3QixFQUFFLElBQUksQ0FBQ3VCLGdCQUFnQixDQUFDO0lBQ3JGdlgsQ0FBQyxDQUFDLElBQUksQ0FBQ2tFLE9BQU8sQ0FBQ3FSLGtCQUFrQixDQUFDLENBQUN0VCxFQUFFLENBQUMsT0FBTyxFQUFFLElBQUksQ0FBQ21WLFlBQVksQ0FBQzs7SUFFakU7SUFDQSxJQUFNc0UsYUFBYSxHQUFHMWIsQ0FBQyxDQUFDLHdGQUF3RixDQUFDO0lBQ2pILElBQUkwYixhQUFhLENBQUM3YSxNQUFNLEdBQUcsQ0FBQyxFQUFFO01BQzFCYixDQUFDLENBQUMseUJBQXlCLENBQUMsQ0FBQ3VCLElBQUksQ0FBQyxDQUFDO01BQ25DbWEsYUFBYSxDQUFDcFAsT0FBTyxDQUFDLG1CQUFtQixDQUFDLENBQUM5SyxJQUFJLENBQUMsQ0FBQztJQUNyRCxDQUFDLE1BQU07TUFDSHhCLENBQUMsQ0FBQyx5QkFBeUIsQ0FBQyxDQUFDd0IsSUFBSSxDQUFDLENBQUM7SUFDdkM7SUFFQSxJQUFNaUQsR0FBRyxHQUFHakIsc0NBQVMsQ0FBQ0Msd0RBQVEsQ0FBQ2lVLE1BQU0sQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDO0lBQzlDLElBQUlqVCxHQUFHLENBQUNHLEtBQUssQ0FBQytTLFNBQVMsRUFBRTtNQUNyQixJQUFNQyxLQUFLLEdBQUduVixNQUFNLENBQUNnQyxHQUFHLENBQUNHLEtBQUssQ0FBQytTLFNBQVMsQ0FBQztNQUN6QzNYLENBQUMsQ0FBQyxtREFBbUQsQ0FBQyxDQUFDK0IsR0FBRyxDQUFDNlYsS0FBSyxDQUFDO0lBQ3JFO0lBQ0E1WCxDQUFDLENBQUMsa0NBQWtDLENBQUMsQ0FBQ3lGLEdBQUcsQ0FBQyxRQUFRLENBQUMsQ0FBQ3hELEVBQUUsQ0FBQyxRQUFRLEVBQUUsVUFBQ0osS0FBSyxFQUFLO01BQ3hFQSxLQUFLLENBQUNLLGNBQWMsQ0FBQyxDQUFDO01BQ3RCdVosTUFBSSxDQUFDNUQsUUFBUSxDQUFDN1gsQ0FBQyxDQUFDNkIsS0FBSyxDQUFDZ0IsTUFBTSxDQUFDLENBQUMwQixJQUFJLENBQUMsa0JBQWtCLENBQUMsQ0FBQ3hDLEdBQUcsQ0FBQyxDQUFDLENBQUM7SUFDakUsQ0FBQyxDQUFDO0lBQ0Y7O0lBRUE7SUFDQTRTLDZEQUFLLENBQUMxUyxFQUFFLENBQUMsNkJBQTZCLEVBQUUsSUFBSSxDQUFDb1YsWUFBWSxDQUFDO0lBQzFEMUMsNkRBQUssQ0FBQzFTLEVBQUUsQ0FBQywrQkFBK0IsRUFBRSxJQUFJLENBQUNxVixhQUFhLENBQUM7SUFDN0QzQyw2REFBSyxDQUFDMVMsRUFBRSxDQUFDLGtCQUFrQixFQUFFLElBQUksQ0FBQ2tTLGNBQWMsQ0FBQztFQUNyRCxDQUFDO0VBQUEvUixNQUFBLENBRURnRCxZQUFZLEdBQVosU0FBQUEsWUFBWUEsQ0FBQSxFQUFHO0lBQ1g7SUFDQXBGLENBQUMsQ0FBQ2lCLE1BQU0sQ0FBQyxDQUFDd0UsR0FBRyxDQUFDLGFBQWEsRUFBRSxJQUFJLENBQUN1UixhQUFhLENBQUM7SUFDaERoWCxDQUFDLENBQUNpQixNQUFNLENBQUMsQ0FBQ3dFLEdBQUcsQ0FBQyxVQUFVLEVBQUUsSUFBSSxDQUFDd1IsVUFBVSxDQUFDO0lBQzFDalgsQ0FBQyxDQUFDOEYsUUFBUSxDQUFDLENBQUNMLEdBQUcsQ0FBQyxPQUFPLEVBQUUsSUFBSSxDQUFDdkIsT0FBTyxDQUFDNlIsc0JBQXNCLEVBQUUsSUFBSSxDQUFDbUIsYUFBYSxDQUFDO0lBQ2pGbFgsQ0FBQyxDQUFDOEYsUUFBUSxDQUFDLENBQUNMLEdBQUcsQ0FBQyxvQkFBb0IsRUFBRSxJQUFJLENBQUN2QixPQUFPLENBQUNtUix1QkFBdUIsRUFBRSxJQUFJLENBQUM4QixpQkFBaUIsQ0FBQztJQUNuR25YLENBQUMsQ0FBQzhGLFFBQVEsQ0FBQyxDQUFDTCxHQUFHLENBQUMsT0FBTyxFQUFFLElBQUksQ0FBQ3ZCLE9BQU8sQ0FBQzhSLHdCQUF3QixFQUFFLElBQUksQ0FBQ3VCLGdCQUFnQixDQUFDO0lBQ3RGdlgsQ0FBQyxDQUFDLElBQUksQ0FBQ2tFLE9BQU8sQ0FBQ3FSLGtCQUFrQixDQUFDLENBQUM5UCxHQUFHLENBQUMsT0FBTyxFQUFFLElBQUksQ0FBQzJSLFlBQVksQ0FBQzs7SUFFbEU7SUFDQXpDLDZEQUFLLENBQUNsUCxHQUFHLENBQUMsNkJBQTZCLEVBQUUsSUFBSSxDQUFDNFIsWUFBWSxDQUFDO0lBQzNEMUMsNkRBQUssQ0FBQ2xQLEdBQUcsQ0FBQywrQkFBK0IsRUFBRSxJQUFJLENBQUM2UixhQUFhLENBQUM7SUFDOUQzQyw2REFBSyxDQUFDbFAsR0FBRyxDQUFDLGtCQUFrQixFQUFFLElBQUksQ0FBQzBPLGNBQWMsQ0FBQztFQUN0RCxDQUFDO0VBQUEvUixNQUFBLENBRURnVixZQUFZLEdBQVosU0FBQUEsWUFBWUEsQ0FBQ3ZWLEtBQUssRUFBRTtJQUNoQixJQUFNOFosS0FBSyxHQUFHM2IsQ0FBQyxDQUFDNkIsS0FBSyxDQUFDdUssYUFBYSxDQUFDO0lBQ3BDLElBQU0zSCxHQUFHLEdBQUdrWCxLQUFLLENBQUMzWixJQUFJLENBQUMsTUFBTSxDQUFDO0lBRTlCSCxLQUFLLENBQUNLLGNBQWMsQ0FBQyxDQUFDO0lBQ3RCTCxLQUFLLENBQUMrWixlQUFlLENBQUMsQ0FBQzs7SUFFdkI7SUFDQTtBQUNSO0FBQ0E7QUFDQTtBQUNBO0lBQ1EsSUFBTUMsTUFBTSxHQUFHclksc0NBQVMsQ0FBQ3ZDLE1BQU0sQ0FBQ0MsUUFBUSxDQUFDeUQsSUFBSSxFQUFFLElBQUksQ0FBQztJQUNwRCxJQUFNbVYsUUFBUSxHQUFHdFcsc0NBQVMsQ0FBQ2lCLEdBQUcsRUFBRSxJQUFJLENBQUM7SUFDckMsSUFBSW9YLE1BQU0sQ0FBQ2pYLEtBQUssQ0FBQ0UsSUFBSSxFQUFFO01BQ25CZ1YsUUFBUSxDQUFDbFYsS0FBSyxDQUFDRSxJQUFJLEdBQUcrVyxNQUFNLENBQUNqWCxLQUFLLENBQUNFLElBQUk7SUFDM0M7SUFDQSxJQUFJK1csTUFBTSxDQUFDalgsS0FBSyxDQUFDQyxLQUFLLEVBQUU7TUFDcEJpVixRQUFRLENBQUNsVixLQUFLLENBQUNDLEtBQUssR0FBR2dYLE1BQU0sQ0FBQ2pYLEtBQUssQ0FBQ0MsS0FBSztJQUM3QztJQUNBcEIsd0RBQVEsQ0FBQ29WLE9BQU8sQ0FBQ3JWLHVDQUFVLENBQUM7TUFBRWIsUUFBUSxFQUFFbVgsUUFBUSxDQUFDblgsUUFBUTtNQUFFeEIsTUFBTSxFQUFFc0Msd0RBQVEsQ0FBQ3dDLGdCQUFnQixDQUFDNlQsUUFBUSxDQUFDbFYsS0FBSztJQUFFLENBQUMsQ0FBQyxDQUFDO0lBQ2hIO0VBQ0osQ0FBQztFQUFBeEMsTUFBQSxDQUVEOFUsYUFBYSxHQUFiLFNBQUFBLGFBQWFBLENBQUNyVixLQUFLLEVBQUU7SUFDakIsSUFBTWlhLE9BQU8sR0FBRzliLENBQUMsQ0FBQzZCLEtBQUssQ0FBQ3VLLGFBQWEsQ0FBQztJQUN0QyxJQUFNa04sUUFBUSxHQUFHdFosQ0FBQyxDQUFDOGIsT0FBTyxDQUFDOVosSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDOztJQUV4QztJQUNBSCxLQUFLLENBQUNLLGNBQWMsQ0FBQyxDQUFDOztJQUV0QjtJQUNBLElBQUksQ0FBQ3dYLGdCQUFnQixDQUFDSixRQUFRLENBQUM7RUFDbkMsQ0FBQztFQUFBbFgsTUFBQSxDQUVEaVYsWUFBWSxHQUFaLFNBQUFBLFlBQVlBLENBQUN4VixLQUFLLEVBQUV1SyxhQUFhLEVBQUU7SUFDL0IsSUFBTXVQLEtBQUssR0FBRzNiLENBQUMsQ0FBQ29NLGFBQWEsQ0FBQztJQUM5QixJQUFNM0gsR0FBRyxHQUFHa1gsS0FBSyxDQUFDM1osSUFBSSxDQUFDLE1BQU0sQ0FBQztJQUU5QkgsS0FBSyxDQUFDSyxjQUFjLENBQUMsQ0FBQztJQUV0QnlaLEtBQUssQ0FBQ3RJLFdBQVcsQ0FBQyxhQUFhLENBQUM7O0lBRWhDO0lBQ0E7QUFDUjtBQUNBO0FBQ0E7QUFDQTtJQUNRLElBQU13SSxNQUFNLEdBQUdyWSxzQ0FBUyxDQUFDdkMsTUFBTSxDQUFDQyxRQUFRLENBQUN5RCxJQUFJLEVBQUUsSUFBSSxDQUFDO0lBQ3BELElBQU1tVixRQUFRLEdBQUd0VyxzQ0FBUyxDQUFDaUIsR0FBRyxFQUFFLElBQUksQ0FBQztJQUNyQyxJQUFJb1gsTUFBTSxDQUFDalgsS0FBSyxDQUFDRSxJQUFJLEVBQUU7TUFDbkJnVixRQUFRLENBQUNsVixLQUFLLENBQUNFLElBQUksR0FBRytXLE1BQU0sQ0FBQ2pYLEtBQUssQ0FBQ0UsSUFBSTtJQUMzQztJQUNBLElBQUkrVyxNQUFNLENBQUNqWCxLQUFLLENBQUNDLEtBQUssRUFBRTtNQUNwQmlWLFFBQVEsQ0FBQ2xWLEtBQUssQ0FBQ0MsS0FBSyxHQUFHZ1gsTUFBTSxDQUFDalgsS0FBSyxDQUFDQyxLQUFLO0lBQzdDO0lBRUFwQix3REFBUSxDQUFDb1YsT0FBTyxDQUFDclYsdUNBQVUsQ0FBQztNQUFFYixRQUFRLEVBQUVtWCxRQUFRLENBQUNuWCxRQUFRO01BQUV4QixNQUFNLEVBQUVzQyx3REFBUSxDQUFDd0MsZ0JBQWdCLENBQUM2VCxRQUFRLENBQUNsVixLQUFLO0lBQUUsQ0FBQyxDQUFDLENBQUM7SUFDaEg7O0lBRUEsSUFBSSxJQUFJLENBQUNWLE9BQU8sQ0FBQ2dTLFNBQVMsRUFBRTtNQUN4QixJQUFJLENBQUNoUyxPQUFPLENBQUMrUixLQUFLLENBQUNzRSxLQUFLLENBQUMsQ0FBQztJQUM5QjtFQUNKLENBQUM7RUFBQW5ZLE1BQUEsQ0FFRCtSLGNBQWMsR0FBZCxTQUFBQSxjQUFjQSxDQUFDdFMsS0FBSyxFQUFFdUssYUFBYSxFQUFFO0lBQ2pDLElBQU0zSCxHQUFHLEdBQUdqQixzQ0FBUyxDQUFDdkMsTUFBTSxDQUFDQyxRQUFRLENBQUN5RCxJQUFJLEVBQUUsSUFBSSxDQUFDO0lBQ2pEO0FBQ1I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtJQUVRLElBQU15UCxXQUFXLEdBQUdwVSxDQUFDLENBQUNvTSxhQUFhLENBQUMsQ0FBQ2lJLGNBQWMsQ0FBQyxDQUFDO0lBQ3JERCxXQUFXLENBQUMzRCxPQUFPLENBQUMsVUFBQTZELEtBQUssRUFBSTtNQUN6QjdQLEdBQUcsQ0FBQ0csS0FBSyxDQUFDMFAsS0FBSyxDQUFDQyxJQUFJLENBQUMsR0FBR0QsS0FBSyxDQUFDM1QsS0FBSztJQUN2QyxDQUFDLENBQUM7SUFDRjtJQUNBLE9BQU84RCxHQUFHLENBQUNHLEtBQUssQ0FBQzRQLElBQUk7SUFFckIzUyxLQUFLLENBQUNLLGNBQWMsQ0FBQyxDQUFDO0lBQ3RCO0lBQ0FMLEtBQUssQ0FBQzRTLGtCQUFrQixHQUFHLElBQUksQ0FBQyxDQUFDOztJQUVqQ2hSLHdEQUFRLENBQUNvVixPQUFPLENBQUNyVix1Q0FBVSxDQUFDO01BQUViLFFBQVEsRUFBRThCLEdBQUcsQ0FBQzlCLFFBQVE7TUFBRXhCLE1BQU0sRUFBRXNDLHdEQUFRLENBQUN3QyxnQkFBZ0IsQ0FBQ3hCLEdBQUcsQ0FBQ0csS0FBSztJQUFFLENBQUMsQ0FBQyxDQUFDO0VBQzFHLENBQUM7RUFBQXhDLE1BQUEsQ0FFRGtWLGFBQWEsR0FBYixTQUFBQSxhQUFhQSxDQUFDelYsS0FBSyxFQUFFdUssYUFBYSxFQUFFO0lBQ2hDdkssS0FBSyxDQUFDSyxjQUFjLENBQUMsQ0FBQztJQUV0QixJQUFJLENBQUMsSUFBSSxDQUFDa1osbUJBQW1CLENBQUNXLE1BQU0sQ0FBQ2hILDRDQUFHLENBQUNpSCxTQUFTLENBQUNDLEtBQUssQ0FBQyxFQUFFO01BQ3ZEO0lBQ0o7O0lBRUE7QUFDUjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0lBQ1EsSUFBTXhYLEdBQUcsR0FBR2pCLHNDQUFTLENBQUN2QyxNQUFNLENBQUNDLFFBQVEsQ0FBQ3lELElBQUksRUFBRSxJQUFJLENBQUM7SUFDakQsSUFBTXVYLGdCQUFnQixHQUFHbGMsQ0FBQyxDQUFDb00sYUFBYSxDQUFDLENBQUNpSSxjQUFjLENBQUMsQ0FBQztJQUMxRDZILGdCQUFnQixDQUFDekwsT0FBTyxDQUFDLFVBQUE2RCxLQUFLLEVBQUk7TUFDOUI3UCxHQUFHLENBQUNHLEtBQUssQ0FBQzBQLEtBQUssQ0FBQ0MsSUFBSSxDQUFDLEdBQUdELEtBQUssQ0FBQzNULEtBQUs7SUFDdkMsQ0FBQyxDQUFDO0lBQ0YsSUFBTXlULFdBQVcsR0FBRzNRLHdEQUFRLENBQUN3QyxnQkFBZ0IsQ0FBQ3hCLEdBQUcsQ0FBQ0csS0FBSyxDQUFDO0lBQ3hEOztJQUVBbkIsd0RBQVEsQ0FBQ29WLE9BQU8sQ0FBQ3JWLHVDQUFVLENBQUM7TUFBRWIsUUFBUSxFQUFFOEIsR0FBRyxDQUFDOUIsUUFBUTtNQUFFeEIsTUFBTSxRQUFNaVQ7SUFBYyxDQUFDLENBQUMsQ0FBQztFQUN2RixDQUFDO0VBQUFoUyxNQUFBLENBRUQ0VSxhQUFhLEdBQWIsU0FBQUEsYUFBYUEsQ0FBQSxFQUFHO0lBQ1osSUFBSSxDQUFDa0MsVUFBVSxDQUFDLENBQUM7RUFDckIsQ0FBQztFQUFBOVcsTUFBQSxDQUVEK1UsaUJBQWlCLEdBQWpCLFNBQUFBLGlCQUFpQkEsQ0FBQ3RWLEtBQUssRUFBRTtJQUNyQixJQUFNOFUsZ0JBQWdCLEdBQUczVyxDQUFDLENBQUM2QixLQUFLLENBQUN1SyxhQUFhLENBQUM7SUFDL0MsSUFBTXdLLFdBQVcsR0FBR0QsZ0JBQWdCLENBQUMvVyxJQUFJLENBQUMscUJBQXFCLENBQUM7SUFDaEUsSUFBSSxDQUFDZ1gsV0FBVyxFQUFFLE9BQU8sQ0FBQztJQUMxQixJQUFNM0QsRUFBRSxHQUFHMkQsV0FBVyxDQUFDRSxRQUFRO0lBRS9CLElBQUlGLFdBQVcsQ0FBQ0MsV0FBVyxFQUFFO01BQ3pCLElBQUksQ0FBQ1QsZUFBZSxHQUFHcUQsbURBQUEsQ0FBUSxJQUFJLENBQUNyRCxlQUFlLEVBQUUsQ0FBQ25ELEVBQUUsQ0FBQyxDQUFDO0lBQzlELENBQUMsTUFBTTtNQUNILElBQUksQ0FBQ21ELGVBQWUsR0FBR21ELHFEQUFBLENBQVUsSUFBSSxDQUFDbkQsZUFBZSxFQUFFbkQsRUFBRSxDQUFDO0lBQzlEO0VBQ0osQ0FBQztFQUFBN1EsTUFBQSxDQUVENlUsVUFBVSxHQUFWLFNBQUFBLFVBQVVBLENBQUEsRUFBRztJQUNULElBQU1rRixVQUFVLEdBQUdsYixNQUFNLENBQUNDLFFBQVEsQ0FBQ3lELElBQUk7SUFDdkMsSUFBTXlYLFlBQVksR0FBRyxJQUFJcGIsZUFBZSxDQUFDbWIsVUFBVSxDQUFDO0lBQ3BEO0lBQ0EsSUFBSSxDQUFDQyxZQUFZLENBQUM5YSxHQUFHLENBQUMsTUFBTSxDQUFDLEVBQUU7TUFDM0IsSUFBTSthLE9BQU8sR0FBR3JjLENBQUMsQ0FBQyxrQkFBa0IsQ0FBQyxDQUFDZ0MsSUFBSSxDQUFDLE1BQU0sQ0FBQztNQUNsRCxJQUFJcWEsT0FBTyxFQUFFO1FBQUU7UUFDWCxJQUFNQyxFQUFFLEdBQUcsY0FBYztRQUN6QixJQUFNQyxjQUFjLEdBQUdGLE9BQU8sQ0FBQzVNLE9BQU8sQ0FBQzZNLEVBQUUsRUFBRSxRQUFRLENBQUM7UUFDcERyYixNQUFNLENBQUMyRSxPQUFPLENBQUM0VyxZQUFZLENBQUMsQ0FBQyxDQUFDLEVBQUUxVyxRQUFRLENBQUNDLEtBQUssRUFBRXdXLGNBQWMsQ0FBQztNQUNuRTtJQUNKO0lBQ0F2YyxDQUFDLENBQUNpQixNQUFNLENBQUMsQ0FBQ2dRLE9BQU8sQ0FBQyxhQUFhLENBQUM7RUFDcEM7O0VBRUE7RUFBQTtFQUFBN08sTUFBQSxDQUNBbVUsZUFBZSxHQUFmLFNBQUFBLGVBQWVBLENBQUEsRUFBRztJQUNkdlcsQ0FBQyxDQUFDLHFEQUFxRCxDQUFDLENBQUNxQixHQUFHLENBQUMsQ0FBQyxDQUFDOFEsR0FBRyxDQUFDLFVBQUE1TyxFQUFFO01BQUEsT0FBSXZELENBQUMsQ0FBQ3VELEVBQUUsQ0FBQztJQUFBLEVBQUMsQ0FDMUVrTixPQUFPLENBQUMsVUFBQWdNLGNBQWMsRUFBSTtNQUN2QixJQUFNQyxZQUFZLEdBQUdELGNBQWMsQ0FBQ2xZLElBQUksQ0FBQywrQkFBK0IsQ0FBQztNQUN6RW1ZLFlBQVksQ0FBQzljLElBQUksQ0FBQyxxQkFBcUIsRUFBRTZjLGNBQWMsQ0FBQzdjLElBQUksQ0FBQyw0QkFBNEIsQ0FBQyxDQUFDO01BQzNGb1YsMkVBQXFCLENBQUMwSCxZQUFZLENBQUM7SUFDdkMsQ0FBQyxDQUFDO0VBQ1YsQ0FBQztFQUFBLE9BQUF6SCxhQUFBO0FBQUE7QUFHTCxpRUFBZUEsYUFBYSxFOzs7Ozs7Ozs7Ozs7Ozs7QUN2bUI1QixJQUFNMEgsWUFBWSxHQUFHLGNBQWM7QUFDbkMsSUFBTUMsK0JBQStCLEdBQUcsU0FBbENBLCtCQUErQkEsQ0FBSUMsVUFBVTtFQUFBLE9BQUssQ0FBQyxDQUFDL1YsTUFBTSxDQUFDZ1csSUFBSSxDQUFDRCxVQUFVLENBQUNGLFlBQVksQ0FBQyxDQUFDLENBQUM5YixNQUFNO0FBQUE7QUFDdEcsSUFBTWtjLHNCQUFzQixHQUFHLFNBQXpCQSxzQkFBc0JBLENBQUEsRUFBOEI7RUFDdEQsS0FBSyxJQUFJelosQ0FBQyxHQUFHLENBQUMsRUFBRUEsQ0FBQyxHQUFHMkYsU0FBQSxDQUFtQnBJLE1BQU0sRUFBRXlDLENBQUMsRUFBRSxFQUFFO0lBQ2hELElBQU11WixVQUFVLEdBQUdoSyxJQUFJLENBQUNuTyxLQUFLLENBQW9CcEIsQ0FBQyxRQUFBMkYsU0FBQSxDQUFBcEksTUFBQSxJQUFEeUMsQ0FBQyxHQUFBc0wsU0FBQSxHQUFBM0YsU0FBQSxDQUFEM0YsQ0FBQyxDQUFDLENBQUM7SUFDcEQsSUFBSXNaLCtCQUErQixDQUFDQyxVQUFVLENBQUMsRUFBRTtNQUM3QyxPQUFPQSxVQUFVO0lBQ3JCO0VBQ0o7QUFDSixDQUFDOztBQUVEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNPLElBQU1HLDJCQUEyQixHQUFHLFNBQTlCQSwyQkFBMkJBLENBQUk1UyxPQUFPLEVBQUs7RUFDcEQsSUFBUTZTLHdCQUF3QixHQUF3RTdTLE9BQU8sQ0FBdkc2Uyx3QkFBd0I7SUFBRUMsZ0NBQWdDLEdBQXNDOVMsT0FBTyxDQUE3RThTLGdDQUFnQztJQUFFQywrQkFBK0IsR0FBSy9TLE9BQU8sQ0FBM0MrUywrQkFBK0I7RUFDbkcsSUFBTUMsZ0JBQWdCLEdBQUdMLHNCQUFzQixDQUFDRSx3QkFBd0IsRUFBRUMsZ0NBQWdDLEVBQUVDLCtCQUErQixDQUFDO0VBQzVJLElBQU1FLGFBQWEsR0FBR3ZXLE1BQU0sQ0FBQzFGLE1BQU0sQ0FBQ2djLGdCQUFnQixDQUFDVCxZQUFZLENBQUMsQ0FBQztFQUNuRSxJQUFNVyxlQUFlLEdBQUd4VyxNQUFNLENBQUNnVyxJQUFJLENBQUNNLGdCQUFnQixDQUFDVCxZQUFZLENBQUMsQ0FBQyxDQUFDeEssR0FBRyxDQUFDLFVBQUFvTCxHQUFHO0lBQUEsT0FBSUEsR0FBRyxDQUFDQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUNDLEdBQUcsQ0FBQyxDQUFDO0VBQUEsRUFBQztFQUVwRyxPQUFPSCxlQUFlLENBQUN6VCxNQUFNLENBQUMsVUFBQzZULEdBQUcsRUFBRUgsR0FBRyxFQUFFamEsQ0FBQyxFQUFLO0lBQzNDb2EsR0FBRyxDQUFDSCxHQUFHLENBQUMsR0FBR0YsYUFBYSxDQUFDL1osQ0FBQyxDQUFDO0lBQzNCLE9BQU9vYSxHQUFHO0VBQ2QsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO0FBQ1YsQ0FBQyxDOzs7Ozs7Ozs7Ozs7Ozs7OztBQzNCcUI7QUFFdEIsSUFBTWphLFFBQVEsR0FBRztFQUNiaVUsTUFBTSxFQUFFLFNBQVJBLE1BQU1BLENBQUE7SUFBQSxZQUFXelcsTUFBTSxDQUFDQyxRQUFRLENBQUN5QixRQUFRLEdBQUcxQixNQUFNLENBQUNDLFFBQVEsQ0FBQ0MsTUFBTTtFQUFBLENBQUU7RUFFcEUwWCxPQUFPLEVBQUUsU0FBVEEsT0FBT0EsQ0FBR3BVLEdBQUcsRUFBSztJQUNkeEQsTUFBTSxDQUFDMkUsT0FBTyxDQUFDQyxTQUFTLENBQUMsQ0FBQyxDQUFDLEVBQUVDLFFBQVEsQ0FBQ0MsS0FBSyxFQUFFdEIsR0FBRyxDQUFDO0lBQ2pEekUsQ0FBQyxDQUFDaUIsTUFBTSxDQUFDLENBQUNnUSxPQUFPLENBQUMsYUFBYSxDQUFDO0VBQ3BDLENBQUM7RUFFRHRMLGFBQWEsRUFBRSxTQUFmQSxhQUFhQSxDQUFHbEIsR0FBRyxFQUFFMUQsTUFBTSxFQUFLO0lBQzVCLElBQU00YyxNQUFNLEdBQUduYSxzQ0FBUyxDQUFDaUIsR0FBRyxFQUFFLElBQUksQ0FBQztJQUNuQyxJQUFJNlAsS0FBSzs7SUFFVDtJQUNBcUosTUFBTSxDQUFDeGMsTUFBTSxHQUFHLElBQUk7SUFFcEIsS0FBS21ULEtBQUssSUFBSXZULE1BQU0sRUFBRTtNQUNsQixJQUFJQSxNQUFNLENBQUM2YyxjQUFjLENBQUN0SixLQUFLLENBQUMsRUFBRTtRQUM5QnFKLE1BQU0sQ0FBQy9ZLEtBQUssQ0FBQzBQLEtBQUssQ0FBQyxHQUFHdlQsTUFBTSxDQUFDdVQsS0FBSyxDQUFDO01BQ3ZDO0lBQ0o7O0lBRUE7SUFDQSxJQUFJcUosTUFBTSxDQUFDL1ksS0FBSyxFQUFFO01BQ2QrWSxNQUFNLENBQUN4YyxNQUFNLEdBQUdzQyxRQUFRLENBQUN3QyxnQkFBZ0IsQ0FBQzBYLE1BQU0sQ0FBQy9ZLEtBQUssQ0FBQztNQUN2RCxPQUFPK1ksTUFBTSxDQUFDL1ksS0FBSztJQUN2QjtJQUVBLE9BQU9wQix1Q0FBVSxDQUFDbWEsTUFBTSxDQUFDO0VBQzdCLENBQUM7RUFFRDtFQUNBRSxZQUFZLEVBQUUsU0FBZEEsWUFBWUEsQ0FBR3BaLEdBQUcsRUFBRTFELE1BQU0sRUFBSztJQUMzQixJQUFNNGMsTUFBTSxHQUFHbmEsc0NBQVMsQ0FBQ2lCLEdBQUcsRUFBRSxJQUFJLENBQUM7O0lBRW5DO0lBQ0FrWixNQUFNLENBQUN4YyxNQUFNLEdBQUcsSUFBSTtJQUVwQixJQUFJLE9BQU9KLE1BQU0sS0FBSyxRQUFRLEVBQUU7TUFDNUIsSUFBSTRjLE1BQU0sQ0FBQy9ZLEtBQUssQ0FBQ2daLGNBQWMsQ0FBQzdjLE1BQU0sQ0FBQyxFQUFFO1FBQ3JDNGMsTUFBTSxDQUFDL1ksS0FBSyxDQUFDN0QsTUFBTSxDQUFDLEdBQUcsSUFBSTtRQUMzQixPQUFPNGMsTUFBTSxDQUFDL1ksS0FBSyxDQUFDN0QsTUFBTSxDQUFDO01BQy9CO0lBQ0osQ0FBQyxNQUFNLElBQUksT0FBT0EsTUFBTSxLQUFLLFFBQVEsRUFBRTtNQUNuQ0EsTUFBTSxDQUFDMFAsT0FBTyxDQUFDLFVBQUE2RCxLQUFLLEVBQUk7UUFDcEIsSUFBSXFKLE1BQU0sQ0FBQy9ZLEtBQUssQ0FBQ2daLGNBQWMsQ0FBQ3RKLEtBQUssQ0FBQyxFQUFFO1VBQ3BDcUosTUFBTSxDQUFDL1ksS0FBSyxDQUFDMFAsS0FBSyxDQUFDLEdBQUcsSUFBSTtVQUMxQixPQUFPcUosTUFBTSxDQUFDL1ksS0FBSyxDQUFDMFAsS0FBSyxDQUFDO1FBQzlCO01BQ0osQ0FBQyxDQUFDO0lBQ047O0lBRUE7SUFDQSxJQUFJcUosTUFBTSxDQUFDL1ksS0FBSyxFQUFFO01BQ2QrWSxNQUFNLENBQUN4YyxNQUFNLEdBQUdzQyxRQUFRLENBQUN3QyxnQkFBZ0IsQ0FBQzBYLE1BQU0sQ0FBQy9ZLEtBQUssQ0FBQztNQUN2RCxPQUFPK1ksTUFBTSxDQUFDL1ksS0FBSztJQUN2QjtJQUVBLE9BQU9wQix1Q0FBVSxDQUFDbWEsTUFBTSxDQUFDO0VBQzdCLENBQUM7RUFFRDtFQUNBRyxXQUFXLEVBQUUsU0FBYkEsV0FBV0EsQ0FBRy9iLEdBQUc7SUFBQSxPQUFLZ2Msa0JBQWtCLENBQUNoYyxHQUFHLENBQUMsQ0FBQ3liLEtBQUssQ0FBQyxLQUFLLENBQUMsQ0FBQ3haLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQ3lMLE9BQU8sQ0FBQyxVQUFVLEVBQUUsVUFBQTlJLENBQUM7TUFBQSxhQUFRQSxDQUFDLENBQUNxWCxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUNwYixRQUFRLENBQUMsRUFBRSxDQUFDO0lBQUEsQ0FBRSxDQUFDO0VBQUE7RUFFaklxRCxnQkFBZ0IsRUFBRSxTQUFsQkEsZ0JBQWdCQSxDQUFHZ1ksVUFBVSxFQUFLO0lBQzlCLElBQU1DLFNBQVMsR0FBR3BYLE1BQU0sQ0FBQzRNLE1BQU0sQ0FBQyxDQUFDLENBQUMsRUFBRXVLLFVBQVUsQ0FBQyxDQUFDLENBQUM7SUFDakQsSUFBSUUsR0FBRyxHQUFHLEVBQUU7SUFDWixJQUFJWixHQUFHO0lBQ1AsS0FBS0EsR0FBRyxJQUFJVyxTQUFTLEVBQUU7TUFDbkIsSUFBSUEsU0FBUyxDQUFDTixjQUFjLENBQUNMLEdBQUcsQ0FBQyxFQUFFO1FBQy9CLElBQUl0VCxLQUFLLENBQUNtVSxPQUFPLENBQUNGLFNBQVMsQ0FBQ1gsR0FBRyxDQUFDLENBQUMsRUFBRTtVQUMvQixJQUFJYyxHQUFHO1VBRVAsS0FBS0EsR0FBRyxJQUFJSCxTQUFTLENBQUNYLEdBQUcsQ0FBQyxFQUFFO1lBQ3hCLElBQUlXLFNBQVMsQ0FBQ1gsR0FBRyxDQUFDLENBQUNLLGNBQWMsQ0FBQ1MsR0FBRyxDQUFDLEVBQUU7Y0FDcENGLEdBQUcsVUFBUTFhLFFBQVEsQ0FBQ3FhLFdBQVcsQ0FBQ1AsR0FBRyxDQUFDLFNBQUk5WixRQUFRLENBQUNxYSxXQUFXLENBQUNJLFNBQVMsQ0FBQ1gsR0FBRyxDQUFDLENBQUNjLEdBQUcsQ0FBQyxDQUFHLENBQUMsQ0FBQztZQUN6RjtVQUNKO1FBQ0osQ0FBQyxNQUFNO1VBQ0hGLEdBQUcsVUFBUTFhLFFBQVEsQ0FBQ3FhLFdBQVcsQ0FBQ1AsR0FBRyxDQUFDLFNBQUk5WixRQUFRLENBQUNxYSxXQUFXLENBQUNJLFNBQVMsQ0FBQ1gsR0FBRyxDQUFDLENBQUcsQ0FBQyxDQUFDO1FBQ3BGO01BQ0o7SUFDSjtJQUVBLE9BQU9ZLEdBQUcsQ0FBQ0csU0FBUyxDQUFDLENBQUMsQ0FBQztFQUMzQjtBQUNKLENBQUM7QUFFRCxpRUFBZTdhLFFBQVEsRTs7Ozs7Ozs7OztBQ3pGdkIsZSIsInNvdXJjZXMiOlsid2VicGFjazovL3BhcGF0aGVtZXMtYmVhdXRpZnkvLi9hc3NldHMvanMvYmVhdXRpZnkvc2hvcC1ieS1wcmljZS1zbGlkZXIuanMiLCJ3ZWJwYWNrOi8vcGFwYXRoZW1lcy1iZWF1dGlmeS8uL2Fzc2V0cy9qcy9wYXBhdGhlbWVzL2FjdGlvbi1iYXIuanMiLCJ3ZWJwYWNrOi8vcGFwYXRoZW1lcy1iZWF1dGlmeS8uL2Fzc2V0cy9qcy9wYXBhdGhlbWVzL2J1bGstb3JkZXIuanMiLCJ3ZWJwYWNrOi8vcGFwYXRoZW1lcy1iZWF1dGlmeS8uL2Fzc2V0cy9qcy9wYXBhdGhlbWVzL2NvbXBhcmUtcHJvZHVjdHMuanMiLCJ3ZWJwYWNrOi8vcGFwYXRoZW1lcy1iZWF1dGlmeS8uL2Fzc2V0cy9qcy90aGVtZS9jYXRhbG9nLmpzIiwid2VicGFjazovL3BhcGF0aGVtZXMtYmVhdXRpZnkvLi9hc3NldHMvanMvdGhlbWUvY29tbW9uL2ZhY2V0ZWQtc2VhcmNoLmpzIiwid2VicGFjazovL3BhcGF0aGVtZXMtYmVhdXRpZnkvLi9hc3NldHMvanMvdGhlbWUvY29tbW9uL3V0aWxzL3RyYW5zbGF0aW9ucy11dGlscy5qcyIsIndlYnBhY2s6Ly9wYXBhdGhlbWVzLWJlYXV0aWZ5Ly4vYXNzZXRzL2pzL3RoZW1lL2NvbW1vbi91dGlscy91cmwtdXRpbHMuanMiLCJ3ZWJwYWNrOi8vcGFwYXRoZW1lcy1iZWF1dGlmeS9pZ25vcmVkfEM6XFx4YW1wcFxcaHRkb2NzXFxweW9zYS1zdG9yZWZyb250LWJpZ2NvbW1lcmNlXFxQeW9zYS1CMkItMi0xLjYuMFxcbm9kZV9tb2R1bGVzXFxvYmplY3QtaW5zcGVjdHwuL3V0aWwuaW5zcGVjdCJdLCJzb3VyY2VzQ29udGVudCI6WyJjbGFzcyBTaG9wQnlQcmljZVNsaWRlciB7XG4gICAgY29uc3RydWN0b3IoJHNjb3BlKSB7XG4gICAgICAgIGlmICgkc2NvcGUuZGF0YSgnYmVhdXRpZnlTaG9wQnlQcmljZVNsaWRlckluc3RhbmNlJykpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgICRzY29wZS5kYXRhKCdiZWF1dGlmeVNob3BCeVByaWNlU2xpZGVySW5zdGFuY2UnLCB0aGlzKTtcblxuICAgICAgICB0aGlzLm9uUHJpY2VJbnB1dCA9IHRoaXMub25QcmljZUlucHV0LmJpbmQodGhpcyk7XG5cbiAgICAgICAgdGhpcy4kc2NvcGUgPSAkc2NvcGU7XG4gICAgICAgIHRoaXMuJHNsaWRlciA9ICQoJ1tkYXRhLXNsaWRlcl0nLCAkc2NvcGUpO1xuICAgICAgICB0aGlzLiRtaW4gPSAkKCdpbnB1dFtuYW1lPVwibWluX3ByaWNlXCJdLCBpbnB1dFtkYXRhLWlucHV0LW1pbl0nLCAkc2NvcGUpO1xuICAgICAgICB0aGlzLiRtYXggPSAkKCdpbnB1dFtuYW1lPVwibWF4X3ByaWNlXCJdLCBpbnB1dFtkYXRhLWlucHV0LW1heF0nLCAkc2NvcGUpO1xuICAgICAgICB0aGlzLiRjYW5jZWwgPSAkKCdbZGF0YS1jYW5jZWxdJywgJHNjb3BlKTtcbiAgICAgICAgdGhpcy4kY2xlYXIgPSAkKCdbZGF0YS1jbGVhcl0nLCAkc2NvcGUpO1xuICAgICAgICB0aGlzLiRmb3JtID0gJCgnZm9ybScsICRzY29wZSkubm90KCdbZGF0YS1mYWNldGVkLXNlYXJjaC1yYW5nZV0nKTsgLy8gZXhjbHVkZSBmYWNldGVkIGZvcm1cbiAgICAgICAgdGhpcy4kYXBwbHkgPSAkKCdbZGF0YS1hcHBseV0nLCAkc2NvcGUpO1xuICAgICAgICB0aGlzLnNob3BCeVByaWNlID0gJHNjb3BlLmRhdGEoJ2JlYXV0aWZ5U2hvcEJ5UHJpY2UnKTtcblxuICAgICAgICBjb25zdCBtaW4gPSB0aGlzLnNob3BCeVByaWNlWzBdLmxvdy52YWx1ZTtcbiAgICAgICAgY29uc3QgbWF4ID0gdGhpcy5zaG9wQnlQcmljZVt0aGlzLnNob3BCeVByaWNlLmxlbmd0aCAtIDFdLmhpZ2gudmFsdWU7XG5cbiAgICAgICAgY29uc3QgcGFyYW1zID0gbmV3IFVSTFNlYXJjaFBhcmFtcyh3aW5kb3cubG9jYXRpb24uc2VhcmNoKTtcbiAgICAgICAgY29uc3QgdmFsdWVzID0gW1xuICAgICAgICAgICAgcGFyYW1zLmdldCgncHJpY2VfbWluJykgfHwgcGFyYW1zLmdldCgnbWluX3ByaWNlJykgfHwgbWluLFxuICAgICAgICAgICAgcGFyYW1zLmdldCgncHJpY2VfbWF4JykgfHwgcGFyYW1zLmdldCgnbWF4X3ByaWNlJykgfHwgbWF4LFxuICAgICAgICBdO1xuXG4gICAgICAgIGlmIChwYXJhbXMuaGFzKCdwcmljZV9taW4nKSB8fCBwYXJhbXMuaGFzKCdtaW5fcHJpY2UnKSB8fCBwYXJhbXMuaGFzKCdwcmljZV9tYXgnKSB8fCBwYXJhbXMuaGFzKCdtYXhfcHJpY2UnKSkge1xuICAgICAgICAgICAgdGhpcy4kY2xlYXIuc2hvdygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy4kY2xlYXIuaGlkZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5vcmlnaW5hbFZhbHVlcyA9IHZhbHVlcztcbiAgICAgICAgXG4gICAgICAgIHRoaXMuJHNsaWRlci5zbGlkZXIoe1xuICAgICAgICAgICAgcmFuZ2U6IHRydWUsXG4gICAgICAgICAgICBtaW4sXG4gICAgICAgICAgICBtYXgsXG4gICAgICAgICAgICB2YWx1ZXMsXG4gICAgICAgICAgICBzbGlkZTogKGV2ZW50LCB1aSkgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMuJG1pbi52YWwodWkudmFsdWVzWzBdKTtcbiAgICAgICAgICAgICAgICB0aGlzLiRtYXgudmFsKHVpLnZhbHVlc1sxXSk7XG4gICAgICAgICAgICAgICAgaWYgKHVpLnZhbHVlc1swXSAhPSB0aGlzLm9yaWdpbmFsVmFsdWVzWzBdIHx8IHVpLnZhbHVlc1sxXSAhPSB0aGlzLm9yaWdpbmFsVmFsdWVzWzFdKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuJGNhbmNlbC5zaG93KCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLiRtaW4uYXR0cih7IG1pbiwgbWF4LCB2YWx1ZTogcGFyYW1zLmdldCgncHJpY2VfbWluJykgfHwgcGFyYW1zLmdldCgnbWluX3ByaWNlJykgfHwgJycgfSkub24oJ2lucHV0JywgdGhpcy5vblByaWNlSW5wdXQpO1xuICAgICAgICB0aGlzLiRtYXguYXR0cih7IG1pbiwgbWF4LCB2YWx1ZTogcGFyYW1zLmdldCgncHJpY2VfbWF4JykgfHwgcGFyYW1zLmdldCgnbWF4X3ByaWNlJykgfHwgJycgfSkub24oJ2lucHV0JywgdGhpcy5vblByaWNlSW5wdXQpO1xuXG4gICAgICAgIHRoaXMuJGNhbmNlbC5vbignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgdGhpcy4kc2xpZGVyLnNsaWRlcigndmFsdWVzJywgdGhpcy5vcmlnaW5hbFZhbHVlcyk7XG4gICAgICAgICAgICB0aGlzLiRtaW4udmFsKHRoaXMub3JpZ2luYWxWYWx1ZXNbMF0pO1xuICAgICAgICAgICAgdGhpcy4kbWF4LnZhbCh0aGlzLm9yaWdpbmFsVmFsdWVzWzFdKTtcbiAgICAgICAgICAgIHRoaXMuJGNhbmNlbC5oaWRlKCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuJGZvcm0ub24oJ3N1Ym1pdCcsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICB0aGlzLmFwcGx5KCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuJGFwcGx5Lm9uKCdjbGljaycsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICB0aGlzLmFwcGx5KCk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGFwcGx5KCkge1xuICAgICAgICBjb25zdCBbc2xpZGVNaW4sIHNsaWRlTWF4XSA9IHRoaXMuJHNsaWRlci5zbGlkZXIoJ3ZhbHVlcycpO1xuICAgICAgICBjb25zdCBtaW4gPSBOdW1iZXIodGhpcy4kbWluLnZhbCgpKSB8fCBzbGlkZU1pbjtcbiAgICAgICAgY29uc3QgbWF4ID0gTnVtYmVyKHRoaXMuJG1heC52YWwoKSkgfHwgc2xpZGVNYXg7XG4gICAgICAgIGNvbnN0IHBhcmFtcyA9IG5ldyBVUkxTZWFyY2hQYXJhbXMod2luZG93LmxvY2F0aW9uLnNlYXJjaCk7XG4gICAgICAgIHBhcmFtcy5zZXQoJ3ByaWNlX21pbicsIG1pbik7XG4gICAgICAgIHBhcmFtcy5zZXQoJ3ByaWNlX21heCcsIG1heCk7XG4gICAgICAgIHdpbmRvdy5sb2NhdGlvbiA9IGAke3dpbmRvdy5sb2NhdGlvbi5wYXRobmFtZX0/JHtwYXJhbXMudG9TdHJpbmcoKX1gO1xuICAgIH1cblxuICAgIG9uUHJpY2VJbnB1dChldmVudCkge1xuICAgICAgICBsZXQgdmFsID0gTnVtYmVyKGV2ZW50LnRhcmdldC52YWx1ZSkgfHwgMDtcbiAgICAgICAgY29uc3QgbWluID0gTnVtYmVyKHRoaXMuJG1pbi5wcm9wKCdtaW4nKSkgfHwgMDtcbiAgICAgICAgY29uc3QgbWF4ID0gTnVtYmVyKHRoaXMuJG1pbi5wcm9wKCdtYXgnKSkgfHwgMDtcblxuICAgICAgICBjb25zdCBjdXJNaW4gPSBOdW1iZXIodGhpcy4kbWluLnZhbCgpKSB8fCB0aGlzLm9yaWdpbmFsVmFsdWVzWzBdO1xuICAgICAgICBjb25zdCBjdXJNYXggPSBOdW1iZXIodGhpcy4kbWF4LnZhbCgpKSB8fCB0aGlzLm9yaWdpbmFsVmFsdWVzWzFdO1xuXG4gICAgICAgIGlmICh2YWwgPCBtaW4pIHtcbiAgICAgICAgICAgIHZhbCA9IG1pbjtcbiAgICAgICAgfVxuICAgICAgICBpZiAodmFsID4gbWF4KSB7XG4gICAgICAgICAgICB2YWwgPSBtYXg7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy4kbWluLmlzKGV2ZW50LnRhcmdldCkgJiYgY3VyTWF4ID4gMCAmJiB2YWwgPiBjdXJNYXgpIHtcbiAgICAgICAgICAgIHZhbCA9IGN1ck1heDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLiRtYXguaXMoZXZlbnQudGFyZ2V0KSAmJiBjdXJNaW4gPiAwICYmIHZhbCA8IGN1ck1pbikge1xuICAgICAgICAgICAgdmFsID0gY3VyTWluO1xuICAgICAgICB9XG5cbiAgICAgICAgZXZlbnQudGFyZ2V0LnZhbHVlID0gdmFsO1xuXG4gICAgICAgIGNvbnN0IG5ld01pbiA9IE51bWJlcih0aGlzLiRtaW4udmFsKCkpIHx8IHRoaXMub3JpZ2luYWxWYWx1ZXNbMF07XG4gICAgICAgIGNvbnN0IG5ld01heCA9IE51bWJlcih0aGlzLiRtYXgudmFsKCkpIHx8IHRoaXMub3JpZ2luYWxWYWx1ZXNbMV07XG5cbiAgICAgICAgdGhpcy4kc2xpZGVyLnNsaWRlcigndmFsdWVzJywgW25ld01pbiwgbmV3TWF4XSk7XG5cbiAgICAgICAgaWYgKG5ld01pbiAhPSB0aGlzLm9yaWdpbmFsVmFsdWVzWzBdIHx8IG5ld01heCAhPSB0aGlzLm9yaWdpbmFsVmFsdWVzWzFdKSB7XG4gICAgICAgICAgICB0aGlzLiRjYW5jZWwuc2hvdygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy4kY2FuY2VsLmhpZGUoKTtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gKHNlbGVjdG9yID0gJ1tkYXRhLWJlYXV0aWZ5LXNob3AtYnktcHJpY2VdJykge1xuICAgICQoc2VsZWN0b3IpLmVhY2goKGksIGVsKSA9PiBuZXcgU2hvcEJ5UHJpY2VTbGlkZXIoJChlbCkpKTtcbn1cbiIsImltcG9ydCAkIGZyb20gJ2pxdWVyeSc7XG5pbXBvcnQgVXJsIGZyb20gJ3VybCc7XG5pbXBvcnQgdXJsVXRpbHMgZnJvbSAnLi4vdGhlbWUvY29tbW9uL3V0aWxzL3VybC11dGlscyc7XG5cbmxldCBpbnN0YW50bG9hZEJpbmRlZCA9IGZhbHNlO1xubGV0IGFjdGlvbkJhcjtcblxuZnVuY3Rpb24gcmVtb3ZlTW9kZUNsYXNzKGluZGV4LCBjbGFzc05hbWUpIHtcbiAgICByZXR1cm4gKGNsYXNzTmFtZS5tYXRjaCgvKF58XFxzKW1vZGUtXFxTKy9nKSB8fCBbXSkuam9pbignICcpO1xufVxuXG5jbGFzcyBBY3Rpb25CYXIge1xuICAgIGNvbnN0cnVjdG9yKG9wdGlvbnMgPSB7fSkge1xuICAgICAgICAvLyBjb25zb2xlLmxvZygnYWN0aW9uYmFyIGNvbnN0cnVjdG9yJyk7XG4gICAgICAgIHRoaXMub25Nb2RlQ2hhbmdlID0gdGhpcy5vbk1vZGVDaGFuZ2UuYmluZCh0aGlzKTtcbiAgICAgICAgdGhpcy5vcHRpb25zID0gb3B0aW9ucztcbiAgICAgICAgdGhpcy5pbml0KCk7XG4gICAgfVxuXG4gICAgaW5pdCgpIHtcbiAgICAgICAgdGhpcy4kc29ydEJ5ID0gJCgnW2RhdGEtc29ydC1ieV0nKTtcblxuICAgICAgICBpZiAoIXRoaXMuJHNvcnRCeS5sZW5ndGgpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0ICRsaW1pdCA9IHRoaXMuJHNvcnRCeS5maW5kKCdbbmFtZT1saW1pdF0nKTtcbiAgICAgICAgY29uc3QgJG1vZGUgPSB0aGlzLiRzb3J0QnkuZmluZCgnaW5wdXRbbmFtZT1tb2RlXScpO1xuICAgICAgICBjb25zdCB1cmwgPSBVcmwucGFyc2Uod2luZG93LmxvY2F0aW9uLmhyZWYsIHRydWUpO1xuXG4gICAgICAgIGlmICh1cmwucXVlcnkubGltaXQpIHtcbiAgICAgICAgICAgICRsaW1pdC52YWwodXJsLnF1ZXJ5LmxpbWl0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh1cmwucXVlcnkubW9kZSkge1xuICAgICAgICAgICAgJG1vZGUucHJvcCgnY2hlY2tlZCcsIGZhbHNlKVxuICAgICAgICAgICAgICAgIC5maWx0ZXIoYFt2YWx1ZT0ke3VybC5xdWVyeS5tb2RlfV1gKS5wcm9wKCdjaGVja2VkJywgdHJ1ZSk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTdG9wIGFjdGlvbiBiYXIgaWYgdGhlIHBhZ2UgaXMgY2F0ZWdvcnkgYnVsayBvcmRlciBjdXN0b20gdGVtcGxhdGVcbiAgICAgICAgY29uc3QgJGJvZHkgPSAkKCdib2R5Jyk7XG4gICAgICAgIGlmICgkYm9keS5oYXNDbGFzcygnc3VwZXJtYXJrZXQtcGFnZS0tcGFnZXMtY3VzdG9tLWNhdGVnb3J5LWJ1bGstb3JkZXInKSB8fCAkYm9keS5oYXNDbGFzcygnc3VwZXJtYXJrZXQtcGFnZS0tcGFnZXMtY3VzdG9tLWJyYW5kLWJ1bGstb3JkZXInKSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgJCgnI3Byb2R1Y3QtbGlzdGluZy1jb250YWluZXInKVxuICAgICAgICAgICAgLnJlbW92ZUNsYXNzKHJlbW92ZU1vZGVDbGFzcylcbiAgICAgICAgICAgIC5hZGRDbGFzcyhgbW9kZS0keyRtb2RlLmZpbHRlcignOmNoZWNrZWQnKS52YWwoKX1gKTtcblxuICAgICAgICB0aGlzLnVuYmluZEV2ZW50cygpO1xuICAgICAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB9XG5cbiAgICByZWluaXQobmV3T3B0aW9ucykge1xuICAgICAgICAvLyBjb25zb2xlLmxvZygnYWN0aW9uYmFyIHJlaW5pdCcpO1xuICAgICAgICBpZiAobmV3T3B0aW9ucykge1xuICAgICAgICAgICAgdGhpcy5vcHRpb25zID0gbmV3T3B0aW9ucztcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmluaXQoKTtcbiAgICB9XG5cbiAgICBkZXN0cm95KCkge1xuICAgICAgICAvLyBjb25zb2xlLmxvZygnYWN0aW9uYmFyIGRlc3Ryb3llZCcpO1xuICAgICAgICB0aGlzLnVuYmluZEV2ZW50cygpO1xuICAgIH1cblxuICAgIGJpbmRFdmVudHMoKSB7XG4gICAgICAgIHRoaXMuJHNvcnRCeS5maW5kKCdpbnB1dFtuYW1lPW1vZGVdJykub24oJ2NoYW5nZScsIHRoaXMub25Nb2RlQ2hhbmdlKTtcbiAgICB9XG5cbiAgICB1bmJpbmRFdmVudHMoKSB7XG4gICAgICAgIHRoaXMuJHNvcnRCeS5maW5kKCdpbnB1dFtuYW1lPW1vZGVdJykub2ZmKCdjaGFuZ2UnLCB0aGlzLm9uTW9kZUNoYW5nZSk7XG4gICAgfVxuXG4gICAgb25Nb2RlQ2hhbmdlKGV2ZW50KSB7XG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbiAgICAgICAgY29uc3QgbW9kZSA9ICQoZXZlbnQudGFyZ2V0KS52YWwoKTtcblxuICAgICAgICAkKCcjcHJvZHVjdC1saXN0aW5nLWNvbnRhaW5lcicpXG4gICAgICAgICAgICAucmVtb3ZlQ2xhc3MocmVtb3ZlTW9kZUNsYXNzKVxuICAgICAgICAgICAgLmFkZENsYXNzKGBtb2RlLSR7bW9kZX1gKTtcblxuICAgICAgICAkKCcjcHJvZHVjdC1saXN0aW5nLWNvbnRhaW5lciAucGFnaW5hdGlvbi1saW5rJykuZWFjaCgoaSwgZWwpID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICRhID0gJChlbCk7XG4gICAgICAgICAgICBjb25zdCB1cmwgPSB1cmxVdGlscy5yZXBsYWNlUGFyYW1zKCRhLmF0dHIoJ2hyZWYnKSwgeyBtb2RlIH0pO1xuICAgICAgICAgICAgJGEuYXR0cignaHJlZicsIHVybCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNvbnN0IHVybCA9IFVybC5wYXJzZSh3aW5kb3cubG9jYXRpb24uaHJlZiwgdHJ1ZSk7XG4gICAgICAgIHVybC5xdWVyeS5tb2RlID0gbW9kZTtcbiAgICAgICAgd2luZG93Lmhpc3RvcnkucHVzaFN0YXRlKHt9LCBkb2N1bWVudC50aXRsZSwgVXJsLmZvcm1hdCh7IHBhdGhuYW1lOiB1cmwucGF0aG5hbWUsIHNlYXJjaDogdXJsVXRpbHMuYnVpbGRRdWVyeVN0cmluZyh1cmwucXVlcnkpIH0pKTtcbiAgICB9XG59XG5cbi8qKlxuICogQ2FsbCB0aGlzIGZ1bmN0aW9uIHdoZW46XG4gKiAtIFBhZ2UgaXMgbG9hZGVkXG4gKiAtIEFqYXggcGFnZSByZXR1cm5lZFxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBhY3Rpb25CYXJGYWN0b3J5KG9wdGlvbnMpIHtcbiAgICBpZiAoYWN0aW9uQmFyKSB7XG4gICAgICAgIGFjdGlvbkJhci5yZWluaXQob3B0aW9ucyk7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aW9uQmFyID0gbmV3IEFjdGlvbkJhcihvcHRpb25zKTtcbiAgICB9XG5cbiAgICAvLyBEZXN0cm95IGFjdGlvbkJhciB3aGVuIGxvYWRpbmcgbmV3IHBhZ2VcbiAgICBpZiAoIWluc3RhbnRsb2FkQmluZGVkKSB7XG4gICAgICAgICQoJ2JvZHknKS5vbignYmVmb3JlbG9hZC5pbnN0YW50bG9hZCcsICgpID0+IHtcbiAgICAgICAgICAgIGlmIChhY3Rpb25CYXIpIHtcbiAgICAgICAgICAgICAgICBhY3Rpb25CYXIuZGVzdHJveSgpO1xuICAgICAgICAgICAgICAgIGFjdGlvbkJhciA9IG51bGw7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICBpbnN0YW50bG9hZEJpbmRlZCA9IHRydWU7XG4gICAgfVxufVxuIiwiaW1wb3J0ICQgZnJvbSAnanF1ZXJ5JztcbmltcG9ydCB1dGlscyBmcm9tICdAYmlnY29tbWVyY2Uvc3RlbmNpbC11dGlscyc7XG5pbXBvcnQgc3dhbCBmcm9tICcuLi90aGVtZS9nbG9iYWwvc3dlZXQtYWxlcnQnO1xuaW1wb3J0IHsgZXh0cmFjdE1vbmV5LCBjdXJyZW5jeUZvcm1hdCB9IGZyb20gJy4vdGhlbWUtdXRpbHMnO1xuXG4vL1xuLy8gaHR0cHM6Ly9qYXZhc2NyaXB0LmluZm8vdGFzay9kZWxheS1wcm9taXNlXG4vL1xuZnVuY3Rpb24gZGVsYXkobXMpIHtcbiAgICByZXR1cm4gbmV3IFByb21pc2UocmVzb2x2ZSA9PiBzZXRUaW1lb3V0KHJlc29sdmUsIG1zKSk7XG59XG5cbi8vXG4vLyBodHRwczovL2hhY2tlcm5vb24uY29tL2Z1bmN0aW9uYWwtamF2YXNjcmlwdC1yZXNvbHZpbmctcHJvbWlzZXMtc2VxdWVudGlhbGx5LTdhYWMxOGM0NDMxZVxuLy9cbmZ1bmN0aW9uIHByb21pc2VTZXJpYWwoZnVuY3MpIHtcbiAgICByZXR1cm4gZnVuY3MucmVkdWNlKFxuICAgICAgICAocHJvbWlzZSwgZnVuYykgPT4gcHJvbWlzZS50aGVuKHJlc3VsdCA9PiBmdW5jKCkudGhlbihBcnJheS5wcm90b3R5cGUuY29uY2F0LmJpbmQocmVzdWx0KSkpLFxuICAgICAgICBQcm9taXNlLnJlc29sdmUoW10pLFxuICAgICk7XG59XG5cbmV4cG9ydCBjbGFzcyBCdWxrT3JkZXIge1xuICAgIGNvbnN0cnVjdG9yKGNvbnRleHQsICRzY29wZSkge1xuICAgICAgICB0aGlzLmNvbnRleHQgPSBjb250ZXh0IHx8IHt9O1xuICAgICAgICB0aGlzLiRib2R5ID0gJCgnYm9keScpO1xuICAgICAgICB0aGlzLiRzY29wZSA9ICRzY29wZTtcbiAgICAgICAgdGhpcy5pdGVtQ291bnQgPSAwO1xuICAgICAgICB0aGlzLnByb2dyZXNzQ3VycmVudCA9IDA7XG4gICAgICAgIHRoaXMucHJvZ3Jlc3NUb3RhbCA9IDA7XG5cbiAgICAgICAgdGhpcy5vblF1YW50aXR5Q2hhbmdlID0gdGhpcy5vblF1YW50aXR5Q2hhbmdlLmJpbmQodGhpcyk7XG4gICAgICAgIHRoaXMub25RdWFudGl0eUJ1dHRvbkNsaWNrID0gdGhpcy5vblF1YW50aXR5QnV0dG9uQ2xpY2suYmluZCh0aGlzKTtcbiAgICAgICAgdGhpcy5vblByb2R1Y3RBZGRlZCA9IHRoaXMub25Qcm9kdWN0QWRkZWQuYmluZCh0aGlzKTtcbiAgICAgICAgdGhpcy5vbkFkZEFsbENsaWNrID0gdGhpcy5vbkFkZEFsbENsaWNrLmJpbmQodGhpcyk7XG4gICAgICAgIHRoaXMub25DYXJ0UXR5Q2hhbmdlID0gdGhpcy5vbkNhcnRRdHlDaGFuZ2UuYmluZCh0aGlzKTtcbiAgICAgICAgdGhpcy5vblByb2dyZXNzUG9wdXBDbG9zZUNsaWNrID0gdGhpcy5vblByb2dyZXNzUG9wdXBDbG9zZUNsaWNrLmJpbmQodGhpcyk7XG5cbiAgICAgICAgdGhpcy5yZWluaXQoKTtcblxuICAgICAgICAvLyBTdXBlcm1hcmtldFxuICAgICAgICAkKCdib2R5Jykub24oJ2JlZm9yZWxvYWQuaW5zdGFudGxvYWQnLCAoKSA9PiB0aGlzLnVuYmluZEV2ZW50cygpKTtcbiAgICB9XG5cbiAgICByZWluaXQoKSB7XG4gICAgICAgIHRoaXMuJHByb2dyZXNzUG9wdXAgPSAkKCcuYnVsa09yZGVyLXByb2dyZXNzTW9kYWwnLCB0aGlzLiRzY29wZSk7XG4gICAgICAgIHRoaXMuJHByb2dyZXNzQmFyID0gJCgnLnByb2dyZXNzQmFyJywgdGhpcy4kcHJvZ3Jlc3NQb3B1cCk7XG4gICAgICAgIHRoaXMuJHByb2dyZXNzUG9wdXBDdXJyZW50ID0gJCgnLmJ1bGtPcmRlci1wcm9ncmVzc01vZGFsLWN1cnJlbnQnLCB0aGlzLiRzY29wZSk7XG4gICAgICAgIHRoaXMuJHByb2dyZXNzUG9wdXBBY3Rpb25zID0gJCgnLmJ1bGtPcmRlci1wcm9ncmVzc01vZGFsLWFjdGlvbnMnLCB0aGlzLiRzY29wZSk7XG4gICAgICAgIHRoaXMuJHByb2dyZXNzUG9wdXBDbG9zZSA9ICQoJ1tkYXRhLWNsb3NlXScsIHRoaXMuJHNjb3BlKTtcblxuICAgICAgICB0aGlzLnVuYmluZEV2ZW50cygpO1xuICAgICAgICB0aGlzLmJpbmRFdmVudHMoKTtcblxuICAgICAgICB0aGlzLmNhbGN1bGF0ZSgpO1xuICAgICAgICBpZiAodGhpcy5jb250ZXh0LmNhcnRJZCkge1xuICAgICAgICAgICAgdGhpcy51cGRhdGVRdHlJbkNhcnQoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGJpbmRFdmVudHMoKSB7XG4gICAgICAgIHRoaXMuJHNjb3BlLm9uKCdjaGFuZ2UnLCAnW2RhdGEtYnVsa29yZGVyLXF0eS1pZF0nLCB0aGlzLm9uUXVhbnRpdHlDaGFuZ2UpO1xuICAgICAgICB0aGlzLiRzY29wZS5vbignY2xpY2snLCAnW2RhdGEtcXVhbnRpdHktY2hhbmdlXSBidXR0b24nLCB0aGlzLm9uUXVhbnRpdHlCdXR0b25DbGljayk7XG4gICAgICAgIHRoaXMuJHNjb3BlLm9uKCdjbGljaycsICdbZGF0YS1idWxrb3JkZXItYWRkLWFsbF0nLCB0aGlzLm9uQWRkQWxsQ2xpY2spO1xuICAgICAgICB0aGlzLiRib2R5Lm9uKCdhamF4LWFkZHRvY2FydC1pdGVtLWFkZGVkJywgdGhpcy5vblByb2R1Y3RBZGRlZCk7XG4gICAgICAgIHRoaXMuJGJvZHkub24oJ2NhcnQtcXVhbnRpdHktdXBkYXRlJywgdGhpcy5vbkNhcnRRdHlDaGFuZ2UpO1xuICAgICAgICB0aGlzLiRwcm9ncmVzc1BvcHVwQ2xvc2Uub24oJ2NsaWNrJywgdGhpcy5vblByb2dyZXNzUG9wdXBDbG9zZUNsaWNrKTtcbiAgICB9XG5cbiAgICB1bmJpbmRFdmVudHMoKSB7XG4gICAgICAgIHRoaXMuJHNjb3BlLm9mZignY2hhbmdlJywgJ1tkYXRhLWJ1bGtvcmRlci1xdHktaWRdJywgdGhpcy5vblF1YW50aXR5Q2hhbmdlKTtcbiAgICAgICAgdGhpcy4kc2NvcGUub2ZmKCdjbGljaycsICdbZGF0YS1xdWFudGl0eS1jaGFuZ2VdIGJ1dHRvbicsIHRoaXMub25RdWFudGl0eUJ1dHRvbkNsaWNrKTtcbiAgICAgICAgdGhpcy4kc2NvcGUub2ZmKCdjbGljaycsICdbZGF0YS1idWxrb3JkZXItYWRkLWFsbF0nLCB0aGlzLm9uQWRkQWxsQ2xpY2spO1xuICAgICAgICB0aGlzLiRib2R5Lm9mZignYWpheC1hZGR0b2NhcnQtaXRlbS1hZGRlZCcsIHRoaXMub25Qcm9kdWN0QWRkZWQpO1xuICAgICAgICB0aGlzLiRib2R5Lm9mZignY2FydC1xdWFudGl0eS11cGRhdGUnLCB0aGlzLm9uQ2FydFF0eUNoYW5nZSk7XG4gICAgICAgIHRoaXMuJHByb2dyZXNzUG9wdXBDbG9zZS5vZmYoJ2NsaWNrJywgdGhpcy5vblByb2dyZXNzUG9wdXBDbG9zZUNsaWNrKTtcbiAgICB9XG5cbiAgICBvblByb2dyZXNzUG9wdXBDbG9zZUNsaWNrKGV2ZW50KSB7XG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuaGlkZVByb2dyZXNzUG9wdXAoKTtcbiAgICB9XG5cbiAgICBvbkNhcnRRdHlDaGFuZ2UoKSB7XG4gICAgICAgIHRoaXMudXBkYXRlUXR5SW5DYXJ0KCk7XG4gICAgfVxuXG4gICAgc2hvd1Byb2dyZXNzUG9wdXAoKSB7XG4gICAgICAgIHRoaXMuJHByb2dyZXNzUG9wdXBBY3Rpb25zLmFkZENsYXNzKCd1LWhpZGRlblZpc3VhbGx5Jyk7XG4gICAgICAgIHRoaXMuJHByb2dyZXNzUG9wdXAuYWRkQ2xhc3MoJ2lzLW9wZW4nKTtcbiAgICB9XG5cbiAgICBoaWRlUHJvZ3Jlc3NQb3B1cCgpIHtcbiAgICAgICAgdGhpcy4kcHJvZ3Jlc3NQb3B1cEN1cnJlbnQuY3NzKCd3aWR0aCcsIDApO1xuICAgICAgICB0aGlzLiRwcm9ncmVzc1BvcHVwQWN0aW9ucy5hZGRDbGFzcygndS1oaWRkZW5WaXN1YWxseScpO1xuICAgICAgICB0aGlzLiRwcm9ncmVzc1BvcHVwLnJlbW92ZUNsYXNzKCdpcy1vcGVuJyk7XG4gICAgfVxuXG4gICAgdXBkYXRlUHJvZ3Jlc3NQb3B1cCgpIHtcbiAgICAgICAgaWYgKHRoaXMucHJvZ3Jlc3NUb3RhbCA+IDApIHtcbiAgICAgICAgICAgIHRoaXMuJHByb2dyZXNzUG9wdXBDdXJyZW50LmNzcygnd2lkdGgnLCBgJHt0aGlzLnByb2dyZXNzQ3VycmVudCAvIHRoaXMucHJvZ3Jlc3NUb3RhbCAqIDEwMH0lYCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLiRwcm9ncmVzc1BvcHVwQ3VycmVudC5jc3MoJ3dpZHRoJywgMCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBzaG93UHJvZ3Jlc3NQb3B1cEFjdGlvbnMoKSB7XG4gICAgICAgIHRoaXMuJHByb2dyZXNzUG9wdXBBY3Rpb25zLnJlbW92ZUNsYXNzKCd1LWhpZGRlblZpc3VhbGx5Jyk7XG4gICAgfVxuXG4gICAgc2hvd1Byb2dyZXNzQmFyKCkge1xuICAgICAgICB0aGlzLiRwcm9ncmVzc0Jhci5yZW1vdmVDbGFzcygndS1oaWRkZW5WaXN1YWxseScpO1xuICAgIH1cblxuICAgIGhpZGVQcm9ncmVzc0JhcigpIHtcbiAgICAgICAgdGhpcy4kcHJvZ3Jlc3NCYXIuYWRkQ2xhc3MoJ3UtaGlkZGVuVmlzdWFsbHknKTtcbiAgICB9XG5cbiAgICBvbkFkZEFsbENsaWNrKGV2ZW50KSB7XG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbiAgICAgICAgaWYgKHRoaXMuaXRlbUNvdW50ID09PSAwKSB7XG4gICAgICAgICAgICBzd2FsLmZpcmUoe1xuICAgICAgICAgICAgICAgIHRleHQ6IHRoaXMuY29udGV4dC5idWxrT3JkZXJFbnRlclF0eSB8fCAnUGxlYXNlIGVudGVyIHByb2R1Y3QgcXVhbnRpdHknLFxuICAgICAgICAgICAgICAgIGljb246ICdlcnJvcicsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuYWRkQWxsUHJvZHVjdHMoKTtcbiAgICB9XG5cbiAgICBvblByb2R1Y3RBZGRlZChldmVudCwgcHJvZHVjdElkKSB7XG4gICAgICAgIHRoaXMuJHNjb3BlLmZpbmQoYFtkYXRhLWJ1bGtvcmRlci1xdHktaWQ9JyR7cHJvZHVjdElkfSddYCkudmFsKDApO1xuICAgICAgICB0aGlzLmNhbGN1bGF0ZSgpO1xuICAgIH1cblxuICAgIG9uUXVhbnRpdHlCdXR0b25DbGljayhldmVudCkge1xuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBjb25zdCAkdGFyZ2V0ID0gJChldmVudC5jdXJyZW50VGFyZ2V0KTtcbiAgICAgICAgY29uc3QgJGlucHV0ID0gJHRhcmdldC5jbG9zZXN0KCdbZGF0YS1xdWFudGl0eS1jaGFuZ2VdJykuZmluZCgnaW5wdXQnKTtcbiAgICAgICAgY29uc3QgcXVhbnRpdHlNaW4gPSBwYXJzZUludCgkaW5wdXQuZGF0YSgncXVhbnRpdHlNaW4nKSwgMTApO1xuICAgICAgICBjb25zdCBxdWFudGl0eU1heCA9IHBhcnNlSW50KCRpbnB1dC5kYXRhKCdxdWFudGl0eU1heCcpLCAxMCk7XG5cbiAgICAgICAgbGV0IHF0eSA9IHBhcnNlSW50KCRpbnB1dC52YWwoKSwgMTApO1xuXG4gICAgICAgIC8vIElmIGFjdGlvbiBpcyBpbmNyZW1lbnRpbmdcbiAgICAgICAgaWYgKCR0YXJnZXQuZGF0YSgnYWN0aW9uJykgPT09ICdpbmMnKSB7XG4gICAgICAgICAgICAvLyBJZiBxdWFudGl0eSBtYXggb3B0aW9uIGlzIHNldFxuICAgICAgICAgICAgaWYgKHF1YW50aXR5TWF4ID4gMCkge1xuICAgICAgICAgICAgICAgIC8vIENoZWNrIHF1YW50aXR5IGRvZXMgbm90IGV4Y2VlZCBtYXhcbiAgICAgICAgICAgICAgICBpZiAoKHF0eSArIDEpIDw9IHF1YW50aXR5TWF4KSB7XG4gICAgICAgICAgICAgICAgICAgIHF0eSsrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgcXR5Kys7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAocXR5ID4gMCkge1xuICAgICAgICAgICAgLy8gSWYgcXVhbnRpdHkgbWluIG9wdGlvbiBpcyBzZXRcbiAgICAgICAgICAgIGlmIChxdWFudGl0eU1pbiA+IDApIHtcbiAgICAgICAgICAgICAgICAvLyBDaGVjayBxdWFudGl0eSBkb2VzIG5vdCBmYWxsIGJlbG93IG1pblxuICAgICAgICAgICAgICAgIGlmICgocXR5IC0gMSkgPj0gcXVhbnRpdHlNaW4pIHtcbiAgICAgICAgICAgICAgICAgICAgcXR5LS07XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgcXR5ID0gMDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHF0eS0tO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgJGlucHV0LnZhbChxdHkpO1xuXG4gICAgICAgIGlmIChxdHkgPD0gMCkge1xuICAgICAgICAgICAgdGhpcy5jbGVhckVycm9yTXNnKCRpbnB1dFswXSk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmNhbGN1bGF0ZSgpO1xuICAgIH1cblxuICAgIG9uUXVhbnRpdHlDaGFuZ2UoZXZlbnQpIHtcbiAgICAgICAgY29uc3QgcXR5ID0gcGFyc2VJbnQoZXZlbnQuY3VycmVudFRhcmdldC52YWx1ZSwgMTApO1xuICAgICAgICBpZiAocXR5IDw9IDApIHtcbiAgICAgICAgICAgIHRoaXMuY2xlYXJFcnJvck1zZyhldmVudC5jdXJyZW50VGFyZ2V0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuY2FsY3VsYXRlKCk7XG4gICAgfVxuXG4gICAgY2xlYXJFcnJvck1zZyhpbnB1dCkge1xuICAgICAgICAkKGlucHV0KS5jbG9zZXN0KCcuY2FyZCcpLmZpbmQoJ1tkYXRhLWJ1bGtvcmRlci1vcHRpb25zXSAuYWxlcnRCb3gnKS5yZW1vdmUoKTtcbiAgICB9XG5cbiAgICBjYWxjdWxhdGUoKSB7XG4gICAgICAgIGxldCB0b3RhbCA9IDA7XG4gICAgICAgIGxldCBjb3VudCA9IDA7XG4gICAgICAgIGxldCBtb25leTtcblxuICAgICAgICB0aGlzLiRzY29wZS5maW5kKCdbZGF0YS1idWxrb3JkZXItcXR5LWlkXScpLmVhY2goKGksIGVsKSA9PiB7XG4gICAgICAgICAgICBjb25zdCAkaW5wdXQgPSAkKGVsKTtcbiAgICAgICAgICAgIGNvbnN0IHF0eSA9IHBhcnNlSW50KCRpbnB1dC52YWwoKSwgMTApO1xuICAgICAgICAgICAgY29uc3QgcHJvZHVjdElkID0gJGlucHV0LmRhdGEoJ2J1bGtvcmRlclF0eUlkJyk7XG4gICAgICAgICAgICBjb25zdCAkcHJpY2UgPSB0aGlzLiRzY29wZS5maW5kKGBbZGF0YS1idWxrb3JkZXItcHJpY2UtaWQ9JyR7cHJvZHVjdElkfSddYCk7XG4gICAgICAgICAgICBjb25zdCBwcmljZVZhbCA9IHBhcnNlRmxvYXQoJHByaWNlLmRhdGEoJ2J1bGtvcmRlclByaWNlVmFsdWUnKSk7XG4gICAgICAgICAgICBjb25zdCBwcmljZUZtdCA9ICRwcmljZS5kYXRhKCdidWxrb3JkZXJQcmljZUZvcm1hdHRlZCcpO1xuICAgICAgICAgICAgY29uc3Qgc3VidG90YWwgPSBwcmljZVZhbCA/IE1hdGgucm91bmQocHJpY2VWYWwgKiBxdHkgKiAxMDApIC8gMTAwIDogMDtcbiAgICAgICAgICAgIGNvbnN0ICRzdWJ0b3RhbCA9IHRoaXMuJHNjb3BlLmZpbmQoYFtkYXRhLWJ1bGtvcmRlci1zdWJ0b3RhbC1pZD0nJHtwcm9kdWN0SWR9J11gKTtcblxuICAgICAgICAgICAgaWYgKHByaWNlRm10KSB7XG4gICAgICAgICAgICAgICAgbW9uZXkgPSBleHRyYWN0TW9uZXkocHJpY2VGbXQpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAkc3VidG90YWwuaHRtbChwcmljZUZtdCA/IGN1cnJlbmN5Rm9ybWF0KHN1YnRvdGFsLCBtb25leSkgOiAnJyk7XG5cbiAgICAgICAgICAgIHRvdGFsICs9IHN1YnRvdGFsO1xuICAgICAgICAgICAgY291bnQgKz0gcXR5O1xuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLml0ZW1Db3VudCA9IGNvdW50O1xuXG4gICAgICAgIHRoaXMuJHNjb3BlLmZpbmQoJ1tkYXRhLWJ1bGtvcmRlci10b3RhbC1jb3VudF0nKS5odG1sKGNvdW50KTtcbiAgICAgICAgdGhpcy4kc2NvcGUuZmluZCgnW2RhdGEtYnVsa29yZGVyLXRvdGFsLWFtb3VudF0nKS5odG1sKGN1cnJlbmN5Rm9ybWF0KE1hdGgucm91bmQodG90YWwgKiAxMDApIC8gMTAwLCBtb25leSkpO1xuICAgIH1cblxuICAgIGFkZEFsbFByb2R1Y3RzKCkge1xuICAgICAgICBsZXQgdmFsaWQgPSB0cnVlO1xuXG4gICAgICAgIC8vIGNoZWNrIHByb2R1Y3RzIHdoaWNoIGhhdmUgb3B0aW9ucyBtdWNoIGNob29zZSBvcHRpb25zIGJlZm9yZSBhZGQgdG8gY2FydFxuICAgICAgICB0aGlzLiRzY29wZS5maW5kKCdbZGF0YS1idWxrb3JkZXItb3B0aW9uc10nKS5lYWNoKChpLCBlbCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgJGVsID0gJChlbCk7XG4gICAgICAgICAgICBjb25zdCBxdHkgPSBOdW1iZXIoJGVsLmNsb3Nlc3QoJy5jYXJkJykuZmluZCgnW2RhdGEtYnVsa29yZGVyLXF0eS1pZF0nKS52YWwoKSkgfHwgMDtcblxuICAgICAgICAgICAgaWYgKHF0eSA+IDAgJiYgJGVsLmZpbmQoJ2Zvcm0nKS5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgICAgICAkZWwuaHRtbChgXG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhbGVydEJveCBhbGVydEJveC0tZXJyb3JcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhbGVydEJveC1jb2x1bW4gYWxlcnRCb3gtaWNvblwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxpY29uIGdseXBoPVwiaWMtZXJyb3JcIiBjbGFzcz1cImljb25cIiBhcmlhLWhpZGRlbj1cInRydWVcIj48c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiB3aWR0aD1cIjI0XCIgaGVpZ2h0PVwiMjRcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PHBhdGggZD1cIk0xMiAyQzYuNDggMiAyIDYuNDggMiAxMnM0LjQ4IDEwIDEwIDEwIDEwLTQuNDggMTAtMTBTMTcuNTIgMiAxMiAyem0xIDE1aC0ydi0yaDJ2MnptMC00aC0yVjdoMnY2elwiPjwvcGF0aD48L3N2Zz48L2ljb24+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwiYWxlcnRCb3gtY29sdW1uIGFsZXJ0Qm94LW1lc3NhZ2VcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8c3Bhbj4ke3RoaXMuY29udGV4dC5idWxrT3JkZXJDaG9vc2VPcHRpb25zfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgYCk7XG4gICAgICAgICAgICAgICAgJGVsLmZpbmQoJy5hbGVydEJveCcpLmhpZGUoKS5mYWRlSW4oMzAwKTtcbiAgICAgICAgICAgICAgICB2YWxpZCA9IGZhbHNlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICBpZiAoIXZhbGlkKSByZXR1cm47XG5cbiAgICAgICAgY29uc3QgcHJvbWlzZXMgPSBbXTtcbiAgICAgICAgdGhpcy5wcm9ncmVzc0N1cnJlbnQgPSAwO1xuXG4gICAgICAgIHRoaXMuJHNjb3BlLmZpbmQoJ1tkYXRhLWJ1bGtvcmRlci1xdHktaWRdJykuZWFjaCgoaSwgZWwpID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICRpbnB1dCA9ICQoZWwpO1xuICAgICAgICAgICAgY29uc3QgcXR5ID0gcGFyc2VJbnQoJGlucHV0LnZhbCgpLCAxMCk7XG4gICAgICAgICAgICBjb25zdCBwcm9kdWN0SWQgPSAkaW5wdXQuZGF0YSgnYnVsa29yZGVyUXR5SWQnKTtcbiAgICAgICAgICAgIGNvbnN0IGZvcm0gPSAkaW5wdXQuY2xvc2VzdCgnLmNhcmQnKS5maW5kKCdbZGF0YS1idWxrb3JkZXItb3B0aW9uc10gZm9ybScpWzBdO1xuXG4gICAgICAgICAgICBpZiAocXR5ID4gMCkge1xuICAgICAgICAgICAgICAgIHByb21pc2VzLnB1c2goYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnByb2dyZXNzQ3VycmVudCsrO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnVwZGF0ZVByb2dyZXNzUG9wdXAoKTtcblxuICAgICAgICAgICAgICAgICAgICBhd2FpdCB0aGlzLmFkZFByb2R1Y3QocHJvZHVjdElkLCBxdHksIGZvcm0pOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXVudXNlZC1leHByZXNzaW9uc1xuXG4gICAgICAgICAgICAgICAgICAgICRpbnB1dC52YWwoMCk7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuY2FsY3VsYXRlKCk7XG5cbiAgICAgICAgICAgICAgICAgICAgLy8gd2FpdCAxcyBiZWZvcmUgYWRkaW5nIHRvIGNhcnQgYSBuZXcgaXRlbSBpbiBvcmRlciB0byBhdm9pZCByZXF1ZXN0IGZhaWxlZC5cbiAgICAgICAgICAgICAgICAgICAgYXdhaXQgZGVsYXkoMTAwMCk7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tdW51c2VkLWV4cHJlc3Npb25zXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMucHJvZ3Jlc3NUb3RhbCA9IHByb21pc2VzLmxlbmd0aDtcbiAgICAgICAgdGhpcy5zaG93UHJvZ3Jlc3NQb3B1cCgpO1xuICAgICAgICB0aGlzLnNob3dQcm9ncmVzc0JhcigpO1xuXG4gICAgICAgIHByb21pc2VTZXJpYWwocHJvbWlzZXMpLnRoZW4oKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5zaG93UHJvZ3Jlc3NQb3B1cEFjdGlvbnMoKTtcbiAgICAgICAgICAgIHRoaXMuaGlkZVByb2dyZXNzQmFyKCk7XG4gICAgICAgICAgICAvLyB0aGlzLnVwZGF0ZVF0eUluQ2FydCgpO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVDYXJ0Q291bnRlcigpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBhc3luYyBhZGRQcm9kdWN0KHByb2R1Y3RJZCwgcXR5LCBmb3JtID0gdW5kZWZpbmVkKSB7XG4gICAgICAgIC8vIERvIG5vdCBkbyBBSkFYIGlmIGJyb3dzZXIgZG9lc24ndCBzdXBwb3J0IEZvcm1EYXRhXG4gICAgICAgIGlmICh3aW5kb3cuRm9ybURhdGEgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZm9ybURhdGEgPSBuZXcgRm9ybURhdGEoZm9ybSB8fCB1bmRlZmluZWQpO1xuICAgICAgICBmb3JtRGF0YS5zZXQoJ3Byb2R1Y3RfaWQnLCBwcm9kdWN0SWQpO1xuICAgICAgICBmb3JtRGF0YS5zZXQoJ3F0eVtdJywgcXR5KTtcblxuICAgICAgICBjb25zdCBwcm9taXNlID0gbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHtcbiAgICAgICAgICAgIHV0aWxzLmFwaS5jYXJ0Lml0ZW1BZGQoZm9ybURhdGEsIChlcnIsIHJlc3BvbnNlKSA9PiB7XG4gICAgICAgICAgICAgICAgbGV0IGVycm9yTWVzc2FnZSA9IGVyciB8fCByZXNwb25zZS5kYXRhLmVycm9yO1xuXG4gICAgICAgICAgICAgICAgaWYgKHJlc3BvbnNlPy5kYXRhPy5lcnJvcj8ubWlucXR5KSB7XG4gICAgICAgICAgICAgICAgICAgIGVycm9yTWVzc2FnZSA9IHRoaXMuY29udGV4dC50eHRNaW5RdHkucmVwbGFjZSgnJXF0eSUnLCByZXNwb25zZS5kYXRhLmVycm9yLm1pbnF0eSk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKHJlc3BvbnNlPy5kYXRhPy5lcnJvcj8ubWF4cXR5KSB7XG4gICAgICAgICAgICAgICAgICAgIGVycm9yTWVzc2FnZSA9IHRoaXMuY29udGV4dC50eHRNYXhRdHkucmVwbGFjZSgnJXF0eSUnLCByZXNwb25zZS5kYXRhLmVycm9yLm1heHF0eSk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgLy8gR3VhcmQgc3RhdGVtZW50XG4gICAgICAgICAgICAgICAgaWYgKGVycm9yTWVzc2FnZSkge1xuICAgICAgICAgICAgICAgICAgICAvLyBTdHJpcCB0aGUgSFRNTCBmcm9tIHRoZSBlcnJvciBtZXNzYWdlXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHRtcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ0RJVicpO1xuICAgICAgICAgICAgICAgICAgICB0bXAuaW5uZXJIVE1MID0gZXJyb3JNZXNzYWdlO1xuXG4gICAgICAgICAgICAgICAgICAgIGFsZXJ0KHRtcC50ZXh0Q29udGVudCB8fCB0bXAuaW5uZXJUZXh0KTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgYXdhaXQgcHJvbWlzZTsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby11bnVzZWQtZXhwcmVzc2lvbnNcbiAgICB9XG5cbiAgICB1cGRhdGVRdHlJbkNhcnQoKSB7XG4gICAgICAgICQuZ2V0KCcvYXBpL3N0b3JlZnJvbnQvY2FydCcsIGRhdGEgPT4ge1xuICAgICAgICAgICAgaWYgKCFkYXRhLmxlbmd0aCkge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3QgcXR5cyA9IHt9O1xuXG4gICAgICAgICAgICBkYXRhWzBdLmxpbmVJdGVtcy5waHlzaWNhbEl0ZW1zLmZvckVhY2goaXRlbSA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKHR5cGVvZiBxdHlzW2l0ZW0ucHJvZHVjdElkXSAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgICAgICAgcXR5c1tpdGVtLnByb2R1Y3RJZF0gKz0gaXRlbS5xdWFudGl0eTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBxdHlzW2l0ZW0ucHJvZHVjdElkXSA9IGl0ZW0ucXVhbnRpdHk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgICQoJ1tkYXRhLWJ1bGtvcmRlci1jYXJ0LXF0eS1pZF0nLCB0aGlzLiRzY29wZSkuZWFjaCgoaSwgZWwpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCAkZWwgPSAkKGVsKTtcbiAgICAgICAgICAgICAgICBjb25zdCBwcm9kdWN0SWQgPSBwYXJzZUludCgkZWwuZGF0YSgnYnVsa29yZGVyQ2FydFF0eUlkJyksIDEwKTtcbiAgICAgICAgICAgICAgICBpZiAocXR5c1twcm9kdWN0SWRdKSB7XG4gICAgICAgICAgICAgICAgICAgICRlbC5odG1sKHF0eXNbcHJvZHVjdElkXSk7XG4gICAgICAgICAgICAgICAgICAgICRlbC5jbG9zZXN0KCcuX3F0eUluQ2FydFdyYXBwZXInKS5zaG93KCk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgJGVsLmh0bWwoJzAnKTtcbiAgICAgICAgICAgICAgICAgICAgJGVsLmNsb3Nlc3QoJy5fcXR5SW5DYXJ0V3JhcHBlcicpLmhpZGUoKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgdXBkYXRlQ2FydENvdW50ZXIoKSB7XG4gICAgICAgIHV0aWxzLmFwaS5jYXJ0LmdldENvbnRlbnQoeyB0ZW1wbGF0ZTogJ2NhcnQvcHJldmlldycgfSwgKGVyciwgcmVzcCkgPT4ge1xuICAgICAgICAgICAgaWYgKGVycikge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gVXBkYXRlIGNhcnQgY291bnRlclxuICAgICAgICAgICAgY29uc3QgJGJvZHkgPSAkKCdib2R5Jyk7XG4gICAgICAgICAgICBjb25zdCAkY2FydFF1YW50aXR5ID0gJCgnW2RhdGEtY2FydC1xdWFudGl0eV0nLCByZXNwKTtcbiAgICAgICAgICAgIGNvbnN0ICRjYXJ0Q291bnRlciA9ICQoJy5uYXZVc2VyLWFjdGlvbiAuY2FydC1jb3VudCcpO1xuICAgICAgICAgICAgY29uc3QgcXVhbnRpdHkgPSAkY2FydFF1YW50aXR5LmRhdGEoJ2NhcnQtcXVhbnRpdHknKSB8fCAwO1xuXG4gICAgICAgICAgICAkY2FydENvdW50ZXIuYWRkQ2xhc3MoJ2NhcnQtY291bnQtLXBvc2l0aXZlJyk7XG4gICAgICAgICAgICAkYm9keS50cmlnZ2VyKCdjYXJ0LXF1YW50aXR5LXVwZGF0ZScsIHF1YW50aXR5KTtcbiAgICAgICAgfSk7XG4gICAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBidWxrT3JkZXJGYWN0b3J5KGNvbnRleHQgPSBudWxsLCBzZWxlY3RvciA9ICcjcHJvZHVjdC1saXN0aW5nLWNvbnRhaW5lcicpIHtcbiAgICBjb25zdCAkc2VsZWN0b3IgPSAkKHNlbGVjdG9yKTtcbiAgICBsZXQgYnVsa09yZGVyID0gJHNlbGVjdG9yLmRhdGEoJ2J1bGtPcmRlckluc3RhbmNlJyk7XG5cbiAgICBpZiAoIShidWxrT3JkZXIgaW5zdGFuY2VvZiBCdWxrT3JkZXIpKSB7XG4gICAgICAgIGJ1bGtPcmRlciA9IG5ldyBCdWxrT3JkZXIoY29udGV4dCwgJHNlbGVjdG9yKTtcbiAgICAgICAgJHNlbGVjdG9yLmRhdGEoJ2J1bGtPcmRlckluc3RhbmNlJywgYnVsa09yZGVyKTtcbiAgICB9XG5cbiAgICByZXR1cm4gYnVsa09yZGVyO1xufVxuIiwiaW1wb3J0IE11c3RhY2hlIGZyb20gJ211c3RhY2hlJztcblxubGV0IHNpbmdsZXRvbjtcblxuY29uc3QgY29tcGFyZUxpc3RUbXBsID0gYFxuICAgIDxkaXYgY2xhc3M9XCJzdXBlcm1hcmtldC1jb21wYXJlTGlzdC1wYW5lbC13cmFwcGVyIGlzLWVtcHR5XCIgaWQ9XCJzdXBlcm1hcmtldENvbXBhcmVMaXN0XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdXBlcm1hcmtldC1jb21wYXJlTGlzdC1wYW5lbFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1cGVybWFya2V0LWNvbXBhcmVMaXN0LXBhbmVsLWJvZHlcIj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VwZXJtYXJrZXQtY29tcGFyZUxpc3RcIiBkYXRhLWNvbXBhcmUtcHJvZHVjdC1saXN0Pnt7e3JlbmRlckl0ZW1zfX19PC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1cGVybWFya2V0LWNvbXBhcmVMaXN0LWFjdGlvbnNcIj5cbiAgICAgICAgICAgICAgICAgICAgPGEgaHJlZj1cInt7Y29tcGFyZV91cmx9fVwiIGNsYXNzPVwiYnV0dG9uIGJ1dHRvbi0tcHJpbWFyeSBidXR0b24tLXNtYWxsIGJ1dHRvbi0tY29tcGFyZVwiIGRhdGEtY29tcGFyZS1wcm9kdWN0LWJ1dHRvbj57e2NvbXBhcmV9fTwvYT5cbiAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidXR0b24gYnV0dG9uLS1wbGFpbiBidXR0b24tLXNtYWxsIGJ1dHRvbi0tY2xlYXJBbGxcIiBkYXRhLWNvbXBhcmUtcHJvZHVjdC1jbGVhcmFsbD57e2NsZWFyX2FsbH19PC9idXR0b24+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnV0dG9uIGJ1dHRvbi0tY2xvc2VcIiBkYXRhLWNvbXBhcmUtcHJvZHVjdC10b2dnbGU+PGkgY2xhc3M9XCJmYSBmYS1jaGV2cm9uLWRvd25cIj48L2k+PHNwYW4gY2xhc3M9XCJpcy1zck9ubHlcIj5DbG9zZTwvc3Bhbj48L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnV0dG9uIGJ1dHRvbi0tb3BlblwiIGRhdGEtY29tcGFyZS1wcm9kdWN0LXRvZ2dsZT48aSBjbGFzcz1cImZhIGZhLWNoZXZyb24tdXBcIj48L2k+PHNwYW4gY2xhc3M9XCJpcy1zck9ubHlcIj5PcGVuPC9zcGFuPjwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbmA7XG5cbmNvbnN0IGNvbXBhcmVMaXN0SXRlbVRtcGwgPSBgXG4gICAgPGRpdiBjbGFzcz1cInN1cGVybWFya2V0LWNvbXBhcmVMaXN0LWl0ZW1cIiBkYXRhLWNvbXBhcmUtcHJvZHVjdC1pdGVtPVwie3tpZH19XCI+XG4gICAgICAgIDxpbWcgY2xhc3M9XCJzdXBlcm1hcmtldC1jb21wYXJlTGlzdC1pbWdcIiBzcmM9XCJ7e2ltYWdlfX1cIiBhbHQ9XCJ7e2FsdH19XCIgdGl0bGU9XCJ7e2FsdH19XCI+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwic3VwZXJtYXJrZXQtY29tcGFyZUxpc3QtcXVpY2t2aWV3IHF1aWNrdmlld1wiIGRhdGEtcHJvZHVjdC1pZD1cInt7aWR9fVwiPjxpIGNsYXNzPVwiZmEgZmEtc2VhcmNoLXBsdXNcIj48L2k+PHNwYW4gY2xhc3M9XCJpcy1zck9ubHlcIj57e3F1aWNrX3ZpZXd9fTwvc3Bhbj48L2J1dHRvbj5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJzdXBlcm1hcmtldC1jb21wYXJlTGlzdC1yZW1vdmVcIiBkYXRhLWNvbXBhcmUtcHJvZHVjdC1yZW1vdmU9XCJ7e2lkfX1cIj48aSBjbGFzcz1cImZhIGZhLXRyYXNoXCI+PC9pPjxzcGFuIGNsYXNzPVwiaXMtc3JPbmx5XCI+e3tyZW1vdmV9fTwvc3Bhbj48L2J1dHRvbj5cbiAgICA8L2Rpdj5cbmA7XG5cbmNsYXNzIENvbXBhcmVQcm9kdWN0cyB7XG4gICAgY29uc3RydWN0b3IoY29udGV4dCkge1xuICAgICAgICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICAgICAgICB0aGlzLmFuaW1hdGlvblRpbWUgPSAzMDA7XG4gICAgICAgIHRoaXMuJGJvZHkgPSAkKCdib2R5Jyk7XG5cbiAgICAgICAgdGhpcy5wcm9kdWN0cyA9IHRoaXMubG9hZFByb2R1Y3RzRnJvbUxvY2FsU3RvcmFnZSgpIHx8IFtdO1xuXG4gICAgICAgIHRoaXMuJHNjb3BlID0gJChNdXN0YWNoZS5yZW5kZXIoY29tcGFyZUxpc3RUbXBsLCB7XG4gICAgICAgICAgICBjb21wYXJlOiBjb250ZXh0LmNvbXBhcmVBZGRvbkxhbmdfY29tcGFyZSxcbiAgICAgICAgICAgIGNsZWFyX2FsbDogY29udGV4dC5jb21wYXJlQWRkb25MYW5nX2NsZWFyX2FsbCxcbiAgICAgICAgICAgIHJlbmRlckl0ZW1zOiAoKSA9PiB0aGlzLnByb2R1Y3RzLm1hcChwcm9kdWN0ID0+IHRoaXMucmVuZGVySXRlbShwcm9kdWN0KSkuam9pbignJyksXG4gICAgICAgIH0pKTtcblxuICAgICAgICBpZiAodGhpcy5wcm9kdWN0cy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgIHRoaXMuJHNjb3BlLmFkZENsYXNzKCdpcy1lbXB0eScpLmhpZGUoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuJHNjb3BlLnJlbW92ZUNsYXNzKCdpcy1lbXB0eScpLnNob3coKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuJGJvZHkuYXBwZW5kKHRoaXMuJHNjb3BlKTtcblxuICAgICAgICB0aGlzLiRwcm9kdWN0TGlzdCA9IHRoaXMuJHNjb3BlLmZpbmQoJ1tkYXRhLWNvbXBhcmUtcHJvZHVjdC1saXN0XScpO1xuICAgICAgICB0aGlzLiRjb21wYXJlQnV0dG9uID0gdGhpcy4kc2NvcGUuZmluZCgnW2RhdGEtY29tcGFyZS1wcm9kdWN0LWJ1dHRvbl0nKTtcblxuICAgICAgICB0aGlzLnVwZGF0ZUNvbXBhcmVVcmwoKTtcblxuICAgICAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB9XG5cbiAgICBsb2FkUHJvZHVjdHNGcm9tTG9jYWxTdG9yYWdlKCkge1xuICAgICAgICBpZiAoIXdpbmRvdy5sb2NhbFN0b3JhZ2UpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBzID0gd2luZG93LmxvY2FsU3RvcmFnZS5nZXRJdGVtKCdjb21wYXJlUHJvZHVjdHMnKTtcbiAgICAgICAgaWYgKHMpIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIEpTT04ucGFyc2Uocyk7XG4gICAgICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHNhdmVQcm9kdWN0c1RvTG9jYWxTdG9yYWdlKCkge1xuICAgICAgICBpZiAoIXdpbmRvdy5sb2NhbFN0b3JhZ2UpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnNldEl0ZW0oJ2NvbXBhcmVQcm9kdWN0cycsIEpTT04uc3RyaW5naWZ5KHRoaXMucHJvZHVjdHMpKTtcbiAgICB9XG5cbiAgICBiaW5kRXZlbnRzKCkge1xuICAgICAgICB0aGlzLiRib2R5Lm9uKCdjbGljaycsICdbZGF0YS1jb21wYXJlLWlkXScsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICBjb25zdCAkZWwgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpO1xuICAgICAgICAgICAgY29uc3QgaWQgPSBOdW1iZXIoJGVsLmRhdGEoJ2NvbXBhcmVJZCcpKTtcblxuICAgICAgICAgICAgaWYgKHRoaXMucHJvZHVjdHMuZmlsdGVyKGl0ZW0gPT4gaXRlbS5pZCA9PT0gaWQpLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgICAgIHRoaXMuYWRkUHJvZHVjdCh7XG4gICAgICAgICAgICAgICAgICAgIGltYWdlOiAkZWwuZGF0YSgnY29tcGFyZUltYWdlJyksXG4gICAgICAgICAgICAgICAgICAgIGFsdDogJGVsLmRhdGEoJ2NvbXBhcmVUaXRsZScpLFxuICAgICAgICAgICAgICAgICAgICBpZCxcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgdGhpcy4kc2NvcGUucmVtb3ZlQ2xhc3MoJ2lzLWNsb3NlZCcpO1xuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLiRzY29wZS5vbignY2xpY2snLCAnW2RhdGEtY29tcGFyZS1wcm9kdWN0LXJlbW92ZV0nLCBldmVudCA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgY29uc3QgJGVsID0gJChldmVudC5jdXJyZW50VGFyZ2V0KTtcbiAgICAgICAgICAgIGNvbnN0IGlkID0gTnVtYmVyKCRlbC5kYXRhKCdjb21wYXJlUHJvZHVjdFJlbW92ZScpKTtcbiAgICAgICAgICAgIHRoaXMucmVtb3ZlUHJvZHVjdChpZCk7XG5cbiAgICAgICAgICAgIHRoaXMuJHNjb3BlLnJlbW92ZUNsYXNzKCdpcy1jbG9zZWQnKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgdGhpcy4kc2NvcGUuZmluZCgnW2RhdGEtY29tcGFyZS1wcm9kdWN0LXRvZ2dsZV0nKS5vbignY2xpY2snLCBldmVudCA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgdGhpcy4kc2NvcGUudG9nZ2xlQ2xhc3MoJ2lzLWNsb3NlZCcpO1xuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLiRzY29wZS5maW5kKCdbZGF0YS1jb21wYXJlLXByb2R1Y3QtY2xlYXJhbGxdJykub24oJ2NsaWNrJywgZXZlbnQgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIHRoaXMuY2xlYXJBbGxQcm9kdWN0cygpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBhZGRQcm9kdWN0KHByb2R1Y3QpIHtcbiAgICAgICAgdGhpcy5wcm9kdWN0cy5wdXNoKHByb2R1Y3QpO1xuICAgICAgICB0aGlzLnNhdmVQcm9kdWN0c1RvTG9jYWxTdG9yYWdlKCk7XG4gICAgICAgIHRoaXMudXBkYXRlQ29tcGFyZVVybCgpO1xuXG4gICAgICAgIGNvbnN0ICRlbCA9ICQodGhpcy5yZW5kZXJJdGVtKHByb2R1Y3QpKS5oaWRlKCk7XG5cbiAgICAgICAgdGhpcy4kcHJvZHVjdExpc3QuYXBwZW5kKCRlbCk7XG5cbiAgICAgICAgJGVsLnNob3codGhpcy5hbmltYXRpb25UaW1lLCAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLiRzY29wZS5yZW1vdmVDbGFzcygnaXMtZW1wdHknKS5mYWRlSW4odGhpcy5hbmltYXRpb25UaW1lKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgcmVtb3ZlUHJvZHVjdChpZCkge1xuICAgICAgICB0aGlzLnByb2R1Y3RzID0gdGhpcy5wcm9kdWN0cy5maWx0ZXIoaXRlbSA9PiBpdGVtLmlkICE9PSBpZCk7XG4gICAgICAgIHRoaXMuc2F2ZVByb2R1Y3RzVG9Mb2NhbFN0b3JhZ2UoKTtcbiAgICAgICAgdGhpcy51cGRhdGVDb21wYXJlVXJsKCk7XG5cbiAgICAgICAgY29uc3QgJGVsID0gdGhpcy4kc2NvcGUuZmluZChgW2RhdGEtY29tcGFyZS1wcm9kdWN0LWl0ZW09JHtpZH1dYCk7XG4gICAgICAgICRlbC5mYWRlT3V0KHRoaXMuYW5pbWF0aW9uVGltZSwgKCkgPT4ge1xuICAgICAgICAgICAgJGVsLnJlbW92ZSgpO1xuXG4gICAgICAgICAgICBpZiAodGhpcy5wcm9kdWN0cy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgICAgICB0aGlzLiRzY29wZS5hZGRDbGFzcygnaXMtZW1wdHknKS5mYWRlT3V0KHRoaXMuYW5pbWF0aW9uVGltZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGNsZWFyQWxsUHJvZHVjdHMoKSB7XG4gICAgICAgIHRoaXMucHJvZHVjdHMgPSBbXTtcbiAgICAgICAgdGhpcy5zYXZlUHJvZHVjdHNUb0xvY2FsU3RvcmFnZSgpO1xuICAgICAgICB0aGlzLnVwZGF0ZUNvbXBhcmVVcmwoKTtcblxuICAgICAgICBjb25zdCAkZWwgPSB0aGlzLiRzY29wZS5maW5kKCdbZGF0YS1jb21wYXJlLXByb2R1Y3QtaXRlbV0nKTtcbiAgICAgICAgJGVsLmZhZGVPdXQodGhpcy5hbmltYXRpb25UaW1lLCAoKSA9PiB7XG4gICAgICAgICAgICAkZWwucmVtb3ZlKCk7XG4gICAgICAgICAgICB0aGlzLiRzY29wZS5hZGRDbGFzcygnaXMtZW1wdHknKS5mYWRlT3V0KHRoaXMuYW5pbWF0aW9uVGltZSk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHVwZGF0ZUNvbXBhcmVVcmwoKSB7XG4gICAgICAgIGNvbnN0IHBhdGggPSB0aGlzLnByb2R1Y3RzLm1hcChwcm9kdWN0ID0+IHByb2R1Y3QuaWQpLmpvaW4oJy8nKTtcbiAgICAgICAgdGhpcy4kY29tcGFyZUJ1dHRvbi5hdHRyKCdocmVmJywgYCR7dGhpcy5jb250ZXh0LnVybHMuY29tcGFyZX0vJHtwYXRofWApO1xuICAgIH1cblxuICAgIHJlbmRlckl0ZW0oaXRlbSkge1xuICAgICAgICByZXR1cm4gTXVzdGFjaGUucmVuZGVyKGNvbXBhcmVMaXN0SXRlbVRtcGwsIHtcbiAgICAgICAgICAgIC4uLml0ZW0sXG4gICAgICAgICAgICBxdWlja192aWV3OiB0aGlzLmNvbnRleHQuY29tcGFyZUFkZG9uTGFuZ19xdWlja192aWV3LFxuICAgICAgICAgICAgcmVtb3ZlOiB0aGlzLmNvbnRleHQuY29tcGFyZUFkZG9uTGFuZ19yZW1vdmUsXG4gICAgICAgIH0pO1xuICAgIH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gY29tcGFyZVByb2R1Y3RzKGNvbnRleHQpIHtcbiAgICBpZiAoIXNpbmdsZXRvbikge1xuICAgICAgICBzaW5nbGV0b24gPSBuZXcgQ29tcGFyZVByb2R1Y3RzKGNvbnRleHQpO1xuICAgIH1cbiAgICByZXR1cm4gc2luZ2xldG9uO1xufVxuIiwiaW1wb3J0IFBhZ2VNYW5hZ2VyIGZyb20gJy4uL3BhZ2UtbWFuYWdlcic7XG5pbXBvcnQgdXJsVXRpbHMgZnJvbSAnLi9jb21tb24vdXRpbHMvdXJsLXV0aWxzJztcbmltcG9ydCBVcmwgZnJvbSAndXJsJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ2F0YWxvZ1BhZ2UgZXh0ZW5kcyBQYWdlTWFuYWdlciB7XG4gICAgb25Tb3J0QnlTdWJtaXQoZXZlbnQsIGN1cnJlbnRUYXJnZXQpIHtcbiAgICAgICAgY29uc3QgdXJsID0gVXJsLnBhcnNlKHdpbmRvdy5sb2NhdGlvbi5ocmVmLCB0cnVlKTtcbiAgICAgICAgLyogTU9EIGJ5IHBhcGF0aGVtZXMgLSBzdXBlcm1hcmtldFxuICAgICAgICAtLS1cbiAgICAgICAgY29uc3QgcXVlcnlQYXJhbXMgPSAkKGN1cnJlbnRUYXJnZXQpLnNlcmlhbGl6ZSgpLnNwbGl0KCc9Jyk7XG5cbiAgICAgICAgdXJsLnF1ZXJ5W3F1ZXJ5UGFyYW1zWzBdXSA9IHF1ZXJ5UGFyYW1zWzFdO1xuICAgICAgICAtLS1cbiAgICAgICAgKi9cbiAgICAgICAgY29uc3QgcXVlcnlQYXJhbXMgPSAkKGN1cnJlbnRUYXJnZXQpLnNlcmlhbGl6ZUFycmF5KCk7XG4gICAgICAgIHF1ZXJ5UGFyYW1zLmZvckVhY2gocGFyYW0gPT4ge1xuICAgICAgICAgICAgdXJsLnF1ZXJ5W3BhcmFtLm5hbWVdID0gcGFyYW0udmFsdWU7XG4gICAgICAgIH0pO1xuICAgICAgICAvKiBFTkQgTU9EICovXG4gICAgICAgIGRlbGV0ZSB1cmwucXVlcnkucGFnZTtcblxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBldmVudC5pc0RlZmF1bHRQcmV2ZW50ZWQgPSB0cnVlOyAvKiBlc2xpbnQtZGlzYWJsZS1saW5lICovIC8vIHBhcGF0aGVtZXMtc3VwZXJtYXJrZXQ6IHF1aWNrZml4IHN0b3Agc3RlbmNpbC11dGlscyBTb3J0QnlIb29rIHN1Ym1pdHRpbmcgdGhlIGZvcm0gd2hlbiBzZWxlY3QgY2hhbmdlZFxuICAgICAgICB3aW5kb3cubG9jYXRpb24gPSBVcmwuZm9ybWF0KHsgcGF0aG5hbWU6IHVybC5wYXRobmFtZSwgc2VhcmNoOiB1cmxVdGlscy5idWlsZFF1ZXJ5U3RyaW5nKHVybC5xdWVyeSkgfSk7XG4gICAgfVxufVxuIiwiaW1wb3J0IHsgaG9va3MsIGFwaSB9IGZyb20gJ0BiaWdjb21tZXJjZS9zdGVuY2lsLXV0aWxzJztcbmltcG9ydCBfIGZyb20gJ2xvZGFzaCc7XG5pbXBvcnQgVXJsIGZyb20gJ3VybCc7XG5pbXBvcnQgdXJsVXRpbHMgZnJvbSAnLi91dGlscy91cmwtdXRpbHMnO1xuaW1wb3J0IG1vZGFsRmFjdG9yeSBmcm9tICcuLi9nbG9iYWwvbW9kYWwnO1xuaW1wb3J0IGNvbGxhcHNpYmxlRmFjdG9yeSBmcm9tICcuL2NvbGxhcHNpYmxlJztcbmltcG9ydCB7IFZhbGlkYXRvcnMgfSBmcm9tICcuL3V0aWxzL2Zvcm0tdXRpbHMnO1xuaW1wb3J0IG5vZCBmcm9tICcuL25vZCc7XG5pbXBvcnQgYWN0aW9uQmFyRmFjdG9yeSBmcm9tICcuLi8uLi9wYXBhdGhlbWVzL2FjdGlvbi1iYXInOyAvLyBQYXBhdGhlbWVzIC0gU3VwZXJtYXJrZXRcbmltcG9ydCBpbml0U2hvcEJ5UHJpY2VTbGlkZXIgZnJvbSAnLi4vLi4vYmVhdXRpZnkvc2hvcC1ieS1wcmljZS1zbGlkZXInO1xuXG4vKipcbiAqIEZhY2V0ZWQgc2VhcmNoIHZpZXcgY29tcG9uZW50XG4gKi9cbmNsYXNzIEZhY2V0ZWRTZWFyY2gge1xuICAgIC8qKlxuICAgICAqIEBwYXJhbSB7b2JqZWN0fSByZXF1ZXN0T3B0aW9ucyAtIE9iamVjdCB3aXRoIG9wdGlvbnMgZm9yIHRoZSBhamF4IHJlcXVlc3RzXG4gICAgICogQHBhcmFtIHtmdW5jdGlvbn0gY2FsbGJhY2sgLSBGdW5jdGlvbiB0byBleGVjdXRlIGFmdGVyIGZldGNoaW5nIHRlbXBsYXRlc1xuICAgICAqIEBwYXJhbSB7b2JqZWN0fSBvcHRpb25zIC0gQ29uZmlndXJhYmxlIG9wdGlvbnNcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqXG4gICAgICogbGV0IHJlcXVlc3RPcHRpb25zID0ge1xuICAgICAqICAgICAgdGVtcGxhdGVzOiB7XG4gICAgICogICAgICAgICAgcHJvZHVjdExpc3Rpbmc6ICdjYXRlZ29yeS9wcm9kdWN0LWxpc3RpbmcnLFxuICAgICAqICAgICAgICAgIHNpZGViYXI6ICdjYXRlZ29yeS9zaWRlYmFyJ1xuICAgICAqICAgICB9XG4gICAgICogfTtcbiAgICAgKlxuICAgICAqIGxldCB0ZW1wbGF0ZXNEaWRMb2FkID0gZnVuY3Rpb24oY29udGVudCkge1xuICAgICAqICAgICAkcHJvZHVjdExpc3RpbmdDb250YWluZXIuaHRtbChjb250ZW50LnByb2R1Y3RMaXN0aW5nKTtcbiAgICAgKiAgICAgJGZhY2V0ZWRTZWFyY2hDb250YWluZXIuaHRtbChjb250ZW50LnNpZGViYXIpO1xuICAgICAqIH07XG4gICAgICpcbiAgICAgKiBsZXQgZmFjZXRlZFNlYXJjaCA9IG5ldyBGYWNldGVkU2VhcmNoKHJlcXVlc3RPcHRpb25zLCB0ZW1wbGF0ZXNEaWRMb2FkKTtcbiAgICAgKi9cbiAgICBjb25zdHJ1Y3RvcihyZXF1ZXN0T3B0aW9ucywgY2FsbGJhY2ssIG9wdGlvbnMpIHtcbiAgICAgICAgY29uc3QgZGVmYXVsdE9wdGlvbnMgPSB7XG4gICAgICAgICAgICBhY2NvcmRpb25Ub2dnbGVTZWxlY3RvcjogJyNmYWNldGVkU2VhcmNoIC5hY2NvcmRpb24tbmF2aWdhdGlvbiwgI2ZhY2V0ZWRTZWFyY2ggLmZhY2V0ZWRTZWFyY2gtdG9nZ2xlJyxcbiAgICAgICAgICAgIGJsb2NrZXJTZWxlY3RvcjogJyNmYWNldGVkU2VhcmNoIC5ibG9ja2VyLCAjYmVhdXRpZnlfX2ZpbmRHYXRlLXNpZGViYXIgLmJsb2NrZXInLCAvLyBwYXBhdGhlbWVzLWJlYXV0aWZ5IGVkaXRlZFxuICAgICAgICAgICAgY2xlYXJGYWNldFNlbGVjdG9yOiAnI2ZhY2V0ZWRTZWFyY2ggLmZhY2V0ZWRTZWFyY2gtY2xlYXJMaW5rJyxcbiAgICAgICAgICAgIGNvbXBvbmVudFNlbGVjdG9yOiAnI2ZhY2V0ZWRTZWFyY2gtbmF2TGlzdCcsXG4gICAgICAgICAgICBmYWNldE5hdkxpc3RTZWxlY3RvcjogJyNmYWNldGVkU2VhcmNoIC5uYXZMaXN0JyxcbiAgICAgICAgICAgIHByaWNlUmFuZ2VFcnJvclNlbGVjdG9yOiAnI2ZhY2V0LXJhbmdlLWZvcm0gLmZvcm0taW5saW5lTWVzc2FnZScsXG4gICAgICAgICAgICBwcmljZVJhbmdlRmllbGRzZXRTZWxlY3RvcjogJyNmYWNldC1yYW5nZS1mb3JtIC5mb3JtLWZpZWxkc2V0JyxcbiAgICAgICAgICAgIHByaWNlUmFuZ2VGb3JtU2VsZWN0b3I6ICcjZmFjZXQtcmFuZ2UtZm9ybScsXG4gICAgICAgICAgICBwcmljZVJhbmdlTWF4UHJpY2VTZWxlY3RvcjogJyNmYWNldC1yYW5nZS1mb3JtIFtuYW1lPW1heF9wcmljZV0nLFxuICAgICAgICAgICAgcHJpY2VSYW5nZU1pblByaWNlU2VsZWN0b3I6ICcjZmFjZXQtcmFuZ2UtZm9ybSBbbmFtZT1taW5fcHJpY2VdJyxcbiAgICAgICAgICAgIHNob3dNb3JlVG9nZ2xlU2VsZWN0b3I6ICcjZmFjZXRlZFNlYXJjaCAuX2FjY29yZGlvbi1jb250ZW50IC50b2dnbGVMaW5rJywgLy8gcGFwYXRoZW1lcy1iZWF1dGlmeSBlZGl0ZWRcbiAgICAgICAgICAgIGZhY2V0ZWRTZWFyY2hGaWx0ZXJJdGVtczogJyNmYWNldGVkU2VhcmNoLWZpbHRlckl0ZW1zIC5mb3JtLWlucHV0JyxcbiAgICAgICAgICAgIG1vZGFsOiBtb2RhbEZhY3RvcnkoJyNtb2RhbCcpWzBdLFxuICAgICAgICAgICAgbW9kYWxPcGVuOiBmYWxzZSxcbiAgICAgICAgfTtcblxuICAgICAgICAvLyBQcml2YXRlIHByb3BlcnRpZXNcbiAgICAgICAgdGhpcy5yZXF1ZXN0T3B0aW9ucyA9IHJlcXVlc3RPcHRpb25zO1xuICAgICAgICB0aGlzLmNhbGxiYWNrID0gY2FsbGJhY2s7XG4gICAgICAgIHRoaXMub3B0aW9ucyA9IF8uZXh0ZW5kKHt9LCBkZWZhdWx0T3B0aW9ucywgb3B0aW9ucyk7XG4gICAgICAgIHRoaXMuY29sbGFwc2VkRmFjZXRzID0gW107XG4gICAgICAgIHRoaXMuY29sbGFwc2VkRmFjZXRJdGVtcyA9IFtdO1xuXG4gICAgICAgIC8vIEluaXQgY29sbGFwc2libGVzXG4gICAgICAgIGNvbGxhcHNpYmxlRmFjdG9yeSgpO1xuXG4gICAgICAgIC8vIEluaXQgcHJpY2UgdmFsaWRhdG9yXG4gICAgICAgIHRoaXMuaW5pdFByaWNlVmFsaWRhdG9yKCk7XG5cbiAgICAgICAgLy8gcGFwYXRoZW1lcy1iZWF1dGlmeVxuICAgICAgICB0aGlzLmluaXRQcmljZVNsaWRlcigpO1xuXG4gICAgICAgIC8vIFNob3cgbGltaXRlZCBpdGVtcyBieSBkZWZhdWx0XG4gICAgICAgICQodGhpcy5vcHRpb25zLmZhY2V0TmF2TGlzdFNlbGVjdG9yKS5lYWNoKChpbmRleCwgbmF2TGlzdCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5jb2xsYXBzZUZhY2V0SXRlbXMoJChuYXZMaXN0KSk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIE1hcmsgaW5pdGlhbGx5IGNvbGxhcHNlZCBhY2NvcmRpb25zXG4gICAgICAgICQodGhpcy5vcHRpb25zLmFjY29yZGlvblRvZ2dsZVNlbGVjdG9yKS5lYWNoKChpbmRleCwgYWNjb3JkaW9uVG9nZ2xlKSA9PiB7XG4gICAgICAgICAgICBjb25zdCAkYWNjb3JkaW9uVG9nZ2xlID0gJChhY2NvcmRpb25Ub2dnbGUpO1xuICAgICAgICAgICAgY29uc3QgY29sbGFwc2libGUgPSAkYWNjb3JkaW9uVG9nZ2xlLmRhdGEoJ2NvbGxhcHNpYmxlSW5zdGFuY2UnKTtcblxuICAgICAgICAgICAgaWYgKGNvbGxhcHNpYmxlLmlzQ29sbGFwc2VkKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5jb2xsYXBzZWRGYWNldHMucHVzaChjb2xsYXBzaWJsZS50YXJnZXRJZCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIENvbGxhcHNlIGFsbCBmYWNldHMgaWYgaW5pdGlhbGx5IGhpZGRlblxuICAgICAgICAvLyBOT1RFOiBOZWVkIHRvIGV4ZWN1dGUgYWZ0ZXIgQ29sbGFwc2libGUgZ2V0cyBib290c3RyYXBwZWRcbiAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgICBpZiAoJCh0aGlzLm9wdGlvbnMuY29tcG9uZW50U2VsZWN0b3IpLmlzKCc6aGlkZGVuJykpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmNvbGxhcHNlQWxsRmFjZXRzKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIE9ic2VydmUgdXNlciBldmVudHNcbiAgICAgICAgdGhpcy5vblN0YXRlQ2hhbmdlID0gdGhpcy5vblN0YXRlQ2hhbmdlLmJpbmQodGhpcyk7XG4gICAgICAgIHRoaXMub25Qb3BTdGF0ZSA9IHRoaXMub25Qb3BTdGF0ZS5iaW5kKHRoaXMpO1xuICAgICAgICB0aGlzLm9uVG9nZ2xlQ2xpY2sgPSB0aGlzLm9uVG9nZ2xlQ2xpY2suYmluZCh0aGlzKTtcbiAgICAgICAgdGhpcy5vbkFjY29yZGlvblRvZ2dsZSA9IHRoaXMub25BY2NvcmRpb25Ub2dnbGUuYmluZCh0aGlzKTtcbiAgICAgICAgdGhpcy5vbkNsZWFyRmFjZXQgPSB0aGlzLm9uQ2xlYXJGYWNldC5iaW5kKHRoaXMpO1xuICAgICAgICB0aGlzLm9uRmFjZXRDbGljayA9IHRoaXMub25GYWNldENsaWNrLmJpbmQodGhpcyk7XG4gICAgICAgIHRoaXMub25SYW5nZVN1Ym1pdCA9IHRoaXMub25SYW5nZVN1Ym1pdC5iaW5kKHRoaXMpO1xuICAgICAgICB0aGlzLm9uU29ydEJ5U3VibWl0ID0gdGhpcy5vblNvcnRCeVN1Ym1pdC5iaW5kKHRoaXMpO1xuICAgICAgICB0aGlzLmZpbHRlckZhY2V0SXRlbXMgPSB0aGlzLmZpbHRlckZhY2V0SXRlbXMuYmluZCh0aGlzKTtcblxuICAgICAgICB0aGlzLmJpbmRFdmVudHMoKTtcblxuICAgICAgICAvLyBTdXBlcm1hcmtldFxuICAgICAgICAkKCdib2R5Jykub25lKCdiZWZvcmVsb2FkLmluc3RhbnRsb2FkJywgKCkgPT4gdGhpcy51bmJpbmRFdmVudHMoKSk7XG5cbiAgICAgICAgLy8gcGFwYXRoZW1lcy1iZWF1dGlmeVxuICAgICAgICB0aGlzLmluaXRGaW5kR2F0ZSgpO1xuICAgIH1cblxuICAgIC8vIHBhcGF0aGVtZXMtYmVhdXRpZnlcbiAgICBpbml0RmluZEdhdGUoKSB7XG4gICAgICAgIGNvbnN0IHVybCA9IFVybC5wYXJzZSh1cmxVdGlscy5nZXRVcmwoKSwgdHJ1ZSk7XG5cbiAgICAgICAgaWYgKHVybC5xdWVyeS5fYnNfd2lkdGgpIHtcbiAgICAgICAgICAgIGNvbnN0IHdpZHRoID0gTnVtYmVyKHVybC5xdWVyeS5fYnNfd2lkdGgpO1xuICAgICAgICAgICAgdGhpcy5maW5kR2F0ZSh3aWR0aCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBmaW5kR2F0ZSh3aWR0aCkge1xuICAgICAgICBjb25zdCB1cmwgPSBVcmwucGFyc2UodXJsVXRpbHMuZ2V0VXJsKCksIHRydWUpO1xuXG4gICAgICAgIGRlbGV0ZSB1cmwucXVlcnkuX2JzX3dpZHRoO1xuICAgICAgICBkZWxldGUgdXJsLnF1ZXJ5WydNaW5pbXVtIEdhdGUgV2lkdGgnXTtcbiAgICAgICAgZGVsZXRlIHVybC5xdWVyeVsnTWluaW11bSBHYXRlIFdpZHRoW10nXTtcbiAgICAgICAgZGVsZXRlIHVybC5xdWVyeVsnTWF4aW11bSBHYXRlIFdpZHRoJ107XG4gICAgICAgIGRlbGV0ZSB1cmwucXVlcnlbJ01heGltdW0gR2F0ZSBXaWR0aFtdJ107XG5cbiAgICAgICAgaWYgKHdpZHRoKSB7XG4gICAgICAgICAgICBjb25zdCBzaG93TW9yZVVybCA9IFVybC5mb3JtYXQoeyBwYXRobmFtZTogdXJsLnBhdGhuYW1lLCBzZWFyY2g6IHVybFV0aWxzLmJ1aWxkUXVlcnlTdHJpbmcodXJsLnF1ZXJ5KSB9KVxuICAgIFxuICAgICAgICAgICAgY29uc3QgbWluV2lkdGhQcm9taXNlID0gbmV3IFByb21pc2UocmVzb2x2ZSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgZmluZE1pbldpZHRoVmFsdWVzID0gJHNjb3BlID0+ICRzY29wZS5maW5kKCdbZGF0YS1mYWNldGVkLXNlYXJjaC1mYWNldF0nKS5nZXQoKS5tYXAoZWwgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBfdXJsID0gVXJsLnBhcnNlKCQoZWwpLmF0dHIoJ2hyZWYnKSwgdHJ1ZSk7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBOdW1iZXIoX3VybC5xdWVyeVsnTWluaW11bSBHYXRlIFdpZHRoJ10pO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIGNvbnN0ICRtaW5XaWR0aCA9ICQoJyNmYWNldGVkU2VhcmNoIFtkYXRhLWZhY2V0PVwiTWluaW11bSBHYXRlIFdpZHRoXCJdJyk7XG4gICAgICAgICAgICAgICAgaWYgKCRtaW5XaWR0aC5kYXRhKCdoYXNNb3JlUmVzdWx0cycpKSB7XG4gICAgICAgICAgICAgICAgICAgIGFwaS5nZXRQYWdlKHNob3dNb3JlVXJsLCB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0ZW1wbGF0ZTogdGhpcy5yZXF1ZXN0T3B0aW9ucy5zaG93TW9yZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIHBhcmFtczoge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpc3RfYWxsOiAnTWluaW11bSBHYXRlIFdpZHRoJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfSwgKGVyciwgcmVzcCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShmaW5kTWluV2lkdGhWYWx1ZXMoJChyZXNwKSkpO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICByZXNvbHZlKGZpbmRNaW5XaWR0aFZhbHVlcygkbWluV2lkdGgpKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIFxuICAgICAgICAgICAgY29uc3QgbWF4V2lkdGhQcm9taXNlID0gbmV3IFByb21pc2UocmVzb2x2ZSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgZmluZE1heFdpZHRoVmFsdWVzID0gJHNjb3BlID0+ICRzY29wZS5maW5kKCdbZGF0YS1mYWNldGVkLXNlYXJjaC1mYWNldF0nKS5nZXQoKS5tYXAoZWwgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBfdXJsID0gVXJsLnBhcnNlKCQoZWwpLmF0dHIoJ2hyZWYnKSwgdHJ1ZSk7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBOdW1iZXIoX3VybC5xdWVyeVsnTWF4aW11bSBHYXRlIFdpZHRoJ10pO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIGNvbnN0ICRtYXhXaWR0aCA9ICQoJyNmYWNldGVkU2VhcmNoIFtkYXRhLWZhY2V0PVwiTWF4aW11bSBHYXRlIFdpZHRoXCJdJyk7XG4gICAgICAgICAgICAgICAgaWYgKCRtYXhXaWR0aC5kYXRhKCdoYXNNb3JlUmVzdWx0cycpKSB7XG4gICAgICAgICAgICAgICAgICAgIGFwaS5nZXRQYWdlKHNob3dNb3JlVXJsLCB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0ZW1wbGF0ZTogdGhpcy5yZXF1ZXN0T3B0aW9ucy5zaG93TW9yZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIHBhcmFtczoge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpc3RfYWxsOiAnTWF4aW11bSBHYXRlIFdpZHRoJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfSwgKGVyciwgcmVzcCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShmaW5kTWF4V2lkdGhWYWx1ZXMoJChyZXNwKSkpO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICByZXNvbHZlKGZpbmRNYXhXaWR0aFZhbHVlcygkbWF4V2lkdGgpKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICBcbiAgICAgICAgICAgIFByb21pc2UuYWxsKFttaW5XaWR0aFByb21pc2UsIG1heFdpZHRoUHJvbWlzZV0pLnRoZW4oKFttaW5XaWR0aEFyciwgbWF4V2lkdGhBcnJdKSA9PiB7XG4gICAgICAgICAgICAgICAgdXJsLnF1ZXJ5Ll9ic193aWR0aCA9IHdpZHRoO1xuICAgICAgICAgICAgICAgIHVybC5xdWVyeVsnTWluaW11bSBHYXRlIFdpZHRoW10nXSA9IG1pbldpZHRoQXJyLmZpbHRlcih2YWwgPT4gdmFsIDw9IHdpZHRoKTtcbiAgICAgICAgICAgICAgICB1cmwucXVlcnlbJ01heGltdW0gR2F0ZSBXaWR0aFtdJ10gPSBtYXhXaWR0aEFyci5maWx0ZXIodmFsID0+IHZhbCA+PSB3aWR0aCk7XG4gICAgXG4gICAgICAgICAgICAgICAgaWYgKHVybC5xdWVyeVsnTWluaW11bSBHYXRlIFdpZHRoW10nXS5sZW5ndGggPT09IG1pbldpZHRoQXJyLmxlbmd0aCkge1xuICAgICAgICAgICAgICAgICAgICBkZWxldGUgdXJsLnF1ZXJ5WydNaW5pbXVtIEdhdGUgV2lkdGhbXSddO1xuICAgICAgICAgICAgICAgIH1cbiAgICBcbiAgICAgICAgICAgICAgICBpZiAodXJsLnF1ZXJ5WydNYXhpbXVtIEdhdGUgV2lkdGhbXSddLmxlbmd0aCA9PT0gbWF4V2lkdGhBcnIubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgICAgIGRlbGV0ZSB1cmwucXVlcnlbJ01heGltdW0gR2F0ZSBXaWR0aFtdJ107XG4gICAgICAgICAgICAgICAgfVxuICAgIFxuICAgICAgICAgICAgICAgIHVybFV0aWxzLmdvVG9VcmwoVXJsLmZvcm1hdCh7IHBhdGhuYW1lOiB1cmwucGF0aG5hbWUsIHNlYXJjaDogdXJsVXRpbHMuYnVpbGRRdWVyeVN0cmluZyh1cmwucXVlcnkpIH0pKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdXJsVXRpbHMuZ29Ub1VybChVcmwuZm9ybWF0KHsgcGF0aG5hbWU6IHVybC5wYXRobmFtZSwgc2VhcmNoOiB1cmxVdGlscy5idWlsZFF1ZXJ5U3RyaW5nKHVybC5xdWVyeSkgfSkpO1xuICAgICAgICB9XG5cbiAgICB9XG5cblxuICAgIC8vIFN1cGVybWFya2V0XG4gICAgZGVzdHJveSgpIHtcbiAgICAgICAgdGhpcy51bmJpbmRFdmVudHMoKTtcbiAgICB9XG5cbiAgICAvLyBQdWJsaWMgbWV0aG9kc1xuICAgIHJlZnJlc2hWaWV3KGNvbnRlbnQpIHtcbiAgICAgICAgaWYgKGNvbnRlbnQpIHtcbiAgICAgICAgICAgIHRoaXMuY2FsbGJhY2soY29udGVudCk7XG4gICAgICAgIH1cblxuICAgICAgICBhY3Rpb25CYXJGYWN0b3J5KCk7IC8vIFBhcGF0aGVtZXMgLSBTdXBlcm1hcmtldFxuXG4gICAgICAgIC8vIEluaXQgY29sbGFwc2libGVzXG4gICAgICAgIGNvbGxhcHNpYmxlRmFjdG9yeSgpO1xuXG4gICAgICAgIC8vIEluaXQgcHJpY2UgdmFsaWRhdG9yXG4gICAgICAgIHRoaXMuaW5pdFByaWNlVmFsaWRhdG9yKCk7XG5cbiAgICAgICAgLy8gcGFwYXRoZW1lcy1iZWF1dGlmeVxuICAgICAgICB0aGlzLmluaXRQcmljZVNsaWRlcigpO1xuXG4gICAgICAgIC8vIFJlc3RvcmUgdmlldyBzdGF0ZVxuICAgICAgICB0aGlzLnJlc3RvcmVDb2xsYXBzZWRGYWNldHMoKTtcbiAgICAgICAgdGhpcy5yZXN0b3JlQ29sbGFwc2VkRmFjZXRJdGVtcygpO1xuXG4gICAgICAgIC8vIEJpbmQgZXZlbnRzXG4gICAgICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIH1cblxuICAgIHVwZGF0ZVZpZXcoKSB7XG4gICAgICAgIC8vIFN1cGVybWFya2V0XG4gICAgICAgIGlmICh0aGlzLnVwZGF0ZVZpZXdDYWxsYmFjaykge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMudXBkYXRlVmlld0NhbGxiYWNrKCk7XG4gICAgICAgIH1cblxuICAgICAgICAkKHRoaXMub3B0aW9ucy5ibG9ja2VyU2VsZWN0b3IpLnNob3coKTtcblxuICAgICAgICBhcGkuZ2V0UGFnZSh1cmxVdGlscy5nZXRVcmwoKSwgdGhpcy5yZXF1ZXN0T3B0aW9ucywgKGVyciwgY29udGVudCkgPT4ge1xuICAgICAgICAgICAgJCh0aGlzLm9wdGlvbnMuYmxvY2tlclNlbGVjdG9yKS5oaWRlKCk7XG5cbiAgICAgICAgICAgIGlmIChlcnIpIHtcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoZXJyKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gUmVmcmVzaCB2aWV3IHdpdGggbmV3IGNvbnRlbnRcbiAgICAgICAgICAgIHRoaXMucmVmcmVzaFZpZXcoY29udGVudCk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGV4cGFuZEZhY2V0SXRlbXMoJG5hdkxpc3QpIHtcbiAgICAgICAgY29uc3QgaWQgPSAkbmF2TGlzdC5hdHRyKCdpZCcpO1xuXG4gICAgICAgIC8vIFJlbW92ZVxuICAgICAgICB0aGlzLmNvbGxhcHNlZEZhY2V0SXRlbXMgPSBfLndpdGhvdXQodGhpcy5jb2xsYXBzZWRGYWNldEl0ZW1zLCBpZCk7XG4gICAgfVxuXG4gICAgY29sbGFwc2VGYWNldEl0ZW1zKCRuYXZMaXN0KSB7XG4gICAgICAgIGNvbnN0IGlkID0gJG5hdkxpc3QuYXR0cignaWQnKTtcbiAgICAgICAgY29uc3QgaGFzTW9yZVJlc3VsdHMgPSAkbmF2TGlzdC5kYXRhKCdoYXNNb3JlUmVzdWx0cycpO1xuXG4gICAgICAgIGlmIChoYXNNb3JlUmVzdWx0cykge1xuICAgICAgICAgICAgdGhpcy5jb2xsYXBzZWRGYWNldEl0ZW1zID0gXy51bmlvbih0aGlzLmNvbGxhcHNlZEZhY2V0SXRlbXMsIFtpZF0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5jb2xsYXBzZWRGYWNldEl0ZW1zID0gXy53aXRob3V0KHRoaXMuY29sbGFwc2VkRmFjZXRJdGVtcywgaWQpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgdG9nZ2xlRmFjZXRJdGVtcygkbmF2TGlzdCkge1xuICAgICAgICBjb25zdCBpZCA9ICRuYXZMaXN0LmF0dHIoJ2lkJyk7XG5cbiAgICAgICAgLy8gVG9nZ2xlIGRlcGVuZGluZyBvbiBgY29sbGFwc2VkYCBmbGFnXG4gICAgICAgIGlmICh0aGlzLmNvbGxhcHNlZEZhY2V0SXRlbXMuaW5jbHVkZXMoaWQpKSB7XG4gICAgICAgICAgICB0aGlzLmdldE1vcmVGYWNldFJlc3VsdHMoJG5hdkxpc3QpO1xuXG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuY29sbGFwc2VGYWNldEl0ZW1zKCRuYXZMaXN0KTtcblxuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgZ2V0TW9yZUZhY2V0UmVzdWx0cygkbmF2TGlzdCkge1xuICAgICAgICBjb25zdCBmYWNldCA9ICRuYXZMaXN0LmRhdGEoJ2ZhY2V0Jyk7XG4gICAgICAgIGNvbnN0IGZhY2V0VXJsID0gdXJsVXRpbHMuZ2V0VXJsKCk7XG5cbiAgICAgICAgaWYgKHRoaXMucmVxdWVzdE9wdGlvbnMuc2hvd01vcmUpIHtcbiAgICAgICAgICAgIGFwaS5nZXRQYWdlKGZhY2V0VXJsLCB7XG4gICAgICAgICAgICAgICAgdGVtcGxhdGU6IHRoaXMucmVxdWVzdE9wdGlvbnMuc2hvd01vcmUsXG4gICAgICAgICAgICAgICAgcGFyYW1zOiB7XG4gICAgICAgICAgICAgICAgICAgIGxpc3RfYWxsOiBmYWNldCxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSwgKGVyciwgcmVzcG9uc2UpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAoZXJyKSB7XG4gICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihlcnIpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIHRoaXMub3B0aW9ucy5tb2RhbC5vcGVuKCk7XG4gICAgICAgICAgICAgICAgdGhpcy5vcHRpb25zLm1vZGFsT3BlbiA9IHRydWU7XG4gICAgICAgICAgICAgICAgdGhpcy5vcHRpb25zLm1vZGFsLnVwZGF0ZUNvbnRlbnQocmVzcG9uc2UpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmNvbGxhcHNlRmFjZXRJdGVtcygkbmF2TGlzdCk7XG5cbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIGZpbHRlckZhY2V0SXRlbXMoZXZlbnQpIHtcbiAgICAgICAgY29uc3QgJGl0ZW1zID0gJCgnLm5hdkxpc3QtaXRlbScpO1xuICAgICAgICBjb25zdCBxdWVyeSA9ICQoZXZlbnQuY3VycmVudFRhcmdldCkudmFsKCkudG9Mb3dlckNhc2UoKTtcblxuICAgICAgICAkaXRlbXMuZWFjaCgoaW5kZXgsIGVsZW1lbnQpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHRleHQgPSAkKGVsZW1lbnQpLnRleHQoKS50b0xvd2VyQ2FzZSgpO1xuICAgICAgICAgICAgaWYgKHRleHQuaW5kZXhPZihxdWVyeSkgIT09IC0xKSB7XG4gICAgICAgICAgICAgICAgJChlbGVtZW50KS5zaG93KCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICQoZWxlbWVudCkuaGlkZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBleHBhbmRGYWNldCgkYWNjb3JkaW9uVG9nZ2xlKSB7XG4gICAgICAgIGNvbnN0IGNvbGxhcHNpYmxlID0gJGFjY29yZGlvblRvZ2dsZS5kYXRhKCdjb2xsYXBzaWJsZUluc3RhbmNlJyk7XG5cbiAgICAgICAgY29sbGFwc2libGUub3BlbigpO1xuICAgIH1cblxuICAgIGNvbGxhcHNlRmFjZXQoJGFjY29yZGlvblRvZ2dsZSkge1xuICAgICAgICBjb25zdCBjb2xsYXBzaWJsZSA9ICRhY2NvcmRpb25Ub2dnbGUuZGF0YSgnY29sbGFwc2libGVJbnN0YW5jZScpO1xuXG4gICAgICAgIGNvbGxhcHNpYmxlLmNsb3NlKCk7XG4gICAgfVxuXG4gICAgY29sbGFwc2VBbGxGYWNldHMoKSB7XG4gICAgICAgIGNvbnN0ICRhY2NvcmRpb25Ub2dnbGVzID0gJCh0aGlzLm9wdGlvbnMuYWNjb3JkaW9uVG9nZ2xlU2VsZWN0b3IpO1xuXG4gICAgICAgICRhY2NvcmRpb25Ub2dnbGVzLmVhY2goKGluZGV4LCBhY2NvcmRpb25Ub2dnbGUpID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICRhY2NvcmRpb25Ub2dnbGUgPSAkKGFjY29yZGlvblRvZ2dsZSk7XG5cbiAgICAgICAgICAgIHRoaXMuY29sbGFwc2VGYWNldCgkYWNjb3JkaW9uVG9nZ2xlKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgZXhwYW5kQWxsRmFjZXRzKCkge1xuICAgICAgICBjb25zdCAkYWNjb3JkaW9uVG9nZ2xlcyA9ICQodGhpcy5vcHRpb25zLmFjY29yZGlvblRvZ2dsZVNlbGVjdG9yKTtcblxuICAgICAgICAkYWNjb3JkaW9uVG9nZ2xlcy5lYWNoKChpbmRleCwgYWNjb3JkaW9uVG9nZ2xlKSA9PiB7XG4gICAgICAgICAgICBjb25zdCAkYWNjb3JkaW9uVG9nZ2xlID0gJChhY2NvcmRpb25Ub2dnbGUpO1xuXG4gICAgICAgICAgICB0aGlzLmV4cGFuZEZhY2V0KCRhY2NvcmRpb25Ub2dnbGUpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBQcml2YXRlIG1ldGhvZHNcbiAgICBpbml0UHJpY2VWYWxpZGF0b3IoKSB7XG4gICAgICAgIGlmICgkKHRoaXMub3B0aW9ucy5wcmljZVJhbmdlRm9ybVNlbGVjdG9yKS5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHZhbGlkYXRvciA9IG5vZCgpO1xuICAgICAgICBjb25zdCBzZWxlY3RvcnMgPSB7XG4gICAgICAgICAgICBlcnJvclNlbGVjdG9yOiB0aGlzLm9wdGlvbnMucHJpY2VSYW5nZUVycm9yU2VsZWN0b3IsXG4gICAgICAgICAgICBmaWVsZHNldFNlbGVjdG9yOiB0aGlzLm9wdGlvbnMucHJpY2VSYW5nZUZpZWxkc2V0U2VsZWN0b3IsXG4gICAgICAgICAgICBmb3JtU2VsZWN0b3I6IHRoaXMub3B0aW9ucy5wcmljZVJhbmdlRm9ybVNlbGVjdG9yLFxuICAgICAgICAgICAgbWF4UHJpY2VTZWxlY3RvcjogdGhpcy5vcHRpb25zLnByaWNlUmFuZ2VNYXhQcmljZVNlbGVjdG9yLFxuICAgICAgICAgICAgbWluUHJpY2VTZWxlY3RvcjogdGhpcy5vcHRpb25zLnByaWNlUmFuZ2VNaW5QcmljZVNlbGVjdG9yLFxuICAgICAgICB9O1xuXG4gICAgICAgIFZhbGlkYXRvcnMuc2V0TWluTWF4UHJpY2VWYWxpZGF0aW9uKHZhbGlkYXRvciwgc2VsZWN0b3JzLCB0aGlzLm9wdGlvbnMudmFsaWRhdGlvbkVycm9yTWVzc2FnZXMpO1xuXG4gICAgICAgIHRoaXMucHJpY2VSYW5nZVZhbGlkYXRvciA9IHZhbGlkYXRvcjtcbiAgICB9XG5cbiAgICByZXN0b3JlQ29sbGFwc2VkRmFjZXRJdGVtcygpIHtcbiAgICAgICAgY29uc3QgJG5hdkxpc3RzID0gJCh0aGlzLm9wdGlvbnMuZmFjZXROYXZMaXN0U2VsZWN0b3IpO1xuXG4gICAgICAgIC8vIFJlc3RvcmUgY29sbGFwc2VkIHN0YXRlIGZvciBlYWNoIGZhY2V0XG4gICAgICAgICRuYXZMaXN0cy5lYWNoKChpbmRleCwgbmF2TGlzdCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgJG5hdkxpc3QgPSAkKG5hdkxpc3QpO1xuICAgICAgICAgICAgY29uc3QgaWQgPSAkbmF2TGlzdC5hdHRyKCdpZCcpO1xuICAgICAgICAgICAgY29uc3Qgc2hvdWxkQ29sbGFwc2UgPSB0aGlzLmNvbGxhcHNlZEZhY2V0SXRlbXMuaW5jbHVkZXMoaWQpO1xuXG4gICAgICAgICAgICBpZiAoc2hvdWxkQ29sbGFwc2UpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmNvbGxhcHNlRmFjZXRJdGVtcygkbmF2TGlzdCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMuZXhwYW5kRmFjZXRJdGVtcygkbmF2TGlzdCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHJlc3RvcmVDb2xsYXBzZWRGYWNldHMoKSB7XG4gICAgICAgIGNvbnN0ICRhY2NvcmRpb25Ub2dnbGVzID0gJCh0aGlzLm9wdGlvbnMuYWNjb3JkaW9uVG9nZ2xlU2VsZWN0b3IpO1xuXG4gICAgICAgICRhY2NvcmRpb25Ub2dnbGVzLmVhY2goKGluZGV4LCBhY2NvcmRpb25Ub2dnbGUpID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICRhY2NvcmRpb25Ub2dnbGUgPSAkKGFjY29yZGlvblRvZ2dsZSk7XG4gICAgICAgICAgICBjb25zdCBjb2xsYXBzaWJsZSA9ICRhY2NvcmRpb25Ub2dnbGUuZGF0YSgnY29sbGFwc2libGVJbnN0YW5jZScpO1xuICAgICAgICAgICAgY29uc3QgaWQgPSBjb2xsYXBzaWJsZS50YXJnZXRJZDtcbiAgICAgICAgICAgIGNvbnN0IHNob3VsZENvbGxhcHNlID0gdGhpcy5jb2xsYXBzZWRGYWNldHMuaW5jbHVkZXMoaWQpO1xuXG4gICAgICAgICAgICBpZiAoc2hvdWxkQ29sbGFwc2UpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmNvbGxhcHNlRmFjZXQoJGFjY29yZGlvblRvZ2dsZSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMuZXhwYW5kRmFjZXQoJGFjY29yZGlvblRvZ2dsZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGJpbmRFdmVudHMoKSB7XG4gICAgICAgIC8vIENsZWFuLXVwXG4gICAgICAgIHRoaXMudW5iaW5kRXZlbnRzKCk7XG5cbiAgICAgICAgLy8gRE9NIGV2ZW50c1xuICAgICAgICAkKHdpbmRvdykub24oJ3N0YXRlY2hhbmdlJywgdGhpcy5vblN0YXRlQ2hhbmdlKTtcbiAgICAgICAgJCh3aW5kb3cpLm9uKCdwb3BzdGF0ZScsIHRoaXMub25Qb3BTdGF0ZSk7XG4gICAgICAgICQoZG9jdW1lbnQpLm9uKCdjbGljaycsIHRoaXMub3B0aW9ucy5zaG93TW9yZVRvZ2dsZVNlbGVjdG9yLCB0aGlzLm9uVG9nZ2xlQ2xpY2spO1xuICAgICAgICAkKGRvY3VtZW50KS5vbigndG9nZ2xlLmNvbGxhcHNpYmxlJywgdGhpcy5vcHRpb25zLmFjY29yZGlvblRvZ2dsZVNlbGVjdG9yLCB0aGlzLm9uQWNjb3JkaW9uVG9nZ2xlKTtcbiAgICAgICAgJChkb2N1bWVudCkub24oJ2tleXVwJywgdGhpcy5vcHRpb25zLmZhY2V0ZWRTZWFyY2hGaWx0ZXJJdGVtcywgdGhpcy5maWx0ZXJGYWNldEl0ZW1zKTtcbiAgICAgICAgJCh0aGlzLm9wdGlvbnMuY2xlYXJGYWNldFNlbGVjdG9yKS5vbignY2xpY2snLCB0aGlzLm9uQ2xlYXJGYWNldCk7XG5cbiAgICAgICAgLy8gcGFwYXRoZW1lcy1iZWF1dGlmeSB7e3tcbiAgICAgICAgY29uc3QgJG1pbk1heEZhY2V0cyA9ICQoJyNmYWNldGVkU2VhcmNoLW5hdkxpc3QtLW1heGltdW0tZ2F0ZS13aWR0aCwgI2ZhY2V0ZWRTZWFyY2gtY29udGVudC0tbWluaW11bS1nYXRlLXdpZHRoJyk7XG4gICAgICAgIGlmICgkbWluTWF4RmFjZXRzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICQoJy5zaWRlYmFyQmxvY2stLWZpbmRHYXRlJykuc2hvdygpO1xuICAgICAgICAgICAgJG1pbk1heEZhY2V0cy5jbG9zZXN0KCcuX2FjY29yZGlvbi1ibG9jaycpLmhpZGUoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICQoJy5zaWRlYmFyQmxvY2stLWZpbmRHYXRlJykuaGlkZSgpO1xuICAgICAgICB9XG4gICAgICAgIFxuICAgICAgICBjb25zdCB1cmwgPSBVcmwucGFyc2UodXJsVXRpbHMuZ2V0VXJsKCksIHRydWUpO1xuICAgICAgICBpZiAodXJsLnF1ZXJ5Ll9ic193aWR0aCkge1xuICAgICAgICAgICAgY29uc3Qgd2lkdGggPSBOdW1iZXIodXJsLnF1ZXJ5Ll9ic193aWR0aCk7XG4gICAgICAgICAgICAkKCcjYmVhdXRpZnlfX2ZpbmRHYXRlLXNpZGViYXIgZm9ybSBbbmFtZT1fYnNfd2lkdGhdJykudmFsKHdpZHRoKTtcbiAgICAgICAgfVxuICAgICAgICAkKCcjYmVhdXRpZnlfX2ZpbmRHYXRlLXNpZGViYXIgZm9ybScpLm9mZignc3VibWl0Jykub24oJ3N1Ym1pdCcsIChldmVudCkgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIHRoaXMuZmluZEdhdGUoJChldmVudC50YXJnZXQpLmZpbmQoJ1tuYW1lPV9ic193aWR0aF0nKS52YWwoKSk7XG4gICAgICAgIH0pO1xuICAgICAgICAvLyB9fX1cblxuICAgICAgICAvLyBIb29rc1xuICAgICAgICBob29rcy5vbignZmFjZXRlZFNlYXJjaC1mYWNldC1jbGlja2VkJywgdGhpcy5vbkZhY2V0Q2xpY2spO1xuICAgICAgICBob29rcy5vbignZmFjZXRlZFNlYXJjaC1yYW5nZS1zdWJtaXR0ZWQnLCB0aGlzLm9uUmFuZ2VTdWJtaXQpO1xuICAgICAgICBob29rcy5vbignc29ydEJ5LXN1Ym1pdHRlZCcsIHRoaXMub25Tb3J0QnlTdWJtaXQpO1xuICAgIH1cblxuICAgIHVuYmluZEV2ZW50cygpIHtcbiAgICAgICAgLy8gRE9NIGV2ZW50c1xuICAgICAgICAkKHdpbmRvdykub2ZmKCdzdGF0ZWNoYW5nZScsIHRoaXMub25TdGF0ZUNoYW5nZSk7XG4gICAgICAgICQod2luZG93KS5vZmYoJ3BvcHN0YXRlJywgdGhpcy5vblBvcFN0YXRlKTtcbiAgICAgICAgJChkb2N1bWVudCkub2ZmKCdjbGljaycsIHRoaXMub3B0aW9ucy5zaG93TW9yZVRvZ2dsZVNlbGVjdG9yLCB0aGlzLm9uVG9nZ2xlQ2xpY2spO1xuICAgICAgICAkKGRvY3VtZW50KS5vZmYoJ3RvZ2dsZS5jb2xsYXBzaWJsZScsIHRoaXMub3B0aW9ucy5hY2NvcmRpb25Ub2dnbGVTZWxlY3RvciwgdGhpcy5vbkFjY29yZGlvblRvZ2dsZSk7XG4gICAgICAgICQoZG9jdW1lbnQpLm9mZigna2V5dXAnLCB0aGlzLm9wdGlvbnMuZmFjZXRlZFNlYXJjaEZpbHRlckl0ZW1zLCB0aGlzLmZpbHRlckZhY2V0SXRlbXMpO1xuICAgICAgICAkKHRoaXMub3B0aW9ucy5jbGVhckZhY2V0U2VsZWN0b3IpLm9mZignY2xpY2snLCB0aGlzLm9uQ2xlYXJGYWNldCk7XG5cbiAgICAgICAgLy8gSG9va3NcbiAgICAgICAgaG9va3Mub2ZmKCdmYWNldGVkU2VhcmNoLWZhY2V0LWNsaWNrZWQnLCB0aGlzLm9uRmFjZXRDbGljayk7XG4gICAgICAgIGhvb2tzLm9mZignZmFjZXRlZFNlYXJjaC1yYW5nZS1zdWJtaXR0ZWQnLCB0aGlzLm9uUmFuZ2VTdWJtaXQpO1xuICAgICAgICBob29rcy5vZmYoJ3NvcnRCeS1zdWJtaXR0ZWQnLCB0aGlzLm9uU29ydEJ5U3VibWl0KTtcbiAgICB9XG5cbiAgICBvbkNsZWFyRmFjZXQoZXZlbnQpIHtcbiAgICAgICAgY29uc3QgJGxpbmsgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpO1xuICAgICAgICBjb25zdCB1cmwgPSAkbGluay5hdHRyKCdocmVmJyk7XG5cbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7XG5cbiAgICAgICAgLy8gVXBkYXRlIFVSTFxuICAgICAgICAvKiBNT0QgYnkgcGFwYXRoZW1lcyAtIHN1cGVybWFya2V0XG4gICAgICAgIC0tLVxuICAgICAgICB1cmxVdGlscy5nb1RvVXJsKHVybCk7XG4gICAgICAgIC0tLVxuICAgICAgICAqL1xuICAgICAgICBjb25zdCB3aW5VcmwgPSBVcmwucGFyc2Uod2luZG93LmxvY2F0aW9uLmhyZWYsIHRydWUpO1xuICAgICAgICBjb25zdCBmYWNldFVybCA9IFVybC5wYXJzZSh1cmwsIHRydWUpO1xuICAgICAgICBpZiAod2luVXJsLnF1ZXJ5Lm1vZGUpIHtcbiAgICAgICAgICAgIGZhY2V0VXJsLnF1ZXJ5Lm1vZGUgPSB3aW5VcmwucXVlcnkubW9kZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAod2luVXJsLnF1ZXJ5LmxpbWl0KSB7XG4gICAgICAgICAgICBmYWNldFVybC5xdWVyeS5saW1pdCA9IHdpblVybC5xdWVyeS5saW1pdDtcbiAgICAgICAgfVxuICAgICAgICB1cmxVdGlscy5nb1RvVXJsKFVybC5mb3JtYXQoeyBwYXRobmFtZTogZmFjZXRVcmwucGF0aG5hbWUsIHNlYXJjaDogdXJsVXRpbHMuYnVpbGRRdWVyeVN0cmluZyhmYWNldFVybC5xdWVyeSkgfSkpO1xuICAgICAgICAvKiBFTkQgTU9EICovXG4gICAgfVxuXG4gICAgb25Ub2dnbGVDbGljayhldmVudCkge1xuICAgICAgICBjb25zdCAkdG9nZ2xlID0gJChldmVudC5jdXJyZW50VGFyZ2V0KTtcbiAgICAgICAgY29uc3QgJG5hdkxpc3QgPSAkKCR0b2dnbGUuYXR0cignaHJlZicpKTtcblxuICAgICAgICAvLyBQcmV2ZW50IGRlZmF1bHRcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgICAgICAvLyBUb2dnbGUgdmlzaWJsZSBpdGVtc1xuICAgICAgICB0aGlzLnRvZ2dsZUZhY2V0SXRlbXMoJG5hdkxpc3QpO1xuICAgIH1cblxuICAgIG9uRmFjZXRDbGljayhldmVudCwgY3VycmVudFRhcmdldCkge1xuICAgICAgICBjb25zdCAkbGluayA9ICQoY3VycmVudFRhcmdldCk7XG4gICAgICAgIGNvbnN0IHVybCA9ICRsaW5rLmF0dHIoJ2hyZWYnKTtcblxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgICAgICRsaW5rLnRvZ2dsZUNsYXNzKCdpcy1zZWxlY3RlZCcpO1xuXG4gICAgICAgIC8vIFVwZGF0ZSBVUkxcbiAgICAgICAgLyogTU9EIGJ5IHBhcGF0aGVtZXMgLSBzdXBlcm1hcmtldFxuICAgICAgICAtLS1cbiAgICAgICAgdXJsVXRpbHMuZ29Ub1VybCh1cmwpO1xuICAgICAgICAtLS1cbiAgICAgICAgKi9cbiAgICAgICAgY29uc3Qgd2luVXJsID0gVXJsLnBhcnNlKHdpbmRvdy5sb2NhdGlvbi5ocmVmLCB0cnVlKTtcbiAgICAgICAgY29uc3QgZmFjZXRVcmwgPSBVcmwucGFyc2UodXJsLCB0cnVlKTtcbiAgICAgICAgaWYgKHdpblVybC5xdWVyeS5tb2RlKSB7XG4gICAgICAgICAgICBmYWNldFVybC5xdWVyeS5tb2RlID0gd2luVXJsLnF1ZXJ5Lm1vZGU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHdpblVybC5xdWVyeS5saW1pdCkge1xuICAgICAgICAgICAgZmFjZXRVcmwucXVlcnkubGltaXQgPSB3aW5VcmwucXVlcnkubGltaXQ7XG4gICAgICAgIH1cblxuICAgICAgICB1cmxVdGlscy5nb1RvVXJsKFVybC5mb3JtYXQoeyBwYXRobmFtZTogZmFjZXRVcmwucGF0aG5hbWUsIHNlYXJjaDogdXJsVXRpbHMuYnVpbGRRdWVyeVN0cmluZyhmYWNldFVybC5xdWVyeSkgfSkpO1xuICAgICAgICAvKiBFTkQgTU9EICovXG5cbiAgICAgICAgaWYgKHRoaXMub3B0aW9ucy5tb2RhbE9wZW4pIHtcbiAgICAgICAgICAgIHRoaXMub3B0aW9ucy5tb2RhbC5jbG9zZSgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgb25Tb3J0QnlTdWJtaXQoZXZlbnQsIGN1cnJlbnRUYXJnZXQpIHtcbiAgICAgICAgY29uc3QgdXJsID0gVXJsLnBhcnNlKHdpbmRvdy5sb2NhdGlvbi5ocmVmLCB0cnVlKTtcbiAgICAgICAgLyogTU9EIGJ5IHBhcGF0aGVtZXMgLSBzdXBlcm1hcmtldFxuICAgICAgICAtLS1cbiAgICAgICAgY29uc3QgcXVlcnlQYXJhbXMgPSAkKGN1cnJlbnRUYXJnZXQpLnNlcmlhbGl6ZSgpLnNwbGl0KCc9Jyk7XG5cbiAgICAgICAgdXJsLnF1ZXJ5W3F1ZXJ5UGFyYW1zWzBdXSA9IHF1ZXJ5UGFyYW1zWzFdO1xuICAgICAgICAtLS1cbiAgICAgICAgKi9cbiAgICAgICAgY29uc3QgcXVlcnlQYXJhbXMgPSAkKGN1cnJlbnRUYXJnZXQpLnNlcmlhbGl6ZUFycmF5KCk7XG4gICAgICAgIHF1ZXJ5UGFyYW1zLmZvckVhY2gocGFyYW0gPT4ge1xuICAgICAgICAgICAgdXJsLnF1ZXJ5W3BhcmFtLm5hbWVdID0gcGFyYW0udmFsdWU7XG4gICAgICAgIH0pO1xuICAgICAgICAvKiBFTkQgTU9EICovXG4gICAgICAgIGRlbGV0ZSB1cmwucXVlcnkucGFnZTtcblxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tcGFyYW0tcmVhc3NpZ25cbiAgICAgICAgZXZlbnQuaXNEZWZhdWx0UHJldmVudGVkID0gdHJ1ZTsgLy8gcGFwYXRoZW1lcy1zdXBlcm1hcmtldDogcXVpY2stZml4ZWQgc3RlbmNpbC11dGlscyBmb3Igc29ydGluZyBhamF4IHJlcXVlc3RcblxuICAgICAgICB1cmxVdGlscy5nb1RvVXJsKFVybC5mb3JtYXQoeyBwYXRobmFtZTogdXJsLnBhdGhuYW1lLCBzZWFyY2g6IHVybFV0aWxzLmJ1aWxkUXVlcnlTdHJpbmcodXJsLnF1ZXJ5KSB9KSk7XG4gICAgfVxuXG4gICAgb25SYW5nZVN1Ym1pdChldmVudCwgY3VycmVudFRhcmdldCkge1xuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgICAgIGlmICghdGhpcy5wcmljZVJhbmdlVmFsaWRhdG9yLmFyZUFsbChub2QuY29uc3RhbnRzLlZBTElEKSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgLyogTU9EIGJ5IHBhcGF0aGVtZXMgLSBzdXBlcm1hcmtldFxuICAgICAgICAtLS1cbiAgICAgICAgY29uc3QgdXJsID0gVXJsLnBhcnNlKHdpbmRvdy5sb2NhdGlvbi5ocmVmKTtcbiAgICAgICAgY29uc3QgcXVlcnlQYXJhbXMgPSBkZWNvZGVVUkkoJChjdXJyZW50VGFyZ2V0KS5zZXJpYWxpemUoKSk7XG4gICAgICAgIC0tLVxuICAgICAgICAqL1xuICAgICAgICBjb25zdCB1cmwgPSBVcmwucGFyc2Uod2luZG93LmxvY2F0aW9uLmhyZWYsIHRydWUpO1xuICAgICAgICBjb25zdCBxdWVyeVBhcmFtc0FycmF5ID0gJChjdXJyZW50VGFyZ2V0KS5zZXJpYWxpemVBcnJheSgpO1xuICAgICAgICBxdWVyeVBhcmFtc0FycmF5LmZvckVhY2gocGFyYW0gPT4ge1xuICAgICAgICAgICAgdXJsLnF1ZXJ5W3BhcmFtLm5hbWVdID0gcGFyYW0udmFsdWU7XG4gICAgICAgIH0pO1xuICAgICAgICBjb25zdCBxdWVyeVBhcmFtcyA9IHVybFV0aWxzLmJ1aWxkUXVlcnlTdHJpbmcodXJsLnF1ZXJ5KTtcbiAgICAgICAgLyogRU5EIE1PRCAqL1xuXG4gICAgICAgIHVybFV0aWxzLmdvVG9VcmwoVXJsLmZvcm1hdCh7IHBhdGhuYW1lOiB1cmwucGF0aG5hbWUsIHNlYXJjaDogYD8ke3F1ZXJ5UGFyYW1zfWAgfSkpO1xuICAgIH1cblxuICAgIG9uU3RhdGVDaGFuZ2UoKSB7XG4gICAgICAgIHRoaXMudXBkYXRlVmlldygpO1xuICAgIH1cblxuICAgIG9uQWNjb3JkaW9uVG9nZ2xlKGV2ZW50KSB7XG4gICAgICAgIGNvbnN0ICRhY2NvcmRpb25Ub2dnbGUgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpO1xuICAgICAgICBjb25zdCBjb2xsYXBzaWJsZSA9ICRhY2NvcmRpb25Ub2dnbGUuZGF0YSgnY29sbGFwc2libGVJbnN0YW5jZScpO1xuICAgICAgICBpZiAoIWNvbGxhcHNpYmxlKSByZXR1cm47IC8vIHBhcGF0aGVtZXMtc3VwZXJtYXJrZXQ6IGZpeCBpc3N1ZSB3aGVuIGFkZGluZyBkaXNhYmxlZC1icmVha3BvaW50IHRvICNmYWNldGVkU2VhcmNoLW5hdkxpc3RcbiAgICAgICAgY29uc3QgaWQgPSBjb2xsYXBzaWJsZS50YXJnZXRJZDtcblxuICAgICAgICBpZiAoY29sbGFwc2libGUuaXNDb2xsYXBzZWQpIHtcbiAgICAgICAgICAgIHRoaXMuY29sbGFwc2VkRmFjZXRzID0gXy51bmlvbih0aGlzLmNvbGxhcHNlZEZhY2V0cywgW2lkXSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmNvbGxhcHNlZEZhY2V0cyA9IF8ud2l0aG91dCh0aGlzLmNvbGxhcHNlZEZhY2V0cywgaWQpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgb25Qb3BTdGF0ZSgpIHtcbiAgICAgICAgY29uc3QgY3VycmVudFVybCA9IHdpbmRvdy5sb2NhdGlvbi5ocmVmO1xuICAgICAgICBjb25zdCBzZWFyY2hQYXJhbXMgPSBuZXcgVVJMU2VhcmNoUGFyYW1zKGN1cnJlbnRVcmwpO1xuICAgICAgICAvLyBJZiBzZWFyY2hQYXJhbXMgZG9lcyBub3QgY29udGFpbiBhIHBhZ2UgdmFsdWUgdGhlbiBtb2RpZnkgdXJsIHF1ZXJ5IHN0cmluZyB0byBoYXZlIHBhZ2U9MVxuICAgICAgICBpZiAoIXNlYXJjaFBhcmFtcy5oYXMoJ3BhZ2UnKSkge1xuICAgICAgICAgICAgY29uc3QgbGlua1VybCA9ICQoJy5wYWdpbmF0aW9uLWxpbmsnKS5hdHRyKCdocmVmJyk7XG4gICAgICAgICAgICBpZiAobGlua1VybCkgeyAvLyBTdXBlcm1hcmtldCBGaXggdW5kZWZpbmVkXG4gICAgICAgICAgICAgICAgY29uc3QgcmUgPSAvcGFnZT1bMC05XSsvaTtcbiAgICAgICAgICAgICAgICBjb25zdCB1cGRhdGVkTGlua1VybCA9IGxpbmtVcmwucmVwbGFjZShyZSwgJ3BhZ2U9MScpO1xuICAgICAgICAgICAgICAgIHdpbmRvdy5oaXN0b3J5LnJlcGxhY2VTdGF0ZSh7fSwgZG9jdW1lbnQudGl0bGUsIHVwZGF0ZWRMaW5rVXJsKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICAkKHdpbmRvdykudHJpZ2dlcignc3RhdGVjaGFuZ2UnKTtcbiAgICB9XG5cbiAgICAvLyBwYXBhdGhlbWVzLWJlYXV0aWZ5XG4gICAgaW5pdFByaWNlU2xpZGVyKCkge1xuICAgICAgICAkKCcjZmFjZXRlZFNlYXJjaFtkYXRhLWJlYXV0aWZ5LWZhY2V0ZWQtc2hvcC1ieS1wcmljZV0nKS5nZXQoKS5tYXAoZWwgPT4gJChlbCkpXG4gICAgICAgICAgICAuZm9yRWFjaCgkZmFjZXRlZFNlYXJjaCA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgJHNob3BCeVByaWNlID0gJGZhY2V0ZWRTZWFyY2guZmluZCgnI2ZhY2V0ZWRTZWFyY2gtY29udGVudC0tcHJpY2UnKTtcbiAgICAgICAgICAgICAgICAkc2hvcEJ5UHJpY2UuZGF0YSgnYmVhdXRpZnlTaG9wQnlQcmljZScsICRmYWNldGVkU2VhcmNoLmRhdGEoJ2JlYXV0aWZ5RmFjZXRlZFNob3BCeVByaWNlJykpO1xuICAgICAgICAgICAgICAgIGluaXRTaG9wQnlQcmljZVNsaWRlcigkc2hvcEJ5UHJpY2UpO1xuICAgICAgICAgICAgfSk7XG4gICAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBGYWNldGVkU2VhcmNoO1xuIiwiY29uc3QgVFJBTlNMQVRJT05TID0gJ3RyYW5zbGF0aW9ucyc7XG5jb25zdCBpc1RyYW5zbGF0aW9uRGljdGlvbmFyeU5vdEVtcHR5ID0gKGRpY3Rpb25hcnkpID0+ICEhT2JqZWN0LmtleXMoZGljdGlvbmFyeVtUUkFOU0xBVElPTlNdKS5sZW5ndGg7XG5jb25zdCBjaG9vc2VBY3RpdmVEaWN0aW9uYXJ5ID0gKC4uLmRpY3Rpb25hcnlKc29uTGlzdCkgPT4ge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgZGljdGlvbmFyeUpzb25MaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGRpY3Rpb25hcnkgPSBKU09OLnBhcnNlKGRpY3Rpb25hcnlKc29uTGlzdFtpXSk7XG4gICAgICAgIGlmIChpc1RyYW5zbGF0aW9uRGljdGlvbmFyeU5vdEVtcHR5KGRpY3Rpb25hcnkpKSB7XG4gICAgICAgICAgICByZXR1cm4gZGljdGlvbmFyeTtcbiAgICAgICAgfVxuICAgIH1cbn07XG5cbi8qKlxuICogZGVmaW5lcyBUcmFuc2xhdGlvbiBEaWN0aW9uYXJ5IHRvIHVzZVxuICogQHBhcmFtIGNvbnRleHQgcHJvdmlkZXMgYWNjZXNzIHRvIDMgdmFsaWRhdGlvbiBKU09OcyBmcm9tIGVuLmpzb246XG4gKiB2YWxpZGF0aW9uX21lc3NhZ2VzLCB2YWxpZGF0aW9uX2ZhbGxiYWNrX21lc3NhZ2VzIGFuZCBkZWZhdWx0X21lc3NhZ2VzXG4gKiBAcmV0dXJucyB7T2JqZWN0fVxuICovXG5leHBvcnQgY29uc3QgY3JlYXRlVHJhbnNsYXRpb25EaWN0aW9uYXJ5ID0gKGNvbnRleHQpID0+IHtcbiAgICBjb25zdCB7IHZhbGlkYXRpb25EaWN0aW9uYXJ5SlNPTiwgdmFsaWRhdGlvbkZhbGxiYWNrRGljdGlvbmFyeUpTT04sIHZhbGlkYXRpb25EZWZhdWx0RGljdGlvbmFyeUpTT04gfSA9IGNvbnRleHQ7XG4gICAgY29uc3QgYWN0aXZlRGljdGlvbmFyeSA9IGNob29zZUFjdGl2ZURpY3Rpb25hcnkodmFsaWRhdGlvbkRpY3Rpb25hcnlKU09OLCB2YWxpZGF0aW9uRmFsbGJhY2tEaWN0aW9uYXJ5SlNPTiwgdmFsaWRhdGlvbkRlZmF1bHREaWN0aW9uYXJ5SlNPTik7XG4gICAgY29uc3QgbG9jYWxpemF0aW9ucyA9IE9iamVjdC52YWx1ZXMoYWN0aXZlRGljdGlvbmFyeVtUUkFOU0xBVElPTlNdKTtcbiAgICBjb25zdCB0cmFuc2xhdGlvbktleXMgPSBPYmplY3Qua2V5cyhhY3RpdmVEaWN0aW9uYXJ5W1RSQU5TTEFUSU9OU10pLm1hcChrZXkgPT4ga2V5LnNwbGl0KCcuJykucG9wKCkpO1xuXG4gICAgcmV0dXJuIHRyYW5zbGF0aW9uS2V5cy5yZWR1Y2UoKGFjYywga2V5LCBpKSA9PiB7XG4gICAgICAgIGFjY1trZXldID0gbG9jYWxpemF0aW9uc1tpXTtcbiAgICAgICAgcmV0dXJuIGFjYztcbiAgICB9LCB7fSk7XG59O1xuIiwiaW1wb3J0IFVybCBmcm9tICd1cmwnO1xuXG5jb25zdCB1cmxVdGlscyA9IHtcbiAgICBnZXRVcmw6ICgpID0+IGAke3dpbmRvdy5sb2NhdGlvbi5wYXRobmFtZX0ke3dpbmRvdy5sb2NhdGlvbi5zZWFyY2h9YCxcblxuICAgIGdvVG9Vcmw6ICh1cmwpID0+IHtcbiAgICAgICAgd2luZG93Lmhpc3RvcnkucHVzaFN0YXRlKHt9LCBkb2N1bWVudC50aXRsZSwgdXJsKTtcbiAgICAgICAgJCh3aW5kb3cpLnRyaWdnZXIoJ3N0YXRlY2hhbmdlJyk7XG4gICAgfSxcblxuICAgIHJlcGxhY2VQYXJhbXM6ICh1cmwsIHBhcmFtcykgPT4ge1xuICAgICAgICBjb25zdCBwYXJzZWQgPSBVcmwucGFyc2UodXJsLCB0cnVlKTtcbiAgICAgICAgbGV0IHBhcmFtO1xuXG4gICAgICAgIC8vIExldCB0aGUgZm9ybWF0dGVyIHVzZSB0aGUgcXVlcnkgb2JqZWN0IHRvIGJ1aWxkIHRoZSBuZXcgdXJsXG4gICAgICAgIHBhcnNlZC5zZWFyY2ggPSBudWxsO1xuXG4gICAgICAgIGZvciAocGFyYW0gaW4gcGFyYW1zKSB7XG4gICAgICAgICAgICBpZiAocGFyYW1zLmhhc093blByb3BlcnR5KHBhcmFtKSkge1xuICAgICAgICAgICAgICAgIHBhcnNlZC5xdWVyeVtwYXJhbV0gPSBwYXJhbXNbcGFyYW1dO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gc3VwZXJtYXJrZXQ6IEZpeCB1cmwgZW5jb2RlIFJGQyAzOTg2XG4gICAgICAgIGlmIChwYXJzZWQucXVlcnkpIHtcbiAgICAgICAgICAgIHBhcnNlZC5zZWFyY2ggPSB1cmxVdGlscy5idWlsZFF1ZXJ5U3RyaW5nKHBhcnNlZC5xdWVyeSk7XG4gICAgICAgICAgICBkZWxldGUgcGFyc2VkLnF1ZXJ5O1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIFVybC5mb3JtYXQocGFyc2VkKTtcbiAgICB9LFxuXG4gICAgLy8gU3VwZXJtYXJrZXRcbiAgICByZW1vdmVQYXJhbXM6ICh1cmwsIHBhcmFtcykgPT4ge1xuICAgICAgICBjb25zdCBwYXJzZWQgPSBVcmwucGFyc2UodXJsLCB0cnVlKTtcblxuICAgICAgICAvLyBMZXQgdGhlIGZvcm1hdHRlciB1c2UgdGhlIHF1ZXJ5IG9iamVjdCB0byBidWlsZCB0aGUgbmV3IHVybFxuICAgICAgICBwYXJzZWQuc2VhcmNoID0gbnVsbDtcblxuICAgICAgICBpZiAodHlwZW9mIHBhcmFtcyA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgICAgIGlmIChwYXJzZWQucXVlcnkuaGFzT3duUHJvcGVydHkocGFyYW1zKSkge1xuICAgICAgICAgICAgICAgIHBhcnNlZC5xdWVyeVtwYXJhbXNdID0gbnVsbDtcbiAgICAgICAgICAgICAgICBkZWxldGUgcGFyc2VkLnF1ZXJ5W3BhcmFtc107XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAodHlwZW9mIHBhcmFtcyA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgICAgIHBhcmFtcy5mb3JFYWNoKHBhcmFtID0+IHtcbiAgICAgICAgICAgICAgICBpZiAocGFyc2VkLnF1ZXJ5Lmhhc093blByb3BlcnR5KHBhcmFtKSkge1xuICAgICAgICAgICAgICAgICAgICBwYXJzZWQucXVlcnlbcGFyYW1dID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgZGVsZXRlIHBhcnNlZC5xdWVyeVtwYXJhbV07XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBzdXBlcm1hcmtldDogRml4IHVybCBlbmNvZGUgUkZDIDM5ODZcbiAgICAgICAgaWYgKHBhcnNlZC5xdWVyeSkge1xuICAgICAgICAgICAgcGFyc2VkLnNlYXJjaCA9IHVybFV0aWxzLmJ1aWxkUXVlcnlTdHJpbmcocGFyc2VkLnF1ZXJ5KTtcbiAgICAgICAgICAgIGRlbGV0ZSBwYXJzZWQucXVlcnk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gVXJsLmZvcm1hdChwYXJzZWQpO1xuICAgIH0sXG5cbiAgICAvLyBzdXBlcm1hcmtldDogRml4IGZhY2V0ZWQgdmFsdWUgY29udGFpbnMgYm90aCArIGFuZCBhIHNwYWNpbmcgY2hhcmFjdGVyIChpZS4gXCJEVkQrUiBETFwiKVxuICAgIGVuY29kZVBhcmFtOiAodmFsKSA9PiBlbmNvZGVVUklDb21wb25lbnQodmFsKS5zcGxpdCgnJTIwJykuam9pbignKycpLnJlcGxhY2UoL1shJygpKl0vZywgYyA9PiBgJSR7Yy5jaGFyQ29kZUF0KDApLnRvU3RyaW5nKDE2KX1gKSxcblxuICAgIGJ1aWxkUXVlcnlTdHJpbmc6IChfcXVlcnlEYXRhKSA9PiB7XG4gICAgICAgIGNvbnN0IHF1ZXJ5RGF0YSA9IE9iamVjdC5hc3NpZ24oe30sIF9xdWVyeURhdGEpOyAvLyBwYXBhdGhlbWVzOiBmaXggcXVlcnlEYXRhLmhhc093blByb3BlcnR5IGlzIG5vdCBhIGZ1bmN0aW9uXG4gICAgICAgIGxldCBvdXQgPSAnJztcbiAgICAgICAgbGV0IGtleTtcbiAgICAgICAgZm9yIChrZXkgaW4gcXVlcnlEYXRhKSB7XG4gICAgICAgICAgICBpZiAocXVlcnlEYXRhLmhhc093blByb3BlcnR5KGtleSkpIHtcbiAgICAgICAgICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShxdWVyeURhdGFba2V5XSkpIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IG5keDtcblxuICAgICAgICAgICAgICAgICAgICBmb3IgKG5keCBpbiBxdWVyeURhdGFba2V5XSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHF1ZXJ5RGF0YVtrZXldLmhhc093blByb3BlcnR5KG5keCkpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvdXQgKz0gYCYke3VybFV0aWxzLmVuY29kZVBhcmFtKGtleSl9PSR7dXJsVXRpbHMuZW5jb2RlUGFyYW0ocXVlcnlEYXRhW2tleV1bbmR4XSl9YDsgLy8gc3VwZXJtYXJrZXQgbW9kXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBvdXQgKz0gYCYke3VybFV0aWxzLmVuY29kZVBhcmFtKGtleSl9PSR7dXJsVXRpbHMuZW5jb2RlUGFyYW0ocXVlcnlEYXRhW2tleV0pfWA7IC8vIHN1cGVybWFya2V0IG1vZFxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBvdXQuc3Vic3RyaW5nKDEpO1xuICAgIH0sXG59O1xuXG5leHBvcnQgZGVmYXVsdCB1cmxVdGlscztcbiIsIi8qIChpZ25vcmVkKSAqLyJdLCJuYW1lcyI6WyJTaG9wQnlQcmljZVNsaWRlciIsIiRzY29wZSIsIl90aGlzIiwiZGF0YSIsIm9uUHJpY2VJbnB1dCIsImJpbmQiLCIkc2xpZGVyIiwiJCIsIiRtaW4iLCIkbWF4IiwiJGNhbmNlbCIsIiRjbGVhciIsIiRmb3JtIiwibm90IiwiJGFwcGx5Iiwic2hvcEJ5UHJpY2UiLCJtaW4iLCJsb3ciLCJ2YWx1ZSIsIm1heCIsImxlbmd0aCIsImhpZ2giLCJwYXJhbXMiLCJVUkxTZWFyY2hQYXJhbXMiLCJ3aW5kb3ciLCJsb2NhdGlvbiIsInNlYXJjaCIsInZhbHVlcyIsImdldCIsImhhcyIsInNob3ciLCJoaWRlIiwib3JpZ2luYWxWYWx1ZXMiLCJzbGlkZXIiLCJyYW5nZSIsInNsaWRlIiwiZXZlbnQiLCJ1aSIsInZhbCIsImF0dHIiLCJvbiIsInByZXZlbnREZWZhdWx0IiwiYXBwbHkiLCJfcHJvdG8iLCJwcm90b3R5cGUiLCJfdGhpcyQkc2xpZGVyJHNsaWRlciIsInNsaWRlTWluIiwic2xpZGVNYXgiLCJOdW1iZXIiLCJzZXQiLCJwYXRobmFtZSIsInRvU3RyaW5nIiwidGFyZ2V0IiwicHJvcCIsImN1ck1pbiIsImN1ck1heCIsImlzIiwibmV3TWluIiwibmV3TWF4Iiwic2VsZWN0b3IiLCJlYWNoIiwiaSIsImVsIiwiVXJsIiwidXJsVXRpbHMiLCJpbnN0YW50bG9hZEJpbmRlZCIsImFjdGlvbkJhciIsInJlbW92ZU1vZGVDbGFzcyIsImluZGV4IiwiY2xhc3NOYW1lIiwibWF0Y2giLCJqb2luIiwiQWN0aW9uQmFyIiwib3B0aW9ucyIsIm9uTW9kZUNoYW5nZSIsImluaXQiLCIkc29ydEJ5IiwiJGxpbWl0IiwiZmluZCIsIiRtb2RlIiwidXJsIiwicGFyc2UiLCJocmVmIiwicXVlcnkiLCJsaW1pdCIsIm1vZGUiLCJmaWx0ZXIiLCIkYm9keSIsImhhc0NsYXNzIiwicmVtb3ZlQ2xhc3MiLCJhZGRDbGFzcyIsInVuYmluZEV2ZW50cyIsImJpbmRFdmVudHMiLCJyZWluaXQiLCJuZXdPcHRpb25zIiwiZGVzdHJveSIsIm9mZiIsIiRhIiwicmVwbGFjZVBhcmFtcyIsImhpc3RvcnkiLCJwdXNoU3RhdGUiLCJkb2N1bWVudCIsInRpdGxlIiwiZm9ybWF0IiwiYnVpbGRRdWVyeVN0cmluZyIsImFjdGlvbkJhckZhY3RvcnkiLCJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJjIiwiR2VuZXJhdG9yIiwidSIsIk9iamVjdCIsImNyZWF0ZSIsIl9yZWdlbmVyYXRvckRlZmluZTIiLCJmIiwicCIsInkiLCJHIiwidiIsImEiLCJkIiwibCIsIlR5cGVFcnJvciIsImNhbGwiLCJkb25lIiwicmV0dXJuIiwiR2VuZXJhdG9yRnVuY3Rpb24iLCJHZW5lcmF0b3JGdW5jdGlvblByb3RvdHlwZSIsImdldFByb3RvdHlwZU9mIiwic2V0UHJvdG90eXBlT2YiLCJfX3Byb3RvX18iLCJkaXNwbGF5TmFtZSIsIl9yZWdlbmVyYXRvciIsInciLCJtIiwiZGVmaW5lUHJvcGVydHkiLCJfcmVnZW5lcmF0b3JEZWZpbmUiLCJfaW52b2tlIiwiZW51bWVyYWJsZSIsImNvbmZpZ3VyYWJsZSIsIndyaXRhYmxlIiwiYXN5bmNHZW5lcmF0b3JTdGVwIiwiUHJvbWlzZSIsInJlc29sdmUiLCJ0aGVuIiwiX2FzeW5jVG9HZW5lcmF0b3IiLCJhcmd1bWVudHMiLCJfbmV4dCIsIl90aHJvdyIsInV0aWxzIiwic3dhbCIsImV4dHJhY3RNb25leSIsImN1cnJlbmN5Rm9ybWF0IiwiZGVsYXkiLCJtcyIsInNldFRpbWVvdXQiLCJwcm9taXNlU2VyaWFsIiwiZnVuY3MiLCJyZWR1Y2UiLCJwcm9taXNlIiwiZnVuYyIsInJlc3VsdCIsIkFycmF5IiwiY29uY2F0IiwiQnVsa09yZGVyIiwiY29udGV4dCIsIml0ZW1Db3VudCIsInByb2dyZXNzQ3VycmVudCIsInByb2dyZXNzVG90YWwiLCJvblF1YW50aXR5Q2hhbmdlIiwib25RdWFudGl0eUJ1dHRvbkNsaWNrIiwib25Qcm9kdWN0QWRkZWQiLCJvbkFkZEFsbENsaWNrIiwib25DYXJ0UXR5Q2hhbmdlIiwib25Qcm9ncmVzc1BvcHVwQ2xvc2VDbGljayIsIiRwcm9ncmVzc1BvcHVwIiwiJHByb2dyZXNzQmFyIiwiJHByb2dyZXNzUG9wdXBDdXJyZW50IiwiJHByb2dyZXNzUG9wdXBBY3Rpb25zIiwiJHByb2dyZXNzUG9wdXBDbG9zZSIsImNhbGN1bGF0ZSIsImNhcnRJZCIsInVwZGF0ZVF0eUluQ2FydCIsImhpZGVQcm9ncmVzc1BvcHVwIiwic2hvd1Byb2dyZXNzUG9wdXAiLCJjc3MiLCJ1cGRhdGVQcm9ncmVzc1BvcHVwIiwic2hvd1Byb2dyZXNzUG9wdXBBY3Rpb25zIiwic2hvd1Byb2dyZXNzQmFyIiwiaGlkZVByb2dyZXNzQmFyIiwiZmlyZSIsInRleHQiLCJidWxrT3JkZXJFbnRlclF0eSIsImljb24iLCJhZGRBbGxQcm9kdWN0cyIsInByb2R1Y3RJZCIsIiR0YXJnZXQiLCJjdXJyZW50VGFyZ2V0IiwiJGlucHV0IiwiY2xvc2VzdCIsInF1YW50aXR5TWluIiwicGFyc2VJbnQiLCJxdWFudGl0eU1heCIsInF0eSIsImNsZWFyRXJyb3JNc2ciLCJpbnB1dCIsInJlbW92ZSIsIl90aGlzMiIsInRvdGFsIiwiY291bnQiLCJtb25leSIsIiRwcmljZSIsInByaWNlVmFsIiwicGFyc2VGbG9hdCIsInByaWNlRm10Iiwic3VidG90YWwiLCJNYXRoIiwicm91bmQiLCIkc3VidG90YWwiLCJodG1sIiwiX3RoaXMzIiwidmFsaWQiLCIkZWwiLCJidWxrT3JkZXJDaG9vc2VPcHRpb25zIiwiZmFkZUluIiwicHJvbWlzZXMiLCJmb3JtIiwicHVzaCIsIl9jYWxsZWUiLCJfY29udGV4dCIsImFkZFByb2R1Y3QiLCJ1cGRhdGVDYXJ0Q291bnRlciIsIl9hZGRQcm9kdWN0IiwiX2NhbGxlZTIiLCJfdGhpczQiLCJmb3JtRGF0YSIsIl9jb250ZXh0MiIsInVuZGVmaW5lZCIsIkZvcm1EYXRhIiwiYXBpIiwiY2FydCIsIml0ZW1BZGQiLCJlcnIiLCJyZXNwb25zZSIsIl9yZXNwb25zZSRkYXRhIiwiX3Jlc3BvbnNlJGRhdGEyIiwiZXJyb3JNZXNzYWdlIiwiZXJyb3IiLCJtaW5xdHkiLCJ0eHRNaW5RdHkiLCJyZXBsYWNlIiwibWF4cXR5IiwidHh0TWF4UXR5IiwidG1wIiwiY3JlYXRlRWxlbWVudCIsImlubmVySFRNTCIsImFsZXJ0IiwidGV4dENvbnRlbnQiLCJpbm5lclRleHQiLCJfeCIsIl94MiIsIl94MyIsIl90aGlzNSIsInF0eXMiLCJsaW5lSXRlbXMiLCJwaHlzaWNhbEl0ZW1zIiwiZm9yRWFjaCIsIml0ZW0iLCJxdWFudGl0eSIsImdldENvbnRlbnQiLCJ0ZW1wbGF0ZSIsInJlc3AiLCIkY2FydFF1YW50aXR5IiwiJGNhcnRDb3VudGVyIiwidHJpZ2dlciIsImJ1bGtPcmRlckZhY3RvcnkiLCIkc2VsZWN0b3IiLCJidWxrT3JkZXIiLCJNdXN0YWNoZSIsInNpbmdsZXRvbiIsImNvbXBhcmVMaXN0VG1wbCIsImNvbXBhcmVMaXN0SXRlbVRtcGwiLCJDb21wYXJlUHJvZHVjdHMiLCJhbmltYXRpb25UaW1lIiwicHJvZHVjdHMiLCJsb2FkUHJvZHVjdHNGcm9tTG9jYWxTdG9yYWdlIiwicmVuZGVyIiwiY29tcGFyZSIsImNvbXBhcmVBZGRvbkxhbmdfY29tcGFyZSIsImNsZWFyX2FsbCIsImNvbXBhcmVBZGRvbkxhbmdfY2xlYXJfYWxsIiwicmVuZGVySXRlbXMiLCJtYXAiLCJwcm9kdWN0IiwicmVuZGVySXRlbSIsImFwcGVuZCIsIiRwcm9kdWN0TGlzdCIsIiRjb21wYXJlQnV0dG9uIiwidXBkYXRlQ29tcGFyZVVybCIsImxvY2FsU3RvcmFnZSIsInMiLCJnZXRJdGVtIiwiSlNPTiIsInNhdmVQcm9kdWN0c1RvTG9jYWxTdG9yYWdlIiwic2V0SXRlbSIsInN0cmluZ2lmeSIsImlkIiwiaW1hZ2UiLCJhbHQiLCJyZW1vdmVQcm9kdWN0IiwidG9nZ2xlQ2xhc3MiLCJjbGVhckFsbFByb2R1Y3RzIiwiZmFkZU91dCIsInBhdGgiLCJ1cmxzIiwiYXNzaWduIiwicXVpY2tfdmlldyIsImNvbXBhcmVBZGRvbkxhbmdfcXVpY2tfdmlldyIsImNvbXBhcmVBZGRvbkxhbmdfcmVtb3ZlIiwiY29tcGFyZVByb2R1Y3RzIiwiUGFnZU1hbmFnZXIiLCJDYXRhbG9nUGFnZSIsIl9QYWdlTWFuYWdlciIsIl9pbmhlcml0c0xvb3NlIiwib25Tb3J0QnlTdWJtaXQiLCJxdWVyeVBhcmFtcyIsInNlcmlhbGl6ZUFycmF5IiwicGFyYW0iLCJuYW1lIiwicGFnZSIsImlzRGVmYXVsdFByZXZlbnRlZCIsImRlZmF1bHQiLCJob29rcyIsIm1vZGFsRmFjdG9yeSIsImNvbGxhcHNpYmxlRmFjdG9yeSIsIlZhbGlkYXRvcnMiLCJub2QiLCJpbml0U2hvcEJ5UHJpY2VTbGlkZXIiLCJGYWNldGVkU2VhcmNoIiwicmVxdWVzdE9wdGlvbnMiLCJjYWxsYmFjayIsImRlZmF1bHRPcHRpb25zIiwiYWNjb3JkaW9uVG9nZ2xlU2VsZWN0b3IiLCJibG9ja2VyU2VsZWN0b3IiLCJjbGVhckZhY2V0U2VsZWN0b3IiLCJjb21wb25lbnRTZWxlY3RvciIsImZhY2V0TmF2TGlzdFNlbGVjdG9yIiwicHJpY2VSYW5nZUVycm9yU2VsZWN0b3IiLCJwcmljZVJhbmdlRmllbGRzZXRTZWxlY3RvciIsInByaWNlUmFuZ2VGb3JtU2VsZWN0b3IiLCJwcmljZVJhbmdlTWF4UHJpY2VTZWxlY3RvciIsInByaWNlUmFuZ2VNaW5QcmljZVNlbGVjdG9yIiwic2hvd01vcmVUb2dnbGVTZWxlY3RvciIsImZhY2V0ZWRTZWFyY2hGaWx0ZXJJdGVtcyIsIm1vZGFsIiwibW9kYWxPcGVuIiwiX2V4dGVuZCIsImNvbGxhcHNlZEZhY2V0cyIsImNvbGxhcHNlZEZhY2V0SXRlbXMiLCJpbml0UHJpY2VWYWxpZGF0b3IiLCJpbml0UHJpY2VTbGlkZXIiLCJuYXZMaXN0IiwiY29sbGFwc2VGYWNldEl0ZW1zIiwiYWNjb3JkaW9uVG9nZ2xlIiwiJGFjY29yZGlvblRvZ2dsZSIsImNvbGxhcHNpYmxlIiwiaXNDb2xsYXBzZWQiLCJ0YXJnZXRJZCIsImNvbGxhcHNlQWxsRmFjZXRzIiwib25TdGF0ZUNoYW5nZSIsIm9uUG9wU3RhdGUiLCJvblRvZ2dsZUNsaWNrIiwib25BY2NvcmRpb25Ub2dnbGUiLCJvbkNsZWFyRmFjZXQiLCJvbkZhY2V0Q2xpY2siLCJvblJhbmdlU3VibWl0IiwiZmlsdGVyRmFjZXRJdGVtcyIsIm9uZSIsImluaXRGaW5kR2F0ZSIsImdldFVybCIsIl9ic193aWR0aCIsIndpZHRoIiwiZmluZEdhdGUiLCJzaG93TW9yZVVybCIsIm1pbldpZHRoUHJvbWlzZSIsImZpbmRNaW5XaWR0aFZhbHVlcyIsIl91cmwiLCIkbWluV2lkdGgiLCJnZXRQYWdlIiwic2hvd01vcmUiLCJsaXN0X2FsbCIsIm1heFdpZHRoUHJvbWlzZSIsImZpbmRNYXhXaWR0aFZhbHVlcyIsIiRtYXhXaWR0aCIsImFsbCIsIl9yZWYiLCJtaW5XaWR0aEFyciIsIm1heFdpZHRoQXJyIiwiZ29Ub1VybCIsInJlZnJlc2hWaWV3IiwiY29udGVudCIsInJlc3RvcmVDb2xsYXBzZWRGYWNldHMiLCJyZXN0b3JlQ29sbGFwc2VkRmFjZXRJdGVtcyIsInVwZGF0ZVZpZXciLCJ1cGRhdGVWaWV3Q2FsbGJhY2siLCJFcnJvciIsImV4cGFuZEZhY2V0SXRlbXMiLCIkbmF2TGlzdCIsIl93aXRob3V0IiwiaGFzTW9yZVJlc3VsdHMiLCJfdW5pb24iLCJ0b2dnbGVGYWNldEl0ZW1zIiwiaW5jbHVkZXMiLCJnZXRNb3JlRmFjZXRSZXN1bHRzIiwiZmFjZXQiLCJmYWNldFVybCIsIm9wZW4iLCJ1cGRhdGVDb250ZW50IiwiJGl0ZW1zIiwidG9Mb3dlckNhc2UiLCJlbGVtZW50IiwiaW5kZXhPZiIsImV4cGFuZEZhY2V0IiwiY29sbGFwc2VGYWNldCIsImNsb3NlIiwiJGFjY29yZGlvblRvZ2dsZXMiLCJleHBhbmRBbGxGYWNldHMiLCJfdGhpczYiLCJ2YWxpZGF0b3IiLCJzZWxlY3RvcnMiLCJlcnJvclNlbGVjdG9yIiwiZmllbGRzZXRTZWxlY3RvciIsImZvcm1TZWxlY3RvciIsIm1heFByaWNlU2VsZWN0b3IiLCJtaW5QcmljZVNlbGVjdG9yIiwic2V0TWluTWF4UHJpY2VWYWxpZGF0aW9uIiwidmFsaWRhdGlvbkVycm9yTWVzc2FnZXMiLCJwcmljZVJhbmdlVmFsaWRhdG9yIiwiX3RoaXM3IiwiJG5hdkxpc3RzIiwic2hvdWxkQ29sbGFwc2UiLCJfdGhpczgiLCJfdGhpczkiLCIkbWluTWF4RmFjZXRzIiwiJGxpbmsiLCJzdG9wUHJvcGFnYXRpb24iLCJ3aW5VcmwiLCIkdG9nZ2xlIiwiYXJlQWxsIiwiY29uc3RhbnRzIiwiVkFMSUQiLCJxdWVyeVBhcmFtc0FycmF5IiwiY3VycmVudFVybCIsInNlYXJjaFBhcmFtcyIsImxpbmtVcmwiLCJyZSIsInVwZGF0ZWRMaW5rVXJsIiwicmVwbGFjZVN0YXRlIiwiJGZhY2V0ZWRTZWFyY2giLCIkc2hvcEJ5UHJpY2UiLCJUUkFOU0xBVElPTlMiLCJpc1RyYW5zbGF0aW9uRGljdGlvbmFyeU5vdEVtcHR5IiwiZGljdGlvbmFyeSIsImtleXMiLCJjaG9vc2VBY3RpdmVEaWN0aW9uYXJ5IiwiY3JlYXRlVHJhbnNsYXRpb25EaWN0aW9uYXJ5IiwidmFsaWRhdGlvbkRpY3Rpb25hcnlKU09OIiwidmFsaWRhdGlvbkZhbGxiYWNrRGljdGlvbmFyeUpTT04iLCJ2YWxpZGF0aW9uRGVmYXVsdERpY3Rpb25hcnlKU09OIiwiYWN0aXZlRGljdGlvbmFyeSIsImxvY2FsaXphdGlvbnMiLCJ0cmFuc2xhdGlvbktleXMiLCJrZXkiLCJzcGxpdCIsInBvcCIsImFjYyIsInBhcnNlZCIsImhhc093blByb3BlcnR5IiwicmVtb3ZlUGFyYW1zIiwiZW5jb2RlUGFyYW0iLCJlbmNvZGVVUklDb21wb25lbnQiLCJjaGFyQ29kZUF0IiwiX3F1ZXJ5RGF0YSIsInF1ZXJ5RGF0YSIsIm91dCIsImlzQXJyYXkiLCJuZHgiLCJzdWJzdHJpbmciXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==
