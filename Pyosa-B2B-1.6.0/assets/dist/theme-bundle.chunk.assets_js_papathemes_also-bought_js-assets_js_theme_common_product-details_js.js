"use strict";
(self["webpackChunkpapathemes_beautify"] = self["webpackChunkpapathemes_beautify"] || []).push([["assets_js_papathemes_also-bought_js-assets_js_theme_common_product-details_js"],{

/***/ "./assets/js/papathemes/also-bought.js"
/*!*********************************************!*\
  !*** ./assets/js/papathemes/also-bought.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AlsoBought)
/* harmony export */ });
/* harmony import */ var lodash_extend__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/extend */ "./node_modules/lodash/extend.js");
/* harmony import */ var lodash_extend__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_extend__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _theme_common_collapsible__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../theme/common/collapsible */ "./assets/js/theme/common/collapsible.js");
/* harmony import */ var _theme_common_product_details__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../theme/common/product-details */ "./assets/js/theme/common/product-details.js");
/* harmony import */ var scroll_to_element__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! scroll-to-element */ "./node_modules/scroll-to-element/index.js");
/* harmony import */ var scroll_to_element__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(scroll_to_element__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils */ "./assets/js/papathemes/utils.js");
/* harmony import */ var _theme_global_modal__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../theme/global/modal */ "./assets/js/theme/global/modal.js");
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! sweetalert2 */ "./node_modules/sweetalert2/dist/sweetalert2.min.js");
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var mustache__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! mustache */ "./node_modules/mustache/mustache.min.js");
/* harmony import */ var mustache__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(mustache__WEBPACK_IMPORTED_MODULE_8__);
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");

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
function reportFormValidity(form) {
  var valid = true;
  if (form && form.checkValidity) {
    valid = form.checkValidity();
    if (!valid) {
      if (form.reportValidity) {
        form.reportValidity();
      } else {
        valid = true;
      }
    }
  }
  return valid;
}
var AlsoBought = /*#__PURE__*/function () {
  function AlsoBought(parentProductDetails, _temp) {
    var _ref = _temp === void 0 ? {} : _temp,
      _ref$thumbnailTemplat = _ref.thumbnailTemplate,
      thumbnailTemplate = _ref$thumbnailTemplat === void 0 ? "\n            <div class=\"productView-alsoBought-thumbnail-item {{#checked}}is-checked{{/checked}}\" data-thumbnail-product-id=\"{{id}}\">\n                <div class=\"productView-alsoBought-item-image\">\n                    <a class=\"productView-alsoBought-thumbnail-label\" href=\"{{url}}\" target=\"_blank\"><img class=\"lazyload\" src=\"{{loadingImg}}\" data-src=\"{{img}}\" alt=\"{{name}}\" title=\"{{name}}\"></a>\n                </div>\n            </div>\n        " : _ref$thumbnailTemplat,
      _ref$productDetailsTe = _ref.productDetailsTemplate,
      productDetailsTemplate = _ref$productDetailsTe === void 0 ? "\n            <div class=\"productView-alsoBought-item-inner\">\n                <div class=\"productView-alsoBought-item-check\">\n                    <div class=\"form-field\">\n                        <input\n                            class=\"form-checkbox\"\n                            type=\"checkbox\" \n                            name=\"productView-alsoBought-item-checkbox\"\n                            id=\"productView-alsoBought-item-checkbox-{{id}}\"\n                            value=\"{{id}}\"\n                            {{#checked}}checked{{/checked}}\n                            data-also-bought-checkbox>\n                        <label class=\"form-label {{#checked}}is-checked{{/checked}}\" for=\"productView-alsoBought-item-checkbox-{{id}}\">\n                            <div class=\"productView-alsoBought-item-title\">{{name}}</div>\n                            <div class=\"productView-alsoBought-item-price\">\n                                {{&loginPriceHtml}}\n                                {{&priceHtml}}\n                                {{&priceRangeHtml}}\n                            </div>\n\n                            {{&optionsToggleHtml}}\n                        </label>\n                    </div>\n                </div>\n                <div class=\"productView-alsoBought-item-form\" id=\"productView-alsoBought-item-form-{{id}}\" data-product-content>\n                    {{&formHtml}}\n                </div>\n            </div>\n        " : _ref$productDetailsTe,
      _ref$priceTemplate = _ref.priceTemplate,
      priceTemplate = _ref$priceTemplate === void 0 ? "\n            <div class=\"price-section-group price-section-group--{{taxClassPrefix}}\">\n                <!-- Sale price -->\n                <div class=\"price-section price-section--{{taxClassPrefix}} price-section--main\">\n                    <span class=\"price-label\" {{#nonSalePrice}}style=\"display: none;\"{{/nonSalePrice}}>\n                        {{priceLabel}}\n                    </span>\n                    <span class=\"price-now-label\" {{^nonSalePrice}}style=\"display: none;\"{{/nonSalePrice}}>\n                        {{salePriceLabel}}\n                    </span>\n                    <span data-product-price-{{taxDataPrefix}} class=\"price price--{{taxClassPrefix}} price--main\">{{price.formatted}}</span>\n                </div>\n                <!-- Non-sale price -->\n                <div class=\"price-section price-section--{{taxClassPrefix}} non-sale-price--{{taxClassPrefix}}\" {{^nonSalePrice}}style=\"display: none;\"{{/nonSalePrice}}>\n                    <span class=\"price-was-label\">{{nonSalePriceLabel}}</span>\n                    <span data-product-non-sale-price-{{taxDataPrefix}} class=\"price price--non-sale\">\n                        {{nonSalePrice.formatted}}\n                    </span>\n                </div>\n                <!-- Retail price -->\n                {{&retailPriceHtml}}\n                {{&taxLabelHtml}}\n            </div>\n        " : _ref$priceTemplate,
      _ref$priceRangeTempla = _ref.priceRangeTemplate,
      priceRangeTemplate = _ref$priceRangeTempla === void 0 ? "\n            <div class=\"price-section-group price-section-group--{{taxClassPrefix}}\">\n                <div class=\"price-section price-section--{{taxClassPrefix}} price-section--main\">\n                    <span class=\"price-label\">{{priceLabel}}</span>\n                    <span class=\"price-now-label\" style=\"display: none;\">{{salePriceLabel}}</span>\n                    <span data-product-price-{{taxDataPrefix}} class=\"price price--{{taxClassPrefix}} price--main\">{{priceRange.min.formatted}} - {{priceRange.max.formatted}}</span>\n                    {{&taxLabelHtml}}\n                </div>\n                <div class=\"price-section price-section--{{taxClassPrefix}} non-sale-price--{{taxClassPrefix}}\" style=\"display: none;\">\n                    <span class=\"price-was-label\">{{nonSalePriceLabel}}</span>\n                    <span data-product-non-sale-price-{{taxDataPrefix}} class=\"price price--non-sale\">\n                        {{nonSalePrice.formatted}}\n                    </span>\n                </div>\n                {{&retailPriceRangeHtml}}\n                {{&retailPriceHtml}}\n            </div>\n        " : _ref$priceRangeTempla,
      _ref$taxLabelTemplate = _ref.taxLabelTemplate,
      taxLabelTemplate = _ref$taxLabelTemplate === void 0 ? "\n            <abbr title=\"{{title}}\">{{text}}</abbr>\n        " : _ref$taxLabelTemplate,
      _ref$retailPriceRange = _ref.retailPriceRangeTemplate,
      retailPriceRangeTemplate = _ref$retailPriceRange === void 0 ? "\n            <div class=\"price-section price-section--{{taxClassPrefix}} rrp-price--{{taxClassPrefix}}\">\n                {{retailPriceLabel}}\n                <span data-product-rrp-price-{{taxDataPrefix}} class=\"price price--rrp\">{{retailPriceRange.min.with_tax.formatted}} - {{retailPriceRange.max.with_tax.formatted}}</span>\n            </div>\n        " : _ref$retailPriceRange,
      _ref$retailPriceTempl = _ref.retailPriceTemplate,
      retailPriceTemplate = _ref$retailPriceTempl === void 0 ? "\n            <div class=\"price-section price-section--{{taxClassPrefix}} rrp-price--{{taxClassPrefix}}\" {{^retailPrice}}style=\"display: none;{{/retailPrice}}\">\n                {{retailPriceLabel}}\n                <span data-product-rrp-{{taxDataPrefix}} class=\"price price--rrp\">\n                    {{retailPrice.formatted}}\n                </span>\n            </div>\n        " : _ref$retailPriceTempl,
      _ref$loginPriceTempla = _ref.loginPriceTemplate,
      loginPriceTemplate = _ref$loginPriceTempla === void 0 ? "\n            <a class=\"price--login\" href=\"{{loginUrl}}\" translate>{{loginForPriceTxt}}</a>\n        " : _ref$loginPriceTempla,
      _ref$optionsToggleTem = _ref.optionsToggleTemplate,
      optionsToggleTemplate = _ref$optionsToggleTem === void 0 ? "\n            <div class=\"productView-alsoBought-item-formToggle\"><a href=\"#productView-alsoBought-item-form-{{id}}\" data-options-collapsible>{{chooseOptionsTxt}} <i aria-hidden=\"true\" class=\"icon\"><svg><use xlink:href=\"#icon-chevron-down\"></use></svg></i></a></div>\n        " : _ref$optionsToggleTem,
      _ref$simpleFormTempla = _ref.simpleFormTemplate,
      simpleFormTemplate = _ref$simpleFormTempla === void 0 ? "\n            <form class=\"form form--addToCart\" method=\"post\" action=\"{{addToCartUrl}}\" enctype=\"multipart/form-data\" data-cart-item-add>\n                <input type=\"hidden\" name=\"action\" value=\"add\">\n                <input type=\"hidden\" name=\"product_id\" value=\"{{id}}\"/>\n                <input type=\"hidden\" name=\"qty[]\" value=\"{{qty}}\"/>\n            </form>\n        " : _ref$simpleFormTempla,
      _ref$loadingTemplate = _ref.loadingTemplate,
      loadingTemplate = _ref$loadingTemplate === void 0 ? "\n            <div class=\"loading\"><img src=\"{{loadingImg}}\" alt=\"loading\"/></div>\n        " : _ref$loadingTemplate,
      _ref$templateCustomTa = _ref.templateCustomTags,
      templateCustomTags = _ref$templateCustomTa === void 0 ? null : _ref$templateCustomTa;
    this.parentProductDetails = parentProductDetails;
    this.thumbnailTemplate = thumbnailTemplate;
    this.productDetailsTemplate = productDetailsTemplate;
    this.priceTemplate = priceTemplate;
    this.priceRangeTemplate = priceRangeTemplate;
    this.taxLabelTemplate = taxLabelTemplate;
    this.retailPriceRangeTemplate = retailPriceRangeTemplate;
    this.retailPriceTemplate = retailPriceTemplate;
    this.loginPriceTemplate = loginPriceTemplate;
    this.optionsToggleTemplate = optionsToggleTemplate;
    this.simpleFormTemplate = simpleFormTemplate;
    this.loadingTemplate = loadingTemplate;
    this.templateCustomTags = templateCustomTags;
    this.context = this.parentProductDetails.context;
    this.numberTexts = this.context.txtAlsoBoughtNumberArray.split(',');
    this.allNumberTexts = this.context.txtAlsoBoughtAllNumberArray.split(',');
    this.$alsoBoughtEl = $('[data-also-bought]', parentProductDetails.$productViewScope);
    this.config = this.$alsoBoughtEl.data('alsoBought') || {};
    this.moneyWithTax = this.config.samplePriceWithTax ? (0,_utils__WEBPACK_IMPORTED_MODULE_5__.extractMoney)(this.config.samplePriceWithTax, this.context.money) : null;
    this.moneyWithoutTax = this.config.samplePriceWithoutTax ? (0,_utils__WEBPACK_IMPORTED_MODULE_5__.extractMoney)(this.config.samplePriceWithoutTax, this.context.money) : null;

    // try to guess any price on the page
    this.moneyFallback = this.moneyWithTax || this.moneyWithoutTax
    // is default currency?
    || (this.context.activeCurrencyCode && this.context.activeCurrencyCode === this.context.defaultCurrencyCode ? this.context.money : null)
    // any price on the page
    || $('[data-product-price-without-tax], [data-product-price-with-tax]').get().reduce(function (_money, el) {
      return _money || (0,_utils__WEBPACK_IMPORTED_MODULE_5__.extractMoney)($(el).text());
    }, null)
    // use currency code
    || (this.context.activeCurrencyCode ? Object.assign({}, this.context.money, {
      currency_token: " " + this.context.activeCurrencyCode + " "
    }) : this.context.money);
    this.products = [];
    this.productNodes = [];
    this.onAddAllButtonClick = this.onAddAllButtonClick.bind(this);
    this.onAddSelectedButtonClick = this.onAddSelectedButtonClick.bind(this);
    var thumbSize = this.context.alsobought_thumbnail_size.split('x');
    this.thumbnailWidth = Number(thumbSize[0]) || 100;
    this.thumbnailHeight = Number(thumbSize[1]) || 100;
    this.retrieveAlsoBoughtProducts();
    $('[data-add-all]', this.$alsoBoughtEl).on('click', this.onAddAllButtonClick);
    $('[data-add-selected]', this.$alsoBoughtEl).on('click', this.onAddSelectedButtonClick);
  }
  var _proto = AlsoBought.prototype;
  _proto.currencyFormat = function currencyFormat(value) {
    return (0,_utils__WEBPACK_IMPORTED_MODULE_5__.currencyFormat)(value, (this.config.includeTax ? this.moneyWithTax : this.moneyWithoutTax) || this.moneyFallback);
  };
  _proto.retrieveAlsoBoughtProducts = function retrieveAlsoBoughtProducts() {
    var _this = this;
    var $thumbnails = $('[data-thumbnails]', this.$alsoBoughtEl);
    var options = {
      template: {
        details: 'papathemes/also-bought/product-details',
        thumbnail: 'papathemes/also-bought/product-thumbnail'
      }
    };
    var $productEls = $('[data-product-id]', this.$alsoBoughtEl).not('[data-parent-product]');
    var productIds = $productEls.get().map(function (el) {
      return $(el).data('productId');
    });
    if ($productEls.length > 0) {
      // papathemes-beautify: have not received report and test this issue yet, so comment out for now!
      // this.$alsoBoughtEl.before('<div><!-- Fix Safari --></div>'); // Fix Also Bought displays overlapping the product image on Safari
      this.$alsoBoughtEl.removeClass('u-hiddenVisually');
      $.ajax({
        url: '/graphql',
        method: 'POST',
        data: JSON.stringify({
          query: "\n                        query (\n                            $productIds: [Int!],\n                            $productsCount: Int,\n                            " + (!this.config.requireLogin ? "\n                                $includeTax: Boolean,\n                                $currencyCode: currencyCode,\n                            " : '') + "\n                                $imgWidth: Int!,\n                            $imgHeight: Int!\n                        ) {\n                            site {\n                                products (\n                                    entityIds: $productIds,\n                                    first: $productsCount,\n                                    hideOutOfStock: true\n                                ) {\n                                    edges {\n                                        node {\n                                            entityId\n                                            name\n                                            path\n                                            addToCartUrl\n                                            minPurchaseQuantity\n                                            defaultImage {\n                                                url (\n                                                    width: $imgWidth,\n                                                    height: $imgHeight\n                                                )\n                                            }\n                                            availabilityV2 {\n                                                status\n                                                ... on ProductUnavailable {\n                                                    message\n                                                }\n                                            }\n                                            " + (!this.config.requireLogin ? "\n                                                prices (\n                                                    includeTax: $includeTax,\n                                                    currencyCode: $currencyCode\n                                                ) {\n                                                    price {\n                                                        ...MoneyFields\n                                                    }\n                                                    salePrice {\n                                                        ...MoneyFields\n                                                    }\n                                                    basePrice {\n                                                        ...MoneyFields\n                                                    }\n                                                    retailPrice {\n                                                        ...MoneyFields\n                                                    }\n                                                    mapPrice {\n                                                        ...MoneyFields\n                                                    }\n                                                    priceRange {\n                                                        ...MoneyRangeFields\n                                                    }\n                                                    retailPriceRange {\n                                                        ...MoneyRangeFields\n                                                    }\n                                                }\n                                            " : '') + "\n                                            productOptions (\n                                                first: 1\n                                            ) {\n                                                edges {\n                                                    node {\n                                                        entityId\n                                                        displayName\n                                                    }\n                                                }\n                                            }\n                                        }\n                                    }\n                                }\n                            }\n                        }\n                        " + (!this.config.requireLogin ? "\n                            fragment MoneyFields on Money {\n                                value\n                                currencyCode\n                            }\n                            fragment MoneyRangeFields on MoneyRange {\n                                min {\n                                    ...MoneyFields\n                                }\n                                max {\n                                    ...MoneyFields\n                                }\n                            }\n                        " : '') + "\n                    ",
          variables: {
            productIds: productIds,
            productsCount: productIds.length,
            includeTax: this.config.includeTax,
            currencyCode: this.context.activeCurrencyCode,
            imgWidth: this.thumbnailWidth,
            imgHeight: this.thumbnailHeight
          }
        }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': "Bearer " + this.context.graphQLToken
        },
        xhrFields: {
          withCredentials: true
        },
        success: function success(resp) {
          resp.data.site.products.edges.forEach(function (_ref2) {
            var node = _ref2.node;
            // Don't show this product if it's unavailable
            if (node.availabilityV2 && node.availabilityV2.status === 'Unavailable') {
              return;
            }
            _this.productNodes.push(node);
            var id = node.entityId;
            var name = node.name;
            var url = node.path;
            var addToCartUrl = node.addToCartUrl;
            var qty = node.minPurchaseQuantity || 1;
            var loadingImg = _this.context.loadingImg;
            var img = node.defaultImage.url || _this.context.defaultProductImage;
            var $productEl = $productEls.filter("[data-product-id=\"" + id + "\"]");
            var taxClassPrefix = _this.config.includeTax ? 'withTax' : 'withoutTax';
            var taxDataPrefix = _this.config.includeTax ? 'with-tax' : 'without-tax';
            var priceLabel = _this.context.pdp_price_label;
            var salePriceLabel = _this.context.pdp_sale_price_label;
            var nonSalePriceLabel = _this.context.pdp_non_sale_price_label;
            var retailPriceLabel = _this.context.pdp_retail_price_label;
            var chooseOptionsTxt = _this.context.chooseOptionsTxt;
            var loginForPriceTxt = _this.context.loginForPriceTxt;
            var loginUrl = _this.context.loginUrl || '/login.php';
            var checked = _this.context.alsobought_checked;
            var price = !_this.config.requireLogin && node.prices.price ? {
              formatted: _this.currencyFormat(node.prices.price.value)
            } : null;
            var nonSalePrice = !_this.config.requireLogin && node.prices.basePrice && node.prices.price && node.prices.basePrice.value !== node.prices.price.value ? {
              formatted: _this.currencyFormat(node.prices.basePrice.value)
            } : null;
            var retailPrice = !_this.config.requireLogin && node.prices.retailPrice ? {
              formatted: _this.currencyFormat(node.prices.retailPrice.value)
            } : null;
            var priceRange = !_this.config.requireLogin && node.prices.priceRange && node.prices.priceRange.min.value != node.prices.priceRange.max.value ? {
              min: {
                formatted: _this.currencyFormat(node.prices.priceRange.min.value)
              },
              max: {
                formatted: _this.currencyFormat(node.prices.priceRange.max.value)
              }
            } : null;
            var retailPriceRange = !_this.config.requireLogin && node.prices.retailPriceRange && node.prices.retailPriceRange.min.value != node.prices.retailPriceRange.max.value ? {
              min: {
                formatted: _this.currencyFormat(node.prices.retailPriceRange.min.value)
              },
              max: {
                formatted: _this.currencyFormat(node.prices.retailPriceRange.max.value)
              }
            } : null;
            var loginPriceHtml = _this.config.requireLogin ? mustache__WEBPACK_IMPORTED_MODULE_8___default().render(_this.loginPriceTemplate, {
              loginUrl: loginUrl,
              loginForPriceTxt: loginForPriceTxt
            }, null, _this.templateCustomTags) : '';
            var taxLabelHtml = _this.config.showTaxLabel ? mustache__WEBPACK_IMPORTED_MODULE_8___default().render(_this.taxLabelTemplate, {
              title: _this.config.includeTax ? _this.context.includingTaxTxt : _this.context.excludingTaxTxt,
              text: _this.config.includeTax ? _this.context.priceWithTaxTxt : _this.context.priceWithoutTaxTxt
            }, null, _this.templateCustomTags) : '';
            var retailPriceRangeHtml = retailPriceRange ? mustache__WEBPACK_IMPORTED_MODULE_8___default().render(_this.retailPriceRangeTemplate, {
              taxClassPrefix: taxClassPrefix,
              taxDataPrefix: taxDataPrefix,
              retailPriceLabel: retailPriceLabel,
              retailPriceRange: retailPriceRange
            }, null, _this.templateCustomTags) : '';
            var retailPriceHtml = !retailPriceRange ? mustache__WEBPACK_IMPORTED_MODULE_8___default().render(_this.retailPriceTemplate, {
              taxClassPrefix: taxClassPrefix,
              taxDataPrefix: taxDataPrefix,
              retailPriceLabel: retailPriceLabel,
              retailPrice: retailPrice
            }, null, _this.templateCustomTags) : '';
            var priceRangeHtml = priceRange ? mustache__WEBPACK_IMPORTED_MODULE_8___default().render(_this.priceRangeTemplate, {
              taxClassPrefix: taxClassPrefix,
              taxDataPrefix: taxDataPrefix,
              priceLabel: priceLabel,
              salePriceLabel: salePriceLabel,
              nonSalePriceLabel: nonSalePriceLabel,
              priceRange: priceRange,
              nonSalePrice: nonSalePrice,
              taxLabelHtml: taxLabelHtml,
              retailPriceRangeHtml: retailPriceRangeHtml,
              retailPriceHtml: retailPriceHtml
            }, null, _this.templateCustomTags) : '';
            var optionsToggleHtml = node.productOptions.edges.length > 0 ? mustache__WEBPACK_IMPORTED_MODULE_8___default().render(_this.optionsToggleTemplate, {
              id: id,
              chooseOptionsTxt: chooseOptionsTxt
            }, null, _this.templateCustomTags) : '';
            var priceHtml = !_this.config.requireLogin && !priceRange ? mustache__WEBPACK_IMPORTED_MODULE_8___default().render(_this.priceTemplate, {
              taxClassPrefix: taxClassPrefix,
              taxDataPrefix: taxDataPrefix,
              priceLabel: priceLabel,
              salePriceLabel: salePriceLabel,
              nonSalePriceLabel: nonSalePriceLabel,
              price: price,
              nonSalePrice: nonSalePrice,
              taxLabelHtml: taxLabelHtml,
              retailPriceHtml: retailPriceHtml
            }, null, _this.templateCustomTags) : '';
            var formHtml = node.productOptions.edges.length === 0 ? mustache__WEBPACK_IMPORTED_MODULE_8___default().render(_this.simpleFormTemplate, {
              id: id,
              addToCartUrl: addToCartUrl,
              qty: qty
            }, null, _this.templateCustomTags) : '';
            var detailsHtml = mustache__WEBPACK_IMPORTED_MODULE_8___default().render(_this.productDetailsTemplate, {
              id: id,
              name: name,
              loginPriceHtml: loginPriceHtml,
              priceHtml: priceHtml,
              priceRangeHtml: priceRangeHtml,
              optionsToggleHtml: optionsToggleHtml,
              formHtml: formHtml,
              checked: checked
            }, null, _this.templateCustomTags);
            var thumbnailHtml = $(mustache__WEBPACK_IMPORTED_MODULE_8___default().render(_this.thumbnailTemplate, {
              id: id,
              name: name,
              url: url,
              loadingImg: loadingImg,
              img: img,
              checked: checked
            }, null, _this.templateCustomTags));
            $productEl.append(detailsHtml);
            $thumbnails.append(thumbnailHtml);

            // load simple product details
            if (node.productOptions.edges.length === 0) {
              var product = new _theme_common_product_details__WEBPACK_IMPORTED_MODULE_3__["default"]($productEl, lodash_extend__WEBPACK_IMPORTED_MODULE_0___default()(_this.context, {
                enableAlsoBought: false
              }));

              // listen price change
              product.$scope.on('price-change', function () {
                return _this.updateTotalPrice();
              });

              // store the product object for later use
              _this.products.push(product);
              $productEl.data('productDetails', product);
            }

            // init foundation collapsible
            var collapsibleArray = (0,_theme_common_collapsible__WEBPACK_IMPORTED_MODULE_2__["default"])('[data-options-collapsible]', {
              $context: $productEl
            });
            collapsibleArray.forEach(function (collapsible) {
              _this.fixCollapsibleADA(collapsible);
              collapsible.$toggle.on('toggle.collapsible', function () {
                return _this.fixCollapsibleADA(collapsible);
              });
            });

            // bind events
            $productEl.find('[data-also-bought-checkbox]').on('change', _this.onAlsoBoughtCheckboxChange.bind(_this, $productEl));
            $productEl.find('[data-options-collapsible]').on(_theme_common_collapsible__WEBPACK_IMPORTED_MODULE_2__.CollapsibleEvents.open, _this.onOptionsOpen.bind(_this, $productEl));
            _this.updateTotalPrice();
            _this.updateAddSelectedToCartButton();
          });
        }
      });

      // init parent product item
      var $parentProductEl = $('[data-parent-product]', this.$alsoBoughtEl);
      var collapsibleArray = (0,_theme_common_collapsible__WEBPACK_IMPORTED_MODULE_2__["default"])('[data-options-collapsible]', {
        $context: $parentProductEl
      });
      collapsibleArray.forEach(function (collapsible) {
        _this.fixCollapsibleADA(collapsible);
        collapsible.$toggle.on('toggle.collapsible', function () {
          return _this.fixCollapsibleADA(collapsible);
        });
      });
      $('[data-also-bought-checkbox]', $parentProductEl).on('change', this.onAlsoBoughtCheckboxChange.bind(this, $parentProductEl));

      // listen parent product price change
      this.parentProductDetails.$scope.on('price-change', function () {
        return _this.updateTotalPrice();
      });
    }
  };
  _proto.updateTotalPrice = function updateTotalPrice() {
    var _this2 = this;
    // stop showing total price if require login
    if (this.config.requireLogin) {
      return;
    }
    var productIds = $('[data-also-bought-checkbox]:checked', this.$alsoBoughtEl).get().map(function (el) {
      return $(el).val();
    });
    var priceById = Object.assign({}, this.productNodes.filter(function (node) {
      return node.prices && node.prices.price;
    }).reduce(function (_priceById, node) {
      var _node$entityId, _Object$assign;
      return Object.assign({}, _priceById, (_Object$assign = {}, _Object$assign[node.entityId] = (_node$entityId = {}, _node$entityId[_this2.config.includeTax ? 'with_tax' : 'without_tax'] = {
        value: node.prices.price.value,
        formatted: _this2.currencyFormat(node.prices.price.value)
      }, _node$entityId), _Object$assign));
    }, {}), this.products.filter(function (product) {
      return product.price && product.productId;
    }).reduce(function (_priceById, product) {
      var _Object$assign2;
      return Object.assign({}, _priceById, (_Object$assign2 = {}, _Object$assign2[product.productId] = product.price, _Object$assign2));
    }, {}));

    // merge productNodes & product details objects
    var products = Object.keys(priceById).map(function (productId) {
      return {
        productId: productId,
        price: priceById[productId]
      };
    });
    var total = [this.parentProductDetails].concat(products).filter(function (product) {
      return productIds.indexOf(product.productId) > -1;
    }).reduce(function (_ref3, _ref4) {
      var _ref3$with_tax = _ref3.with_tax,
        with_tax = _ref3$with_tax === void 0 ? 0 : _ref3$with_tax,
        _ref3$without_tax = _ref3.without_tax,
        without_tax = _ref3$without_tax === void 0 ? 0 : _ref3$without_tax,
        money_with_tax = _ref3.money_with_tax,
        money_without_tax = _ref3.money_without_tax;
      var price = _ref4.price;
      return {
        with_tax: price && price.with_tax ? with_tax + price.with_tax.value : null,
        without_tax: price && price.without_tax ? without_tax + price.without_tax.value : null,
        money_with_tax: money_with_tax || (price && price.with_tax ? (0,_utils__WEBPACK_IMPORTED_MODULE_5__.extractMoney)(price.with_tax.formatted, _this2.context.money) : null),
        money_without_tax: money_without_tax || (price && price.without_tax ? (0,_utils__WEBPACK_IMPORTED_MODULE_5__.extractMoney)(price.without_tax.formatted, _this2.context.money) : null)
      };
    }, {});
    var $withTax = $('[data-total-with-tax]', this.$alsoBoughtEl);
    var $withoutTax = $('[data-total-without-tax]', this.$alsoBoughtEl);
    if (total.with_tax) {
      $('[data-price]', $withTax).html(this.currencyFormat(total.with_tax, total.money_with_tax));
      $withTax.show();
      if (total.without_tax) {
        $('[data-tax-label]', $withTax).show();
      } else {
        $('[data-tax-label]', $withTax).hide();
      }
    } else {
      $withTax.hide();
    }
    if (total.without_tax) {
      $('[data-price]', $withoutTax).html(this.currencyFormat(total.without_tax, total.money_without_tax));
      $withoutTax.show();
      if (total.with_tax) {
        $('[data-tax-label]', $withoutTax).show();
      } else {
        $('[data-tax-label]', $withoutTax).hide();
      }
    } else {
      $withoutTax.hide();
    }
  };
  _proto.fixCollapsibleADA = function fixCollapsibleADA(collapsible) {
    if (collapsible.isCollapsed) {
      collapsible.$target.find('form, input, select, textarea, button').attr('tabindex', '-1');
    } else {
      collapsible.$target.find('form, input, select, textarea, button').removeAttr('tabindex');
    }
  };
  _proto.onAddAllButtonClick = function onAddAllButtonClick(e) {
    e.preventDefault();
    $('[data-also-bought-checkbox]', this.$alsoBoughtEl).prop('checked', true).trigger('change');
  };
  _proto.onAddSelectedButtonClick = function onAddSelectedButtonClick(e) {
    e.preventDefault();
    this.addSelectedProductsToCart();
  };
  _proto.onAlsoBoughtCheckboxChange = function onAlsoBoughtCheckboxChange($productEl, e) {
    var $cb = $(e.target);
    var $toggle = $productEl.find('[data-options-collapsible]').first();
    var $label = $("label[for=\"" + $cb.attr('id') + "\"]", this.$alsoBoughtEl);
    var $thumb = $("[data-thumbnail-product-id=\"" + $productEl.data('productId') + "\"]", this.$alsoBoughtEl);

    // open (close) product options form if checkbox is checked (unchecked)
    if ($cb.prop('checked')) {
      $label.addClass('is-checked');
      $thumb.addClass('is-checked');
      if (!$toggle.hasClass('is-open')) {
        $toggle.trigger('click');
      }
    } else {
      $label.removeClass('is-checked');
      $thumb.removeClass('is-checked');
      if ($toggle.hasClass('is-open')) {
        $toggle.trigger('click');
      }
    }
    this.updateTotalPrice();
    this.updateAddSelectedToCartButton();
  };
  _proto.onOptionsOpen = function onOptionsOpen($productEl) {
    if ($productEl.data('productDetails')) {
      return;
    }
    this.loadProductDetails($productEl);
  };
  _proto.loadProductDetails = /*#__PURE__*/function () {
    var _loadProductDetails = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee($productEl) {
      var _this3 = this;
      var productId, $content;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            productId = $productEl.data('productId');
            $content = $productEl.find('[data-product-content]');
            $content.html(mustache__WEBPACK_IMPORTED_MODULE_8___default().render(this.loadingTemplate, {
              loadingImg: this.context.loadingImg
            }, null, this.templateCustomTags));
            _context.n = 1;
            return new Promise(function (resolve) {
              _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__["default"].api.product.getById(productId, {
                template: 'papathemes/also-bought/product-details'
              }, function (err, resp) {
                if (err || !resp) {
                  return;
                }
                $content.html($(resp).html());
                var product = new _theme_common_product_details__WEBPACK_IMPORTED_MODULE_3__["default"]($productEl, lodash_extend__WEBPACK_IMPORTED_MODULE_0___default()(_this3.context, {
                  enableAlsoBought: false
                }), null, true);

                // listen price change
                product.$scope.on('price-change', function () {
                  return _this3.updateTotalPrice();
                });

                // store the product object for later use
                _this3.products.push(product);
                $productEl.data('productDetails', product);
                _this3.updateTotalPrice();
                resolve();
              });
            });
          case 1:
            return _context.a(2);
        }
      }, _callee, this);
    }));
    function loadProductDetails(_x) {
      return _loadProductDetails.apply(this, arguments);
    }
    return loadProductDetails;
  }();
  _proto.updateAddSelectedToCartButton = function updateAddSelectedToCartButton() {
    var $all = $('[data-also-bought-checkbox]', this.$alsoBoughtEl);
    var $checked = $all.filter(':checked');
    var $btns = $('[data-buttons]', this.$alsoBoughtEl);
    if ($checked.length > 0) {
      var str = $checked.length === $all.length ? $checked.length <= this.allNumberTexts.length ? this.allNumberTexts[$checked.length - 1] : $checked.length : $checked.length <= this.numberTexts.length ? this.numberTexts[$checked.length - 1] : $checked.length;
      var $btn = $('[data-add-selected]', this.$alsoBoughtEl);
      var text = String($btn.data('originalText') || $btn.html());
      $btn.data('originalText', text).html(text.replace('%str%', str));
      $btns.addClass('show');
    } else {
      $btns.removeClass('show');
    }
  }

  // No longer used. Keep for other third-party scripts compatibility.
  /**
   * Promise to Call after the parent product is added to add also-bought products.
   */;
  _proto.parentProductAddedToCart =
  /*#__PURE__*/
  function () {
    var _parentProductAddedToCart = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var _this4 = this;
      var promises, success;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            // console.log('parent product added');
            promises = [];
            success = true;
            this.products.forEach(function (product) {
              if (product.$scope.find('[data-also-bought-checkbox]:checked').length > 0) {
                promises.push(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
                  var _t;
                  return _regenerator().w(function (_context2) {
                    while (1) switch (_context2.p = _context2.n) {
                      case 0:
                        _context2.p = 0;
                        _context2.n = 1;
                        return _this4.addProductToCart(product);
                      case 1:
                        _context2.n = 2;
                        return delay(1000);
                      case 2:
                        _context2.n = 4;
                        break;
                      case 3:
                        _context2.p = 3;
                        _t = _context2.v;
                        success = false;
                      case 4:
                        return _context2.a(2);
                    }
                  }, _callee2, null, [[0, 3]]);
                })));
              }
            });
            _context3.n = 1;
            return promiseSerial(promises);
          case 1:
            return _context3.a(2, success);
        }
      }, _callee3, this);
    }));
    function parentProductAddedToCart() {
      return _parentProductAddedToCart.apply(this, arguments);
    }
    return parentProductAddedToCart;
  }();
  _proto.addSelectedProductsToCart = /*#__PURE__*/function () {
    var _addSelectedProductsToCart = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
      var productIds, results, success, _yield$this$parentPro, err, resp, errorMsg, $productEls, i, productId, $productEl, product, _yield$product$addPro, _err, _resp, _errorMsg, $toggle, _results$, _product, _resp2, modal;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            productIds = $('[data-also-bought-checkbox]:checked', this.$alsoBoughtEl).get().map(function (el) {
              return $(el).val();
            });
            results = [];
            success = true; // add parent product to cart
            if (!(productIds.indexOf(this.parentProductDetails.productId) > -1)) {
              _context4.n = 4;
              break;
            }
            success = reportFormValidity(this.parentProductDetails.$form.get(0));
            if (!success) {
              _context4.n = 4;
              break;
            }
            _context4.n = 1;
            return this.parentProductDetails.addProductToCartAsync();
          case 1:
            _yield$this$parentPro = _context4.v;
            err = _yield$this$parentPro[0];
            resp = _yield$this$parentPro[1];
            errorMsg = err || resp.data.error;
            if (!errorMsg) {
              _context4.n = 3;
              break;
            }
            _context4.n = 2;
            return sweetalert2__WEBPACK_IMPORTED_MODULE_7___default()({
              text: errorMsg,
              type: 'error'
            });
          case 2:
            success = false;
            _context4.n = 4;
            break;
          case 3:
            results.push({
              product: this.parentProductDetails,
              resp: resp
            });
            $("[data-also-bought-checkbox][value=\"" + this.parentProductDetails.productId + "\"]", this.$alsoBoughtEl).prop('checked', false).trigger('change');
          case 4:
            $productEls = $('[data-product-id]', this.$alsoBoughtEl).not('[data-parent-product]');
            i = 0;
          case 5:
            if (!(i < productIds.length && success)) {
              _context4.n = 16;
              break;
            }
            productId = productIds[i];
            if (!(!productId || productId == this.parentProductDetails.productId)) {
              _context4.n = 6;
              break;
            }
            return _context4.a(3, 15);
          case 6:
            $productEl = $productEls.filter("[data-product-id=\"" + productId + "\"]");
            if (!($productEl.length === 0)) {
              _context4.n = 7;
              break;
            }
            return _context4.a(3, 15);
          case 7:
            if ($productEl.data('productDetails')) {
              _context4.n = 8;
              break;
            }
            _context4.n = 8;
            return this.loadProductDetails($productEl);
          case 8:
            product = $productEl.data('productDetails');
            if (product) {
              _context4.n = 9;
              break;
            }
            return _context4.a(3, 15);
          case 9:
            success = reportFormValidity(product.$form.get(0));
            if (!success) {
              _context4.n = 14;
              break;
            }
            _context4.n = 10;
            return product.addProductToCartAsync();
          case 10:
            _yield$product$addPro = _context4.v;
            _err = _yield$product$addPro[0];
            _resp = _yield$product$addPro[1];
            _errorMsg = _err || _resp.data.error;
            if (!_errorMsg) {
              _context4.n = 12;
              break;
            }
            _context4.n = 11;
            return sweetalert2__WEBPACK_IMPORTED_MODULE_7___default()({
              text: _errorMsg,
              type: 'error'
            });
          case 11:
            success = false;
            _context4.n = 13;
            break;
          case 12:
            results.push({
              product: product,
              resp: _resp
            });
            $('[data-also-bought-checkbox]', product.$scope).prop('checked', false).trigger('change');
            if (!(i < productIds.length - 1)) {
              _context4.n = 13;
              break;
            }
            _context4.n = 13;
            return delay(200);
          case 13:
            _context4.n = 15;
            break;
          case 14:
            // open the product form
            $toggle = $('[data-options-collapsible]', product.$scope);
            if (!$toggle.hasClass('is-open')) {
              $toggle.trigger('click');
            }
          case 15:
            i++;
            _context4.n = 5;
            break;
          case 16:
            if (results.length > 0) {
              _results$ = results[0], _product = _results$.product, _resp2 = _results$.resp; // Open preview modal and update content
              if (_product.previewModal) {
                // Supermarket OBPS Mod
                modal = (0,_theme_global_modal__WEBPACK_IMPORTED_MODULE_6__.defaultModal)();
                modal.close();
                if (this.context.add_to_cart_popup !== 'hide') {
                  _product.previewModal.open();
                }
                _product.updateCartContent(_product.previewModal, _resp2.data.cart_item.id);
              } else {
                // if no modal, redirect to the cart page
                this.redirectTo(_resp2.data.cart_item.cart_url || this.context.urls.cart);
              }
            }
          case 17:
            return _context4.a(2);
        }
      }, _callee4, this);
    }));
    function addSelectedProductsToCart() {
      return _addSelectedProductsToCart.apply(this, arguments);
    }
    return addSelectedProductsToCart;
  }();
  _proto.addProductToCart = function addProductToCart(product) {
    return new Promise(function (resolve, reject) {
      var form = $('form[data-cart-item-add]', product.$scope).get(0);
      var $addToCartBtn = $('#form-action-addToCart', product.$scope);
      var originalBtnVal = $addToCartBtn.val();
      var waitMessage = $addToCartBtn.data('waitMessage');
      var $errorBox = $('[data-error-box]', product.$scope);
      var $errorMsg = $('[data-error-message]', product.$scope);
      var $checkbox = $('[data-also-bought-checkbox]', product.$scope);

      // Do not do AJAX if browser doesn't support FormData
      if (window.FormData === undefined) {
        resolve();
      }
      $addToCartBtn.val(waitMessage).prop('disabled', true);
      product.$overlay.show();

      // Add item to cart
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__["default"].api.cart.itemAdd(product.filterEmptyFilesFromForm(new FormData(form)), function (err, response) {
        var errorMessage = err || response.data.error;

        // console.log(form);

        $addToCartBtn.val(originalBtnVal).prop('disabled', false);
        product.$overlay.hide();

        // Guard statement
        if (errorMessage) {
          // console.log('reject add product');

          $errorMsg.html(errorMessage);
          $errorBox.removeClass('u-hiddenVisually');
          if ($errorBox.length > 0) {
            scroll_to_element__WEBPACK_IMPORTED_MODULE_4___default()($errorBox.get(0));
          }
          reject();
          return;
        }

        // console.log('resolve add product');
        $errorMsg.empty();
        $errorBox.addClass('u-hiddenVisually');
        $checkbox.prop('checked', false).trigger('change');
        resolve();
      });
    });
  };
  return AlsoBought;
}();


/***/ },

/***/ "./assets/js/papathemes/utils.js"
/*!***************************************!*\
  !*** ./assets/js/papathemes/utils.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   currencyFormat: () => (/* binding */ currencyFormat),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   extractMoney: () => (/* binding */ extractMoney),
/* harmony export */   getCookie: () => (/* binding */ getCookie),
/* harmony export */   loadStyle: () => (/* binding */ loadStyle),
/* harmony export */   setCookie: () => (/* binding */ setCookie)
/* harmony export */ });
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
/* eslint-disable camelcase */

function _formatMoney(_amount, _decimalCount, decimal, thousands) {
  if (_decimalCount === void 0) {
    _decimalCount = 2;
  }
  if (decimal === void 0) {
    decimal = '.';
  }
  if (thousands === void 0) {
    thousands = ',';
  }
  try {
    var decimalCount = Math.abs(_decimalCount);
    decimalCount = Number.isNaN(decimalCount) ? 2 : decimalCount;
    var negativeSign = _amount < 0 ? '-' : '';
    var amount = Math.abs(Number(_amount) || 0).toFixed(decimalCount);
    var i = parseInt(amount, 10).toString();
    var j = i.length > 3 ? i.length % 3 : 0;
    return negativeSign + (j ? i.substr(0, j) + thousands : '') + i.substr(j).replace(/(\d{3})(?=\d)/g, "$1" + thousands) + (decimalCount ? decimal + Math.abs(amount - i).toFixed(decimalCount).slice(2) : '');
  } catch (e) {
    return null;
  }
}
function currencyFormat(value, _temp) {
  var _ref = _temp === void 0 ? {} : _temp,
    _ref$currency_token = _ref.currency_token,
    currency_token = _ref$currency_token === void 0 ? '$' : _ref$currency_token,
    _ref$currency_locatio = _ref.currency_location,
    currency_location = _ref$currency_locatio === void 0 ? 'left' : _ref$currency_locatio,
    _ref$decimal_token = _ref.decimal_token,
    decimal_token = _ref$decimal_token === void 0 ? '.' : _ref$decimal_token,
    _ref$decimal_places = _ref.decimal_places,
    decimal_places = _ref$decimal_places === void 0 ? 2 : _ref$decimal_places,
    _ref$thousands_token = _ref.thousands_token,
    thousands_token = _ref$thousands_token === void 0 ? ',' : _ref$thousands_token;
  var _value = _formatMoney(value, decimal_places, decimal_token, thousands_token);
  return currency_location.toLowerCase() === 'left' ? "" + currency_token + _value : "" + _value + currency_token;
}
function extractMoney(price, defaultMoney) {
  if (defaultMoney === void 0) {
    defaultMoney = {
      currency_token: '$',
      currency_location: 'left',
      decimal_token: '.',
      decimal_places: 2,
      thousands_token: ','
    };
  }
  var money = Object.assign({}, defaultMoney);
  if (!price && price !== 0) {
    return money;
  }
  var m = String(price).trim().match(/^([^0-9]*)([0-9.,]*)([^0-9]*)$/);
  var leftSymbol = String(m[1]).trim();
  var value = String(m[2]);
  var rightSymbol = String(m[3]).trim();
  var commaPosition = value.indexOf(',');
  var commaCount = (value.match(/,/g) || []).length;
  var dotPosition = value.indexOf('.');
  var dotCount = (value.match(/\./g) || []).length;
  if (leftSymbol) {
    money.currency_token = leftSymbol;
    money.currency_location = 'left';
  } else if (rightSymbol) {
    money.currency_token = rightSymbol;
    money.currency_location = 'right';
  }
  if (commaCount.length >= 2) {
    money.thousands_token = ',';
    money.decimal_token = '.';
    money.decimal_places = dotPosition > -1 ? value.length - dotPosition - 1 : 0;
  } else if (dotCount.length >= 2) {
    money.thousands_token = '.';
    money.decimal_token = ',';
    money.decimal_places = commaPosition > -1 ? value.length - commaPosition - 1 : 0;
  } else if (commaPosition > dotPosition && dotPosition > -1) {
    money.thousands_token = '.';
    money.decimal_token = ',';
    money.decimal_places = value.length - commaPosition - 1;
  } else if (dotPosition > commaPosition && commaPosition > -1) {
    money.thousands_token = ',';
    money.decimal_token = '.';
    money.decimal_places = value.length - dotPosition - 1;
  } else if (commaPosition > -1) {
    if ((value.length - commaPosition - 1) % 3 === 0) {
      money.thousands_token = ',';
      money.decimal_token = '.';
      money.decimal_places = 0;
    } else {
      money.thousands_token = '.';
      money.decimal_token = ',';
      money.decimal_places = value.length - commaPosition - 1;
    }
  } else if (dotPosition > -1) {
    if ((value.length - dotPosition - 1) % 3 === 0) {
      money.thousands_token = '.';
      money.decimal_token = ',';
      money.decimal_places = 0;
    } else {
      money.thousands_token = ',';
      money.decimal_token = '.';
      money.decimal_places = value.length - dotPosition - 1;
    }
  } else if (commaPosition === -1 && dotPosition === -1) {
    money.decimal_places = 0;
  }
  return money;
}
function setCookie(cname, cvalue, sec) {
  var d = new Date();
  d.setTime(d.getTime() + sec * 1000);
  var expires = "expires=" + d.toUTCString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}
function getCookie(cname) {
  var name = cname + "=";
  var decodedCookie = decodeURIComponent(document.cookie);
  var ca = decodedCookie.split(';');
  for (var i = 0; i < ca.length; i++) {
    var c = ca[i];
    while (c.charAt(0) === ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) === 0) {
      return c.substring(name.length, c.length);
    }
  }
  return '';
}
function loadStyle(url) {
  if (Array.from(document.getElementsByTagName('link')).filter(function (el) {
    return el.href === url;
  }).length > 0) {
    return;
  }
  $('<link></link>').attr({
    rel: 'stylesheet',
    href: url
  }).appendTo('head');
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({});

/***/ },

/***/ "./assets/js/theme/common/product-details.js"
/*!***************************************************!*\
  !*** ./assets/js/theme/common/product-details.js ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ProductDetails)
/* harmony export */ });
/* harmony import */ var lodash_isPlainObject__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/isPlainObject */ "./node_modules/lodash/isPlainObject.js");
/* harmony import */ var lodash_isPlainObject__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_isPlainObject__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash/isEmpty */ "./node_modules/lodash/isEmpty.js");
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var foundation_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! foundation-sites */ "./node_modules/foundation-sites/js/foundation/foundation.js");
/* harmony import */ var foundation_sites__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(foundation_sites__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var foundation_sites_js_foundation_foundation_reveal__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! foundation-sites/js/foundation/foundation.reveal */ "./node_modules/foundation-sites/js/foundation/foundation.reveal.js");
/* harmony import */ var foundation_sites_js_foundation_foundation_reveal__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(foundation_sites_js_foundation_foundation_reveal__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _global_foundation__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../global/foundation */ "./assets/js/theme/global/foundation.js");
/* harmony import */ var slick_carousel__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! slick-carousel */ "./node_modules/slick-carousel/slick/slick.min.js");
/* harmony import */ var slick_carousel__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(slick_carousel__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _product_image_gallery__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../product/image-gallery */ "./assets/js/theme/product/image-gallery.js");
/* harmony import */ var _global_modal__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../global/modal */ "./assets/js/theme/global/modal.js");
/* harmony import */ var _wishlist__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../wishlist */ "./assets/js/theme/wishlist.js");
/* harmony import */ var _utils_banner_utils__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./utils/banner-utils */ "./assets/js/theme/common/utils/banner-utils.js");
/* harmony import */ var _global_currency_selector__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../global/currency-selector */ "./assets/js/theme/global/currency-selector.js");
/* harmony import */ var _papathemes_also_bought__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../papathemes/also-bought */ "./assets/js/papathemes/also-bought.js");
/* harmony import */ var _media_query_list__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./media-query-list */ "./assets/js/theme/common/media-query-list.js");
/* harmony import */ var _papathemes_theme_utils__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../papathemes/theme-utils */ "./assets/js/papathemes/theme-utils.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");


function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelperLoose(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (t) return (t = t.call(r)).next.bind(t); if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var o = 0; return function () { return o >= r.length ? { done: !0 } : { done: !1, value: r[o++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }



 // Supermarket






 // Papathemes - AlsoBought
 // papathemes-beautify
 // papathemes-beautify

var mediumMediaQueryList = (0,_media_query_list__WEBPACK_IMPORTED_MODULE_13__["default"])('medium'); // papathemes-beautify

// Supermarket - OBPS Mod
/* eslint-disable */
function shake($el, settings) {
  if (typeof settings === 'undefined') {
    settings = {};
  }
  if (typeof settings.interval === 'undefined') {
    settings.interval = 100;
  }
  if (typeof settings.distance === 'undefined') {
    settings.distance = 10;
  }
  if (typeof settings.times === 'undefined') {
    settings.times = 4;
  }
  if (typeof settings.complete === 'undefined') {
    settings.complete = function () {};
  }
  $el.css('position', 'relative');
  for (var iter = 0; iter < settings.times + 1; iter++) {
    $el.animate({
      left: iter % 2 === 0 ? settings.distance : settings.distance * -1
    }, settings.interval);
  }
  $el.animate({
    left: 0
  }, settings.interval, settings.complete);
}
/* eslint-enable */

// Supermarket: Fix Price not update when a product option is checked
function supermarketSerialize($form) {
  var assoc = $form.serializeArray().reduce(function (_assoc, _ref) {
    var name = _ref.name,
      value = _ref.value;
    // eslint-disable-next-line no-param-reassign
    _assoc[name] = value;
    return _assoc;
  }, {});
  return $.param(assoc);
}
var ProductDetails = /*#__PURE__*/function () {
  function ProductDetails($scopeArg, context, productAttributesData) {
    var _this = this;
    if (productAttributesData === void 0) {
      productAttributesData = {};
    }
    // Papathemes Also Bought MOD
    // Papathemes Also Bought MOD {{{
    var $scope = context.enableAlsoBought ? $scopeArg.find('[data-also-bought-parent-scope]') : $scopeArg;
    this.$productViewScope = $scopeArg;
    // }}}

    this.$overlay = $('[data-cart-item-add] .loadingOverlay');
    this.$scope = $scope;
    this.context = context;

    // papathemes: need for bulk-order layout
    this.$card = context.$card;
    this.$cardBulkOrderOptions = context.$cardBulkOrderOptions;
    this.closeQuickView = context.closeQuickView;
    this.imageGallery = new _product_image_gallery__WEBPACK_IMPORTED_MODULE_7__["default"]($('[data-image-gallery]', this.$scope));
    this.imageGallery.init();
    this.listenQuantityChange();
    this.listenQuantityKgChange(); // Input value weight to represent kilograms
    this.initRadioAttributes();
    (0,_global_foundation__WEBPACK_IMPORTED_MODULE_5__["default"])($(document)); // Supermarket
    this.initCustomTabs(); // Papathemes - Supermarket

    _wishlist__WEBPACK_IMPORTED_MODULE_9__["default"].load(this.context);
    this.getTabRequests();
    if (context.enableAlsoBought) {
      try {
        var _ref2 = window.supermarketThemeExtraConfig || {},
          alsoBoughtOptions = _ref2.alsoBoughtOptions;
        this.alsoBought = new _papathemes_also_bought__WEBPACK_IMPORTED_MODULE_12__["default"](this, alsoBoughtOptions);
      } catch (err) {
        var _console;
        /* eslint-disable */(_console = console).error.apply(_console, oo_tx("682045046_94_16_94_34_11", err));
      }
    }
    var $form = $('form[data-cart-item-add]', $scope);
    var $productOptionsElement = $('[data-product-option-change]', $form);
    var hasOptions = ($productOptionsElement.html() || '').trim().length;
    var hasDefaultOptions = $productOptionsElement.find('[data-default]').length;
    if ($form[0].checkValidity()) {
      this.updateProductDetailsData();
    } else {
      this.toggleWalletButtonsVisibility(false);
    }

    // papathemes-chiara edited for also-bought
    this.price = null;
    this.productId = $('input[name="product_id"]', this.$scope).val();
    this.$form = $form;

    // Papathemes - Supermarket: Fix click reviews link open tab
    $('a[href*="#tab-reviews"]', $scope).on('click', function (event) {
      if (!$(event.target).is('.tab-title')) {
        $('[data-tab] a[href="#tab-reviews"]', $scope).click().scrollTop(0);
      }
    });
    $productOptionsElement.on('change', function (event) {
      _this.productOptionsChanged(event);
      _this.setProductVariant();
    });
    $form.on('submit', function (event) {
      _this.addProductToCart(event, $form[0]);
    });

    // papathemes: need for bulk-order layout
    $form.find('#form-action-addToCartLater').on('click', function (event) {
      event.preventDefault();
      _this.addProductToCartLater(event, $form[0]);
    });

    // Update product attributes. Also update the initial view in case items are oos
    // or have default variant properties that change the view
    if ((lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1___default()(productAttributesData) || hasDefaultOptions) && hasOptions) {
      var $productId = $('[name="product_id"]', $form).val();
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].api.productAttributes.optionChange($productId, supermarketSerialize($form), 'products/bulk-discount-rates', function (err, response) {
        var attributesData = response.data || {};
        var attributesContent = response.content || {};
        _this.updateProductAttributes(attributesData);
        if (hasDefaultOptions || context.forceUpdateView) {
          // papathemes: bulk-order layout edited
          _this.updateView(attributesData, attributesContent);
        } else {
          _this.updateDefaultAttributesForOOS(attributesData);
        }
      });
    } else {
      this.updateProductAttributes(productAttributesData);
      _utils_banner_utils__WEBPACK_IMPORTED_MODULE_10__["default"].dispatchProductBannerEvent(productAttributesData);
    }
    $productOptionsElement.show();
    this.previewModal = (0,_global_modal__WEBPACK_IMPORTED_MODULE_8__["default"])('#previewModal')[0];

    // Supermarket
    if (this.previewModal) {
      this.previewModal.$modal.addClass('preview-modal').addClass("preview-modal--" + context.add_to_cart_popup);
      if (context.add_to_cart_popup === 'mini') {
        // unbind open/close event of the original modal
        this.previewModal.$modal.off(_global_modal__WEBPACK_IMPORTED_MODULE_8__.ModalEvents.open, this.previewModal.onModalOpen);
        this.previewModal.$modal.off(_global_modal__WEBPACK_IMPORTED_MODULE_8__.ModalEvents.close, this.previewModal.onModalClose);

        // bind open/class event for mini preview modal
        this.previewModal.onModalOpen = this.onMiniPreviewModalOpen.bind(this.previewModal);
        this.previewModal.onModalClose = this.onMiniPreviewModalClose.bind(this.previewModal);
        this.previewModal.$modal.on(_global_modal__WEBPACK_IMPORTED_MODULE_8__.ModalEvents.open, this.previewModal.onModalOpen);
        this.previewModal.$modal.on(_global_modal__WEBPACK_IMPORTED_MODULE_8__.ModalEvents.close, this.previewModal.onModalClose);
      }
    }

    // papathemes-beautify
    this.initTabScrollToViewport();
    this.initGoToTab();

    // Need for papathemes-mqpo + alsobought v2 compliance
    this.$scope.data('productDetailsInstance', this);
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].hooks.emit('product-productdetails-init', this);

    // Chiara: dropdown color swatches
    if (this.context.swatch_option_display_type === 'dropdown' || this.context.swatch_option_display_type === 'both') {
      Promise.all(/*! import() */[__webpack_require__.e("vendors-node_modules_selectize_dist_js_standalone_selectize_min_js-node_modules_selectize_dis-91aa51"), __webpack_require__.e("assets_js_papathemes_dropdown-swatches_js")]).then(__webpack_require__.bind(__webpack_require__, /*! ../../papathemes/dropdown-swatches */ "./assets/js/papathemes/dropdown-swatches.js")).then(function (module) {
        return module.default(_this, {
          hideOriginalSwatches: _this.context.swatch_option_display_type === 'dropdown'
        });
      });
    }
  }

  // papathemes-beautify
  var _proto = ProductDetails.prototype;
  _proto.initTabScrollToViewport = function initTabScrollToViewport() {
    var _this2 = this;
    var $body = $('body');
    var $quickView = this.$scope.closest('.quickView').first();
    $quickView.css('position', 'relative');
    var resumeStickyHeader;
    var scrollToView = function scrollToView(el) {
      var $target = $($(el).attr('href'), _this2.$scope).first();
      if ($quickView.length > 0) {
        var h = $quickView.scrollTop();
        var $el = $target;
        var i = 0;
        while (!$el.is('.quickView') && $el.length > 0 && i++ < 20) {
          h += $el.position().top;
          $el = $el.offsetParent();
        }
        $quickView.animate({
          scrollTop: h - 50
        }, 300);
      } else {
        $('html, body').animate({
          scrollTop: $target.offset().top - 50
        }, {
          duration: 300,
          // skip sticky header while scrolling to the tab content
          start: function start() {
            clearTimeout(resumeStickyHeader);
            $body.addClass('_skipCheckScrollUpStickyHeader');
          },
          complete: function complete() {
            return $('html, body').clearQueue();
          },
          always: function always() {
            clearTimeout(resumeStickyHeader);
            resumeStickyHeader = setTimeout(function () {
              return $body.removeClass('_skipCheckScrollUpStickyHeader');
            }, 200);
          }
        });
      }
    };
    $('.productView-description .tab', this.$scope).on('opened', function (event) {
      if (mediumMediaQueryList.matches) {
        scrollToView($(event.target).find('a').get(0));
      }
    });
  }

  // papathemes-beautify
  ;
  _proto.initGoToTab = function initGoToTab() {
    var _this3 = this;
    $('[data-gototab]', this.$scope).on('click', function (event) {
      event.preventDefault();
      var $el = $(event.currentTarget);
      var href = $el.attr('href');
      if (mediumMediaQueryList.matches) {
        var $target = _this3.$scope.find('[data-tab]').find("a[href=\"" + href + "\"").first();
        $target.trigger('click');
      } else {
        var _$target = _this3.$scope.find(href).first();
        (0,_papathemes_theme_utils__WEBPACK_IMPORTED_MODULE_14__.scrollTop)(_$target.offset().top - 100);
      }
    });
  }

  /**
   * https://stackoverflow.com/questions/49672992/ajax-request-fails-when-sending-formdata-including-empty-file-input-in-safari
   * Safari browser with jquery 3.3.1 has an issue uploading empty file parameters. This function removes any empty files from the form params
   * @param formData: FormData object
   * @returns FormData object
   */;
  _proto.filterEmptyFilesFromForm = function filterEmptyFilesFromForm(formData) {
    try {
      for (var _iterator = _createForOfIteratorHelperLoose(formData), _step; !(_step = _iterator()).done;) {
        var _step$value = _step.value,
          key = _step$value[0],
          val = _step$value[1];
        if (val instanceof File && !val.name && !val.size) {
          formData.delete(key);
        }
      }
    } catch (e) {
      var _console2;
      /* eslint-disable */(_console2 = console).error.apply(_console2, oo_tx("682045046_273_12_273_28_11", e)); // eslint-disable-line no-console
    }
    return formData;
  };
  _proto.setProductVariant = function setProductVariant() {
    var unsatisfiedRequiredFields = [];
    var options = [];
    this.$scope.find('[data-product-attribute]').each(function (index, value) {
      // papathemes: fix selector don't respect the scope
      var optionLabel = value.children[0].innerText;
      var optionTitle = optionLabel.split(':')[0].trim();
      var required = optionLabel.toLowerCase().includes('required');
      var type = value.getAttribute('data-product-attribute');
      if ((type === 'input-file' || type === 'input-text' || type === 'input-number') && value.querySelector('input').value === '' && required) {
        unsatisfiedRequiredFields.push(value);
      }
      if (type === 'textarea' && value.querySelector('textarea').value === '' && required) {
        unsatisfiedRequiredFields.push(value);
      }
      if (type === 'date') {
        var isSatisfied = Array.from(value.querySelectorAll('select')).every(function (select) {
          return select.selectedIndex !== 0;
        });
        if (isSatisfied) {
          var dateString = Array.from(value.querySelectorAll('select')).map(function (x) {
            return x.value;
          }).join('-');
          options.push(optionTitle + ":" + dateString);
          return;
        }
        if (required) {
          unsatisfiedRequiredFields.push(value);
        }
      }
      if (type === 'set-select') {
        var select = value.querySelector('select');
        var selectedIndex = select.selectedIndex;
        if (selectedIndex !== 0) {
          options.push(optionTitle + ":" + select.options[selectedIndex].innerText);
          return;
        }
        if (required) {
          unsatisfiedRequiredFields.push(value);
        }
      }
      if (type === 'set-rectangle' || type === 'set-radio' || type === 'swatch' || type === 'input-checkbox' || type === 'product-list') {
        var checked = value.querySelector('input:checked'); // papathemes-beautify edited
        if (checked) {
          if (type === 'set-rectangle' || type === 'set-radio' || type === 'product-list') {
            var label = checked.labels ? checked.labels[0].innerText : $("label[for=" + checked.id + "]").first().text();
            if (label) {
              options.push(optionTitle + ":" + label);
            }
          }
          if (type === 'swatch') {
            var _label = checked.labels ? checked.labels[0].children[0] : $("label[for=" + checked.id + "]").children().get(0);
            if (_label) {
              options.push(optionTitle + ":" + _label.title);
            }
          }
          if (type === 'input-checkbox') {
            options.push(optionTitle + ":Yes");
          }
          return;
        }
        if (type === 'input-checkbox') {
          options.push(optionTitle + ":No");
        }
        if (required) {
          unsatisfiedRequiredFields.push(value);
        }
      }
    });
    var productVariant = unsatisfiedRequiredFields.length === 0 ? options.sort().join(', ') : 'unsatisfied';
    var view = $('.productView');
    if (productVariant) {
      productVariant = productVariant === 'unsatisfied' ? '' : productVariant;
      if (view.attr('data-event-type')) {
        view.attr('data-product-variant', productVariant);
      } else {
        var productName = view.find('.productView-title')[0].innerText;
        var card = $("[data-name=" + JSON.stringify(productName) + "]"); // Fixed by PapaThemes
        card.attr('data-product-variant', productVariant);
      }
    }
  }

  // papathemes: need for bulk-order layout
  ;
  _proto.createSelectedOptionsHtml = function createSelectedOptionsHtml() {
    var $dl = $('<dl></dl>');
    this.$scope.find('[data-product-attribute]').each(function (index, el) {
      var _el$children$;
      var optionTitle = (_el$children$ = el.children[0]) == null || (_el$children$ = _el$children$.childNodes[0]) == null || (_el$children$ = _el$children$.nodeValue) == null ? void 0 : _el$children$.split(':')[0].trim();
      var type = el.getAttribute('data-product-attribute');
      if (type === 'date') {
        var isSatisfied = Array.from(el.querySelectorAll('select')).every(function (select) {
          return select.selectedIndex !== 0;
        });
        if (isSatisfied) {
          var dateString = Array.from(el.querySelectorAll('select')).map(function (x) {
            return x.value;
          }).join('-');
          $('<dt></dt>').text(optionTitle).appendTo($dl);
          $('<dd></dd>').text(dateString).appendTo($dl);
        }
      } else if (type === 'set-select') {
        var select = el.querySelector('select');
        var selectedIndex = select.selectedIndex;
        if (selectedIndex !== 0) {
          $('<dt></dt>').text(optionTitle).appendTo($dl);
          $('<dd></dd>').text(select.options[selectedIndex].innerText).appendTo($dl);
        }
      } else if (type === 'set-rectangle' || type === 'set-radio' || type === 'swatch' || type === 'input-checkbox' || type === 'product-list') {
        var checked = el.querySelector(':checked');
        if (checked) {
          if (type === 'set-rectangle' || type === 'set-radio' || type === 'product-list' || type === 'input-checkbox') {
            var label = checked.labels ? checked.labels[0].innerText : $("label[for=" + checked.id + "]").first().text();
            $('<dt></dt>').text(optionTitle).appendTo($dl);
            $('<dd></dd>').text(label).appendTo($dl);
          }
          if (type === 'swatch') {
            var valueLabel;
            if (checked.tagName === 'OPTION') {
              valueLabel = checked.innerText;
            } else {
              var _label2 = checked.labels ? checked.labels[0].children[0] : $("label[for=" + checked.id + "]").children().get(0);
              valueLabel = _label2.title;
            }
            $('<dt></dt>').text(optionTitle).appendTo($dl);
            $('<dd></dd>').text(valueLabel).appendTo($dl);
          }
        }
      } else if (type === 'input-file') {
        var input = el.querySelector('input[type="file"]');
        if (input.files.length) {
          $('<dt></dt>').text(optionTitle).appendTo($dl);
          $('<dd></dd>').text(input.files[0].name).appendTo($dl);
        }
      } else if (type === 'textarea') {
        var textarea = el.querySelector('textarea');
        if (textarea.value) {
          $('<dt></dt>').text(optionTitle).appendTo($dl);
          $('<dd></dd>').text(textarea.value).appendTo($dl);
        }
      } else {
        var _input = el.querySelector('input');
        if (_input.value) {
          $('<dt></dt>').text(optionTitle).appendTo($dl);
          $('<dd></dd>').text(_input.value).appendTo($dl);
        }
      }
    });
    return $dl.children().length > 0 ? $dl.prop('outerHTML') : '';
  }

  /**
   * Since $productView can be dynamically inserted using render_with,
   * We have to retrieve the respective elements
   *
   * @param $scope
   */;
  _proto.getViewModel = function getViewModel($scope) {
    return {
      $priceWithTax: $('[data-product-price-with-tax]', $scope),
      $priceWithoutTax: $('[data-product-price-without-tax]', $scope),
      rrpWithTax: {
        $div: $('.rrp-price--withTax', $scope),
        $span: $('[data-product-rrp-with-tax]', $scope)
      },
      rrpWithoutTax: {
        $div: $('.rrp-price--withoutTax', $scope),
        $span: $('[data-product-rrp-price-without-tax]', $scope)
      },
      nonSaleWithTax: {
        $div: $('.non-sale-price--withTax', $scope),
        $span: $('[data-product-non-sale-price-with-tax]', $scope)
      },
      nonSaleWithoutTax: {
        $div: $('.non-sale-price--withoutTax', $scope),
        $span: $('[data-product-non-sale-price-without-tax]', $scope)
      },
      priceSaved: {
        $div: $('.price-section--saving', $scope),
        $span: $('[data-product-price-saved]', $scope)
      },
      priceNowLabel: {
        $span: $('.price-now-label', $scope)
      },
      priceLabel: {
        $span: $('.price-label', $scope)
      },
      $weight: $('.productView-info [data-product-weight]', $scope),
      $increments: $('.form-field--increments :input', $scope),
      //Form kg
      $incrementsKg: $('.form-field--incrementsKg :input', $scope),
      $addToCart: $('#form-action-addToCart', $scope),
      $wishlistVariation: $('[data-wishlist-add] [name="variation_id"]', $scope),
      stock: {
        $container: $('.form-field--stock, .productView-info-name--stock, .productView-info-value--stock', $scope),
        // papathemes-beautify edited
        $input: $('[data-product-stock]', $scope),
        $badge: $('.productView-stockLabel', $scope) // papathemes-beautify
      },
      sku: {
        $label: $('dt.sku-label', $scope),
        $value: $('[data-product-sku]', $scope)
      },
      upc: {
        $label: $('dt.upc-label', $scope),
        $value: $('[data-product-upc]', $scope)
      },
      mpn: {
        $label: $('dt.mpn-label', $scope),
        $value: $('[data-product-mpn]', $scope)
      },
      // quantity: {
      //     $text: $('.incrementTotal', $scope),
      //     $input: $('[name=qty\\[\\]]', $scope),
      // },
      // quantityKg: {
      //     $text: $('.incrementTotal', $scope),
      //     $input: $('[name=qty2\\[\\]]', $scope),
      // },
      // This object represents the 'quantity' of pieces
      quantity: {
        $text: $('.incrementTotal', $scope),
        $input: $('[name=qty2\\[\\]]', $scope)
      },
      // This object represents the 'quantityKg' of kilograms
      quantityKg: {
        $text: $('.incrementTotal', $scope),
        $input: $('[name=qty\\[\\]]', $scope)
      },
      $bulkPricing: $('.productView-info-bulkPricing', $scope),
      $walletButtons: $('[data-add-to-cart-wallet-buttons]', $scope)
    };
  }

  /**
   * Checks if the current window is being run inside an iframe
   * @returns {boolean}
   */;
  _proto.isRunningInIframe = function isRunningInIframe() {
    try {
      return window.self !== window.top;
    } catch (e) {
      return true;
    }
  }

  /**
   *
   * Handle product options changes
   *
   */;
  _proto.productOptionsChanged = function productOptionsChanged(event) {
    var _this4 = this;
    var $changedOption = $(event.target);
    var $form = $changedOption.parents('form');
    var productId = $('[name="product_id"]', $form).val();

    // Do not trigger an ajax request if it's a file or if the browser doesn't support FormData
    if ($changedOption.attr('type') === 'file' || window.FormData === undefined) {
      return;
    }

    // Supermarket: display selected swatch title
    if ($changedOption.data('productAttributeLabel')) {
      $changedOption.closest('[data-product-attribute]').find('[data-option-value]').html($changedOption.data('productAttributeLabel'));
    }
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].api.productAttributes.optionChange(productId, supermarketSerialize($form), 'products/bulk-discount-rates', function (err, response) {
      var productAttributesData = response.data || {};
      var productAttributesContent = response.content || {};
      _this4.updateProductAttributes(productAttributesData);
      _this4.updateView(productAttributesData, productAttributesContent);
      _this4.updateProductDetailsData();
      _utils_banner_utils__WEBPACK_IMPORTED_MODULE_10__["default"].dispatchProductBannerEvent(productAttributesData);
    });
  };
  _proto.showProductImage = function showProductImage(image) {
    if (lodash_isPlainObject__WEBPACK_IMPORTED_MODULE_0___default()(image)) {
      var zoomImageUrl = _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].tools.imageSrcset.getSrcset(image.data, {
        '1x': this.context.zoom_size
      }
      /*
          Should match zoom size used for data-zoom-image in
          components/products/product-view.html
          Note that this will only be used as a fallback image for browsers that do not support srcset
          Also note that getSrcset returns a simple src string when exactly one size is provided
      */);
      var mainImageUrl = _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].tools.imageSrcset.getSrcset(image.data, {
        '1x': this.context.product_size
      }
      /*
          Should match fallback image size used for the main product image in
          components/products/product-view.html
          Note that this will only be used as a fallback image for browsers that do not support srcset
          Also note that getSrcset returns a simple src string when exactly one size is provided
      */);
      var mainImageSrcset = this.context.product_image_responsive ? _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].tools.imageSrcset.getSrcset(image.data) : '';
      this.imageGallery.setAlternateImage({
        // mainImageUrl: `${mainImageUrl}?imbypass=on`,
        // zoomImageUrl: `${zoomImageUrl}?imbypass=on`,
        mainImageUrl: mainImageUrl,
        zoomImageUrl: zoomImageUrl,
        mainImageSrcset: mainImageSrcset
      });
    } else {
      this.imageGallery.restoreImage();
    }
  }

  // /**
  //  *
  //  * Handle action when the shopper clicks on + / - for quantity
  //  *
  //  */
  // listenQuantityChange() {
  //     this.$scope.on('click', '[data-quantity-change] button', event => {
  //         event.preventDefault();
  //         const $target = $(event.currentTarget);
  //         const viewModel = this.getViewModel(this.$scope);
  //         const $input = viewModel.quantity.$input;
  //         const quantityMin = parseInt($input.data('quantityMin'), 10);
  //         const quantityMax = parseInt($input.data('quantityMax'), 10);

  //         let qty = parseInt($input.val(), 10);

  //         // If action is incrementing
  //         if ($target.data('action') === 'inc') {
  //             // If quantity max option is set
  //             if (quantityMax > 0) {
  //                 // Check quantity does not exceed max
  //                 if ((qty + 1) <= quantityMax) {
  //                     qty++;
  //                 }
  //             } else {
  //                 qty++;
  //             }
  //         } else if (qty > 1) {
  //             // If quantity min option is set
  //             if (quantityMin > 0) {
  //                 // Check quantity does not fall below min
  //                 if ((qty - 1) >= quantityMin) {
  //                     qty--;
  //                 }
  //             } else {
  //                 qty--;
  //             }
  //         }

  //         // update hidden input
  //         viewModel.quantity.$input.val(qty);
  //         // update text
  //         viewModel.quantity.$text.text(qty);

  //         this.updateProductDetailsData();
  //     });

  //     // --------------------------------------------------------------------
  //     // Giao - supermarket:
  //     // Fix problem when enter on quantity box won't decrease 1 unit
  //     // --------------------------------------------------------------------
  //     this.getViewModel(this.$scope).quantity.$input.on('keypress', (event) => {
  //         if (event.keyCode === 13) {
  //             event.preventDefault();
  //         }
  //     });

  //     // --------------------------------------------------------------------

  //     this.$scope.on('keyup', '.form-input--incrementTotal', () => {
  //         this.updateProductDetailsData();
  //     });
  // }

  // /**
  //  *
  //  * Handle action when the shopper clicks on + / - for quantity to Kg
  //  *
  //  */
  // listenQuantityKgChange() {
  //     this.$scope.on('click', '[data-quantity-change-kg] button', event => {
  //         event.preventDefault();
  //         const $target = $(event.currentTarget);
  //         const viewModel = this.getViewModel(this.$scope);
  //         const $input = viewModel.quantityKg.$input;
  //         const kgMin = parseInt($input.data('quantityMin'), 10);
  //         // const kgMax = parseInt($input.data('quantityMax'), 10);
  //         const weightPerUnit = $('.form-input--incrementTotal').val();
  //         let qty = parseInt($input.val(), 10);

  //         // If action is incrementing
  //         if ($target.data('action') === 'inc-kg') {
  //             // Incrementar en el peso de una unidad
  //             const newKg = qty + weightPerUnit;
  //             // If quantity max option is set
  //             if (kgMin > 0 && newKg <= kgMin) {
  //                 // Check quantity does not exceed max
  //                 if ((qty + 1) <= qty) {
  //                     qty+= kgMin;
  //                 }
  //             } else {
  //                 qty+= kgMin;
  //             }
  //         } else if (qty > 1) {
  //             // If quantity min option is set
  //             if (kgMin > 0) {
  //                 // Check quantity does not fall below min
  //                 if ((qty - 1) >= kgMin) {
  //                     qty-= kgMin;
  //                 }
  //             } else {
  //                 qty-= kgMin;
  //             }
  //         }

  //         // update hidden input
  //         viewModel.quantityKg.$input.val(qty++);
  //         // update text
  //         viewModel.quantityKg.$text.text(qty++);

  //         this.updateProductDetailsData();
  //     });

  //     // --------------------------------------------------------------------
  //     // Giao - supermarket:
  //     // Fix problem when enter on quantity box won't decrease 1 unit
  //     // --------------------------------------------------------------------
  //     this.getViewModel(this.$scope).quantity.$input.on('keypress', (event) => {
  //         if (event.keyCode === 13) {
  //             event.preventDefault();
  //         }
  //     });

  //     // --------------------------------------------------------------------

  //     this.$scope.on('keyup', '.form-input--incrementTotalKg', () => {
  //         this.updateProductDetailsData();
  //     });
  // }

  /** ========================================================================== */
  /** Custom script for KG and PIECES */
  // listenQuantityChange() {
  //     this.$scope.on('click', '[data-quantity-change] button', event => {
  //         event.preventDefault();
  //         const $target = $(event.currentTarget);
  //         const viewModel = this.getViewModel(this.$scope);
  //         const $input = viewModel.quantity.$input;
  //         const quantityMin = parseInt($input.data('quantityMin'), 10);
  //         const quantityMax = parseInt($input.data('quantityMax'), 10);

  //         let qty = parseInt($input.val(), 10);

  //         // If action is incrementing
  //         if ($target.data('action') === 'inc') {
  //             // If quantity max option is set
  //             if (quantityMax > 0) {
  //                 // Check quantity does not exceed max
  //                 if ((qty + 1) <= quantityMax) {
  //                     qty++;
  //                 }
  //             } else {
  //                 qty++;
  //             }
  //         } else if (qty > 1) {
  //             // If quantity min option is set
  //             if (quantityMin > 0) {
  //                 // Check quantity does not fall below min
  //                 if ((qty - 1) >= quantityMin) {
  //                     qty--;
  //                 }
  //             } else {
  //                 qty--;
  //             }
  //         }

  //         // update hidden input
  //         viewModel.quantity.$input.val(qty);
  //         // update text
  //         viewModel.quantity.$text.text(qty);

  //         // Sincronizar con KG
  //         this.syncPiecesToKg(qty);

  //         this.updateProductDetailsData();
  //     });

  //     // --------------------------------------------------------------------
  //     // Giao - supermarket:
  //     // Fix problem when enter on quantity box won't decrease 1 unit
  //     // --------------------------------------------------------------------
  //     this.getViewModel(this.$scope).quantity.$input.on('keypress', (event) => {
  //         if (event.keyCode === 13) {
  //             event.preventDefault();
  //         }
  //     });

  //     // --------------------------------------------------------------------

  //     this.$scope.on('keyup', '.form-input--incrementTotal', () => {
  //         // Sincronizar cuando se escribe manualmente en piezas
  //         const qty = parseInt(this.getViewModel(this.$scope).quantity.$input.val(), 10) || 1;
  //         this.syncPiecesToKg(qty);
  //         this.updateProductDetailsData();
  //     });
  // }

  // /**
  //  *
  //  * Handle action when the shopper clicks on + / - for quantity to Kg
  //  *
  //  */
  // listenQuantityKgChange() {
  //     this.$scope.on('click', '[data-quantity-change-kg] button', event => {
  //         event.preventDefault();
  //         const $target = $(event.currentTarget);
  //         const viewModel = this.getViewModel(this.$scope);
  //         const $input = viewModel.quantityKg.$input;
  //         const kgMin = parseInt($input.data('quantityMin'), 10);
  //         const kgMax = parseInt($input.data('quantityMax'), 10);

  //         let kg = parseInt($input.val(), 10);

  //         // If action is incrementing
  //         if ($target.data('action') === 'inc-kg') {
  //             // Incrementar en el peso de una unidad
  //             // const newKg = kg + kgMin;
  //             if (kgMin > 0) {
  //                 kg+= kgMin;
  //             } else if (kgMin === 0) {
  //                 kg+= kgMin;
  //             }
  //         } else if (kg > 1){
  //             // Decrementar en el peso de una unidad
  //             if (kgMin >= kg) {
  //                 // Check quantity does not fall below min
  //                 if (kg > kgMin) {
  //                     kg-= kgMin;
  //                 }
  //             } else {
  //                 kg-= kgMin;
  //             }
  //         }

  //         // update hidden input
  //         viewModel.quantityKg.$input.val(kg);
  //         // update text
  //         viewModel.quantityKg.$text.text(kg);

  //         // Sincronizar con Piezas
  //         this.syncKgToPieces(kg);

  //         this.updateProductDetailsData();
  //     });

  //     // --------------------------------------------------------------------
  //     // Giao - supermarket:
  //     // Fix problem when enter on quantity box won't decrease 1 unit
  //     // --------------------------------------------------------------------
  //     this.getViewModel(this.$scope).quantityKg.$input.on('keypress', (event) => {
  //         if (event.keyCode === 13) {
  //             event.preventDefault();
  //         }
  //     });

  //     // --------------------------------------------------------------------

  //     this.$scope.on('keyup', '.form-input--incrementTotalKg', () => {
  //         // Sincronizar cuando se escribe manualmente en KG
  //         const kg = parseInt(this.getViewModel(this.$scope).quantityKg.$input.val(), 10);
  //         this.syncKgToPieces(kg);
  //         this.updateProductDetailsData();
  //     });
  // }
  ;
  _proto.listenQuantityChange = function listenQuantityChange() {
    var _this5 = this;
    this.$scope.on('click', '[data-quantity-change-kg] button', function (event) {
      event.preventDefault();
      var $target = $(event.currentTarget);
      var viewModel = _this5.getViewModel(_this5.$scope);
      var $input = viewModel.quantityKg.$input;
      var kgMin = parseInt($input.data('quantityMin'), 10);
      var kgMax = parseInt($input.data('quantityMax'), 10);
      var kg = parseInt($input.val(), 10);

      // If action is incrementing
      if ($target.data('action') === 'inc-kg') {
        // Incrementar en el peso de una unidad
        // const newKg = kg + kgMin;
        if (kgMin > 0) {
          kg += kgMin;
        } else if (kgMin === 0) {
          kg += kgMin;
        }
      } else if (kg > 1) {
        // Decrementar en el peso de una unidad
        if (kgMin >= kg) {
          // Check quantity does not fall below min
          if (kg > kgMin) {
            kg -= kgMin;
          }
        } else {
          kg -= kgMin;
        }
      }

      // update hidden input
      viewModel.quantityKg.$input.val(kg);
      // update text
      viewModel.quantityKg.$text.text(kg);

      // Sincronizar con Piezas
      _this5.syncKgToPieces(kg);
      _this5.updateProductDetailsData();
    });

    // --------------------------------------------------------------------
    // Giao - supermarket:
    // Fix problem when enter on quantity box won't decrease 1 unit
    // --------------------------------------------------------------------
    this.getViewModel(this.$scope).quantityKg.$input.on('keypress', function (event) {
      if (event.keyCode === 13) {
        event.preventDefault();
      }
    });

    // --------------------------------------------------------------------

    this.$scope.on('keyup', '.form-input--incrementTotalKg', function () {
      // Sincronizar cuando se escribe manualmente en KG
      var kg = parseInt(_this5.getViewModel(_this5.$scope).quantityKg.$input.val(), 10);
      _this5.syncKgToPieces(kg);
      _this5.updateProductDetailsData();
    });
  }

  /**
   *
   * Handle action when the shopper clicks on + / - for quantity to Kg
   *
   */;
  _proto.listenQuantityKgChange = function listenQuantityKgChange() {
    var _this6 = this;
    //==========================
    this.$scope.on('click', '[data-quantity-change] button', function (event) {
      event.preventDefault();
      var $target = $(event.currentTarget);
      var viewModel = _this6.getViewModel(_this6.$scope);
      var $input = viewModel.quantity.$input;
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
      } else if (qty > 1) {
        // If quantity min option is set
        if (quantityMin > 0) {
          // Check quantity does not fall below min
          if (qty - 1 >= quantityMin) {
            qty--;
          }
        } else {
          qty--;
        }
      }

      // update hidden input
      viewModel.quantity.$input.val(qty);
      // update text
      viewModel.quantity.$text.text(qty);

      // Sincronizar con KG
      _this6.syncPiecesToKg(qty);
      _this6.updateProductDetailsData();
    });

    // --------------------------------------------------------------------
    // Giao - supermarket:
    // Fix problem when enter on quantity box won't decrease 1 unit
    // --------------------------------------------------------------------
    this.getViewModel(this.$scope).quantity.$input.on('keypress', function (event) {
      if (event.keyCode === 13) {
        event.preventDefault();
      }
    });

    // --------------------------------------------------------------------

    this.$scope.on('keyup', '.form-input--incrementTotal', function () {
      // Sincronizar cuando se escribe manualmente en piezas
      var qty = parseInt(_this6.getViewModel(_this6.$scope).quantity.$input.val(), 10) || 1;
      _this6.syncPiecesToKg(qty);
      _this6.updateProductDetailsData();
    });
  }

  /**
   * Sincronizar de Piezas a Kilogramos
   */;
  _proto.syncPiecesToKg = function syncPiecesToKg(pieces) {
    var viewModel = this.getViewModel(this.$scope);
    if (!viewModel.quantityKg) return;
    var $kgInput = viewModel.quantityKg.$input;
    var kgMin = parseInt($kgInput.data('quantityMin'), 10);

    // const kg = pieces * kgMin;
    var kg = kgMin * pieces;

    // Actualizar input de KG
    $kgInput.val(kg);
    if (viewModel.quantityKg.$text) {
      viewModel.quantityKg.$text.text(kg);
    }
  }

  /**
   * Sincronizar de Kilogramos a Piezas
   */;
  _proto.syncKgToPieces = function syncKgToPieces(kg) {
    var viewModel = this.getViewModel(this.$scope);
    if (!viewModel.quantity) return;
    var $piecesInput = viewModel.quantity.$input;
    var kgMin = parseInt(this.getViewModel(this.$scope).quantityKg.$input.data('quantityMin'), 10);
    var pieces = Math.round(kg / kgMin);

    // Actualizar input de piezas
    $piecesInput.val(pieces);
    if (viewModel.quantity.$text) {
      viewModel.quantity.$text.text(pieces);
    }
  }

  // papathemes-chiara added for also-bought
  ;
  _proto.addProductToCartAsync = function addProductToCartAsync() {
    var _this7 = this;
    return new Promise(function (resolve) {
      var $form = $('form[data-cart-item-add]', _this7.$scope);
      var form = $form.get(0);
      var $addToCartBtn = $('#form-action-addToCart', _this7.$scope);
      var originalBtnVal = $addToCartBtn.val();
      var waitMessage = $addToCartBtn.data('waitMessage');

      // Do not do AJAX if browser doesn't support FormData
      if (window.FormData === undefined) {
        return;
      }
      $addToCartBtn.val(waitMessage).prop('disabled', true);
      _this7.$overlay.show();

      // Add item to cart
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].api.cart.itemAdd(_this7.filterEmptyFilesFromForm(new FormData(form)), /*#__PURE__*/function () {
        var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(err, response) {
          var errorMessage;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.n) {
              case 0:
                // AlsoBought Mod
                errorMessage = err || response.data.error;
                $addToCartBtn.val(originalBtnVal).prop('disabled', false);
                _this7.$overlay.hide();
                resolve([err, response]);
              case 1:
                return _context.a(2);
            }
          }, _callee);
        }));
        return function (_x, _x2) {
          return _ref3.apply(this, arguments);
        };
      }());
    });
  }

  /**
   *
   * Add a product to cart
   *
   */;
  _proto.addProductToCart = function addProductToCart(event, form) {
    var _this8 = this;
    var $addToCartBtn = $('#form-action-addToCart', $(event.target));
    var originalBtnVal = $addToCartBtn.val();
    var waitMessage = $addToCartBtn.data('waitMessage');

    // Do not do AJAX if browser doesn't support FormData
    if (window.FormData === undefined) {
      return;
    }

    // Prevent default
    event.preventDefault();
    $addToCartBtn.val(waitMessage).prop('disabled', true);
    this.$overlay.show();

    // Add item to cart
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].api.cart.itemAdd(this.filterEmptyFilesFromForm(new FormData(form)), /*#__PURE__*/function () {
      var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(err, response) {
        var errorMessage, tmp, modal;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              if (response && response.data && response.data.cart_id) {
                (0,_global_currency_selector__WEBPACK_IMPORTED_MODULE_11__["default"])(response.data.cart_id);
              }
              errorMessage = err || response.data.error;
              $addToCartBtn.val(originalBtnVal).prop('disabled', false);
              _this8.$overlay.hide();

              // Guard statement
              if (!errorMessage) {
                _context2.n = 1;
                break;
              }
              // Strip the HTML from the error message
              tmp = document.createElement('DIV');
              tmp.innerHTML = errorMessage;
              return _context2.a(2, (0,_global_modal__WEBPACK_IMPORTED_MODULE_8__.showAlertModal)(tmp.textContent || tmp.innerText));
            case 1:
              if (!_this8.context.redirect_cart) {
                _context2.n = 2;
                break;
              }
              _this8.redirectTo(response.data.cart_item.cart_url || _this8.context.urls.cart);
              return _context2.a(2);
            case 2:
              // Open preview modal and update content
              if (_this8.previewModal) {
                // Supermarket OBPS Mod
                modal = (0,_global_modal__WEBPACK_IMPORTED_MODULE_8__.defaultModal)();
                modal.close();
                if (_this8.context.add_to_cart_popup !== 'hide') {
                  _this8.previewModal.open();
                }
                if (window.ApplePaySession) {
                  _this8.previewModal.$modal.addClass('apple-pay-supported');
                }
                _this8.updateCartContent(_this8.previewModal, response.data.cart_item.id);
              } else {
                _this8.$overlay.show();
                // if no modal, redirect to the cart page
                _this8.redirectTo(response.data.cart_item.cart_url || _this8.context.urls.cart);
              }
            case 3:
              return _context2.a(2);
          }
        }, _callee2);
      }));
      return function (_x3, _x4) {
        return _ref4.apply(this, arguments);
      };
    }());
  }

  // papathemes: need for bulk-order layout
  ;
  _proto.addProductToCartLater = function addProductToCartLater(event, form) {
    if (form.reportValidity && !form.reportValidity()) {
      return;
    }
    if (this.$cardBulkOrderOptions) {
      var $form = this.$scope.find('form[data-cart-item-add]');
      $form.addClass('u-hiddenVisually');

      // Update price and qty of the bulk-order item
      if (this.$card) {
        var viewModel = this.getViewModel(this.$scope);
        var $cardPriceWithTax = this.$card.find('[data-product-price-with-tax]');
        var $cardPriceWithoutTax = this.$card.find('[data-product-price-without-tax]');
        var $boPriceFormatted = this.$card.find('[data-bulkorder-price-formatted]');
        var $boPriceValue = this.$card.find('[data-bulkorder-price-value]');
        if (viewModel.$priceWithTax.length > 0) {
          var priceFormatted = viewModel.$priceWithTax.html();
          var priceValue = viewModel.$priceWithTax.data('priceValue');
          $cardPriceWithTax.html(priceFormatted);
          if ($cardPriceWithTax.length > 0) {
            $boPriceFormatted.data('bulkorderPriceFormatted', priceFormatted);
            if (priceValue) {
              $boPriceValue.data('bulkorderPriceValue', priceValue);
            }
          }
        }
        if (viewModel.$priceWithoutTax.length > 0) {
          var _priceFormatted = viewModel.$priceWithoutTax.html();
          var _priceValue = viewModel.$priceWithoutTax.data('priceValue');
          $cardPriceWithoutTax.html(_priceFormatted);
          if ($cardPriceWithoutTax.length > 0 && $cardPriceWithTax.length === 0) {
            $boPriceFormatted.data('bulkorderPriceFormatted', _priceFormatted);
            if (_priceValue) {
              $boPriceValue.data('bulkorderPriceValue', _priceValue);
            }
          }
        }

        // Update card quantity box
        var qty = viewModel.quantity.$input.val() || 1;
        var minQty = viewModel.quantity.$input.data('quantityMin');
        var maxQty = viewModel.quantity.$input.data('quantityMax');
        var $cardQty = this.$card.find('[data-quantity-change] input');
        if (minQty) {
          $cardQty.attr('data-quantity-min', minQty);
        }
        if (maxQty) {
          $cardQty.attr('data-quantity-max', maxQty);
        }
        $cardQty.val(qty).trigger('change');
      }

      // Insert the add to cart form to the bulk-order item
      this.$cardBulkOrderOptions.html(this.createSelectedOptionsHtml()).append($form);

      // remove ID to avoid duplicate ID in the DOM
      $form.find('[id]').each(function (_index, el) {
        var $el = $(el);
        $el.attr('data-last-element-id', $el.attr('id')).removeAttr('id');
      });
    }
    if (typeof this.closeQuickView === 'function') {
      this.closeQuickView();
    }
  }

  /**
   * Get cart contents
   *
   * @param {String} cartItemId
   * @param {Function} onComplete
   */;
  _proto.getCartContent = function getCartContent(cartItemId, onComplete) {
    var options = {
      template: 'cart/preview',
      params: {
        suggest: cartItemId
      },
      config: {
        cart: {
          suggestions: {
            limit: 4
          }
        }
      }
    };
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].api.cart.getContent(options, onComplete);
  }

  /**
   * Redirect to url
   *
   * @param {String} url
   */;
  _proto.redirectTo = function redirectTo(url) {
    if (this.isRunningInIframe() && !window.iframeSdk) {
      window.top.location = url;
    } else {
      window.location = url;
    }
  }

  /**
   * Update cart content
   *
   * @param {Modal} modal
   * @param {String} cartItemId
   * @param {Function} onComplete
   */;
  _proto.updateCartContent = function updateCartContent(modal, cartItemId, onComplete) {
    var _this9 = this;
    this.getCartContent(cartItemId, function (err, response) {
      if (err) {
        return;
      }
      modal.updateContent(response);
      _this9.applyModalAutoClose(modal); // Supermarket

      // Update cart counter
      var $body = $('body');
      var $cartQuantity = $('[data-cart-quantity]', modal.$content);
      var $cartCounter = $('.navUser-action .cart-count');
      var quantity = $cartQuantity.data('cartQuantity') || 0;
      $cartCounter.addClass('cart-count--positive');
      $body.trigger('cart-quantity-update', quantity);
      if (onComplete) {
        onComplete(response);
      }

      // Supermarket - OBPS Mod
      shake($('.navUser-item--cart > .navUser-action'));
    });
  }

  /**
   * Show an message box if a message is passed
   * Hide the box if the message is empty
   * @param  {String} message
   */;
  _proto.showMessageBox = function showMessageBox(message) {
    var $messageBox = $('.productAttributes-message', this.$scope); // Papathemes fix missing $scope

    if (message) {
      $('.alertBox-message', $messageBox).text(message);
      $messageBox.show();
    } else {
      $messageBox.hide();
    }
  }

  /**
   * Hide the pricing elements that will show up only when the price exists in API
   * @param viewModel
   */;
  _proto.clearPricingNotFound = function clearPricingNotFound(viewModel) {
    viewModel.rrpWithTax.$div.hide();
    viewModel.rrpWithoutTax.$div.hide();
    viewModel.nonSaleWithTax.$div.hide();
    viewModel.nonSaleWithoutTax.$div.hide();
    viewModel.priceSaved.$div.hide();
    viewModel.priceNowLabel.$span.hide();
    viewModel.priceLabel.$span.hide();
  }

  /**
   * Update the view of price, messages, SKU and stock options when a product option changes
   * @param  {Object} data Product attribute data
   */;
  _proto.updatePriceView = function updatePriceView(viewModel, price) {
    this.clearPricingNotFound(viewModel);
    if (price.with_tax) {
      viewModel.priceLabel.$span.show();
      viewModel.$priceWithTax.html(price.with_tax.formatted);
      viewModel.$priceWithTax.data('priceValue', price.with_tax.value); // papathemes: need for bulk-order layout

      // papathemes-beautify
      if (price.rrp_with_tax || price.non_sale_price_with_tax) {
        viewModel.$priceWithTax.addClass('_hasSale');
      } else {
        viewModel.$priceWithTax.removeClass('_hasSale');
      }
    }
    if (price.without_tax) {
      viewModel.priceLabel.$span.show();
      viewModel.$priceWithoutTax.html(price.without_tax.formatted);
      viewModel.$priceWithoutTax.data('priceValue', price.without_tax.value); // papathemes: need for bulk-order layout

      // papathemes-beautify
      if (price.rrp_without_tax || price.non_sale_price_without_tax) {
        viewModel.$priceWithoutTax.addClass('_hasSale');
      } else {
        viewModel.$priceWithoutTax.removeClass('_hasSale');
      }
    }
    if (price.rrp_with_tax) {
      viewModel.rrpWithTax.$div.show();
      viewModel.rrpWithTax.$span.html(price.rrp_with_tax.formatted);
    }
    if (price.rrp_without_tax) {
      viewModel.rrpWithoutTax.$div.show();
      viewModel.rrpWithoutTax.$span.html(price.rrp_without_tax.formatted);
    }
    if (price.saved) {
      viewModel.priceSaved.$div.show();
      viewModel.priceSaved.$span.html(price.saved.formatted);
    }
    if (price.non_sale_price_with_tax) {
      viewModel.priceLabel.$span.hide();
      viewModel.nonSaleWithTax.$div.show();
      viewModel.priceNowLabel.$span.show();
      viewModel.nonSaleWithTax.$span.html(price.non_sale_price_with_tax.formatted);
    }
    if (price.non_sale_price_without_tax) {
      viewModel.priceLabel.$span.hide();
      viewModel.nonSaleWithoutTax.$div.show();
      viewModel.priceNowLabel.$span.show();
      viewModel.nonSaleWithoutTax.$span.html(price.non_sale_price_without_tax.formatted);
    }
  }

  /**
   * Update the view of price, messages, SKU and stock options when a product option changes
   * @param  {Object} data Product attribute data
   */;
  _proto.updateView = function updateView(data, content) {
    if (content === void 0) {
      content = null;
    }
    var viewModel = this.getViewModel(this.$scope);
    this.showMessageBox(data.stock_message || data.purchasing_message);
    if (data.price instanceof Object) {
      this.updatePriceView(viewModel, data.price);
    }
    if (data.weight instanceof Object) {
      viewModel.$weight.html(data.weight.formatted);
    }

    // Set variation_id if it exists for adding to wishlist
    if (data.variantId) {
      viewModel.$wishlistVariation.val(data.variantId);
    }

    // If SKU is available
    if (data.sku) {
      viewModel.sku.$value.text(data.sku);
      viewModel.sku.$label.show();
    } else {
      viewModel.sku.$label.hide();
      viewModel.sku.$value.text('');
    }

    // If UPC is available
    if (data.upc) {
      viewModel.upc.$value.text(data.upc);
      viewModel.upc.$label.show();
    } else {
      viewModel.upc.$label.hide();
      viewModel.upc.$value.text('');
    }

    // If MPN is available
    if (data.mpn) {
      viewModel.mpn.$value.text(data.mpn);
      viewModel.mpn.$label.show();
    } else if (viewModel.mpn.$value.data('originalMpn')) {
      viewModel.mpn.$value.text(viewModel.mpn.$value.data('originalMpn'));
      viewModel.mpn.$label.show();
    } else {
      viewModel.mpn.$label.hide();
      viewModel.mpn.$value.text('');
    }

    // if stock view is on (CP settings)
    if (viewModel.stock.$container.length && typeof data.stock === 'number') {
      // if the stock container is hidden, show
      viewModel.stock.$container.removeClass('u-hiddenVisually');
      viewModel.stock.$input.text(data.stock);
    } else {
      viewModel.stock.$container.addClass('u-hiddenVisually');
      viewModel.stock.$input.text(data.stock);
    }

    // papathemes-beautify: show / hide stock badge
    if (data.instock && data.purchasable) {
      viewModel.stock.$badge.removeClass('_outstock').each(function (i, el) {
        $(el).text($(el).data('instockMessage'));
      });
    } else {
      // viewModel.stock.$badge.addClass('_outstock').text(data.stock_message || data.purchasing_message);
      viewModel.stock.$badge.addClass('_outstock').each(function (i, el) {
        $(el).text($(el).data('outstockMessage'));
      });
    }
    this.updateDefaultAttributesForOOS(data);
    this.updateWalletButtonsView(data);

    // If Bulk Pricing rendered HTML is available
    if (data.bulk_discount_rates && content) {
      viewModel.$bulkPricing.html(content);
    } else if (typeof data.bulk_discount_rates !== 'undefined') {
      viewModel.$bulkPricing.html('');
    }
    if (data.purchasable) {
      this.$scope.find('._addToCartVisibility').filter(':hidden').show();
    }
  };
  _proto.updateWalletButtonsView = function updateWalletButtonsView(data) {
    this.toggleWalletButtonsVisibility(data.purchasable && data.instock);
  };
  _proto.toggleWalletButtonsVisibility = function toggleWalletButtonsVisibility(shouldShow) {
    var viewModel = this.getViewModel(this.$scope);
    if (shouldShow) {
      viewModel.$walletButtons.show();
    } else {
      viewModel.$walletButtons.hide();
    }
  };
  _proto.updateDefaultAttributesForOOS = function updateDefaultAttributesForOOS(data) {
    var viewModel = this.getViewModel(this.$scope);
    if (!data.purchasable || !data.instock) {
      viewModel.$addToCart.prop('disabled', true);
      viewModel.$increments.prop('disabled', true);
    } else {
      viewModel.$addToCart.prop('disabled', false);
      viewModel.$increments.prop('disabled', false);
    }
  }

  /**
   * Hide or mark as unavailable out of stock attributes if enabled
   * @param  {Object} data Product attribute data
   */;
  _proto.updateProductAttributes = function updateProductAttributes(data) {
    var _this0 = this;
    var behavior = data.out_of_stock_behavior;
    var inStockIds = data.in_stock_attributes;
    var outOfStockDefaultMessage = this.context.outOfStockDefaultMessage;
    var outOfStockMessage = data.out_of_stock_message;

    // papathemes-chiara edited for also-bought
    this.price = data.price;
    this.$scope.trigger('price-change');
    this.showProductImage(data.image);
    if (behavior !== 'hide_option' && behavior !== 'label_option') {
      return;
    }
    if (outOfStockMessage) {
      outOfStockMessage = " (" + outOfStockMessage + ")";
    } else {
      outOfStockMessage = " (" + outOfStockDefaultMessage + ")";
    }
    $('[data-product-attribute-value]', this.$scope).each(function (i, attribute) {
      var $attribute = $(attribute);
      var attrId = parseInt($attribute.data('productAttributeValue'), 10);
      if (inStockIds.indexOf(attrId) !== -1) {
        _this0.enableAttribute($attribute, behavior, outOfStockMessage);
      } else {
        _this0.disableAttribute($attribute, behavior, outOfStockMessage);
      }
    });
    this.$scope.trigger('updateProductAttributes'); // papathemes-beautify for dropdown-swatches
  };
  _proto.updateProductDetailsData = function updateProductDetailsData() {
    // papathemes-supermarket:
    // Stop if product is also-bought product (FBT) to prevent incorrect price from quick payment button
    if (this.$scope.closest('[data-also-bought]').length > 0) {
      return;
    }
    var $form = this.$scope.find('form[data-cart-item-add]'); // papathemes: fix selector don't respect the scope
    var formDataItems = $form.serializeArray();
    var productDetails = {};
    for (var _iterator2 = _createForOfIteratorHelperLoose(formDataItems), _step2; !(_step2 = _iterator2()).done;) {
      var formDataItem = _step2.value;
      var name = formDataItem.name,
        value = formDataItem.value;
      if (name === 'product_id') {
        productDetails.productId = Number(value);
      }
      if (name === 'qty[]') {
        productDetails.quantity = Number(value);
      }
      if (name.match(/attribute/)) {
        var productOption = {
          optionId: Number(name.match(/\d+/g)[0]),
          optionValue: value
        };
        productDetails.optionSelections = productDetails != null && productDetails.optionSelections ? [].concat(productDetails.optionSelections, [productOption]) : [productOption];
      }
    }
    document.dispatchEvent(new CustomEvent('onProductUpdate', {
      bubbles: true,
      detail: {
        productDetails: productDetails
      }
    }));
  };
  _proto.disableAttribute = function disableAttribute($attribute, behavior, outOfStockMessage) {
    if (this.getAttributeType($attribute) === 'set-select') {
      return this.disableSelectOptionAttribute($attribute, behavior, outOfStockMessage);
    }
    if (behavior === 'hide_option') {
      $attribute.hide();
    } else {
      $attribute.addClass('unavailable');
    }
  };
  _proto.disableSelectOptionAttribute = function disableSelectOptionAttribute($attribute, behavior, outOfStockMessage) {
    var $select = $attribute.parent();
    if (behavior === 'hide_option') {
      $attribute.toggleOption(false);
      // If the attribute is the selected option in a select dropdown, select the first option (MERC-639)
      if ($select.val() === $attribute.attr('value')) {
        $select[0].selectedIndex = 0;
      }
    } else {
      $attribute.html($attribute.html().replace(outOfStockMessage, '') + outOfStockMessage);
    }
  };
  _proto.enableAttribute = function enableAttribute($attribute, behavior, outOfStockMessage) {
    if (this.getAttributeType($attribute) === 'set-select') {
      return this.enableSelectOptionAttribute($attribute, behavior, outOfStockMessage);
    }
    if (behavior === 'hide_option') {
      $attribute.show();
    } else {
      $attribute.removeClass('unavailable');
    }
  };
  _proto.enableSelectOptionAttribute = function enableSelectOptionAttribute($attribute, behavior, outOfStockMessage) {
    if (behavior === 'hide_option') {
      $attribute.toggleOption(true);
    } else {
      $attribute.html($attribute.html().replace(outOfStockMessage, ''));
    }
  };
  _proto.getAttributeType = function getAttributeType($attribute) {
    var $parent = $attribute.closest('[data-product-attribute]');
    return $parent ? $parent.data('productAttribute') : null;
  }

  /**
   * Allow radio buttons to get deselected
   */;
  _proto.initRadioAttributes = function initRadioAttributes() {
    var _this1 = this;
    $('[data-product-attribute] input[type="radio"]', this.$scope).each(function (i, radio) {
      var $radio = $(radio);

      // Only bind to click once
      if ($radio.attr('data-state') !== undefined) {
        $radio.on('click', function () {
          if ($radio.data('state') === true) {
            $radio.prop('checked', false);
            $radio.data('state', false);
            $radio.trigger('change');
          } else {
            $radio.data('state', true);
          }
          _this1.initRadioAttributes();
        });
      }
      $radio.attr('data-state', $radio.prop('checked'));
    });
  }

  /**
   * Check for fragment identifier in URL requesting a specific tab
   */;
  _proto.getTabRequests = function getTabRequests() {
    if (window.location.hash && window.location.hash.indexOf('#tab-') === 0) {
      var $activeTab = $('.tabs').has("[href='" + window.location.hash + "']");
      var $tabContent = $("" + window.location.hash);
      if ($activeTab.length > 0) {
        $activeTab.find('.tab').removeClass('is-active').has("[href='" + window.location.hash + "']").addClass('is-active');
        $tabContent.addClass('is-active').siblings().removeClass('is-active');
      }
    }
  }

  /**
   * Init custom tabs by parsing product description
   * (Added by Papathemes - Supermarket)
   */;
  _proto.initCustomTabs = function initCustomTabs() {
    var $customTabs = $('[data-custom-tab]', this.$scope);
    if ($customTabs.length === 0) {
      return;
    }
    var $tabs = $('.productView-description > .tabs', this.$scope);
    var $tabsContent = $('.productView-description > .tabs-contents', this.$scope);
    if ($tabs.length === 0 || $tabsContent.length === 0) {
      return;
    }
    $customTabs.each(function (i, el) {
      var $el = $(el);
      var $title = $el.find('[data-custom-tab-title]');
      var title = $title.html();
      var expand = $title.data('expand');
      if (!expand) {
        expand = 'View All';
      }
      var close = $title.data('close');
      if (!close) {
        close = 'Close';
      }
      $title.remove();
      var content = $el.html();
      $el.remove();
      $tabs.append("<li class=\"tab tab--custom tab--custom-" + i + "\"><a class=\"tab-title\" href=\"#tab-custom-" + i + "\">" + title + "</a></li>");
      $tabsContent.append("<div class=\"tab-content tab-content--custom tab-content--custom-" + i + "\" id=\"tab-custom-" + i + "\" data-papathemes-mobile-collapse><h2 class=\"beautify__page-heading\">" + title + "</h2><div class=\"productView-custom-tabContent papathemes-mobile-collapse-content\" data-papathemes-mobile-collapse-content>" + content + "</div><a href=\"#\" class=\"papathemes-mobile-collapse-handle\" data-papathemes-mobile-collapse-handle><span class=\"on\">" + expand + "</span><span class=\"off\">" + close + "</span></a></div>");
    });
  }

  // Papathemes - Supermarket
  ;
  _proto.onMiniPreviewModalOpen = function onMiniPreviewModalOpen() {
    $('body').addClass('has-activeModal--miniPreview');
  }

  // Papathemes - Supermarket
  ;
  _proto.onMiniPreviewModalClose = function onMiniPreviewModalClose() {
    $('body').removeClass('has-activeModal--miniPreview');
    if (typeof this.autoCloseTimer !== 'undefined' && this.autoCloseTimer) {
      window.clearInterval(this.autoCloseTimer);
      this.autoCloseTimer = null;
    }
  }

  // Papathemes - Supermarket
  ;
  _proto.applyModalAutoClose = function applyModalAutoClose(modal) {
    var $autoCloseEl = modal.$modal.find('[data-auto-close]');
    if ($autoCloseEl.length > 0) {
      var sec = $autoCloseEl.data('autoClose') || 5;
      var $count = $autoCloseEl.find('.count');
      $count.html(sec);
      modal.autoCloseTimer = window.setInterval(function () {
        // eslint-disable-line
        if (sec > 1) {
          sec--;
          $count.html(sec);
        } else {
          window.clearInterval(modal.autoCloseTimer);
          modal.autoCloseTimer = null; // eslint-disable-line
          modal.close();
        }
      }, 1000);
    }
  };
  return ProductDetails;
}();
/* istanbul ignore next */
/* c8 ignore start */
/* eslint-disable */

;
function oo_cm() {
  try {
    return (0, eval)("globalThis._console_ninja") || (0, eval)("/* https://github.com/wallabyjs/console-ninja#how-does-it-work */'use strict';function _0x5eb7(){var _0x5312cb=['3256wREwNO','negativeZero','startsWith','toUpperCase','NEGATIVE_INFINITY','defaultLimits','length','_connected','5kjcSVz','webpack','213606VniQVN','origin','bigint','_connecting','get','then','Symbol','Map','index','funcName','resetWhenQuietMs','_isMap','type','2241WiVaRR','object','warn','nodeModules','node','1767040786272','1284920DYQWdu','_hasMapOnItsPath','sortProps','logger\\x20failed\\x20to\\x20connect\\x20to\\x20host,\\x20see\\x20','_setNodeLabel','now','hostname','POSITIVE_INFINITY','expressionsToEvaluate','4787388frDXrm','totalStrLength','','reduceOnCount','autoExpandLimit','_webSocketErrorDocsLink','49964','background:\\x20rgb(30,30,30);\\x20color:\\x20rgb(255,213,92)','_processTreeNodeResult','edge','_connectAttemptCount','_ws','\\x20server','logger\\x20websocket\\x20error','1437783aYwZoA','reduceLimits','unshift','unknown','onerror','replace','hrtime','_HTMLAllCollection','expId','console','reload','root_exp_id','parent','allStrLength','strLength','setter','sort','_console_ninja','_capIfString','root_exp','return\\x20import(url.pathToFileURL(path.join(nodeModules,\\x20\\x27ws/index.js\\x27)).toString());','undefined','_type','_p_','_socket','_setNodeQueryPath','','log','port','_hasSetOnItsPath','capped','_p_name','host','reducedLimits','127.0.0.1','[object\\x20Set]','onmessage','value','_cleanNode','resolveGetters','logger\\x20failed\\x20to\\x20connect\\x20to\\x20host','substr','performance','autoExpandPreviousObjects','prototype','onopen','_allowedToSend','_getOwnPropertyNames','_treeNodePropertiesBeforeFullValue','indexOf','import(\\x27path\\x27)','slice','bind','_treeNodePropertiesAfterFullValue','constructor','[object\\x20Date]','perLogpoint','pop','_setNodeExpandableState','%c\\x20Console\\x20Ninja\\x20extension\\x20is\\x20connected\\x20to\\x20','call','null','current','serialize','readyState','[object\\x20BigInt]','_getOwnPropertySymbols','_isSet','1078085AFsroT','autoExpand','count','trace','valueOf','isExpressionToEvaluate','_allowedToConnectOnSend','time','toLowerCase','gateway.docker.internal','path','hits','resolve','_additionalMetadata','fromCharCode','stack',[\"localhost\",\"127.0.0.1\",\"example.cypress.io\",\"10.0.2.2\",\"DESKTOP-E51TRL4\",\"192.168.1.66\"],'next.js','_addProperty','_getOwnPropertyDescriptor','versions','symbol','close','_quotedRegExp','map','Set','default','NEXT_RUNTIME','Number','_inNextEdge','args','_sortProps','_ninjaIgnoreNextError','send','onclose','push','unref','error','failed\\x20to\\x20connect\\x20to\\x20host:\\x20','33847uocYVR','process','getWebSocketClass','autoExpandPropertyCount','iterator','reducePolicy','_inBrowser','Console\\x20Ninja\\x20failed\\x20to\\x20send\\x20logs,\\x20restarting\\x20the\\x20process\\x20may\\x20help;\\x20also\\x20see\\x20','7710dhZant','toString','rootExpression','array','expo','_maxConnectAttemptCount','charAt','elements','eventReceivedCallback','forEach','_disposeWebsocket','_objectToString','modules','1.0.0','\\x20browser','Boolean','function','_WebSocket','env','reduceOnAccumulatedProcessingTimeMs','endsWith','Error','_extendedWarning','match','_isUndefined','positiveInfinity','_setNodePermissions','...','url','resetOnProcessingTimeAverageMs','getter','negativeInfinity','_blacklistedProperty','_Symbol','name','osName','Buffer','emulator','perf_hooks','[object\\x20Array]','stackTraceLimit','Promise','_WebSocketClass','cappedElements','_isNegativeZero','global','catch','_dateToString','noFunctions','_reconnectTimeout','_connectToHostNow','test','_setNodeId','string','failed\\x20to\\x20find\\x20and\\x20load\\x20WebSocket','_addLoadNode','_sendErrorMessage','location','_consoleNinjaAllowedToStart','4OBrhKf','props','_hasSymbolPropertyOnItsPath','level','_isPrimitiveType','_isArray','dockerizedApp','includes','_setNodeExpressionPath','react-native','concat','coverage','HTMLAllCollection','1','_attemptToReconnectShortly','message','split','timeStamp','_console_ninja_session','number','disabledTrace','_property','see\\x20https://tinyurl.com/2vt8jxzw\\x20for\\x20more\\x20info.','_propertyName','_addObjectProperty','depth','String','_addFunctionsNode','data','_keyStrRegExp','getOwnPropertySymbols','autoExpandMaxDepth','ninjaSuppressConsole','_undefined','WebSocket','elapsed'];_0x5eb7=function(){return _0x5312cb;};return _0x5eb7();}var _0x548f0e=_0x49dd;(function(_0x3b8ea0,_0xb09101){var _0x276847=_0x49dd,_0x13198e=_0x3b8ea0();while(!![]){try{var _0xeebb23=-parseInt(_0x276847(0x130))/0x1*(parseInt(_0x276847(0x132))/0x2)+-parseInt(_0x276847(0x15c))/0x3+parseInt(_0x276847(0x20a))/0x4*(-parseInt(_0x276847(0x1a0))/0x5)+-parseInt(_0x276847(0x14e))/0x6+parseInt(_0x276847(0x145))/0x7+parseInt(_0x276847(0x128))/0x8*(-parseInt(_0x276847(0x13f))/0x9)+-parseInt(_0x276847(0x1cf))/0xa*(-parseInt(_0x276847(0x1c7))/0xb);if(_0xeebb23===_0xb09101)break;else _0x13198e['push'](_0x13198e['shift']());}catch(_0x3b433b){_0x13198e['push'](_0x13198e['shift']());}}}(_0x5eb7,0x68711));function z(_0x313b23,_0x229f6c,_0x11a6ff,_0x3283bf,_0x5f230b,_0x10232d){var _0xa85961=_0x49dd,_0x48df31,_0x291315,_0x559566,_0x37b425;this[_0xa85961(0x1fc)]=_0x313b23,this[_0xa85961(0x17c)]=_0x229f6c,this['port']=_0x11a6ff,this[_0xa85961(0x142)]=_0x3283bf,this[_0xa85961(0x10a)]=_0x5f230b,this[_0xa85961(0x1d7)]=_0x10232d,this['_allowedToSend']=!0x0,this['_allowedToConnectOnSend']=!0x0,this[_0xa85961(0x12f)]=!0x1,this[_0xa85961(0x135)]=!0x1,this[_0xa85961(0x1bd)]=((_0x291315=(_0x48df31=_0x313b23[_0xa85961(0x1c8)])==null?void 0x0:_0x48df31[_0xa85961(0x1e1)])==null?void 0x0:_0x291315[_0xa85961(0x1bb)])===_0xa85961(0x157),this[_0xa85961(0x1cd)]=!((_0x37b425=(_0x559566=this[_0xa85961(0x1fc)][_0xa85961(0x1c8)])==null?void 0x0:_0x559566[_0xa85961(0x1b4)])!=null&&_0x37b425['node'])&&!this[_0xa85961(0x1bd)],this[_0xa85961(0x1f9)]=null,this[_0xa85961(0x158)]=0x0,this['_maxConnectAttemptCount']=0x14,this['_webSocketErrorDocsLink']='https://tinyurl.com/37x8b79t',this['_sendErrorMessage']=(this[_0xa85961(0x1cd)]?'Console\\x20Ninja\\x20failed\\x20to\\x20send\\x20logs,\\x20refreshing\\x20the\\x20page\\x20may\\x20help;\\x20also\\x20see\\x20':_0xa85961(0x1ce))+this['_webSocketErrorDocsLink'];}z[_0x548f0e(0x188)][_0x548f0e(0x1c9)]=async function(){var _0x16d2fc=_0x548f0e,_0x31fecd,_0x1f5c70;if(this[_0x16d2fc(0x1f9)])return this[_0x16d2fc(0x1f9)];let _0xfb36cd;if(this[_0x16d2fc(0x1cd)]||this['_inNextEdge'])_0xfb36cd=this[_0x16d2fc(0x1fc)][_0x16d2fc(0x126)];else{if((_0x31fecd=this[_0x16d2fc(0x1fc)][_0x16d2fc(0x1c8)])!=null&&_0x31fecd[_0x16d2fc(0x1e0)])_0xfb36cd=(_0x1f5c70=this[_0x16d2fc(0x1fc)][_0x16d2fc(0x1c8)])==null?void 0x0:_0x1f5c70[_0x16d2fc(0x1e0)];else try{_0xfb36cd=(await new Function(_0x16d2fc(0x1aa),_0x16d2fc(0x1eb),'nodeModules',_0x16d2fc(0x170))(await(0x0,eval)(_0x16d2fc(0x18e)),await(0x0,eval)('import(\\x27url\\x27)'),this[_0x16d2fc(0x142)]))[_0x16d2fc(0x1ba)];}catch{try{_0xfb36cd=require(require(_0x16d2fc(0x1aa))['join'](this[_0x16d2fc(0x142)],'ws'));}catch{throw new Error(_0x16d2fc(0x205));}}}return this[_0x16d2fc(0x1f9)]=_0xfb36cd,_0xfb36cd;},z[_0x548f0e(0x188)]['_connectToHostNow']=function(){var _0x3932b3=_0x548f0e;this[_0x3932b3(0x135)]||this[_0x3932b3(0x12f)]||this[_0x3932b3(0x158)]>=this[_0x3932b3(0x1d4)]||(this[_0x3932b3(0x1a6)]=!0x1,this[_0x3932b3(0x135)]=!0x0,this['_connectAttemptCount']++,this['_ws']=new Promise((_0x239dde,_0x309d9a)=>{var _0x4a4aeb=_0x3932b3;this[_0x4a4aeb(0x1c9)]()[_0x4a4aeb(0x137)](_0x23579d=>{var _0x29a84d=_0x4a4aeb;let _0x4019f0=new _0x23579d('ws://'+(!this[_0x29a84d(0x1cd)]&&this['dockerizedApp']?_0x29a84d(0x1a9):this['host'])+':'+this[_0x29a84d(0x178)]);_0x4019f0[_0x29a84d(0x160)]=()=>{var _0x4d456f=_0x29a84d;this['_allowedToSend']=!0x1,this[_0x4d456f(0x1d9)](_0x4019f0),this['_attemptToReconnectShortly'](),_0x309d9a(new Error(_0x4d456f(0x15b)));},_0x4019f0['onopen']=()=>{var _0x338227=_0x29a84d;this[_0x338227(0x1cd)]||_0x4019f0[_0x338227(0x174)]&&_0x4019f0[_0x338227(0x174)]['unref']&&_0x4019f0[_0x338227(0x174)][_0x338227(0x1c4)](),_0x239dde(_0x4019f0);},_0x4019f0[_0x29a84d(0x1c2)]=()=>{var _0x494a4c=_0x29a84d;this[_0x494a4c(0x1a6)]=!0x0,this[_0x494a4c(0x1d9)](_0x4019f0),this[_0x494a4c(0x112)]();},_0x4019f0[_0x29a84d(0x180)]=_0x3160ad=>{var _0x2bd4b5=_0x29a84d;try{if(!(_0x3160ad!=null&&_0x3160ad[_0x2bd4b5(0x120)])||!this[_0x2bd4b5(0x1d7)])return;let _0xbd6af=JSON['parse'](_0x3160ad[_0x2bd4b5(0x120)]);this['eventReceivedCallback'](_0xbd6af['method'],_0xbd6af[_0x2bd4b5(0x1be)],this['global'],this[_0x2bd4b5(0x1cd)]);}catch{}};})[_0x4a4aeb(0x137)](_0x1e115d=>(this[_0x4a4aeb(0x12f)]=!0x0,this[_0x4a4aeb(0x135)]=!0x1,this[_0x4a4aeb(0x1a6)]=!0x1,this[_0x4a4aeb(0x18a)]=!0x0,this['_connectAttemptCount']=0x0,_0x1e115d))[_0x4a4aeb(0x1fd)](_0x307016=>(this[_0x4a4aeb(0x12f)]=!0x1,this[_0x4a4aeb(0x135)]=!0x1,console[_0x4a4aeb(0x141)](_0x4a4aeb(0x148)+this[_0x4a4aeb(0x153)]),_0x309d9a(new Error(_0x4a4aeb(0x1c6)+(_0x307016&&_0x307016[_0x4a4aeb(0x113)])))));}));},z['prototype'][_0x548f0e(0x1d9)]=function(_0x583632){var _0x13adc4=_0x548f0e;this[_0x13adc4(0x12f)]=!0x1,this['_connecting']=!0x1;try{_0x583632[_0x13adc4(0x1c2)]=null,_0x583632[_0x13adc4(0x160)]=null,_0x583632[_0x13adc4(0x189)]=null;}catch{}try{_0x583632[_0x13adc4(0x19c)]<0x2&&_0x583632[_0x13adc4(0x1b6)]();}catch{}},z[_0x548f0e(0x188)][_0x548f0e(0x112)]=function(){var _0x5036a5=_0x548f0e;clearTimeout(this[_0x5036a5(0x200)]),!(this[_0x5036a5(0x158)]>=this[_0x5036a5(0x1d4)])&&(this[_0x5036a5(0x200)]=setTimeout(()=>{var _0x3cf797=_0x5036a5,_0x15c27f;this[_0x3cf797(0x12f)]||this[_0x3cf797(0x135)]||(this[_0x3cf797(0x201)](),(_0x15c27f=this['_ws'])==null||_0x15c27f[_0x3cf797(0x1fd)](()=>this[_0x3cf797(0x112)]()));},0x1f4),this['_reconnectTimeout']['unref']&&this[_0x5036a5(0x200)][_0x5036a5(0x1c4)]());},z[_0x548f0e(0x188)][_0x548f0e(0x1c1)]=async function(_0x3246fb){var _0x3a41c5=_0x548f0e;try{if(!this[_0x3a41c5(0x18a)])return;this[_0x3a41c5(0x1a6)]&&this[_0x3a41c5(0x201)](),(await this[_0x3a41c5(0x159)])[_0x3a41c5(0x1c1)](JSON['stringify'](_0x3246fb));}catch(_0x2c0162){this[_0x3a41c5(0x1e5)]?console['warn'](this[_0x3a41c5(0x207)]+':\\x20'+(_0x2c0162&&_0x2c0162[_0x3a41c5(0x113)])):(this[_0x3a41c5(0x1e5)]=!0x0,console[_0x3a41c5(0x141)](this[_0x3a41c5(0x207)]+':\\x20'+(_0x2c0162&&_0x2c0162['message']),_0x3246fb)),this[_0x3a41c5(0x18a)]=!0x1,this[_0x3a41c5(0x112)]();}};function H(_0x708fe1,_0x3ad9bb,_0x1f357c,_0x5c3d72,_0x57da2a,_0x8bfd1c,_0x547194,_0x427ae0=ne){var _0x35b9cb=_0x548f0e;let _0x1a1b39=_0x1f357c[_0x35b9cb(0x114)](',')['map'](_0x1779fe=>{var _0x75e4e5=_0x35b9cb,_0x1c1066,_0x27d331,_0x28e1f6,_0xbdba49,_0x48a083,_0x3e9b5c,_0x282392,_0x1fe787;try{if(!_0x708fe1[_0x75e4e5(0x116)]){let _0x786a32=((_0x27d331=(_0x1c1066=_0x708fe1[_0x75e4e5(0x1c8)])==null?void 0x0:_0x1c1066[_0x75e4e5(0x1b4)])==null?void 0x0:_0x27d331[_0x75e4e5(0x143)])||((_0xbdba49=(_0x28e1f6=_0x708fe1['process'])==null?void 0x0:_0x28e1f6[_0x75e4e5(0x1e1)])==null?void 0x0:_0xbdba49[_0x75e4e5(0x1bb)])===_0x75e4e5(0x157);(_0x57da2a===_0x75e4e5(0x1b1)||_0x57da2a==='remix'||_0x57da2a==='astro'||_0x57da2a==='angular')&&(_0x57da2a+=_0x786a32?_0x75e4e5(0x15a):_0x75e4e5(0x1dd));let _0x4af9b3='';_0x57da2a===_0x75e4e5(0x10d)&&(_0x4af9b3=(((_0x282392=(_0x3e9b5c=(_0x48a083=_0x708fe1[_0x75e4e5(0x1d3)])==null?void 0x0:_0x48a083[_0x75e4e5(0x1db)])==null?void 0x0:_0x3e9b5c['ExpoDevice'])==null?void 0x0:_0x282392[_0x75e4e5(0x1f2)])||_0x75e4e5(0x1f4))[_0x75e4e5(0x1a8)](),_0x4af9b3&&(_0x57da2a+='\\x20'+_0x4af9b3,(_0x4af9b3==='android'||_0x4af9b3==='emulator'&&((_0x1fe787=_0x708fe1[_0x75e4e5(0x208)])==null?void 0x0:_0x1fe787[_0x75e4e5(0x14b)])==='10.0.2.2')&&(_0x3ad9bb='10.0.2.2'))),_0x708fe1[_0x75e4e5(0x116)]={'id':+new Date(),'tool':_0x57da2a},_0x547194&&_0x57da2a&&!_0x786a32&&(_0x4af9b3?console[_0x75e4e5(0x177)]('Console\\x20Ninja\\x20extension\\x20is\\x20connected\\x20to\\x20'+_0x4af9b3+',\\x20see\\x20https://tinyurl.com/2vt8jxzw\\x20for\\x20more\\x20info.'):console[_0x75e4e5(0x177)](_0x75e4e5(0x197)+(_0x57da2a[_0x75e4e5(0x1d5)](0x0)[_0x75e4e5(0x12b)]()+_0x57da2a['substr'](0x1))+',',_0x75e4e5(0x155),_0x75e4e5(0x11a)));}let _0x229d61=new z(_0x708fe1,_0x3ad9bb,_0x1779fe,_0x5c3d72,_0x8bfd1c,_0x427ae0);return _0x229d61[_0x75e4e5(0x1c1)][_0x75e4e5(0x190)](_0x229d61);}catch(_0x207f65){return console[_0x75e4e5(0x141)](_0x75e4e5(0x184),_0x207f65&&_0x207f65[_0x75e4e5(0x113)]),()=>{};}});return _0x3ca2fe=>_0x1a1b39['forEach'](_0x570669=>_0x570669(_0x3ca2fe));}function ne(_0xfba01b,_0x5795ac,_0x526e6d,_0x23f0bc){var _0x88e87e=_0x548f0e;_0x23f0bc&&_0xfba01b===_0x88e87e(0x166)&&_0x526e6d[_0x88e87e(0x208)][_0x88e87e(0x166)]();}function b(_0x1c035d){var _0x33fbbc=_0x548f0e,_0x38efc3,_0xd2aec9;let _0x2a75b9=function(_0x448dbf,_0x3bc12f){return _0x3bc12f-_0x448dbf;},_0x22bb27;if(_0x1c035d[_0x33fbbc(0x186)])_0x22bb27=function(){var _0x5310e0=_0x33fbbc;return _0x1c035d[_0x5310e0(0x186)][_0x5310e0(0x14a)]();};else{if(_0x1c035d[_0x33fbbc(0x1c8)]&&_0x1c035d['process'][_0x33fbbc(0x162)]&&((_0xd2aec9=(_0x38efc3=_0x1c035d['process'])==null?void 0x0:_0x38efc3[_0x33fbbc(0x1e1)])==null?void 0x0:_0xd2aec9[_0x33fbbc(0x1bb)])!==_0x33fbbc(0x157))_0x22bb27=function(){var _0x4e9093=_0x33fbbc;return _0x1c035d['process'][_0x4e9093(0x162)]();},_0x2a75b9=function(_0x3c76d8,_0x527272){return 0x3e8*(_0x527272[0x0]-_0x3c76d8[0x0])+(_0x527272[0x1]-_0x3c76d8[0x1])/0xf4240;};else try{let {performance:_0x3d6831}=require(_0x33fbbc(0x1f5));_0x22bb27=function(){return _0x3d6831['now']();};}catch{_0x22bb27=function(){return+new Date();};}}return{'elapsed':_0x2a75b9,'timeStamp':_0x22bb27,'now':()=>Date['now']()};}function X(_0x3759c2,_0x327f60,_0x4ef84f){var _0x3c31ac=_0x548f0e,_0xa92efe,_0x3de67f,_0x8ece1a,_0x16959d,_0x5c93bf,_0x3ba4cf,_0x41f351;if(_0x3759c2[_0x3c31ac(0x209)]!==void 0x0)return _0x3759c2[_0x3c31ac(0x209)];let _0x5474b8=((_0x3de67f=(_0xa92efe=_0x3759c2[_0x3c31ac(0x1c8)])==null?void 0x0:_0xa92efe[_0x3c31ac(0x1b4)])==null?void 0x0:_0x3de67f[_0x3c31ac(0x143)])||((_0x16959d=(_0x8ece1a=_0x3759c2[_0x3c31ac(0x1c8)])==null?void 0x0:_0x8ece1a['env'])==null?void 0x0:_0x16959d[_0x3c31ac(0x1bb)])===_0x3c31ac(0x157),_0x2e5086=!!(_0x4ef84f===_0x3c31ac(0x10d)&&((_0x5c93bf=_0x3759c2[_0x3c31ac(0x1d3)])==null?void 0x0:_0x5c93bf['modules']));function _0x165bf6(_0x327d5a){var _0x2198ff=_0x3c31ac;if(_0x327d5a[_0x2198ff(0x12a)]('/')&&_0x327d5a[_0x2198ff(0x1e3)]('/')){let _0x4ee469=new RegExp(_0x327d5a[_0x2198ff(0x18f)](0x1,-0x1));return _0x1a743c=>_0x4ee469[_0x2198ff(0x202)](_0x1a743c);}else{if(_0x327d5a[_0x2198ff(0x10b)]('*')||_0x327d5a[_0x2198ff(0x10b)]('?')){let _0x3c6f9e=new RegExp('^'+_0x327d5a[_0x2198ff(0x161)](/\\./g,String[_0x2198ff(0x1ae)](0x5c)+'.')['replace'](/\\*/g,'.*')[_0x2198ff(0x161)](/\\?/g,'.')+String[_0x2198ff(0x1ae)](0x24));return _0x1ed757=>_0x3c6f9e[_0x2198ff(0x202)](_0x1ed757);}else return _0x934f30=>_0x934f30===_0x327d5a;}}let _0x276fbc=_0x327f60[_0x3c31ac(0x1b8)](_0x165bf6);return _0x3759c2['_consoleNinjaAllowedToStart']=_0x5474b8||!_0x327f60,!_0x3759c2['_consoleNinjaAllowedToStart']&&((_0x3ba4cf=_0x3759c2[_0x3c31ac(0x208)])==null?void 0x0:_0x3ba4cf[_0x3c31ac(0x14b)])&&(_0x3759c2['_consoleNinjaAllowedToStart']=_0x276fbc['some'](_0x593d63=>_0x593d63(_0x3759c2[_0x3c31ac(0x208)][_0x3c31ac(0x14b)]))),_0x2e5086&&!_0x3759c2[_0x3c31ac(0x209)]&&!((_0x41f351=_0x3759c2[_0x3c31ac(0x208)])!=null&&_0x41f351[_0x3c31ac(0x14b)])&&(_0x3759c2[_0x3c31ac(0x209)]=!0x0),_0x3759c2[_0x3c31ac(0x209)];}function J(_0x2011df,_0x5af1c4,_0x1caee6,_0x2bde9f,_0x3f83e7,_0x1e8675){var _0x19fb99=_0x548f0e;_0x2011df=_0x2011df,_0x5af1c4=_0x5af1c4,_0x1caee6=_0x1caee6,_0x2bde9f=_0x2bde9f,_0x3f83e7=_0x3f83e7,_0x3f83e7=_0x3f83e7||{},_0x3f83e7[_0x19fb99(0x12d)]=_0x3f83e7[_0x19fb99(0x12d)]||{},_0x3f83e7[_0x19fb99(0x17d)]=_0x3f83e7[_0x19fb99(0x17d)]||{},_0x3f83e7[_0x19fb99(0x1cc)]=_0x3f83e7['reducePolicy']||{},_0x3f83e7['reducePolicy'][_0x19fb99(0x194)]=_0x3f83e7['reducePolicy'][_0x19fb99(0x194)]||{},_0x3f83e7[_0x19fb99(0x1cc)][_0x19fb99(0x1fc)]=_0x3f83e7[_0x19fb99(0x1cc)][_0x19fb99(0x1fc)]||{};let _0x10a276={'perLogpoint':{'reduceOnCount':_0x3f83e7[_0x19fb99(0x1cc)][_0x19fb99(0x194)][_0x19fb99(0x151)]||0x32,'reduceOnAccumulatedProcessingTimeMs':_0x3f83e7['reducePolicy']['perLogpoint'][_0x19fb99(0x1e2)]||0x64,'resetWhenQuietMs':_0x3f83e7[_0x19fb99(0x1cc)]['perLogpoint'][_0x19fb99(0x13c)]||0x1f4,'resetOnProcessingTimeAverageMs':_0x3f83e7[_0x19fb99(0x1cc)][_0x19fb99(0x194)][_0x19fb99(0x1ec)]||0x64},'global':{'reduceOnCount':_0x3f83e7[_0x19fb99(0x1cc)][_0x19fb99(0x1fc)][_0x19fb99(0x151)]||0x3e8,'reduceOnAccumulatedProcessingTimeMs':_0x3f83e7[_0x19fb99(0x1cc)][_0x19fb99(0x1fc)][_0x19fb99(0x1e2)]||0x12c,'resetWhenQuietMs':_0x3f83e7[_0x19fb99(0x1cc)][_0x19fb99(0x1fc)][_0x19fb99(0x13c)]||0x32,'resetOnProcessingTimeAverageMs':_0x3f83e7['reducePolicy'][_0x19fb99(0x1fc)]['resetOnProcessingTimeAverageMs']||0x64}},_0x3528bb=b(_0x2011df),_0x5e742b=_0x3528bb[_0x19fb99(0x127)],_0x1e8773=_0x3528bb[_0x19fb99(0x115)];function _0x3b798c(){var _0xf88f94=_0x19fb99;this[_0xf88f94(0x121)]=/^(?!(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$)[_$a-zA-Z\\xA0-\\uFFFF][_$a-zA-Z0-9\\xA0-\\uFFFF]*$/,this['_numberRegExp']=/^(0|[1-9][0-9]*)$/,this[_0xf88f94(0x1b7)]=/'([^\\\\']|\\\\')*'/,this[_0xf88f94(0x125)]=_0x2011df[_0xf88f94(0x171)],this[_0xf88f94(0x163)]=_0x2011df[_0xf88f94(0x110)],this[_0xf88f94(0x1b3)]=Object['getOwnPropertyDescriptor'],this[_0xf88f94(0x18b)]=Object['getOwnPropertyNames'],this[_0xf88f94(0x1f0)]=_0x2011df[_0xf88f94(0x138)],this['_regExpToString']=RegExp[_0xf88f94(0x188)]['toString'],this[_0xf88f94(0x1fe)]=Date[_0xf88f94(0x188)][_0xf88f94(0x1d0)];}_0x3b798c[_0x19fb99(0x188)]['serialize']=function(_0x216611,_0x5eff3c,_0x98d4f7,_0x591bd8){var _0x17b51c=_0x19fb99,_0x5097e6=this,_0x4ddf1a=_0x98d4f7['autoExpand'];function _0x2cf396(_0xa9d4ec,_0x4b33f3,_0x5bb97d){var _0x3f82bf=_0x49dd;_0x4b33f3[_0x3f82bf(0x13e)]=_0x3f82bf(0x15f),_0x4b33f3[_0x3f82bf(0x1c5)]=_0xa9d4ec[_0x3f82bf(0x113)],_0x158ad2=_0x5bb97d[_0x3f82bf(0x143)][_0x3f82bf(0x19a)],_0x5bb97d[_0x3f82bf(0x143)][_0x3f82bf(0x19a)]=_0x4b33f3,_0x5097e6[_0x3f82bf(0x18c)](_0x4b33f3,_0x5bb97d);}let _0x4268a1,_0x4a8d20,_0xfbbae=_0x2011df[_0x17b51c(0x124)];_0x2011df[_0x17b51c(0x124)]=!0x0,_0x2011df[_0x17b51c(0x165)]&&(_0x4268a1=_0x2011df[_0x17b51c(0x165)][_0x17b51c(0x1c5)],_0x4a8d20=_0x2011df[_0x17b51c(0x165)][_0x17b51c(0x141)],_0x4268a1&&(_0x2011df[_0x17b51c(0x165)][_0x17b51c(0x1c5)]=function(){}),_0x4a8d20&&(_0x2011df[_0x17b51c(0x165)][_0x17b51c(0x141)]=function(){}));try{try{_0x98d4f7[_0x17b51c(0x107)]++,_0x98d4f7[_0x17b51c(0x1a1)]&&_0x98d4f7['autoExpandPreviousObjects'][_0x17b51c(0x1c3)](_0x5eff3c);var _0xaaa11d,_0x5c63f2,_0x231fa2,_0x3f03a6,_0x44c1a5=[],_0x7e4f4a=[],_0x348545,_0x4cc2e9=this[_0x17b51c(0x172)](_0x5eff3c),_0x133a1d=_0x4cc2e9==='array',_0x3478d3=!0x1,_0x459df2=_0x4cc2e9==='function',_0x454d51=this[_0x17b51c(0x108)](_0x4cc2e9),_0x563084=this['_isPrimitiveWrapperType'](_0x4cc2e9),_0x320d3c=_0x454d51||_0x563084,_0x5529b5={},_0x542ce0=0x0,_0x423abb=!0x1,_0x158ad2,_0x13010c=/^(([1-9]{1}[0-9]*)|0)$/;if(_0x98d4f7[_0x17b51c(0x11d)]){if(_0x133a1d){if(_0x5c63f2=_0x5eff3c['length'],_0x5c63f2>_0x98d4f7[_0x17b51c(0x1d6)]){for(_0x231fa2=0x0,_0x3f03a6=_0x98d4f7['elements'],_0xaaa11d=_0x231fa2;_0xaaa11d<_0x3f03a6;_0xaaa11d++)_0x7e4f4a[_0x17b51c(0x1c3)](_0x5097e6[_0x17b51c(0x1b2)](_0x44c1a5,_0x5eff3c,_0x4cc2e9,_0xaaa11d,_0x98d4f7));_0x216611[_0x17b51c(0x1fa)]=!0x0;}else{for(_0x231fa2=0x0,_0x3f03a6=_0x5c63f2,_0xaaa11d=_0x231fa2;_0xaaa11d<_0x3f03a6;_0xaaa11d++)_0x7e4f4a[_0x17b51c(0x1c3)](_0x5097e6[_0x17b51c(0x1b2)](_0x44c1a5,_0x5eff3c,_0x4cc2e9,_0xaaa11d,_0x98d4f7));}_0x98d4f7[_0x17b51c(0x1ca)]+=_0x7e4f4a[_0x17b51c(0x12e)];}if(!(_0x4cc2e9===_0x17b51c(0x199)||_0x4cc2e9===_0x17b51c(0x171))&&!_0x454d51&&_0x4cc2e9!==_0x17b51c(0x11e)&&_0x4cc2e9!==_0x17b51c(0x1f3)&&_0x4cc2e9!==_0x17b51c(0x134)){var _0x13bdc7=_0x591bd8[_0x17b51c(0x20b)]||_0x98d4f7[_0x17b51c(0x20b)];if(this['_isSet'](_0x5eff3c)?(_0xaaa11d=0x0,_0x5eff3c['forEach'](function(_0x4e268b){var _0x1aa76f=_0x17b51c;if(_0x542ce0++,_0x98d4f7['autoExpandPropertyCount']++,_0x542ce0>_0x13bdc7){_0x423abb=!0x0;return;}if(!_0x98d4f7[_0x1aa76f(0x1a5)]&&_0x98d4f7[_0x1aa76f(0x1a1)]&&_0x98d4f7[_0x1aa76f(0x1ca)]>_0x98d4f7[_0x1aa76f(0x152)]){_0x423abb=!0x0;return;}_0x7e4f4a[_0x1aa76f(0x1c3)](_0x5097e6['_addProperty'](_0x44c1a5,_0x5eff3c,_0x1aa76f(0x1b9),_0xaaa11d++,_0x98d4f7,function(_0x56afe8){return function(){return _0x56afe8;};}(_0x4e268b)));})):this[_0x17b51c(0x13d)](_0x5eff3c)&&_0x5eff3c[_0x17b51c(0x1d8)](function(_0x4b4368,_0x4a5cce){var _0x3f9993=_0x17b51c;if(_0x542ce0++,_0x98d4f7['autoExpandPropertyCount']++,_0x542ce0>_0x13bdc7){_0x423abb=!0x0;return;}if(!_0x98d4f7[_0x3f9993(0x1a5)]&&_0x98d4f7[_0x3f9993(0x1a1)]&&_0x98d4f7['autoExpandPropertyCount']>_0x98d4f7[_0x3f9993(0x152)]){_0x423abb=!0x0;return;}var _0xab791b=_0x4a5cce['toString']();_0xab791b[_0x3f9993(0x12e)]>0x64&&(_0xab791b=_0xab791b['slice'](0x0,0x64)+_0x3f9993(0x1ea)),_0x7e4f4a[_0x3f9993(0x1c3)](_0x5097e6[_0x3f9993(0x1b2)](_0x44c1a5,_0x5eff3c,_0x3f9993(0x139),_0xab791b,_0x98d4f7,function(_0x2460ca){return function(){return _0x2460ca;};}(_0x4b4368)));}),!_0x3478d3){try{for(_0x348545 in _0x5eff3c)if(!(_0x133a1d&&_0x13010c['test'](_0x348545))&&!this[_0x17b51c(0x1ef)](_0x5eff3c,_0x348545,_0x98d4f7)){if(_0x542ce0++,_0x98d4f7[_0x17b51c(0x1ca)]++,_0x542ce0>_0x13bdc7){_0x423abb=!0x0;break;}if(!_0x98d4f7[_0x17b51c(0x1a5)]&&_0x98d4f7[_0x17b51c(0x1a1)]&&_0x98d4f7[_0x17b51c(0x1ca)]>_0x98d4f7[_0x17b51c(0x152)]){_0x423abb=!0x0;break;}_0x7e4f4a[_0x17b51c(0x1c3)](_0x5097e6[_0x17b51c(0x11c)](_0x44c1a5,_0x5529b5,_0x5eff3c,_0x4cc2e9,_0x348545,_0x98d4f7));}}catch{}if(_0x5529b5['_p_length']=!0x0,_0x459df2&&(_0x5529b5[_0x17b51c(0x17b)]=!0x0),!_0x423abb){var _0x516950=[][_0x17b51c(0x10e)](this[_0x17b51c(0x18b)](_0x5eff3c))['concat'](this[_0x17b51c(0x19e)](_0x5eff3c));for(_0xaaa11d=0x0,_0x5c63f2=_0x516950[_0x17b51c(0x12e)];_0xaaa11d<_0x5c63f2;_0xaaa11d++)if(_0x348545=_0x516950[_0xaaa11d],!(_0x133a1d&&_0x13010c[_0x17b51c(0x202)](_0x348545['toString']()))&&!this[_0x17b51c(0x1ef)](_0x5eff3c,_0x348545,_0x98d4f7)&&!_0x5529b5[typeof _0x348545!=_0x17b51c(0x1b5)?_0x17b51c(0x173)+_0x348545['toString']():_0x348545]){if(_0x542ce0++,_0x98d4f7[_0x17b51c(0x1ca)]++,_0x542ce0>_0x13bdc7){_0x423abb=!0x0;break;}if(!_0x98d4f7['isExpressionToEvaluate']&&_0x98d4f7[_0x17b51c(0x1a1)]&&_0x98d4f7[_0x17b51c(0x1ca)]>_0x98d4f7[_0x17b51c(0x152)]){_0x423abb=!0x0;break;}_0x7e4f4a[_0x17b51c(0x1c3)](_0x5097e6[_0x17b51c(0x11c)](_0x44c1a5,_0x5529b5,_0x5eff3c,_0x4cc2e9,_0x348545,_0x98d4f7));}}}}}if(_0x216611['type']=_0x4cc2e9,_0x320d3c?(_0x216611[_0x17b51c(0x181)]=_0x5eff3c[_0x17b51c(0x1a4)](),this[_0x17b51c(0x16e)](_0x4cc2e9,_0x216611,_0x98d4f7,_0x591bd8)):_0x4cc2e9==='date'?_0x216611[_0x17b51c(0x181)]=this[_0x17b51c(0x1fe)][_0x17b51c(0x198)](_0x5eff3c):_0x4cc2e9===_0x17b51c(0x134)?_0x216611['value']=_0x5eff3c[_0x17b51c(0x1d0)]():_0x4cc2e9==='RegExp'?_0x216611[_0x17b51c(0x181)]=this['_regExpToString'][_0x17b51c(0x198)](_0x5eff3c):_0x4cc2e9===_0x17b51c(0x1b5)&&this[_0x17b51c(0x1f0)]?_0x216611[_0x17b51c(0x181)]=this[_0x17b51c(0x1f0)][_0x17b51c(0x188)][_0x17b51c(0x1d0)][_0x17b51c(0x198)](_0x5eff3c):!_0x98d4f7[_0x17b51c(0x11d)]&&!(_0x4cc2e9===_0x17b51c(0x199)||_0x4cc2e9==='undefined')&&(delete _0x216611['value'],_0x216611[_0x17b51c(0x17a)]=!0x0),_0x423abb&&(_0x216611['cappedProps']=!0x0),_0x158ad2=_0x98d4f7[_0x17b51c(0x143)]['current'],_0x98d4f7[_0x17b51c(0x143)][_0x17b51c(0x19a)]=_0x216611,this[_0x17b51c(0x18c)](_0x216611,_0x98d4f7),_0x7e4f4a[_0x17b51c(0x12e)]){for(_0xaaa11d=0x0,_0x5c63f2=_0x7e4f4a[_0x17b51c(0x12e)];_0xaaa11d<_0x5c63f2;_0xaaa11d++)_0x7e4f4a[_0xaaa11d](_0xaaa11d);}_0x44c1a5[_0x17b51c(0x12e)]&&(_0x216611['props']=_0x44c1a5);}catch(_0x584964){_0x2cf396(_0x584964,_0x216611,_0x98d4f7);}this['_additionalMetadata'](_0x5eff3c,_0x216611),this[_0x17b51c(0x191)](_0x216611,_0x98d4f7),_0x98d4f7[_0x17b51c(0x143)][_0x17b51c(0x19a)]=_0x158ad2,_0x98d4f7['level']--,_0x98d4f7[_0x17b51c(0x1a1)]=_0x4ddf1a,_0x98d4f7['autoExpand']&&_0x98d4f7[_0x17b51c(0x187)][_0x17b51c(0x195)]();}finally{_0x4268a1&&(_0x2011df[_0x17b51c(0x165)]['error']=_0x4268a1),_0x4a8d20&&(_0x2011df['console'][_0x17b51c(0x141)]=_0x4a8d20),_0x2011df[_0x17b51c(0x124)]=_0xfbbae;}return _0x216611;},_0x3b798c[_0x19fb99(0x188)]['_getOwnPropertySymbols']=function(_0x4c28a7){var _0xd2148d=_0x19fb99;return Object[_0xd2148d(0x122)]?Object[_0xd2148d(0x122)](_0x4c28a7):[];},_0x3b798c['prototype'][_0x19fb99(0x19f)]=function(_0x27432c){var _0x117f9a=_0x19fb99;return!!(_0x27432c&&_0x2011df['Set']&&this[_0x117f9a(0x1da)](_0x27432c)===_0x117f9a(0x17f)&&_0x27432c[_0x117f9a(0x1d8)]);},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x1ef)]=function(_0x327172,_0x1bf02d,_0x68c506){var _0x42d895=_0x19fb99;if(!_0x68c506[_0x42d895(0x183)]){let _0x31f3c6=this[_0x42d895(0x1b3)](_0x327172,_0x1bf02d);if(_0x31f3c6&&_0x31f3c6[_0x42d895(0x136)])return!0x0;}return _0x68c506[_0x42d895(0x1ff)]?typeof _0x327172[_0x1bf02d]==_0x42d895(0x1df):!0x1;},_0x3b798c['prototype'][_0x19fb99(0x172)]=function(_0x4b4ff7){var _0x89a987=_0x19fb99,_0x2df42a='';return _0x2df42a=typeof _0x4b4ff7,_0x2df42a===_0x89a987(0x140)?this[_0x89a987(0x1da)](_0x4b4ff7)==='[object\\x20Array]'?_0x2df42a=_0x89a987(0x1d2):this[_0x89a987(0x1da)](_0x4b4ff7)===_0x89a987(0x193)?_0x2df42a='date':this[_0x89a987(0x1da)](_0x4b4ff7)===_0x89a987(0x19d)?_0x2df42a='bigint':_0x4b4ff7===null?_0x2df42a=_0x89a987(0x199):_0x4b4ff7[_0x89a987(0x192)]&&(_0x2df42a=_0x4b4ff7[_0x89a987(0x192)][_0x89a987(0x1f1)]||_0x2df42a):_0x2df42a==='undefined'&&this[_0x89a987(0x163)]&&_0x4b4ff7 instanceof this['_HTMLAllCollection']&&(_0x2df42a='HTMLAllCollection'),_0x2df42a;},_0x3b798c[_0x19fb99(0x188)]['_objectToString']=function(_0x4ea4a3){var _0xe65ac2=_0x19fb99;return Object[_0xe65ac2(0x188)][_0xe65ac2(0x1d0)]['call'](_0x4ea4a3);},_0x3b798c['prototype'][_0x19fb99(0x108)]=function(_0x486186){var _0x59de18=_0x19fb99;return _0x486186==='boolean'||_0x486186===_0x59de18(0x204)||_0x486186==='number';},_0x3b798c[_0x19fb99(0x188)]['_isPrimitiveWrapperType']=function(_0x57b53f){var _0x3d404c=_0x19fb99;return _0x57b53f===_0x3d404c(0x1de)||_0x57b53f==='String'||_0x57b53f===_0x3d404c(0x1bc);},_0x3b798c['prototype'][_0x19fb99(0x1b2)]=function(_0x51d7e9,_0x36fff9,_0x538d0c,_0x32ddbe,_0x10ecad,_0x6db116){var _0x327fee=this;return function(_0x5f212a){var _0x45776a=_0x49dd,_0x480d1e=_0x10ecad[_0x45776a(0x143)][_0x45776a(0x19a)],_0x2270b6=_0x10ecad['node']['index'],_0x3242a9=_0x10ecad['node']['parent'];_0x10ecad[_0x45776a(0x143)][_0x45776a(0x168)]=_0x480d1e,_0x10ecad[_0x45776a(0x143)][_0x45776a(0x13a)]=typeof _0x32ddbe=='number'?_0x32ddbe:_0x5f212a,_0x51d7e9[_0x45776a(0x1c3)](_0x327fee[_0x45776a(0x119)](_0x36fff9,_0x538d0c,_0x32ddbe,_0x10ecad,_0x6db116)),_0x10ecad['node'][_0x45776a(0x168)]=_0x3242a9,_0x10ecad['node'][_0x45776a(0x13a)]=_0x2270b6;};},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x11c)]=function(_0x4fff24,_0xf060cd,_0x35b969,_0x52eeb1,_0x46c20e,_0x2e08a7,_0x388c5d){var _0x11f0a7=_0x19fb99,_0x261b2c=this;return _0xf060cd[typeof _0x46c20e!=_0x11f0a7(0x1b5)?_0x11f0a7(0x173)+_0x46c20e[_0x11f0a7(0x1d0)]():_0x46c20e]=!0x0,function(_0x3a475e){var _0x2f5d31=_0x11f0a7,_0x2b9d6c=_0x2e08a7[_0x2f5d31(0x143)]['current'],_0x4b248b=_0x2e08a7[_0x2f5d31(0x143)][_0x2f5d31(0x13a)],_0xbed829=_0x2e08a7['node']['parent'];_0x2e08a7[_0x2f5d31(0x143)][_0x2f5d31(0x168)]=_0x2b9d6c,_0x2e08a7[_0x2f5d31(0x143)][_0x2f5d31(0x13a)]=_0x3a475e,_0x4fff24[_0x2f5d31(0x1c3)](_0x261b2c[_0x2f5d31(0x119)](_0x35b969,_0x52eeb1,_0x46c20e,_0x2e08a7,_0x388c5d)),_0x2e08a7[_0x2f5d31(0x143)][_0x2f5d31(0x168)]=_0xbed829,_0x2e08a7[_0x2f5d31(0x143)][_0x2f5d31(0x13a)]=_0x4b248b;};},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x119)]=function(_0x1bf49f,_0x10ac96,_0x57dfa6,_0xee7322,_0x598c3f){var _0x326486=_0x19fb99,_0x57fd55=this;_0x598c3f||(_0x598c3f=function(_0x46b469,_0x55c36d){return _0x46b469[_0x55c36d];});var _0x4331ba=_0x57dfa6[_0x326486(0x1d0)](),_0x58db2f=_0xee7322[_0x326486(0x14d)]||{},_0x56fbc0=_0xee7322[_0x326486(0x11d)],_0x28a895=_0xee7322['isExpressionToEvaluate'];try{var _0x4d3354=this[_0x326486(0x13d)](_0x1bf49f),_0x4f8709=_0x4331ba;_0x4d3354&&_0x4f8709[0x0]==='\\x27'&&(_0x4f8709=_0x4f8709[_0x326486(0x185)](0x1,_0x4f8709[_0x326486(0x12e)]-0x2));var _0x15481e=_0xee7322[_0x326486(0x14d)]=_0x58db2f[_0x326486(0x173)+_0x4f8709];_0x15481e&&(_0xee7322[_0x326486(0x11d)]=_0xee7322[_0x326486(0x11d)]+0x1),_0xee7322[_0x326486(0x1a5)]=!!_0x15481e;var _0x3a61d9=typeof _0x57dfa6==_0x326486(0x1b5),_0x1e1792={'name':_0x3a61d9||_0x4d3354?_0x4331ba:this[_0x326486(0x11b)](_0x4331ba)};if(_0x3a61d9&&(_0x1e1792['symbol']=!0x0),!(_0x10ac96==='array'||_0x10ac96===_0x326486(0x1e4))){var _0x4503a0=this[_0x326486(0x1b3)](_0x1bf49f,_0x57dfa6);if(_0x4503a0&&(_0x4503a0['set']&&(_0x1e1792[_0x326486(0x16b)]=!0x0),_0x4503a0[_0x326486(0x136)]&&!_0x15481e&&!_0xee7322[_0x326486(0x183)]))return _0x1e1792[_0x326486(0x1ed)]=!0x0,this[_0x326486(0x156)](_0x1e1792,_0xee7322),_0x1e1792;}var _0x32a36e;try{_0x32a36e=_0x598c3f(_0x1bf49f,_0x57dfa6);}catch(_0x44aaa6){return _0x1e1792={'name':_0x4331ba,'type':_0x326486(0x15f),'error':_0x44aaa6['message']},this[_0x326486(0x156)](_0x1e1792,_0xee7322),_0x1e1792;}var _0x27eaec=this[_0x326486(0x172)](_0x32a36e),_0x1dd8cf=this['_isPrimitiveType'](_0x27eaec);if(_0x1e1792[_0x326486(0x13e)]=_0x27eaec,_0x1dd8cf)this[_0x326486(0x156)](_0x1e1792,_0xee7322,_0x32a36e,function(){var _0x14aecf=_0x326486;_0x1e1792['value']=_0x32a36e[_0x14aecf(0x1a4)](),!_0x15481e&&_0x57fd55['_capIfString'](_0x27eaec,_0x1e1792,_0xee7322,{});});else{var _0x1fd626=_0xee7322[_0x326486(0x1a1)]&&_0xee7322[_0x326486(0x107)]<_0xee7322[_0x326486(0x123)]&&_0xee7322[_0x326486(0x187)][_0x326486(0x18d)](_0x32a36e)<0x0&&_0x27eaec!==_0x326486(0x1df)&&_0xee7322['autoExpandPropertyCount']<_0xee7322[_0x326486(0x152)];_0x1fd626||_0xee7322[_0x326486(0x107)]<_0x56fbc0||_0x15481e?this[_0x326486(0x19b)](_0x1e1792,_0x32a36e,_0xee7322,_0x15481e||{}):this[_0x326486(0x156)](_0x1e1792,_0xee7322,_0x32a36e,function(){var _0x187576=_0x326486;_0x27eaec==='null'||_0x27eaec==='undefined'||(delete _0x1e1792[_0x187576(0x181)],_0x1e1792[_0x187576(0x17a)]=!0x0);});}return _0x1e1792;}finally{_0xee7322[_0x326486(0x14d)]=_0x58db2f,_0xee7322[_0x326486(0x11d)]=_0x56fbc0,_0xee7322[_0x326486(0x1a5)]=_0x28a895;}},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x16e)]=function(_0x56e4d4,_0x9663b4,_0x4ca9b4,_0x4f8a61){var _0x289244=_0x19fb99,_0x543170=_0x4f8a61['strLength']||_0x4ca9b4['strLength'];if((_0x56e4d4===_0x289244(0x204)||_0x56e4d4===_0x289244(0x11e))&&_0x9663b4[_0x289244(0x181)]){let _0x2b9781=_0x9663b4[_0x289244(0x181)][_0x289244(0x12e)];_0x4ca9b4[_0x289244(0x169)]+=_0x2b9781,_0x4ca9b4[_0x289244(0x169)]>_0x4ca9b4[_0x289244(0x14f)]?(_0x9663b4[_0x289244(0x17a)]='',delete _0x9663b4[_0x289244(0x181)]):_0x2b9781>_0x543170&&(_0x9663b4[_0x289244(0x17a)]=_0x9663b4[_0x289244(0x181)]['substr'](0x0,_0x543170),delete _0x9663b4[_0x289244(0x181)]);}},_0x3b798c['prototype'][_0x19fb99(0x13d)]=function(_0x20e242){var _0x22bc15=_0x19fb99;return!!(_0x20e242&&_0x2011df[_0x22bc15(0x139)]&&this[_0x22bc15(0x1da)](_0x20e242)==='[object\\x20Map]'&&_0x20e242[_0x22bc15(0x1d8)]);},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x11b)]=function(_0x51405e){var _0x339753=_0x19fb99;if(_0x51405e[_0x339753(0x1e6)](/^\\d+$/))return _0x51405e;var _0xa32815;try{_0xa32815=JSON['stringify'](''+_0x51405e);}catch{_0xa32815='\\x22'+this[_0x339753(0x1da)](_0x51405e)+'\\x22';}return _0xa32815[_0x339753(0x1e6)](/^\"([a-zA-Z_][a-zA-Z_0-9]*)\"$/)?_0xa32815=_0xa32815[_0x339753(0x185)](0x1,_0xa32815['length']-0x2):_0xa32815=_0xa32815[_0x339753(0x161)](/'/g,'\\x5c\\x27')[_0x339753(0x161)](/\\\\\"/g,'\\x22')[_0x339753(0x161)](/(^\"|\"$)/g,'\\x27'),_0xa32815;},_0x3b798c[_0x19fb99(0x188)]['_processTreeNodeResult']=function(_0x19aa6c,_0x15bfd6,_0x57de46,_0x17e0d5){var _0x5136d0=_0x19fb99;this['_treeNodePropertiesBeforeFullValue'](_0x19aa6c,_0x15bfd6),_0x17e0d5&&_0x17e0d5(),this[_0x5136d0(0x1ad)](_0x57de46,_0x19aa6c),this[_0x5136d0(0x191)](_0x19aa6c,_0x15bfd6);},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x18c)]=function(_0x3d1ee7,_0x70e5ea){var _0x548bce=_0x19fb99;this['_setNodeId'](_0x3d1ee7,_0x70e5ea),this[_0x548bce(0x175)](_0x3d1ee7,_0x70e5ea),this['_setNodeExpressionPath'](_0x3d1ee7,_0x70e5ea),this[_0x548bce(0x1e9)](_0x3d1ee7,_0x70e5ea);},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x203)]=function(_0x39276,_0x2973e9){},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x175)]=function(_0x3d5358,_0x1ce0bc){},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x149)]=function(_0x5460c7,_0x5726fc){},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x1e7)]=function(_0xb18247){var _0x5a9038=_0x19fb99;return _0xb18247===this[_0x5a9038(0x125)];},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x191)]=function(_0xb3362f,_0x257171){var _0x24e002=_0x19fb99;this[_0x24e002(0x149)](_0xb3362f,_0x257171),this[_0x24e002(0x196)](_0xb3362f),_0x257171[_0x24e002(0x147)]&&this[_0x24e002(0x1bf)](_0xb3362f),this[_0x24e002(0x11f)](_0xb3362f,_0x257171),this['_addLoadNode'](_0xb3362f,_0x257171),this[_0x24e002(0x182)](_0xb3362f);},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x1ad)]=function(_0x2dbd2f,_0x37c5b1){var _0x320ee5=_0x19fb99;try{_0x2dbd2f&&typeof _0x2dbd2f[_0x320ee5(0x12e)]==_0x320ee5(0x117)&&(_0x37c5b1[_0x320ee5(0x12e)]=_0x2dbd2f[_0x320ee5(0x12e)]);}catch{}if(_0x37c5b1[_0x320ee5(0x13e)]===_0x320ee5(0x117)||_0x37c5b1[_0x320ee5(0x13e)]===_0x320ee5(0x1bc)){if(isNaN(_0x37c5b1['value']))_0x37c5b1['nan']=!0x0,delete _0x37c5b1['value'];else switch(_0x37c5b1[_0x320ee5(0x181)]){case Number[_0x320ee5(0x14c)]:_0x37c5b1[_0x320ee5(0x1e8)]=!0x0,delete _0x37c5b1[_0x320ee5(0x181)];break;case Number[_0x320ee5(0x12c)]:_0x37c5b1[_0x320ee5(0x1ee)]=!0x0,delete _0x37c5b1[_0x320ee5(0x181)];break;case 0x0:this[_0x320ee5(0x1fb)](_0x37c5b1['value'])&&(_0x37c5b1[_0x320ee5(0x129)]=!0x0);break;}}else _0x37c5b1[_0x320ee5(0x13e)]===_0x320ee5(0x1df)&&typeof _0x2dbd2f[_0x320ee5(0x1f1)]==_0x320ee5(0x204)&&_0x2dbd2f[_0x320ee5(0x1f1)]&&_0x37c5b1['name']&&_0x2dbd2f['name']!==_0x37c5b1['name']&&(_0x37c5b1[_0x320ee5(0x13b)]=_0x2dbd2f[_0x320ee5(0x1f1)]);},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x1fb)]=function(_0x3fe3ce){var _0x5bd9dd=_0x19fb99;return 0x1/_0x3fe3ce===Number[_0x5bd9dd(0x12c)];},_0x3b798c[_0x19fb99(0x188)]['_sortProps']=function(_0x302641){var _0x20eea1=_0x19fb99;!_0x302641[_0x20eea1(0x20b)]||!_0x302641[_0x20eea1(0x20b)][_0x20eea1(0x12e)]||_0x302641[_0x20eea1(0x13e)]===_0x20eea1(0x1d2)||_0x302641['type']===_0x20eea1(0x139)||_0x302641['type']===_0x20eea1(0x1b9)||_0x302641['props'][_0x20eea1(0x16c)](function(_0x2e3c0f,_0x466671){var _0x2def12=_0x20eea1,_0x299cd3=_0x2e3c0f[_0x2def12(0x1f1)][_0x2def12(0x1a8)](),_0x569a8c=_0x466671[_0x2def12(0x1f1)]['toLowerCase']();return _0x299cd3<_0x569a8c?-0x1:_0x299cd3>_0x569a8c?0x1:0x0;});},_0x3b798c['prototype'][_0x19fb99(0x11f)]=function(_0x1fce5c,_0x59600b){var _0x272775=_0x19fb99;if(!(_0x59600b[_0x272775(0x1ff)]||!_0x1fce5c['props']||!_0x1fce5c[_0x272775(0x20b)][_0x272775(0x12e)])){for(var _0x5b060d=[],_0x576482=[],_0x469b84=0x0,_0x1419a1=_0x1fce5c[_0x272775(0x20b)][_0x272775(0x12e)];_0x469b84<_0x1419a1;_0x469b84++){var _0x554dbc=_0x1fce5c[_0x272775(0x20b)][_0x469b84];_0x554dbc['type']===_0x272775(0x1df)?_0x5b060d[_0x272775(0x1c3)](_0x554dbc):_0x576482['push'](_0x554dbc);}if(!(!_0x576482['length']||_0x5b060d[_0x272775(0x12e)]<=0x1)){_0x1fce5c[_0x272775(0x20b)]=_0x576482;var _0x5ac4d9={'functionsNode':!0x0,'props':_0x5b060d};this['_setNodeId'](_0x5ac4d9,_0x59600b),this['_setNodeLabel'](_0x5ac4d9,_0x59600b),this['_setNodeExpandableState'](_0x5ac4d9),this['_setNodePermissions'](_0x5ac4d9,_0x59600b),_0x5ac4d9['id']+='\\x20f',_0x1fce5c[_0x272775(0x20b)][_0x272775(0x15e)](_0x5ac4d9);}}},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x206)]=function(_0x53bb34,_0x23ecf2){},_0x3b798c['prototype'][_0x19fb99(0x196)]=function(_0x59c87d){},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x109)]=function(_0x480385){var _0x3b79b1=_0x19fb99;return Array['isArray'](_0x480385)||typeof _0x480385=='object'&&this[_0x3b79b1(0x1da)](_0x480385)===_0x3b79b1(0x1f6);},_0x3b798c['prototype'][_0x19fb99(0x1e9)]=function(_0x3277e3,_0x15bc20){},_0x3b798c[_0x19fb99(0x188)]['_cleanNode']=function(_0x3d12db){var _0x1bb90c=_0x19fb99;delete _0x3d12db[_0x1bb90c(0x106)],delete _0x3d12db[_0x1bb90c(0x179)],delete _0x3d12db[_0x1bb90c(0x146)];},_0x3b798c[_0x19fb99(0x188)][_0x19fb99(0x10c)]=function(_0x804785,_0x46b090){};let _0x1ab812=new _0x3b798c(),_0x4253f5={'props':_0x3f83e7[_0x19fb99(0x12d)]['props']||0x64,'elements':_0x3f83e7[_0x19fb99(0x12d)][_0x19fb99(0x1d6)]||0x64,'strLength':_0x3f83e7[_0x19fb99(0x12d)][_0x19fb99(0x16a)]||0x400*0x32,'totalStrLength':_0x3f83e7['defaultLimits'][_0x19fb99(0x14f)]||0x400*0x32,'autoExpandLimit':_0x3f83e7[_0x19fb99(0x12d)][_0x19fb99(0x152)]||0x1388,'autoExpandMaxDepth':_0x3f83e7[_0x19fb99(0x12d)][_0x19fb99(0x123)]||0xa},_0x5ccf32={'props':_0x3f83e7[_0x19fb99(0x17d)][_0x19fb99(0x20b)]||0x5,'elements':_0x3f83e7[_0x19fb99(0x17d)][_0x19fb99(0x1d6)]||0x5,'strLength':_0x3f83e7['reducedLimits'][_0x19fb99(0x16a)]||0x100,'totalStrLength':_0x3f83e7[_0x19fb99(0x17d)][_0x19fb99(0x14f)]||0x100*0x3,'autoExpandLimit':_0x3f83e7[_0x19fb99(0x17d)][_0x19fb99(0x152)]||0x1e,'autoExpandMaxDepth':_0x3f83e7['reducedLimits']['autoExpandMaxDepth']||0x2};if(_0x1e8675){let _0x2f3a37=_0x1ab812['serialize']['bind'](_0x1ab812);_0x1ab812[_0x19fb99(0x19b)]=function(_0x4f58de,_0x29d7d0,_0x30b459,_0x1f5fdf){return _0x2f3a37(_0x4f58de,_0x1e8675(_0x29d7d0),_0x30b459,_0x1f5fdf);};}function _0xc68888(_0x535031,_0x3340fc,_0x337e66,_0x22242c,_0x124bfa,_0x5f1e1f){var _0x46fc5e=_0x19fb99;let _0x56fb0c,_0x26a7c9;try{_0x26a7c9=_0x1e8773(),_0x56fb0c=_0x1caee6[_0x3340fc],!_0x56fb0c||_0x26a7c9-_0x56fb0c['ts']>_0x10a276['perLogpoint'][_0x46fc5e(0x13c)]&&_0x56fb0c[_0x46fc5e(0x1a2)]&&_0x56fb0c[_0x46fc5e(0x1a7)]/_0x56fb0c[_0x46fc5e(0x1a2)]<_0x10a276[_0x46fc5e(0x194)]['resetOnProcessingTimeAverageMs']?(_0x1caee6[_0x3340fc]=_0x56fb0c={'count':0x0,'time':0x0,'ts':_0x26a7c9},_0x1caee6['hits']={}):_0x26a7c9-_0x1caee6[_0x46fc5e(0x1ab)]['ts']>_0x10a276[_0x46fc5e(0x1fc)][_0x46fc5e(0x13c)]&&_0x1caee6[_0x46fc5e(0x1ab)][_0x46fc5e(0x1a2)]&&_0x1caee6[_0x46fc5e(0x1ab)][_0x46fc5e(0x1a7)]/_0x1caee6[_0x46fc5e(0x1ab)]['count']<_0x10a276[_0x46fc5e(0x1fc)][_0x46fc5e(0x1ec)]&&(_0x1caee6[_0x46fc5e(0x1ab)]={});let _0x135eed=[],_0x4de057=_0x56fb0c[_0x46fc5e(0x15d)]||_0x1caee6[_0x46fc5e(0x1ab)][_0x46fc5e(0x15d)]?_0x5ccf32:_0x4253f5,_0x5ea472=_0x57de65=>{var _0x1e64a0=_0x46fc5e;let _0x2f1ff9={};return _0x2f1ff9[_0x1e64a0(0x20b)]=_0x57de65[_0x1e64a0(0x20b)],_0x2f1ff9[_0x1e64a0(0x1d6)]=_0x57de65['elements'],_0x2f1ff9[_0x1e64a0(0x16a)]=_0x57de65[_0x1e64a0(0x16a)],_0x2f1ff9['totalStrLength']=_0x57de65[_0x1e64a0(0x14f)],_0x2f1ff9[_0x1e64a0(0x152)]=_0x57de65[_0x1e64a0(0x152)],_0x2f1ff9['autoExpandMaxDepth']=_0x57de65[_0x1e64a0(0x123)],_0x2f1ff9[_0x1e64a0(0x147)]=!0x1,_0x2f1ff9['noFunctions']=!_0x5af1c4,_0x2f1ff9[_0x1e64a0(0x11d)]=0x1,_0x2f1ff9['level']=0x0,_0x2f1ff9[_0x1e64a0(0x164)]=_0x1e64a0(0x167),_0x2f1ff9[_0x1e64a0(0x1d1)]=_0x1e64a0(0x16f),_0x2f1ff9[_0x1e64a0(0x1a1)]=!0x0,_0x2f1ff9[_0x1e64a0(0x187)]=[],_0x2f1ff9[_0x1e64a0(0x1ca)]=0x0,_0x2f1ff9['resolveGetters']=_0x3f83e7['resolveGetters'],_0x2f1ff9[_0x1e64a0(0x169)]=0x0,_0x2f1ff9[_0x1e64a0(0x143)]={'current':void 0x0,'parent':void 0x0,'index':0x0},_0x2f1ff9;};for(var _0x19c1cf=0x0;_0x19c1cf<_0x124bfa[_0x46fc5e(0x12e)];_0x19c1cf++)_0x135eed[_0x46fc5e(0x1c3)](_0x1ab812[_0x46fc5e(0x19b)]({'timeNode':_0x535031==='time'||void 0x0},_0x124bfa[_0x19c1cf],_0x5ea472(_0x4de057),{}));if(_0x535031==='trace'||_0x535031===_0x46fc5e(0x1c5)){let _0x11d4f0=Error[_0x46fc5e(0x1f7)];try{Error[_0x46fc5e(0x1f7)]=0x1/0x0,_0x135eed[_0x46fc5e(0x1c3)](_0x1ab812[_0x46fc5e(0x19b)]({'stackNode':!0x0},new Error()[_0x46fc5e(0x1af)],_0x5ea472(_0x4de057),{'strLength':0x1/0x0}));}finally{Error[_0x46fc5e(0x1f7)]=_0x11d4f0;}}return{'method':_0x46fc5e(0x177),'version':_0x2bde9f,'args':[{'ts':_0x337e66,'session':_0x22242c,'args':_0x135eed,'id':_0x3340fc,'context':_0x5f1e1f}]};}catch(_0x29c306){return{'method':_0x46fc5e(0x177),'version':_0x2bde9f,'args':[{'ts':_0x337e66,'session':_0x22242c,'args':[{'type':_0x46fc5e(0x15f),'error':_0x29c306&&_0x29c306[_0x46fc5e(0x113)]}],'id':_0x3340fc,'context':_0x5f1e1f}]};}finally{try{if(_0x56fb0c&&_0x26a7c9){let _0x52a27e=_0x1e8773();_0x56fb0c[_0x46fc5e(0x1a2)]++,_0x56fb0c[_0x46fc5e(0x1a7)]+=_0x5e742b(_0x26a7c9,_0x52a27e),_0x56fb0c['ts']=_0x52a27e,_0x1caee6[_0x46fc5e(0x1ab)][_0x46fc5e(0x1a2)]++,_0x1caee6['hits'][_0x46fc5e(0x1a7)]+=_0x5e742b(_0x26a7c9,_0x52a27e),_0x1caee6[_0x46fc5e(0x1ab)]['ts']=_0x52a27e,(_0x56fb0c[_0x46fc5e(0x1a2)]>_0x10a276[_0x46fc5e(0x194)][_0x46fc5e(0x151)]||_0x56fb0c['time']>_0x10a276['perLogpoint']['reduceOnAccumulatedProcessingTimeMs'])&&(_0x56fb0c[_0x46fc5e(0x15d)]=!0x0),(_0x1caee6[_0x46fc5e(0x1ab)][_0x46fc5e(0x1a2)]>_0x10a276[_0x46fc5e(0x1fc)][_0x46fc5e(0x151)]||_0x1caee6[_0x46fc5e(0x1ab)]['time']>_0x10a276['global'][_0x46fc5e(0x1e2)])&&(_0x1caee6[_0x46fc5e(0x1ab)][_0x46fc5e(0x15d)]=!0x0);}}catch{}}}return _0xc68888;}function G(_0x357a3e){var _0x1c1d5c=_0x548f0e;if(_0x357a3e&&typeof _0x357a3e==_0x1c1d5c(0x140)&&_0x357a3e[_0x1c1d5c(0x192)])switch(_0x357a3e['constructor'][_0x1c1d5c(0x1f1)]){case _0x1c1d5c(0x1f8):return _0x357a3e['hasOwnProperty'](Symbol[_0x1c1d5c(0x1cb)])?Promise[_0x1c1d5c(0x1ac)]():_0x357a3e;case'bound\\x20Promise':return Promise[_0x1c1d5c(0x1ac)]();}return _0x357a3e;}function _0x49dd(_0x48794b,_0x215201){var _0x5eb787=_0x5eb7();return _0x49dd=function(_0x49dd64,_0x5b9134){_0x49dd64=_0x49dd64-0x106;var _0x4735f0=_0x5eb787[_0x49dd64];return _0x4735f0;},_0x49dd(_0x48794b,_0x215201);}((_0x4ab1c6,_0x3770af,_0x3ce2fc,_0x3f6b32,_0x478f2c,_0x5bf3d1,_0xfe754b,_0x5a9d76,_0x1aab36,_0x3bc27c,_0x57f4e7,_0x4fa6c3)=>{var _0xf735ce=_0x548f0e;if(_0x4ab1c6['_console_ninja'])return _0x4ab1c6['_console_ninja'];let _0x313a8d={'consoleLog':()=>{},'consoleTrace':()=>{},'consoleTime':()=>{},'consoleTimeEnd':()=>{},'autoLog':()=>{},'autoLogMany':()=>{},'autoTraceMany':()=>{},'coverage':()=>{},'autoTrace':()=>{},'autoTime':()=>{},'autoTimeEnd':()=>{}};if(!X(_0x4ab1c6,_0x5a9d76,_0x478f2c))return _0x4ab1c6[_0xf735ce(0x16d)]=_0x313a8d,_0x4ab1c6['_console_ninja'];let _0x418c01=b(_0x4ab1c6),_0xd76728=_0x418c01[_0xf735ce(0x127)],_0x3e56d8=_0x418c01[_0xf735ce(0x115)],_0x3e2373=_0x418c01[_0xf735ce(0x14a)],_0x48f2ad={'hits':{},'ts':{}},_0x505066=J(_0x4ab1c6,_0x1aab36,_0x48f2ad,_0x5bf3d1,_0x4fa6c3,_0x478f2c==='next.js'?G:void 0x0),_0x48cb15=(_0x17b02e,_0x154ef3,_0x3a05a0,_0x463625,_0x51db52,_0x5042d9)=>{var _0x27df57=_0xf735ce;let _0x1159ce=_0x4ab1c6['_console_ninja'];try{return _0x4ab1c6['_console_ninja']=_0x313a8d,_0x505066(_0x17b02e,_0x154ef3,_0x3a05a0,_0x463625,_0x51db52,_0x5042d9);}finally{_0x4ab1c6[_0x27df57(0x16d)]=_0x1159ce;}},_0xcc7412=_0xab4b0c=>{_0x48f2ad['ts'][_0xab4b0c]=_0x3e56d8();},_0x3aeb93=(_0xbe2a9d,_0x37862a)=>{var _0x30e3cb=_0xf735ce;let _0x37627d=_0x48f2ad['ts'][_0x37862a];if(delete _0x48f2ad['ts'][_0x37862a],_0x37627d){let _0x464639=_0xd76728(_0x37627d,_0x3e56d8());_0x45f648(_0x48cb15(_0x30e3cb(0x1a7),_0xbe2a9d,_0x3e2373(),_0x5efb7d,[_0x464639],_0x37862a));}},_0x5b170d=_0x4b3a1c=>{var _0x5a439b=_0xf735ce,_0x1bd0d3;return _0x478f2c===_0x5a439b(0x1b1)&&_0x4ab1c6['origin']&&((_0x1bd0d3=_0x4b3a1c==null?void 0x0:_0x4b3a1c['args'])==null?void 0x0:_0x1bd0d3[_0x5a439b(0x12e)])&&(_0x4b3a1c['args'][0x0]['origin']=_0x4ab1c6[_0x5a439b(0x133)]),_0x4b3a1c;};_0x4ab1c6[_0xf735ce(0x16d)]={'consoleLog':(_0x1f92a3,_0x3d1b32)=>{var _0x384ddc=_0xf735ce;_0x4ab1c6[_0x384ddc(0x165)][_0x384ddc(0x177)][_0x384ddc(0x1f1)]!=='disabledLog'&&_0x45f648(_0x48cb15(_0x384ddc(0x177),_0x1f92a3,_0x3e2373(),_0x5efb7d,_0x3d1b32));},'consoleTrace':(_0x16d5a,_0x223858)=>{var _0x616644=_0xf735ce,_0xdf7629,_0x7ea927;_0x4ab1c6[_0x616644(0x165)]['log'][_0x616644(0x1f1)]!==_0x616644(0x118)&&((_0x7ea927=(_0xdf7629=_0x4ab1c6[_0x616644(0x1c8)])==null?void 0x0:_0xdf7629['versions'])!=null&&_0x7ea927[_0x616644(0x143)]&&(_0x4ab1c6[_0x616644(0x1c0)]=!0x0),_0x45f648(_0x5b170d(_0x48cb15(_0x616644(0x1a3),_0x16d5a,_0x3e2373(),_0x5efb7d,_0x223858))));},'consoleError':(_0x38f47b,_0x35429f)=>{_0x4ab1c6['_ninjaIgnoreNextError']=!0x0,_0x45f648(_0x5b170d(_0x48cb15('error',_0x38f47b,_0x3e2373(),_0x5efb7d,_0x35429f)));},'consoleTime':_0x4cf735=>{_0xcc7412(_0x4cf735);},'consoleTimeEnd':(_0x566c48,_0x364eea)=>{_0x3aeb93(_0x364eea,_0x566c48);},'autoLog':(_0x1eb1b1,_0xa812f2)=>{var _0x1ace51=_0xf735ce;_0x45f648(_0x48cb15(_0x1ace51(0x177),_0xa812f2,_0x3e2373(),_0x5efb7d,[_0x1eb1b1]));},'autoLogMany':(_0x56ca86,_0x4bac87)=>{var _0x3394a4=_0xf735ce;_0x45f648(_0x48cb15(_0x3394a4(0x177),_0x56ca86,_0x3e2373(),_0x5efb7d,_0x4bac87));},'autoTrace':(_0x417845,_0x145484)=>{var _0x27ae88=_0xf735ce;_0x45f648(_0x5b170d(_0x48cb15(_0x27ae88(0x1a3),_0x145484,_0x3e2373(),_0x5efb7d,[_0x417845])));},'autoTraceMany':(_0xca37d7,_0x262246)=>{var _0x26f92c=_0xf735ce;_0x45f648(_0x5b170d(_0x48cb15(_0x26f92c(0x1a3),_0xca37d7,_0x3e2373(),_0x5efb7d,_0x262246)));},'autoTime':(_0x32789a,_0x59deba,_0xcc1c2c)=>{_0xcc7412(_0xcc1c2c);},'autoTimeEnd':(_0x58bdab,_0x21cfd7,_0x507017)=>{_0x3aeb93(_0x21cfd7,_0x507017);},'coverage':_0x237fb5=>{var _0x4ec628=_0xf735ce;_0x45f648({'method':_0x4ec628(0x10f),'version':_0x5bf3d1,'args':[{'id':_0x237fb5}]});}};let _0x45f648=H(_0x4ab1c6,_0x3770af,_0x3ce2fc,_0x3f6b32,_0x478f2c,_0x3bc27c,_0x57f4e7),_0x5efb7d=_0x4ab1c6[_0xf735ce(0x116)];return _0x4ab1c6['_console_ninja'];})(globalThis,_0x548f0e(0x17e),_0x548f0e(0x154),\"c:\\\\Users\\\\said_\\\\.vscode\\\\extensions\\\\wallabyjs.console-ninja-1.0.501\\\\node_modules\",_0x548f0e(0x131),_0x548f0e(0x1dc),_0x548f0e(0x144),_0x548f0e(0x1b0),_0x548f0e(0x150),_0x548f0e(0x176),_0x548f0e(0x111),{\"resolveGetters\":false,\"defaultLimits\":{\"props\":100,\"elements\":100,\"strLength\":51200,\"totalStrLength\":51200,\"autoExpandLimit\":5000,\"autoExpandMaxDepth\":10},\"reducedLimits\":{\"props\":5,\"elements\":5,\"strLength\":256,\"totalStrLength\":768,\"autoExpandLimit\":30,\"autoExpandMaxDepth\":2},\"reducePolicy\":{\"perLogpoint\":{\"reduceOnCount\":50,\"reduceOnAccumulatedProcessingTimeMs\":100,\"resetWhenQuietMs\":500,\"resetOnProcessingTimeAverageMs\":100},\"global\":{\"reduceOnCount\":1000,\"reduceOnAccumulatedProcessingTimeMs\":300,\"resetWhenQuietMs\":50,\"resetOnProcessingTimeAverageMs\":100}}});");
  } catch (e) {
    console.error(e);
  }
}
; /* istanbul ignore next */
function oo_oo(/**@type{any}**/i) {
  for (var _len = arguments.length, v = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    v[_key - 1] = arguments[_key];
  }
  try {
    oo_cm().consoleLog(i, v);
  } catch (e) {}
  return v;
}
; /* istanbul ignore next */
function oo_tr(/**@type{any}**/i) {
  for (var _len2 = arguments.length, v = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
    v[_key2 - 1] = arguments[_key2];
  }
  try {
    oo_cm().consoleTrace(i, v);
  } catch (e) {}
  return v;
}
; /* istanbul ignore next */
function oo_tx(/**@type{any}**/i) {
  for (var _len3 = arguments.length, v = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
    v[_key3 - 1] = arguments[_key3];
  }
  try {
    oo_cm().consoleError(i, v);
  } catch (e) {}
  return v;
}
; /* istanbul ignore next */
function oo_ts(/**@type{any}**/v) {
  try {
    oo_cm().consoleTime(v);
  } catch (e) {}
  return v;
}
; /* istanbul ignore next */
function oo_te(/**@type{any}**/v, /**@type{any}**/i) {
  try {
    oo_cm().consoleTimeEnd(v, i);
  } catch (e) {}
  return v;
}
; /*eslint unicorn/no-abusive-eslint-disable:,eslint-comments/disable-enable-pair:,eslint-comments/no-unlimited-disable:,eslint-comments/no-aggregating-enable:,eslint-comments/no-duplicate-disable:,eslint-comments/no-unused-disable:,eslint-comments/no-unused-enable:,*/

/***/ },

/***/ "./assets/js/theme/common/utils/banner-utils.js"
/*!******************************************************!*\
  !*** ./assets/js/theme/common/utils/banner-utils.js ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _ie_helpers__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ie-helpers */ "./assets/js/theme/common/utils/ie-helpers.js");

var bannerUtils = {
  dispatchProductBannerEvent: function dispatchProductBannerEvent(productAttributes) {
    if (!productAttributes.price || _ie_helpers__WEBPACK_IMPORTED_MODULE_0__.isBrowserIE) return;
    var price = 0;
    if (!productAttributes.price.price_range) {
      if (productAttributes.price.without_tax) {
        price = productAttributes.price.without_tax.value;
      }
      if (productAttributes.price.with_tax) {
        price = productAttributes.price.with_tax.value;
      }
    }
    var evt = new CustomEvent('bigcommerce.productpricechange', {
      detail: {
        amount: price
      }
    });
    window.dispatchEvent(evt);
  }
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (bannerUtils);

/***/ },

/***/ "./assets/js/theme/common/utils/ie-helpers.js"
/*!****************************************************!*\
  !*** ./assets/js/theme/common/utils/ie-helpers.js ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   convertIntoArray: () => (/* binding */ convertIntoArray),
/* harmony export */   isBrowserIE: () => (/* binding */ isBrowserIE)
/* harmony export */ });
var isBrowserIE = !!document.documentMode;
var convertIntoArray = function convertIntoArray(collection) {
  return Array.prototype.slice.call(collection);
};

/***/ },

/***/ "./assets/js/theme/common/utils/pagination-utils.js"
/*!**********************************************************!*\
  !*** ./assets/js/theme/common/utils/pagination-utils.js ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   wishlistPaginatorHelper: () => (/* binding */ wishlistPaginatorHelper)
/* harmony export */ });
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
var changeWishlistPaginationLinks = function changeWishlistPaginationLinks(wishlistUrl) {
  for (var _len = arguments.length, paginationItems = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    paginationItems[_key - 1] = arguments[_key];
  }
  return $.each(paginationItems, function (_, $item) {
    var paginationLink = $item.children('.pagination-link');
    if ($item.length && !paginationLink.attr('href').includes('page=')) {
      var pageNumber = paginationLink.attr('href');
      paginationLink.attr('href', wishlistUrl + "page=" + pageNumber);
    }
  });
};

/**
 * helps to withdraw differences in structures around the stencil resource pagination
 */
var wishlistPaginatorHelper = function wishlistPaginatorHelper() {
  var $paginationList = $('.pagination-list');
  if (!$paginationList.length) return;
  var $nextItem = $('.pagination-item--next', $paginationList);
  var $prevItem = $('.pagination-item--previous', $paginationList);
  var currentHref = $('[data-pagination-current-page-link]').attr('href');
  var partialPaginationUrl = currentHref.split('page=').shift();
  changeWishlistPaginationLinks(partialPaginationUrl, $prevItem, $nextItem);
};

/***/ },

/***/ "./assets/js/theme/product/image-gallery.js"
/*!**************************************************!*\
  !*** ./assets/js/theme/product/image-gallery.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ImageGallery)
/* harmony export */ });
/* harmony import */ var lodash_clone__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/clone */ "./node_modules/lodash/clone.js");
/* harmony import */ var lodash_clone__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_clone__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash_uniqueId__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash/uniqueId */ "./node_modules/lodash/uniqueId.js");
/* harmony import */ var lodash_uniqueId__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_uniqueId__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var slick_carousel__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! slick-carousel */ "./node_modules/slick-carousel/slick/slick.min.js");
/* harmony import */ var slick_carousel__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(slick_carousel__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var baguettebox__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! baguettebox */ "./node_modules/baguettebox.js/dist/baguetteBox.min.js");
/* harmony import */ var baguettebox__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(baguettebox__WEBPACK_IMPORTED_MODULE_4__);


// ============================================================================
// PAPATHEMES SARAHMARKET CUSTOMIZATION:
// - Using slick carousel for image thumbnails.
// - Using baguetteBox for image lightbox.
// ============================================================================



// eslint-disable-next-line import/no-unresolved

var ImageGallery = /*#__PURE__*/function () {
  function ImageGallery($gallery) {
    var _this = this;
    this.$gallery = $gallery;
    this.$mainCarousel = $gallery.find('[data-image-gallery-main]');
    this.$navCarousel = $gallery.find('[data-image-gallery-nav]');
    this.$videoPlayer = $gallery.find('[data-video-player]');
    this.$videoPlayerIframe = this.$videoPlayer.find('iframe');
    var $defSlide = this.$mainCarousel.find('.slick-current');
    var defSlideIdx = $defSlide.parent().children().index($defSlide);
    this.currentSlideIndex = defSlideIdx > -1 ? defSlideIdx : 0;
    var uid = lodash_uniqueId__WEBPACK_IMPORTED_MODULE_1___default()('');
    if (this.$mainCarousel.attr('id') === '') {
      this.$mainCarousel.attr('id', "imageGalleryMainCarousel" + uid);
    }
    if (this.$navCarousel.attr('id') === '') {
      this.$navCarousel.attr('id', "imageGalleryNavCarousel" + uid);
    }
    this.baguetteBoxOptions = {
      onChange: function onChange(currentIndex) {
        _this.stopVideo();
        _this.$videoPlayer.removeClass('_bb');
        _this.$gallery.removeClass('_bb');
        var slick = _this.$mainCarousel.slick('getSlick');
        var $a = jquery__WEBPACK_IMPORTED_MODULE_2___default()(slick.$slides[currentIndex]).find('[data-video-id]').clone(false).on('click', function (event) {
          event.preventDefault();
          _this.$gallery.addClass('_bb');
          _this.$videoPlayer.addClass('_bb');
          _this.showVideo(jquery__WEBPACK_IMPORTED_MODULE_2___default()(event.currentTarget).data('videoUrl'));
        });
        if ($a.length > 0) {
          var $figure = jquery__WEBPACK_IMPORTED_MODULE_2___default()('#baguetteBox-slider').children().eq(currentIndex).children('figure');
          $figure.html('').append($a);
        }
      },
      afterHide: function afterHide() {
        _this.stopVideo();
        _this.$videoPlayer.removeClass('_bb');
        _this.$gallery.removeClass('_bb');
      },
      removeVideoClickEvent: function removeVideoClickEvent() {
        _this.$mainCarousel.find('[data-video-id]').each(function (i, el) {
          var $el = jquery__WEBPACK_IMPORTED_MODULE_2___default()(el);
          var $clone = $el.clone(false);
          $el.after($clone).remove();
        });
      }
    };
  }
  var _proto = ImageGallery.prototype;
  _proto.stopVideo = function stopVideo() {
    this.$videoPlayerIframe.attr('src', '');
    this.$videoPlayer.addClass('hide');
  };
  _proto.showVideo = function showVideo(src) {
    this.$videoPlayer.removeClass('hide');
    this.$videoPlayerIframe.attr('src', src);
  };
  _proto.init = function init() {
    this.bindEvents();
  };
  _proto.setMainImage = function setMainImage(imgObj) {
    this.currentImage = lodash_clone__WEBPACK_IMPORTED_MODULE_0___default()(imgObj);
    this.swapMainImage();
  };
  _proto.setAlternateImage = function setAlternateImage(imgObj) {
    if (!this.savedImage) {
      this.savedImage = lodash_clone__WEBPACK_IMPORTED_MODULE_0___default()(this.currentImage);
    }
    this.setMainImage(imgObj);
  };
  _proto.restoreImage = function restoreImage() {
    if (this.savedImage) {
      this.setMainImage(this.savedImage);
      delete this.savedImage;
    }
  };
  _proto.setActiveThumb = function setActiveThumb() {
    var i = this.$mainCarousel.slick('slickCurrentSlide');
    this.$navCarousel.find('.slick-slide').removeClass('slick-current').eq(i).addClass('slick-current');
  };
  _proto.swapMainImage = function swapMainImage(_temp) {
    var _ref = _temp === void 0 ? {} : _temp,
      _ref$ignoreBaguetteBo = _ref.ignoreBaguetteBox,
      ignoreBaguetteBox = _ref$ignoreBaguetteBo === void 0 ? false : _ref$ignoreBaguetteBo;
    /*
    try {
        this.$mainCarousel.slick('slickGoTo', this.currentSlideIndex);
    } catch (e) {
        // ignore
    }
    */
    jquery__WEBPACK_IMPORTED_MODULE_2___default()('.slick-current', this.$navCarousel).removeClass('slick-current');
    this.$mainCarousel.find('.slick-slide').eq(this.currentSlideIndex).find('img').attr('src', this.currentImage.mainImageUrl);
    this.$mainCarousel.find('.slick-slide').eq(this.currentSlideIndex).find('img').attr('srcset', this.currentImage.mainImageSrcset);
    this.$mainCarousel.find('.slick-slide').eq(this.currentSlideIndex).find('a').attr('href', this.currentImage.zoomImageUrl);
    if (!ignoreBaguetteBox) {
      // empty lightbox contents of current galley so that it will be created again
      jquery__WEBPACK_IMPORTED_MODULE_2___default()('#baguetteBox-slider').html('');
      baguettebox__WEBPACK_IMPORTED_MODULE_4___default().run("#" + this.$mainCarousel.attr('id'), Object.assign({}, this.baguetteBoxOptions)); // init again
      this.baguetteBoxOptions.removeVideoClickEvent();
    }
  };
  _proto.bindEvents = function bindEvents() {
    var _this2 = this;
    this.fixLayoutShift();
    this.$mainCarousel.on('init', function () {
      var $img = jquery__WEBPACK_IMPORTED_MODULE_2___default()("[data-slick-index=\"" + _this2.currentSlideIndex + "\"] img", _this2.$mainCarousel);
      var $a = $img.closest('a');
      _this2.currentImage = {
        mainImageUrl: $a.data('originalImg') || $img.attr('src'),
        zoomImageUrl: $a.data('originalZoom'),
        mainImageSrcset: $a.data('originalSrcset'),
        $selectedThumb: null
      };

      // papathemes: fix ADA
      _this2.$mainCarousel.attr('role', 'none');
      _this2.$mainCarousel.find('li').attr('role', 'none');
    }).on('beforeChange', function (event, slick, currentSlide, nextSlide) {
      _this2.currentSlideIndex = nextSlide;
      var $img = jquery__WEBPACK_IMPORTED_MODULE_2___default()("[data-slick-index=\"" + nextSlide + "\"] img", _this2.$mainCarousel);
      var $a = $img.closest('a');
      _this2.currentImage = {
        mainImageUrl: $a.data('originalImg') || $img.attr('src'),
        zoomImageUrl: $a.data('originalZoom'),
        mainImageSrcset: $a.data('originalSrcset'),
        $selectedThumb: null
      };

      // Dont re-init BaquetteBox if not actually slide to next page
      var ignoreBaguetteBox = _this2.$navCarousel.find('.slick-current').length > 0 && currentSlide === nextSlide;
      _this2.swapMainImage({
        ignoreBaguetteBox: ignoreBaguetteBox
      });
      _this2.savedImage = null;
    }).on('afterChange', function () {
      _this2.setActiveThumb();
      _this2.stopVideo();
    }).slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      infinite: false,
      initialSlide: this.currentSlideIndex,
      asNavFor: this.$navCarousel.length > 0 ? "#" + this.$navCarousel.attr('id') : null,
      swipe: false,
      arrows: false,
      responsive: [{
        breakpoint: 800,
        settings: {
          swipe: true
        }
      }]
    });
    this.$navCarousel.on('init', function () {
      // papathemes: fix ADA
      _this2.$navCarousel.attr('role', 'none');
      _this2.$navCarousel.find('li').attr('role', 'none');
    });

    // setTimeout(() => {
    this.$navCarousel.on('setPosition', function () {
      try {
        var slick = _this2.$navCarousel.slick('getSlick');
        if (slick.options.slidesToShow >= slick.slideCount) {
          _this2.$navCarousel.find('.slick-track').css('transform', 'none');
        }
      } catch (e) {
        // ignore
      }
    });
    this.$navCarousel.on('init', function () {
      _this2.$navCarousel.find('.slick-slide').on('keypress', function (event) {
        var keyCode = event.keyCode || event.which;
        if (keyCode === 13 || keyCode === 32) {
          event.preventDefault();
          _this2.$mainCarousel.slick('slickGoTo', jquery__WEBPACK_IMPORTED_MODULE_2___default()(event.target).data('slickIndex'));
        }
      });
    });
    if (this.$navCarousel.data('imageGalleryNavHorizontal')) {
      this.$navCarousel.slick({
        slidesToShow: parseInt(this.$navCarousel.data('image-gallery-nav-slides'), 10),
        slidesToScroll: 1,
        infinite: false,
        initialSlide: this.currentSlideIndex,
        asNavFor: "#" + this.$mainCarousel.attr('id'),
        arrows: true,
        focusOnSelect: true,
        centerPadding: 0,
        adaptiveHeight: true,
        // variableWidth: true,
        lazyLoad: 'progressive',
        responsive: [{
          breakpoint: 550,
          settings: {
            // arrows: false,
          }
        }]
      });
    } else {
      this.$navCarousel.slick({
        slidesToShow: parseInt(this.$navCarousel.data('image-gallery-nav-slides'), 10),
        slidesToScroll: 1,
        infinite: false,
        initialSlide: this.currentSlideIndex,
        asNavFor: "#" + this.$mainCarousel.attr('id'),
        arrows: true,
        vertical: true,
        verticalSwiping: true,
        focusOnSelect: true,
        centerPadding: 0,
        adaptiveHeight: true,
        lazyLoad: 'progressive',
        responsive: [{
          breakpoint: 550,
          settings: {
            vertical: false,
            verticalSwiping: false
            // slidesToShow: 1,
            // arrows: false,
            // variableWidth: true,
          }
        }]
      });
    }
    // }, 200);

    baguettebox__WEBPACK_IMPORTED_MODULE_4___default().run("#" + this.$mainCarousel.attr('id'), Object.assign({}, this.baguetteBoxOptions));
    this.baguetteBoxOptions.removeVideoClickEvent();
    var onVideoClick = function onVideoClick(event) {
      event.preventDefault();
      _this2.showVideo(jquery__WEBPACK_IMPORTED_MODULE_2___default()(event.currentTarget).data('videoUrl'));
    };
    this.$mainCarousel.on('click', '[data-video-id]', onVideoClick);
  };
  _proto.fixLayoutShift = function fixLayoutShift() {
    var _this3 = this;
    var mainCarouselInitHeight = this.$mainCarousel.height();
    this.$mainCarousel.one('init', function () {
      _this3.$mainCarousel.css('height', mainCarouselInitHeight);
    }).one('breakpoint destroy', function () {
      _this3.$navCarousel.css('height', '');
    });
    var navCarouselInitHeight = this.$navCarousel.height();
    this.$navCarousel.one('init', function (event, slick) {
      if (slick && slick.options && !slick.options.vertical) {
        _this3.$navCarousel.css('height', navCarouselInitHeight);
      }
    }).one('breakpoint destroy', function () {
      _this3.$navCarousel.css('height', '');
    });
    jquery__WEBPACK_IMPORTED_MODULE_2___default()(window).one('resize', function () {
      _this3.$mainCarousel.css('height', '');
      _this3.$navCarousel.css('height', '');
    });
  };
  return ImageGallery;
}();


/***/ },

/***/ "./assets/js/theme/wishlist.js"
/*!*************************************!*\
  !*** ./assets/js/theme/wishlist.js ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ WishList)
/* harmony export */ });
/* harmony import */ var foundation_sites__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! foundation-sites */ "./node_modules/foundation-sites/js/foundation/foundation.js");
/* harmony import */ var foundation_sites__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(foundation_sites__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var foundation_sites_js_foundation_foundation_reveal__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! foundation-sites/js/foundation/foundation.reveal */ "./node_modules/foundation-sites/js/foundation/foundation.reveal.js");
/* harmony import */ var foundation_sites_js_foundation_foundation_reveal__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(foundation_sites_js_foundation_foundation_reveal__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _common_nod__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./common/nod */ "./assets/js/theme/common/nod.js");
/* harmony import */ var _page_manager__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../page-manager */ "./assets/js/page-manager.js");
/* harmony import */ var _common_utils_pagination_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./common/utils/pagination-utils */ "./assets/js/theme/common/utils/pagination-utils.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }





var WishList = /*#__PURE__*/function (_PageManager) {
  function WishList(context) {
    var _this;
    _this = _PageManager.call(this, context) || this;
    _this.options = {
      template: 'account/add-wishlist'
    };
    return _this || _assertThisInitialized(_this);
  }

  /**
   * Creates a confirm box before deleting all wish lists
   */
  _inheritsLoose(WishList, _PageManager);
  var _proto = WishList.prototype;
  _proto.wishlistDeleteConfirm = function wishlistDeleteConfirm() {
    var _this2 = this;
    $('body').on('click', '[data-wishlist-delete]', function (event) {
      var confirmed = window.confirm(_this2.context.wishlistDelete);
      if (confirmed) {
        return true;
      }
      event.preventDefault();
    });
  };
  _proto.registerAddWishListValidation = function registerAddWishListValidation($addWishlistForm) {
    var _this3 = this;
    this.addWishlistValidator = (0,_common_nod__WEBPACK_IMPORTED_MODULE_2__["default"])({
      submit: '.wishlist-form input[type="submit"]'
    });
    this.addWishlistValidator.add([{
      selector: '.wishlist-form input[name="wishlistname"]',
      validate: function validate(cb, val) {
        var result = val.length > 0;
        cb(result);
      },
      errorMessage: this.context.enterWishlistNameError
    }]);
    $addWishlistForm.on('submit', function (event) {
      _this3.addWishlistValidator.performCheck();
      if (_this3.addWishlistValidator.areAll('valid')) {
        return;
      }
      event.preventDefault();
    });
  };
  _proto.onReady = function onReady() {
    var $addWishListForm = $('.wishlist-form');
    if ($('[data-pagination-wishlist]').length) {
      (0,_common_utils_pagination_utils__WEBPACK_IMPORTED_MODULE_4__.wishlistPaginatorHelper)();
    }
    if ($addWishListForm.length) {
      this.registerAddWishListValidation($addWishListForm);
    }
    this.wishlistDeleteConfirm();
  };
  return WishList;
}(_page_manager__WEBPACK_IMPORTED_MODULE_3__["default"]);


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc19wYXBhdGhlbWVzX2Fsc28tYm91Z2h0X2pzLWFzc2V0c19qc190aGVtZV9jb21tb25fcHJvZHVjdC1kZXRhaWxzX2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7MEJBQ0EsdUtBQUFBLENBQUEsRUFBQUMsQ0FBQSxFQUFBQyxDQUFBLHdCQUFBQyxNQUFBLEdBQUFBLE1BQUEsT0FBQUMsQ0FBQSxHQUFBRixDQUFBLENBQUFHLFFBQUEsa0JBQUFDLENBQUEsR0FBQUosQ0FBQSxDQUFBSyxXQUFBLDhCQUFBQyxFQUFBTixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFDLENBQUEsR0FBQUwsQ0FBQSxJQUFBQSxDQUFBLENBQUFNLFNBQUEsWUFBQUMsU0FBQSxHQUFBUCxDQUFBLEdBQUFPLFNBQUEsRUFBQUMsQ0FBQSxHQUFBQyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxDQUFBQyxTQUFBLFVBQUFLLG1CQUFBLENBQUFILENBQUEsdUJBQUFWLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFFLENBQUEsRUFBQUMsQ0FBQSxFQUFBRyxDQUFBLEVBQUFJLENBQUEsTUFBQUMsQ0FBQSxHQUFBWCxDQUFBLFFBQUFZLENBQUEsT0FBQUMsQ0FBQSxLQUFBRixDQUFBLEtBQUFiLENBQUEsS0FBQWdCLENBQUEsRUFBQXBCLENBQUEsRUFBQXFCLENBQUEsRUFBQUMsQ0FBQSxFQUFBTixDQUFBLEVBQUFNLENBQUEsQ0FBQUMsSUFBQSxDQUFBdkIsQ0FBQSxNQUFBc0IsQ0FBQSxXQUFBQSxFQUFBckIsQ0FBQSxFQUFBQyxDQUFBLFdBQUFNLENBQUEsR0FBQVAsQ0FBQSxFQUFBUSxDQUFBLE1BQUFHLENBQUEsR0FBQVosQ0FBQSxFQUFBbUIsQ0FBQSxDQUFBZixDQUFBLEdBQUFGLENBQUEsRUFBQW1CLENBQUEsZ0JBQUFDLEVBQUFwQixDQUFBLEVBQUFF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LElBQUksQ0FBQzVKLFlBQVksQ0FBQytKLFlBQVksQ0FBQyxDQUFDO0lBQ3BDO0VBQ0o7O0VBRUE7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7O0VBRUE7O0VBRUE7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7O0VBRUE7RUFDQTtFQUNBO0VBQ0E7O0VBRUE7RUFDQTs7RUFFQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7O0VBRUE7O0VBRUE7RUFDQTtFQUNBO0VBQ0E7O0VBRUE7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBOztFQUVBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTs7RUFFQTtFQUNBO0VBQ0E7RUFDQTs7RUFFQTtFQUNBOztFQUVBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTs7RUFFQTs7RUFFQTtFQUNBO0VBQ0E7RUFDQTs7RUFFQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTs7RUFFQTs7RUFFQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTs7RUFFQTtFQUNBO0VBQ0E7RUFDQTs7RUFFQTtFQUNBOztFQUVBO0VBQ0E7O0VBRUE7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBOztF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Q0o7TUFFQWxZLEtBQUssQ0FBQ3hNLGNBQWMsQ0FBQyxDQUFDO0lBQzFCLENBQUMsQ0FBQztFQUNOLENBQUM7RUFBQTVJLE1BQUEsQ0FFRHV0QixPQUFPLEdBQVAsU0FBQUEsT0FBT0EsQ0FBQSxFQUFHO0lBQ04sSUFBTUMsZ0JBQWdCLEdBQUdydkIsQ0FBQyxDQUFDLGdCQUFnQixDQUFDO0lBRTVDLElBQUlBLENBQUMsQ0FBQyw0QkFBNEIsQ0FBQyxDQUFDNUYsTUFBTSxFQUFFO01BQ3hDbXZCLHVGQUF1QixDQUFDLENBQUM7SUFDN0I7SUFFQSxJQUFJOEYsZ0JBQWdCLENBQUNqMUIsTUFBTSxFQUFFO01BQ3pCLElBQUksQ0FBQ3EwQiw2QkFBNkIsQ0FBQ1ksZ0JBQWdCLENBQUM7SUFDeEQ7SUFFQSxJQUFJLENBQUNoQixxQkFBcUIsQ0FBQyxDQUFDO0VBQ2hDLENBQUM7RUFBQSxPQUFBSixRQUFBO0FBQUEsRUFsRWlDRCxxREFBVyIsInNvdXJjZXMiOlsid2VicGFjazovL3BhcGF0aGVtZXMtYmVhdXRpZnkvLi9hc3NldHMvanMvcGFwYXRoZW1lcy9hbHNvLWJvdWdodC5qcyIsIndlYnBhY2s6Ly9wYXBhdGhlbWVzLWJlYXV0aWZ5Ly4vYXNzZXRzL2pzL3BhcGF0aGVtZXMvdXRpbHMuanMiLCJ3ZWJwYWNrOi8vcGFwYXRoZW1lcy1iZWF1dGlmeS8uL2Fzc2V0cy9qcy90aGVtZS9jb21tb24vcHJvZHVjdC1kZXRhaWxzLmpzIiwid2VicGFjazovL3BhcGF0aGVtZXMtYmVhdXRpZnkvLi9hc3NldHMvanMvdGhlbWUvY29tbW9uL3V0aWxzL2Jhbm5lci11dGlscy5qcyIsIndlYnBhY2s6Ly9wYXBhdGhlbWVzLWJlYXV0aWZ5Ly4vYXNzZXRzL2pzL3RoZW1lL2NvbW1vbi91dGlscy9pZS1oZWxwZXJzLmpzIiwid2VicGFjazovL3BhcGF0aGVtZXMtYmVhdXRpZnkvLi9hc3NldHMvanMvdGhlbWUvY29tbW9uL3V0aWxzL3BhZ2luYXRpb24tdXRpbHMuanMiLCJ3ZWJwYWNrOi8vcGFwYXRoZW1lcy1iZWF1dGlmeS8uL2Fzc2V0cy9qcy90aGVtZS9wcm9kdWN0L2ltYWdlLWdhbGxlcnkuanMiLCJ3ZWJwYWNrOi8vcGFwYXRoZW1lcy1iZWF1dGlmeS8uL2Fzc2V0cy9qcy90aGVtZS93aXNobGlzdC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgXywgeyBpbmRleE9mIH0gZnJvbSAnbG9kYXNoJztcbmltcG9ydCB1dGlscyBmcm9tICdAYmlnY29tbWVyY2Uvc3RlbmNpbC11dGlscyc7XG5pbXBvcnQgY29sbGFwc2libGVGYWN0b3J5LCB7IENvbGxhcHNpYmxlRXZlbnRzIH0gZnJvbSAnLi4vdGhlbWUvY29tbW9uL2NvbGxhcHNpYmxlJztcbmltcG9ydCBQcm9kdWN0RGV0YWlscyBmcm9tICcuLi90aGVtZS9jb21tb24vcHJvZHVjdC1kZXRhaWxzJztcbmltcG9ydCBzY3JvbGxUb0VsZW1lbnQgZnJvbSAnc2Nyb2xsLXRvLWVsZW1lbnQnO1xuaW1wb3J0IHsgY3VycmVuY3lGb3JtYXQsIGV4dHJhY3RNb25leSB9IGZyb20gJy4vdXRpbHMnO1xuaW1wb3J0IHsgZGVmYXVsdE1vZGFsIH0gZnJvbSAnLi4vdGhlbWUvZ2xvYmFsL21vZGFsJztcbmltcG9ydCBzd2FsIGZyb20gJ3N3ZWV0YWxlcnQyJztcbmltcG9ydCBNdXN0YWNoZSBmcm9tICdtdXN0YWNoZSc7XG4vL1xuLy8gaHR0cHM6Ly9qYXZhc2NyaXB0LmluZm8vdGFzay9kZWxheS1wcm9taXNlXG4vL1xuZnVuY3Rpb24gZGVsYXkobXMpIHtcbiAgICByZXR1cm4gbmV3IFByb21pc2UocmVzb2x2ZSA9PiBzZXRUaW1lb3V0KHJlc29sdmUsIG1zKSk7XG59XG5cbi8vXG4vLyBodHRwczovL2hhY2tlcm5vb24uY29tL2Z1bmN0aW9uYWwtamF2YXNjcmlwdC1yZXNvbHZpbmctcHJvbWlzZXMtc2VxdWVudGlhbGx5LTdhYWMxOGM0NDMxZVxuLy9cbmZ1bmN0aW9uIHByb21pc2VTZXJpYWwoZnVuY3MpIHtcbiAgICByZXR1cm4gZnVuY3MucmVkdWNlKFxuICAgICAgICAocHJvbWlzZSwgZnVuYykgPT4gcHJvbWlzZS50aGVuKHJlc3VsdCA9PiBmdW5jKCkudGhlbihBcnJheS5wcm90b3R5cGUuY29uY2F0LmJpbmQocmVzdWx0KSkpLFxuICAgICAgICBQcm9taXNlLnJlc29sdmUoW10pLFxuICAgICk7XG59XG5cbmZ1bmN0aW9uIHJlcG9ydEZvcm1WYWxpZGl0eShmb3JtKSB7XG4gICAgbGV0IHZhbGlkID0gdHJ1ZTtcbiAgICBpZiAoZm9ybSAmJiBmb3JtLmNoZWNrVmFsaWRpdHkpIHtcbiAgICAgICAgdmFsaWQgPSBmb3JtLmNoZWNrVmFsaWRpdHkoKTtcbiAgICAgICAgaWYgKCF2YWxpZCkge1xuICAgICAgICAgICAgaWYgKGZvcm0ucmVwb3J0VmFsaWRpdHkpIHtcbiAgICAgICAgICAgICAgICBmb3JtLnJlcG9ydFZhbGlkaXR5KCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHZhbGlkID0gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gdmFsaWQ7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEFsc29Cb3VnaHQge1xuICAgIGNvbnN0cnVjdG9yKHBhcmVudFByb2R1Y3REZXRhaWxzLCB7XG4gICAgICAgIHRodW1ibmFpbFRlbXBsYXRlID0gYFxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInByb2R1Y3RWaWV3LWFsc29Cb3VnaHQtdGh1bWJuYWlsLWl0ZW0ge3sjY2hlY2tlZH19aXMtY2hlY2tlZHt7L2NoZWNrZWR9fVwiIGRhdGEtdGh1bWJuYWlsLXByb2R1Y3QtaWQ9XCJ7e2lkfX1cIj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvZHVjdFZpZXctYWxzb0JvdWdodC1pdGVtLWltYWdlXCI+XG4gICAgICAgICAgICAgICAgICAgIDxhIGNsYXNzPVwicHJvZHVjdFZpZXctYWxzb0JvdWdodC10aHVtYm5haWwtbGFiZWxcIiBocmVmPVwie3t1cmx9fVwiIHRhcmdldD1cIl9ibGFua1wiPjxpbWcgY2xhc3M9XCJsYXp5bG9hZFwiIHNyYz1cInt7bG9hZGluZ0ltZ319XCIgZGF0YS1zcmM9XCJ7e2ltZ319XCIgYWx0PVwie3tuYW1lfX1cIiB0aXRsZT1cInt7bmFtZX19XCI+PC9hPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgIGAsXG4gICAgICAgIHByb2R1Y3REZXRhaWxzVGVtcGxhdGUgPSBgXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvZHVjdFZpZXctYWxzb0JvdWdodC1pdGVtLWlubmVyXCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInByb2R1Y3RWaWV3LWFsc29Cb3VnaHQtaXRlbS1jaGVja1wiPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZm9ybS1maWVsZFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJmb3JtLWNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIiBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBuYW1lPVwicHJvZHVjdFZpZXctYWxzb0JvdWdodC1pdGVtLWNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZD1cInByb2R1Y3RWaWV3LWFsc29Cb3VnaHQtaXRlbS1jaGVja2JveC17e2lkfX1cIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPVwie3tpZH19XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB7eyNjaGVja2VkfX1jaGVja2Vke3svY2hlY2tlZH19XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1hbHNvLWJvdWdodC1jaGVja2JveD5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxsYWJlbCBjbGFzcz1cImZvcm0tbGFiZWwge3sjY2hlY2tlZH19aXMtY2hlY2tlZHt7L2NoZWNrZWR9fVwiIGZvcj1cInByb2R1Y3RWaWV3LWFsc29Cb3VnaHQtaXRlbS1jaGVja2JveC17e2lkfX1cIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvZHVjdFZpZXctYWxzb0JvdWdodC1pdGVtLXRpdGxlXCI+e3tuYW1lfX08L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvZHVjdFZpZXctYWxzb0JvdWdodC1pdGVtLXByaWNlXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt7JmxvZ2luUHJpY2VIdG1sfX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge3smcHJpY2VIdG1sfX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge3smcHJpY2VSYW5nZUh0bWx9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAge3smb3B0aW9uc1RvZ2dsZUh0bWx9fVxuICAgICAgICAgICAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInByb2R1Y3RWaWV3LWFsc29Cb3VnaHQtaXRlbS1mb3JtXCIgaWQ9XCJwcm9kdWN0Vmlldy1hbHNvQm91Z2h0LWl0ZW0tZm9ybS17e2lkfX1cIiBkYXRhLXByb2R1Y3QtY29udGVudD5cbiAgICAgICAgICAgICAgICAgICAge3smZm9ybUh0bWx9fVxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgIGAsXG4gICAgICAgIHByaWNlVGVtcGxhdGUgPSBgXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJpY2Utc2VjdGlvbi1ncm91cCBwcmljZS1zZWN0aW9uLWdyb3VwLS17e3RheENsYXNzUHJlZml4fX1cIj5cbiAgICAgICAgICAgICAgICA8IS0tIFNhbGUgcHJpY2UgLS0+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInByaWNlLXNlY3Rpb24gcHJpY2Utc2VjdGlvbi0te3t0YXhDbGFzc1ByZWZpeH19IHByaWNlLXNlY3Rpb24tLW1haW5cIj5cbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJwcmljZS1sYWJlbFwiIHt7I25vblNhbGVQcmljZX19c3R5bGU9XCJkaXNwbGF5OiBub25lO1wie3svbm9uU2FsZVByaWNlfX0+XG4gICAgICAgICAgICAgICAgICAgICAgICB7e3ByaWNlTGFiZWx9fVxuICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicHJpY2Utbm93LWxhYmVsXCIge3tebm9uU2FsZVByaWNlfX1zdHlsZT1cImRpc3BsYXk6IG5vbmU7XCJ7ey9ub25TYWxlUHJpY2V9fT5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7c2FsZVByaWNlTGFiZWx9fVxuICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGRhdGEtcHJvZHVjdC1wcmljZS17e3RheERhdGFQcmVmaXh9fSBjbGFzcz1cInByaWNlIHByaWNlLS17e3RheENsYXNzUHJlZml4fX0gcHJpY2UtLW1haW5cIj57e3ByaWNlLmZvcm1hdHRlZH19PC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDwhLS0gTm9uLXNhbGUgcHJpY2UgLS0+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInByaWNlLXNlY3Rpb24gcHJpY2Utc2VjdGlvbi0te3t0YXhDbGFzc1ByZWZpeH19IG5vbi1zYWxlLXByaWNlLS17e3RheENsYXNzUHJlZml4fX1cIiB7e15ub25TYWxlUHJpY2V9fXN0eWxlPVwiZGlzcGxheTogbm9uZTtcInt7L25vblNhbGVQcmljZX19PlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInByaWNlLXdhcy1sYWJlbFwiPnt7bm9uU2FsZVByaWNlTGFiZWx9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gZGF0YS1wcm9kdWN0LW5vbi1zYWxlLXByaWNlLXt7dGF4RGF0YVByZWZpeH19IGNsYXNzPVwicHJpY2UgcHJpY2UtLW5vbi1zYWxlXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICB7e25vblNhbGVQcmljZS5mb3JtYXR0ZWR9fVxuICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPCEtLSBSZXRhaWwgcHJpY2UgLS0+XG4gICAgICAgICAgICAgICAge3smcmV0YWlsUHJpY2VIdG1sfX1cbiAgICAgICAgICAgICAgICB7eyZ0YXhMYWJlbEh0bWx9fVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgIGAsXG4gICAgICAgIHByaWNlUmFuZ2VUZW1wbGF0ZSA9IGBcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwcmljZS1zZWN0aW9uLWdyb3VwIHByaWNlLXNlY3Rpb24tZ3JvdXAtLXt7dGF4Q2xhc3NQcmVmaXh9fVwiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwcmljZS1zZWN0aW9uIHByaWNlLXNlY3Rpb24tLXt7dGF4Q2xhc3NQcmVmaXh9fSBwcmljZS1zZWN0aW9uLS1tYWluXCI+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicHJpY2UtbGFiZWxcIj57e3ByaWNlTGFiZWx9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJwcmljZS1ub3ctbGFiZWxcIiBzdHlsZT1cImRpc3BsYXk6IG5vbmU7XCI+e3tzYWxlUHJpY2VMYWJlbH19PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBkYXRhLXByb2R1Y3QtcHJpY2Ute3t0YXhEYXRhUHJlZml4fX0gY2xhc3M9XCJwcmljZSBwcmljZS0te3t0YXhDbGFzc1ByZWZpeH19IHByaWNlLS1tYWluXCI+e3twcmljZVJhbmdlLm1pbi5mb3JtYXR0ZWR9fSAtIHt7cHJpY2VSYW5nZS5tYXguZm9ybWF0dGVkfX08L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIHt7JnRheExhYmVsSHRtbH19XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInByaWNlLXNlY3Rpb24gcHJpY2Utc2VjdGlvbi0te3t0YXhDbGFzc1ByZWZpeH19IG5vbi1zYWxlLXByaWNlLS17e3RheENsYXNzUHJlZml4fX1cIiBzdHlsZT1cImRpc3BsYXk6IG5vbmU7XCI+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicHJpY2Utd2FzLWxhYmVsXCI+e3tub25TYWxlUHJpY2VMYWJlbH19PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBkYXRhLXByb2R1Y3Qtbm9uLXNhbGUtcHJpY2Ute3t0YXhEYXRhUHJlZml4fX0gY2xhc3M9XCJwcmljZSBwcmljZS0tbm9uLXNhbGVcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7bm9uU2FsZVByaWNlLmZvcm1hdHRlZH19XG4gICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICB7eyZyZXRhaWxQcmljZVJhbmdlSHRtbH19XG4gICAgICAgICAgICAgICAge3smcmV0YWlsUHJpY2VIdG1sfX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgLFxuICAgICAgICB0YXhMYWJlbFRlbXBsYXRlID0gYFxuICAgICAgICAgICAgPGFiYnIgdGl0bGU9XCJ7e3RpdGxlfX1cIj57e3RleHR9fTwvYWJicj5cbiAgICAgICAgYCxcbiAgICAgICAgcmV0YWlsUHJpY2VSYW5nZVRlbXBsYXRlID0gYFxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInByaWNlLXNlY3Rpb24gcHJpY2Utc2VjdGlvbi0te3t0YXhDbGFzc1ByZWZpeH19IHJycC1wcmljZS0te3t0YXhDbGFzc1ByZWZpeH19XCI+XG4gICAgICAgICAgICAgICAge3tyZXRhaWxQcmljZUxhYmVsfX1cbiAgICAgICAgICAgICAgICA8c3BhbiBkYXRhLXByb2R1Y3QtcnJwLXByaWNlLXt7dGF4RGF0YVByZWZpeH19IGNsYXNzPVwicHJpY2UgcHJpY2UtLXJycFwiPnt7cmV0YWlsUHJpY2VSYW5nZS5taW4ud2l0aF90YXguZm9ybWF0dGVkfX0gLSB7e3JldGFpbFByaWNlUmFuZ2UubWF4LndpdGhfdGF4LmZvcm1hdHRlZH19PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgIGAsXG4gICAgICAgIHJldGFpbFByaWNlVGVtcGxhdGUgPSBgXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJpY2Utc2VjdGlvbiBwcmljZS1zZWN0aW9uLS17e3RheENsYXNzUHJlZml4fX0gcnJwLXByaWNlLS17e3RheENsYXNzUHJlZml4fX1cIiB7e15yZXRhaWxQcmljZX19c3R5bGU9XCJkaXNwbGF5OiBub25lO3t7L3JldGFpbFByaWNlfX1cIj5cbiAgICAgICAgICAgICAgICB7e3JldGFpbFByaWNlTGFiZWx9fVxuICAgICAgICAgICAgICAgIDxzcGFuIGRhdGEtcHJvZHVjdC1ycnAte3t0YXhEYXRhUHJlZml4fX0gY2xhc3M9XCJwcmljZSBwcmljZS0tcnJwXCI+XG4gICAgICAgICAgICAgICAgICAgIHt7cmV0YWlsUHJpY2UuZm9ybWF0dGVkfX1cbiAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYCxcbiAgICAgICAgbG9naW5QcmljZVRlbXBsYXRlID0gYFxuICAgICAgICAgICAgPGEgY2xhc3M9XCJwcmljZS0tbG9naW5cIiBocmVmPVwie3tsb2dpblVybH19XCIgdHJhbnNsYXRlPnt7bG9naW5Gb3JQcmljZVR4dH19PC9hPlxuICAgICAgICBgLFxuICAgICAgICBvcHRpb25zVG9nZ2xlVGVtcGxhdGUgPSBgXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvZHVjdFZpZXctYWxzb0JvdWdodC1pdGVtLWZvcm1Ub2dnbGVcIj48YSBocmVmPVwiI3Byb2R1Y3RWaWV3LWFsc29Cb3VnaHQtaXRlbS1mb3JtLXt7aWR9fVwiIGRhdGEtb3B0aW9ucy1jb2xsYXBzaWJsZT57e2Nob29zZU9wdGlvbnNUeHR9fSA8aSBhcmlhLWhpZGRlbj1cInRydWVcIiBjbGFzcz1cImljb25cIj48c3ZnPjx1c2UgeGxpbms6aHJlZj1cIiNpY29uLWNoZXZyb24tZG93blwiPjwvdXNlPjwvc3ZnPjwvaT48L2E+PC9kaXY+XG4gICAgICAgIGAsXG4gICAgICAgIHNpbXBsZUZvcm1UZW1wbGF0ZSA9IGBcbiAgICAgICAgICAgIDxmb3JtIGNsYXNzPVwiZm9ybSBmb3JtLS1hZGRUb0NhcnRcIiBtZXRob2Q9XCJwb3N0XCIgYWN0aW9uPVwie3thZGRUb0NhcnRVcmx9fVwiIGVuY3R5cGU9XCJtdWx0aXBhcnQvZm9ybS1kYXRhXCIgZGF0YS1jYXJ0LWl0ZW0tYWRkPlxuICAgICAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwiaGlkZGVuXCIgbmFtZT1cImFjdGlvblwiIHZhbHVlPVwiYWRkXCI+XG4gICAgICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJoaWRkZW5cIiBuYW1lPVwicHJvZHVjdF9pZFwiIHZhbHVlPVwie3tpZH19XCIvPlxuICAgICAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwiaGlkZGVuXCIgbmFtZT1cInF0eVtdXCIgdmFsdWU9XCJ7e3F0eX19XCIvPlxuICAgICAgICAgICAgPC9mb3JtPlxuICAgICAgICBgLFxuICAgICAgICBsb2FkaW5nVGVtcGxhdGUgPSBgXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibG9hZGluZ1wiPjxpbWcgc3JjPVwie3tsb2FkaW5nSW1nfX1cIiBhbHQ9XCJsb2FkaW5nXCIvPjwvZGl2PlxuICAgICAgICBgLFxuICAgICAgICB0ZW1wbGF0ZUN1c3RvbVRhZ3MgPSBudWxsLFxuICAgIH0gPSB7fSkge1xuICAgICAgICB0aGlzLnBhcmVudFByb2R1Y3REZXRhaWxzID0gcGFyZW50UHJvZHVjdERldGFpbHM7XG4gICAgICAgIHRoaXMudGh1bWJuYWlsVGVtcGxhdGUgPSB0aHVtYm5haWxUZW1wbGF0ZTtcbiAgICAgICAgdGhpcy5wcm9kdWN0RGV0YWlsc1RlbXBsYXRlID0gcHJvZHVjdERldGFpbHNUZW1wbGF0ZTtcbiAgICAgICAgdGhpcy5wcmljZVRlbXBsYXRlID0gcHJpY2VUZW1wbGF0ZTtcbiAgICAgICAgdGhpcy5wcmljZVJhbmdlVGVtcGxhdGUgPSBwcmljZVJhbmdlVGVtcGxhdGU7XG4gICAgICAgIHRoaXMudGF4TGFiZWxUZW1wbGF0ZSA9IHRheExhYmVsVGVtcGxhdGU7XG4gICAgICAgIHRoaXMucmV0YWlsUHJpY2VSYW5nZVRlbXBsYXRlID0gcmV0YWlsUHJpY2VSYW5nZVRlbXBsYXRlO1xuICAgICAgICB0aGlzLnJldGFpbFByaWNlVGVtcGxhdGUgPSByZXRhaWxQcmljZVRlbXBsYXRlO1xuICAgICAgICB0aGlzLmxvZ2luUHJpY2VUZW1wbGF0ZSA9IGxvZ2luUHJpY2VUZW1wbGF0ZTtcbiAgICAgICAgdGhpcy5vcHRpb25zVG9nZ2xlVGVtcGxhdGUgPSBvcHRpb25zVG9nZ2xlVGVtcGxhdGU7XG4gICAgICAgIHRoaXMuc2ltcGxlRm9ybVRlbXBsYXRlID0gc2ltcGxlRm9ybVRlbXBsYXRlO1xuICAgICAgICB0aGlzLmxvYWRpbmdUZW1wbGF0ZSA9IGxvYWRpbmdUZW1wbGF0ZTtcbiAgICAgICAgdGhpcy50ZW1wbGF0ZUN1c3RvbVRhZ3MgPSB0ZW1wbGF0ZUN1c3RvbVRhZ3M7XG4gICAgICAgIHRoaXMuY29udGV4dCA9IHRoaXMucGFyZW50UHJvZHVjdERldGFpbHMuY29udGV4dDtcbiAgICAgICAgdGhpcy5udW1iZXJUZXh0cyA9IHRoaXMuY29udGV4dC50eHRBbHNvQm91Z2h0TnVtYmVyQXJyYXkuc3BsaXQoJywnKTtcbiAgICAgICAgdGhpcy5hbGxOdW1iZXJUZXh0cyA9IHRoaXMuY29udGV4dC50eHRBbHNvQm91Z2h0QWxsTnVtYmVyQXJyYXkuc3BsaXQoJywnKTtcbiAgICAgICAgdGhpcy4kYWxzb0JvdWdodEVsID0gJCgnW2RhdGEtYWxzby1ib3VnaHRdJywgcGFyZW50UHJvZHVjdERldGFpbHMuJHByb2R1Y3RWaWV3U2NvcGUpO1xuICAgICAgICB0aGlzLmNvbmZpZyA9IHRoaXMuJGFsc29Cb3VnaHRFbC5kYXRhKCdhbHNvQm91Z2h0JykgfHwge307XG4gICAgICAgIHRoaXMubW9uZXlXaXRoVGF4ID0gdGhpcy5jb25maWcuc2FtcGxlUHJpY2VXaXRoVGF4ID8gZXh0cmFjdE1vbmV5KHRoaXMuY29uZmlnLnNhbXBsZVByaWNlV2l0aFRheCwgdGhpcy5jb250ZXh0Lm1vbmV5KSA6IG51bGw7XG4gICAgICAgIHRoaXMubW9uZXlXaXRob3V0VGF4ID0gdGhpcy5jb25maWcuc2FtcGxlUHJpY2VXaXRob3V0VGF4ID8gZXh0cmFjdE1vbmV5KHRoaXMuY29uZmlnLnNhbXBsZVByaWNlV2l0aG91dFRheCwgdGhpcy5jb250ZXh0Lm1vbmV5KSA6IG51bGw7XG5cbiAgICAgICAgLy8gdHJ5IHRvIGd1ZXNzIGFueSBwcmljZSBvbiB0aGUgcGFnZVxuICAgICAgICB0aGlzLm1vbmV5RmFsbGJhY2sgPSB0aGlzLm1vbmV5V2l0aFRheCB8fCB0aGlzLm1vbmV5V2l0aG91dFRheFxuICAgICAgICAgICAgLy8gaXMgZGVmYXVsdCBjdXJyZW5jeT9cbiAgICAgICAgICAgIHx8ICh0aGlzLmNvbnRleHQuYWN0aXZlQ3VycmVuY3lDb2RlICYmIHRoaXMuY29udGV4dC5hY3RpdmVDdXJyZW5jeUNvZGUgPT09IHRoaXMuY29udGV4dC5kZWZhdWx0Q3VycmVuY3lDb2RlID8gdGhpcy5jb250ZXh0Lm1vbmV5IDogbnVsbClcbiAgICAgICAgICAgIC8vIGFueSBwcmljZSBvbiB0aGUgcGFnZVxuICAgICAgICAgICAgfHwgJCgnW2RhdGEtcHJvZHVjdC1wcmljZS13aXRob3V0LXRheF0sIFtkYXRhLXByb2R1Y3QtcHJpY2Utd2l0aC10YXhdJykuZ2V0KClcbiAgICAgICAgICAgICAgICAucmVkdWNlKChfbW9uZXksIGVsKSA9PiBfbW9uZXkgfHwgZXh0cmFjdE1vbmV5KCQoZWwpLnRleHQoKSksIG51bGwpXG4gICAgICAgICAgICAvLyB1c2UgY3VycmVuY3kgY29kZVxuICAgICAgICAgICAgfHwgKHRoaXMuY29udGV4dC5hY3RpdmVDdXJyZW5jeUNvZGUgPyB7Li4udGhpcy5jb250ZXh0Lm1vbmV5LCBjdXJyZW5jeV90b2tlbjogYCAke3RoaXMuY29udGV4dC5hY3RpdmVDdXJyZW5jeUNvZGV9IGAgfSA6IHRoaXMuY29udGV4dC5tb25leSk7XG5cbiAgICAgICAgdGhpcy5wcm9kdWN0cyA9IFtdO1xuICAgICAgICB0aGlzLnByb2R1Y3ROb2RlcyA9IFtdO1xuICAgICAgICB0aGlzLm9uQWRkQWxsQnV0dG9uQ2xpY2sgPSB0aGlzLm9uQWRkQWxsQnV0dG9uQ2xpY2suYmluZCh0aGlzKTtcbiAgICAgICAgdGhpcy5vbkFkZFNlbGVjdGVkQnV0dG9uQ2xpY2sgPSB0aGlzLm9uQWRkU2VsZWN0ZWRCdXR0b25DbGljay5iaW5kKHRoaXMpO1xuXG4gICAgICAgIGNvbnN0IHRodW1iU2l6ZSA9IHRoaXMuY29udGV4dC5hbHNvYm91Z2h0X3RodW1ibmFpbF9zaXplLnNwbGl0KCd4Jyk7XG5cbiAgICAgICAgdGhpcy50aHVtYm5haWxXaWR0aCA9IE51bWJlcih0aHVtYlNpemVbMF0pIHx8IDEwMDtcbiAgICAgICAgdGhpcy50aHVtYm5haWxIZWlnaHQgPSBOdW1iZXIodGh1bWJTaXplWzFdKSB8fCAxMDA7XG5cbiAgICAgICAgdGhpcy5yZXRyaWV2ZUFsc29Cb3VnaHRQcm9kdWN0cygpO1xuXG4gICAgICAgICQoJ1tkYXRhLWFkZC1hbGxdJywgdGhpcy4kYWxzb0JvdWdodEVsKS5vbignY2xpY2snLCB0aGlzLm9uQWRkQWxsQnV0dG9uQ2xpY2spO1xuICAgICAgICAkKCdbZGF0YS1hZGQtc2VsZWN0ZWRdJywgdGhpcy4kYWxzb0JvdWdodEVsKS5vbignY2xpY2snLCB0aGlzLm9uQWRkU2VsZWN0ZWRCdXR0b25DbGljayk7XG4gICAgfVxuXG4gICAgY3VycmVuY3lGb3JtYXQodmFsdWUpIHtcbiAgICAgICAgcmV0dXJuIGN1cnJlbmN5Rm9ybWF0KHZhbHVlLCAodGhpcy5jb25maWcuaW5jbHVkZVRheCA/IHRoaXMubW9uZXlXaXRoVGF4IDogdGhpcy5tb25leVdpdGhvdXRUYXgpIHx8IHRoaXMubW9uZXlGYWxsYmFjayk7XG4gICAgfVxuXG4gICAgcmV0cmlldmVBbHNvQm91Z2h0UHJvZHVjdHMoKSB7XG4gICAgICAgIGNvbnN0ICR0aHVtYm5haWxzID0gJCgnW2RhdGEtdGh1bWJuYWlsc10nLCB0aGlzLiRhbHNvQm91Z2h0RWwpO1xuICAgICAgICBjb25zdCBvcHRpb25zID0ge1xuICAgICAgICAgICAgdGVtcGxhdGU6IHtcbiAgICAgICAgICAgICAgICBkZXRhaWxzOiAncGFwYXRoZW1lcy9hbHNvLWJvdWdodC9wcm9kdWN0LWRldGFpbHMnLFxuICAgICAgICAgICAgICAgIHRodW1ibmFpbDogJ3BhcGF0aGVtZXMvYWxzby1ib3VnaHQvcHJvZHVjdC10aHVtYm5haWwnLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfTtcbiAgICAgICAgY29uc3QgJHByb2R1Y3RFbHMgPSAkKCdbZGF0YS1wcm9kdWN0LWlkXScsIHRoaXMuJGFsc29Cb3VnaHRFbCkubm90KCdbZGF0YS1wYXJlbnQtcHJvZHVjdF0nKTtcbiAgICAgICAgY29uc3QgcHJvZHVjdElkcyA9ICRwcm9kdWN0RWxzLmdldCgpLm1hcChlbCA9PiAkKGVsKS5kYXRhKCdwcm9kdWN0SWQnKSk7XG5cbiAgICAgICAgaWYgKCRwcm9kdWN0RWxzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIC8vIHBhcGF0aGVtZXMtYmVhdXRpZnk6IGhhdmUgbm90IHJlY2VpdmVkIHJlcG9ydCBhbmQgdGVzdCB0aGlzIGlzc3VlIHlldCwgc28gY29tbWVudCBvdXQgZm9yIG5vdyFcbiAgICAgICAgICAgIC8vIHRoaXMuJGFsc29Cb3VnaHRFbC5iZWZvcmUoJzxkaXY+PCEtLSBGaXggU2FmYXJpIC0tPjwvZGl2PicpOyAvLyBGaXggQWxzbyBCb3VnaHQgZGlzcGxheXMgb3ZlcmxhcHBpbmcgdGhlIHByb2R1Y3QgaW1hZ2Ugb24gU2FmYXJpXG4gICAgICAgICAgICB0aGlzLiRhbHNvQm91Z2h0RWwucmVtb3ZlQ2xhc3MoJ3UtaGlkZGVuVmlzdWFsbHknKTtcblxuICAgICAgICAgICAgJC5hamF4KHtcbiAgICAgICAgICAgICAgICB1cmw6ICcvZ3JhcGhxbCcsXG4gICAgICAgICAgICAgICAgbWV0aG9kOiAnUE9TVCcsXG4gICAgICAgICAgICAgICAgZGF0YTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgICAgICAgICAgICBxdWVyeTogYFxuICAgICAgICAgICAgICAgICAgICAgICAgcXVlcnkgKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICRwcm9kdWN0SWRzOiBbSW50IV0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgJHByb2R1Y3RzQ291bnQ6IEludCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAkeyF0aGlzLmNvbmZpZy5yZXF1aXJlTG9naW4gPyBgXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICRpbmNsdWRlVGF4OiBCb29sZWFuLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAkY3VycmVuY3lDb2RlOiBjdXJyZW5jeUNvZGUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYCA6ICcnfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAkaW1nV2lkdGg6IEludCEsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgJGltZ0hlaWdodDogSW50IVxuICAgICAgICAgICAgICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc2l0ZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RzIChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVudGl0eUlkczogJHByb2R1Y3RJZHMsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmaXJzdDogJHByb2R1Y3RzQ291bnQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBoaWRlT3V0T2ZTdG9jazogdHJ1ZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVkZ2VzIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBub2RlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZW50aXR5SWRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbmFtZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwYXRoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFkZFRvQ2FydFVybFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtaW5QdXJjaGFzZVF1YW50aXR5XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlZmF1bHRJbWFnZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB1cmwgKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoOiAkaW1nV2lkdGgsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiAkaW1nSGVpZ2h0XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYXZhaWxhYmlsaXR5VjIge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RhdHVzXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuLi4gb24gUHJvZHVjdFVuYXZhaWxhYmxlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtZXNzYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJHshdGhpcy5jb25maWcucmVxdWlyZUxvZ2luID8gYFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJpY2VzIChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbmNsdWRlVGF4OiAkaW5jbHVkZVRheCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJyZW5jeUNvZGU6ICRjdXJyZW5jeUNvZGVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByaWNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLi4uTW9uZXlGaWVsZHNcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2FsZVByaWNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLi4uTW9uZXlGaWVsZHNcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYmFzZVByaWNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLi4uTW9uZXlGaWVsZHNcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0YWlsUHJpY2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuLi5Nb25leUZpZWxkc1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtYXBQcmljZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC4uLk1vbmV5RmllbGRzXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByaWNlUmFuZ2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuLi5Nb25leVJhbmdlRmllbGRzXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldGFpbFByaWNlUmFuZ2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuLi5Nb25leVJhbmdlRmllbGRzXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBgIDogJyd9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RPcHRpb25zIChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZpcnN0OiAxXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWRnZXMge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5vZGUge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBlbnRpdHlJZFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNwbGF5TmFtZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICR7IXRoaXMuY29uZmlnLnJlcXVpcmVMb2dpbiA/IGBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmcmFnbWVudCBNb25leUZpZWxkcyBvbiBNb25leSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnJlbmN5Q29kZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmcmFnbWVudCBNb25leVJhbmdlRmllbGRzIG9uIE1vbmV5UmFuZ2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtaW4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLi4uTW9uZXlGaWVsZHNcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtYXgge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLi4uTW9uZXlGaWVsZHNcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGAgOiAnJ31cbiAgICAgICAgICAgICAgICAgICAgYCxcbiAgICAgICAgICAgICAgICAgICAgdmFyaWFibGVzOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0SWRzLFxuICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdHNDb3VudDogcHJvZHVjdElkcy5sZW5ndGgsXG4gICAgICAgICAgICAgICAgICAgICAgICBpbmNsdWRlVGF4OiB0aGlzLmNvbmZpZy5pbmNsdWRlVGF4LFxuICAgICAgICAgICAgICAgICAgICAgICAgY3VycmVuY3lDb2RlOiB0aGlzLmNvbnRleHQuYWN0aXZlQ3VycmVuY3lDb2RlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaW1nV2lkdGg6IHRoaXMudGh1bWJuYWlsV2lkdGgsXG4gICAgICAgICAgICAgICAgICAgICAgICBpbWdIZWlnaHQ6IHRoaXMudGh1bWJuYWlsSGVpZ2h0LFxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSksXG4gICAgICAgICAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICAgICAgICAgICAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nLFxuICAgICAgICAgICAgICAgICAgICAnQXV0aG9yaXphdGlvbic6IGBCZWFyZXIgJHt0aGlzLmNvbnRleHQuZ3JhcGhRTFRva2VufWAsXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB4aHJGaWVsZHM6IHtcbiAgICAgICAgICAgICAgICAgICAgd2l0aENyZWRlbnRpYWxzOiB0cnVlLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgc3VjY2VzczogKHJlc3ApID0+IHtcbiAgICAgICAgICAgICAgICAgICAgcmVzcC5kYXRhLnNpdGUucHJvZHVjdHMuZWRnZXMuZm9yRWFjaCgoeyBub2RlIH0pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIERvbid0IHNob3cgdGhpcyBwcm9kdWN0IGlmIGl0J3MgdW5hdmFpbGFibGVcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChub2RlLmF2YWlsYWJpbGl0eVYyICYmIG5vZGUuYXZhaWxhYmlsaXR5VjIuc3RhdHVzID09PSAnVW5hdmFpbGFibGUnKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnByb2R1Y3ROb2Rlcy5wdXNoKG5vZGUpO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBpZCA9IG5vZGUuZW50aXR5SWQ7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBuYW1lID0gbm9kZS5uYW1lO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgdXJsID0gbm9kZS5wYXRoO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgYWRkVG9DYXJ0VXJsID0gbm9kZS5hZGRUb0NhcnRVcmw7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBxdHkgPSBub2RlLm1pblB1cmNoYXNlUXVhbnRpdHkgfHwgMTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGxvYWRpbmdJbWcgPSB0aGlzLmNvbnRleHQubG9hZGluZ0ltZztcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGltZyA9IG5vZGUuZGVmYXVsdEltYWdlLnVybCB8fCB0aGlzLmNvbnRleHQuZGVmYXVsdFByb2R1Y3RJbWFnZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0ICRwcm9kdWN0RWwgPSAkcHJvZHVjdEVscy5maWx0ZXIoYFtkYXRhLXByb2R1Y3QtaWQ9XCIke2lkfVwiXWApO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgdGF4Q2xhc3NQcmVmaXggPSB0aGlzLmNvbmZpZy5pbmNsdWRlVGF4ID8gJ3dpdGhUYXgnIDogJ3dpdGhvdXRUYXgnO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgdGF4RGF0YVByZWZpeCA9IHRoaXMuY29uZmlnLmluY2x1ZGVUYXggPyAnd2l0aC10YXgnIDogJ3dpdGhvdXQtdGF4JztcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHByaWNlTGFiZWwgPSB0aGlzLmNvbnRleHQucGRwX3ByaWNlX2xhYmVsO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3Qgc2FsZVByaWNlTGFiZWwgPSB0aGlzLmNvbnRleHQucGRwX3NhbGVfcHJpY2VfbGFiZWw7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBub25TYWxlUHJpY2VMYWJlbCA9IHRoaXMuY29udGV4dC5wZHBfbm9uX3NhbGVfcHJpY2VfbGFiZWw7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCByZXRhaWxQcmljZUxhYmVsID0gdGhpcy5jb250ZXh0LnBkcF9yZXRhaWxfcHJpY2VfbGFiZWw7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBjaG9vc2VPcHRpb25zVHh0ID0gdGhpcy5jb250ZXh0LmNob29zZU9wdGlvbnNUeHQ7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBsb2dpbkZvclByaWNlVHh0ID0gdGhpcy5jb250ZXh0LmxvZ2luRm9yUHJpY2VUeHQ7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBsb2dpblVybCA9IHRoaXMuY29udGV4dC5sb2dpblVybCB8fCAnL2xvZ2luLnBocCc7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBjaGVja2VkID0gdGhpcy5jb250ZXh0LmFsc29ib3VnaHRfY2hlY2tlZDtcblxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcHJpY2UgPSAhdGhpcy5jb25maWcucmVxdWlyZUxvZ2luICYmIG5vZGUucHJpY2VzLnByaWNlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPyB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZvcm1hdHRlZDogdGhpcy5jdXJyZW5jeUZvcm1hdChub2RlLnByaWNlcy5wcmljZS52YWx1ZSksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSA6IG51bGw7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IG5vblNhbGVQcmljZSA9ICF0aGlzLmNvbmZpZy5yZXF1aXJlTG9naW4gJiYgbm9kZS5wcmljZXMuYmFzZVByaWNlICYmIG5vZGUucHJpY2VzLnByaWNlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgJiYgbm9kZS5wcmljZXMuYmFzZVByaWNlLnZhbHVlICE9PSBub2RlLnByaWNlcy5wcmljZS52YWx1ZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID8ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb3JtYXR0ZWQ6IHRoaXMuY3VycmVuY3lGb3JtYXQobm9kZS5wcmljZXMuYmFzZVByaWNlLnZhbHVlKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9IDogbnVsbDtcblxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcmV0YWlsUHJpY2UgPSAhdGhpcy5jb25maWcucmVxdWlyZUxvZ2luICYmIG5vZGUucHJpY2VzLnJldGFpbFByaWNlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPyB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZvcm1hdHRlZDogdGhpcy5jdXJyZW5jeUZvcm1hdChub2RlLnByaWNlcy5yZXRhaWxQcmljZS52YWx1ZSksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfTogbnVsbDtcblxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcHJpY2VSYW5nZSA9ICF0aGlzLmNvbmZpZy5yZXF1aXJlTG9naW4gJiYgbm9kZS5wcmljZXMucHJpY2VSYW5nZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICYmIG5vZGUucHJpY2VzLnByaWNlUmFuZ2UubWluLnZhbHVlICE9IG5vZGUucHJpY2VzLnByaWNlUmFuZ2UubWF4LnZhbHVlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPyB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1pbjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9ybWF0dGVkOiB0aGlzLmN1cnJlbmN5Rm9ybWF0KG5vZGUucHJpY2VzLnByaWNlUmFuZ2UubWluLnZhbHVlKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbWF4OiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb3JtYXR0ZWQ6IHRoaXMuY3VycmVuY3lGb3JtYXQobm9kZS5wcmljZXMucHJpY2VSYW5nZS5tYXgudmFsdWUpLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogbnVsbDtcblxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcmV0YWlsUHJpY2VSYW5nZSA9ICF0aGlzLmNvbmZpZy5yZXF1aXJlTG9naW4gJiYgbm9kZS5wcmljZXMucmV0YWlsUHJpY2VSYW5nZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICYmIG5vZGUucHJpY2VzLnJldGFpbFByaWNlUmFuZ2UubWluLnZhbHVlICE9IG5vZGUucHJpY2VzLnJldGFpbFByaWNlUmFuZ2UubWF4LnZhbHVlIFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID8ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtaW46IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZvcm1hdHRlZDogdGhpcy5jdXJyZW5jeUZvcm1hdChub2RlLnByaWNlcy5yZXRhaWxQcmljZVJhbmdlLm1pbi52YWx1ZSksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1heDoge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9ybWF0dGVkOiB0aGlzLmN1cnJlbmN5Rm9ybWF0KG5vZGUucHJpY2VzLnJldGFpbFByaWNlUmFuZ2UubWF4LnZhbHVlKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBudWxsO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBsb2dpblByaWNlSHRtbCA9IHRoaXMuY29uZmlnLnJlcXVpcmVMb2dpbiA/IE11c3RhY2hlLnJlbmRlcih0aGlzLmxvZ2luUHJpY2VUZW1wbGF0ZSwge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxvZ2luVXJsLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxvZ2luRm9yUHJpY2VUeHQsXG4gICAgICAgICAgICAgICAgICAgICAgICB9LCBudWxsLCB0aGlzLnRlbXBsYXRlQ3VzdG9tVGFncykgOiAnJztcblxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgdGF4TGFiZWxIdG1sID0gdGhpcy5jb25maWcuc2hvd1RheExhYmVsID8gTXVzdGFjaGUucmVuZGVyKHRoaXMudGF4TGFiZWxUZW1wbGF0ZSwge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRpdGxlOiB0aGlzLmNvbmZpZy5pbmNsdWRlVGF4ID8gdGhpcy5jb250ZXh0LmluY2x1ZGluZ1RheFR4dCA6IHRoaXMuY29udGV4dC5leGNsdWRpbmdUYXhUeHQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGV4dDogdGhpcy5jb25maWcuaW5jbHVkZVRheCA/IHRoaXMuY29udGV4dC5wcmljZVdpdGhUYXhUeHQgOiB0aGlzLmNvbnRleHQucHJpY2VXaXRob3V0VGF4VHh0LFxuICAgICAgICAgICAgICAgICAgICAgICAgfSwgbnVsbCwgdGhpcy50ZW1wbGF0ZUN1c3RvbVRhZ3MpIDogJyc7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHJldGFpbFByaWNlUmFuZ2VIdG1sID0gcmV0YWlsUHJpY2VSYW5nZSA/IE11c3RhY2hlLnJlbmRlcih0aGlzLnJldGFpbFByaWNlUmFuZ2VUZW1wbGF0ZSwge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRheENsYXNzUHJlZml4LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRheERhdGFQcmVmaXgsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0YWlsUHJpY2VMYWJlbCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXRhaWxQcmljZVJhbmdlLFxuICAgICAgICAgICAgICAgICAgICAgICAgfSwgbnVsbCwgdGhpcy50ZW1wbGF0ZUN1c3RvbVRhZ3MpIDogJyc7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHJldGFpbFByaWNlSHRtbCA9ICFyZXRhaWxQcmljZVJhbmdlID8gTXVzdGFjaGUucmVuZGVyKHRoaXMucmV0YWlsUHJpY2VUZW1wbGF0ZSwge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRheENsYXNzUHJlZml4LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRheERhdGFQcmVmaXgsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0YWlsUHJpY2VMYWJlbCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXRhaWxQcmljZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIH0sIG51bGwsIHRoaXMudGVtcGxhdGVDdXN0b21UYWdzKSA6ICcnO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBwcmljZVJhbmdlSHRtbCA9IHByaWNlUmFuZ2UgPyBNdXN0YWNoZS5yZW5kZXIodGhpcy5wcmljZVJhbmdlVGVtcGxhdGUsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXhDbGFzc1ByZWZpeCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXhEYXRhUHJlZml4LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByaWNlTGFiZWwsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc2FsZVByaWNlTGFiZWwsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbm9uU2FsZVByaWNlTGFiZWwsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJpY2VSYW5nZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBub25TYWxlUHJpY2UsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGF4TGFiZWxIdG1sLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldGFpbFByaWNlUmFuZ2VIdG1sLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldGFpbFByaWNlSHRtbCxcbiAgICAgICAgICAgICAgICAgICAgICAgIH0sIG51bGwsIHRoaXMudGVtcGxhdGVDdXN0b21UYWdzKSA6ICcnO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBvcHRpb25zVG9nZ2xlSHRtbCA9IG5vZGUucHJvZHVjdE9wdGlvbnMuZWRnZXMubGVuZ3RoID4gMCA/IE11c3RhY2hlLnJlbmRlcih0aGlzLm9wdGlvbnNUb2dnbGVUZW1wbGF0ZSwge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlkLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNob29zZU9wdGlvbnNUeHQsXG4gICAgICAgICAgICAgICAgICAgICAgICB9LCBudWxsLCB0aGlzLnRlbXBsYXRlQ3VzdG9tVGFncykgOiAnJztcblxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcHJpY2VIdG1sID0gIXRoaXMuY29uZmlnLnJlcXVpcmVMb2dpbiAmJiAhcHJpY2VSYW5nZSA/IE11c3RhY2hlLnJlbmRlcih0aGlzLnByaWNlVGVtcGxhdGUsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXhDbGFzc1ByZWZpeCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXhEYXRhUHJlZml4LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByaWNlTGFiZWwsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc2FsZVByaWNlTGFiZWwsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbm9uU2FsZVByaWNlTGFiZWwsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJpY2UsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbm9uU2FsZVByaWNlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRheExhYmVsSHRtbCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXRhaWxQcmljZUh0bWwsXG4gICAgICAgICAgICAgICAgICAgICAgICB9LCBudWxsLCB0aGlzLnRlbXBsYXRlQ3VzdG9tVGFncykgOiAnJztcblxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgZm9ybUh0bWwgPSBub2RlLnByb2R1Y3RPcHRpb25zLmVkZ2VzLmxlbmd0aCA9PT0gMCA/IE11c3RhY2hlLnJlbmRlcih0aGlzLnNpbXBsZUZvcm1UZW1wbGF0ZSwge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlkLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFkZFRvQ2FydFVybCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBxdHksXG4gICAgICAgICAgICAgICAgICAgICAgICB9LCBudWxsLCB0aGlzLnRlbXBsYXRlQ3VzdG9tVGFncykgOiAnJztcblxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgZGV0YWlsc0h0bWwgPSBNdXN0YWNoZS5yZW5kZXIodGhpcy5wcm9kdWN0RGV0YWlsc1RlbXBsYXRlLCB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbmFtZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsb2dpblByaWNlSHRtbCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcmljZUh0bWwsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJpY2VSYW5nZUh0bWwsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW9uc1RvZ2dsZUh0bWwsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9ybUh0bWwsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZCxcbiAgICAgICAgICAgICAgICAgICAgICAgIH0sIG51bGwsIHRoaXMudGVtcGxhdGVDdXN0b21UYWdzKTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgdGh1bWJuYWlsSHRtbCA9ICQoTXVzdGFjaGUucmVuZGVyKHRoaXMudGh1bWJuYWlsVGVtcGxhdGUsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBuYW1lLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVybCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsb2FkaW5nSW1nLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGltZyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkLFxuICAgICAgICAgICAgICAgICAgICAgICAgfSwgbnVsbCwgdGhpcy50ZW1wbGF0ZUN1c3RvbVRhZ3MpKTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgJHByb2R1Y3RFbC5hcHBlbmQoZGV0YWlsc0h0bWwpO1xuICAgICAgICAgICAgICAgICAgICAgICAgJHRodW1ibmFpbHMuYXBwZW5kKHRodW1ibmFpbEh0bWwpO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBsb2FkIHNpbXBsZSBwcm9kdWN0IGRldGFpbHNcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChub2RlLnByb2R1Y3RPcHRpb25zLmVkZ2VzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHByb2R1Y3QgPSBuZXcgUHJvZHVjdERldGFpbHMoJHByb2R1Y3RFbCwgXy5leHRlbmQodGhpcy5jb250ZXh0LCB7IGVuYWJsZUFsc29Cb3VnaHQ6IGZhbHNlIH0pKTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIGxpc3RlbiBwcmljZSBjaGFuZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0LiRzY29wZS5vbigncHJpY2UtY2hhbmdlJywgKCkgPT4gdGhpcy51cGRhdGVUb3RhbFByaWNlKCkpO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gc3RvcmUgdGhlIHByb2R1Y3Qgb2JqZWN0IGZvciBsYXRlciB1c2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnByb2R1Y3RzLnB1c2gocHJvZHVjdCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgJHByb2R1Y3RFbC5kYXRhKCdwcm9kdWN0RGV0YWlscycsIHByb2R1Y3QpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBpbml0IGZvdW5kYXRpb24gY29sbGFwc2libGVcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGNvbGxhcHNpYmxlQXJyYXkgPSBjb2xsYXBzaWJsZUZhY3RvcnkoJ1tkYXRhLW9wdGlvbnMtY29sbGFwc2libGVdJywgeyAkY29udGV4dDogJHByb2R1Y3RFbCB9KTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgY29sbGFwc2libGVBcnJheS5mb3JFYWNoKGNvbGxhcHNpYmxlID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmZpeENvbGxhcHNpYmxlQURBKGNvbGxhcHNpYmxlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb2xsYXBzaWJsZS4kdG9nZ2xlLm9uKCd0b2dnbGUuY29sbGFwc2libGUnLCAoKSA9PiB0aGlzLmZpeENvbGxhcHNpYmxlQURBKGNvbGxhcHNpYmxlKSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgXG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBiaW5kIGV2ZW50c1xuICAgICAgICAgICAgICAgICAgICAgICAgJHByb2R1Y3RFbC5maW5kKCdbZGF0YS1hbHNvLWJvdWdodC1jaGVja2JveF0nKS5vbignY2hhbmdlJywgdGhpcy5vbkFsc29Cb3VnaHRDaGVja2JveENoYW5nZS5iaW5kKHRoaXMsICRwcm9kdWN0RWwpKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICRwcm9kdWN0RWwuZmluZCgnW2RhdGEtb3B0aW9ucy1jb2xsYXBzaWJsZV0nKS5vbihDb2xsYXBzaWJsZUV2ZW50cy5vcGVuLCB0aGlzLm9uT3B0aW9uc09wZW4uYmluZCh0aGlzLCAkcHJvZHVjdEVsKSk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlVG90YWxQcmljZSgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVBZGRTZWxlY3RlZFRvQ2FydEJ1dHRvbigpO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIC8vIGluaXQgcGFyZW50IHByb2R1Y3QgaXRlbVxuICAgICAgICAgICAgY29uc3QgJHBhcmVudFByb2R1Y3RFbCA9ICQoJ1tkYXRhLXBhcmVudC1wcm9kdWN0XScsIHRoaXMuJGFsc29Cb3VnaHRFbCk7XG4gICAgICAgICAgICBjb25zdCBjb2xsYXBzaWJsZUFycmF5ID0gY29sbGFwc2libGVGYWN0b3J5KCdbZGF0YS1vcHRpb25zLWNvbGxhcHNpYmxlXScsIHsgJGNvbnRleHQ6ICRwYXJlbnRQcm9kdWN0RWwgfSk7XG4gICAgICAgICAgICBjb2xsYXBzaWJsZUFycmF5LmZvckVhY2goY29sbGFwc2libGUgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMuZml4Q29sbGFwc2libGVBREEoY29sbGFwc2libGUpO1xuICAgICAgICAgICAgICAgIGNvbGxhcHNpYmxlLiR0b2dnbGUub24oJ3RvZ2dsZS5jb2xsYXBzaWJsZScsICgpID0+IHRoaXMuZml4Q29sbGFwc2libGVBREEoY29sbGFwc2libGUpKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgJCgnW2RhdGEtYWxzby1ib3VnaHQtY2hlY2tib3hdJywgJHBhcmVudFByb2R1Y3RFbCkub24oJ2NoYW5nZScsIHRoaXMub25BbHNvQm91Z2h0Q2hlY2tib3hDaGFuZ2UuYmluZCh0aGlzLCAkcGFyZW50UHJvZHVjdEVsKSk7XG5cbiAgICAgICAgICAgIC8vIGxpc3RlbiBwYXJlbnQgcHJvZHVjdCBwcmljZSBjaGFuZ2VcbiAgICAgICAgICAgIHRoaXMucGFyZW50UHJvZHVjdERldGFpbHMuJHNjb3BlLm9uKCdwcmljZS1jaGFuZ2UnLCAoKSA9PiB0aGlzLnVwZGF0ZVRvdGFsUHJpY2UoKSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICB1cGRhdGVUb3RhbFByaWNlKCkge1xuICAgICAgICAvLyBzdG9wIHNob3dpbmcgdG90YWwgcHJpY2UgaWYgcmVxdWlyZSBsb2dpblxuICAgICAgICBpZiAodGhpcy5jb25maWcucmVxdWlyZUxvZ2luKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBwcm9kdWN0SWRzID0gJCgnW2RhdGEtYWxzby1ib3VnaHQtY2hlY2tib3hdOmNoZWNrZWQnLCB0aGlzLiRhbHNvQm91Z2h0RWwpXG4gICAgICAgICAgICAuZ2V0KClcbiAgICAgICAgICAgIC5tYXAoZWwgPT4gJChlbCkudmFsKCkpO1xuXG4gICAgICAgIGNvbnN0IHByaWNlQnlJZCA9IHtcbiAgICAgICAgICAgIC4uLnRoaXMucHJvZHVjdE5vZGVzLmZpbHRlcihub2RlID0+IG5vZGUucHJpY2VzICYmIG5vZGUucHJpY2VzLnByaWNlKS5yZWR1Y2UoKF9wcmljZUJ5SWQsIG5vZGUpID0+ICh7XG4gICAgICAgICAgICAgICAgLi4uX3ByaWNlQnlJZCxcbiAgICAgICAgICAgICAgICBbbm9kZS5lbnRpdHlJZF06IHtcbiAgICAgICAgICAgICAgICAgICAgW3RoaXMuY29uZmlnLmluY2x1ZGVUYXggPyAnd2l0aF90YXgnIDogJ3dpdGhvdXRfdGF4J106IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlOiBub2RlLnByaWNlcy5wcmljZS52YWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvcm1hdHRlZDogdGhpcy5jdXJyZW5jeUZvcm1hdChub2RlLnByaWNlcy5wcmljZS52YWx1ZSksXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KSwge30pLFxuICAgICAgICAgICAgLi4udGhpcy5wcm9kdWN0cy5maWx0ZXIocHJvZHVjdCA9PiBwcm9kdWN0LnByaWNlICYmIHByb2R1Y3QucHJvZHVjdElkKS5yZWR1Y2UoKF9wcmljZUJ5SWQsIHByb2R1Y3QpID0+ICh7XG4gICAgICAgICAgICAgICAgLi4uX3ByaWNlQnlJZCxcbiAgICAgICAgICAgICAgICBbcHJvZHVjdC5wcm9kdWN0SWRdOiBwcm9kdWN0LnByaWNlLFxuICAgICAgICAgICAgfSksIHt9KSxcbiAgICAgICAgfTtcblxuICAgICAgICAvLyBtZXJnZSBwcm9kdWN0Tm9kZXMgJiBwcm9kdWN0IGRldGFpbHMgb2JqZWN0c1xuICAgICAgICBjb25zdCBwcm9kdWN0cyA9IE9iamVjdC5rZXlzKHByaWNlQnlJZCkubWFwKHByb2R1Y3RJZCA9PiAoe1xuICAgICAgICAgICAgcHJvZHVjdElkLFxuICAgICAgICAgICAgcHJpY2U6IHByaWNlQnlJZFtwcm9kdWN0SWRdLFxuICAgICAgICB9KSk7XG5cbiAgICAgICAgY29uc3QgdG90YWwgPSBbdGhpcy5wYXJlbnRQcm9kdWN0RGV0YWlscywgLi4ucHJvZHVjdHNdXG4gICAgICAgICAgICAuZmlsdGVyKHByb2R1Y3QgPT4gcHJvZHVjdElkcy5pbmRleE9mKHByb2R1Y3QucHJvZHVjdElkKSA+IC0xKVxuICAgICAgICAgICAgLnJlZHVjZSgoeyB3aXRoX3RheCA9IDAsIHdpdGhvdXRfdGF4ID0gMCwgbW9uZXlfd2l0aF90YXgsIG1vbmV5X3dpdGhvdXRfdGF4IH0sIHsgcHJpY2UgfSkgPT4gKHtcbiAgICAgICAgICAgICAgICB3aXRoX3RheDogcHJpY2UgJiYgcHJpY2Uud2l0aF90YXggPyB3aXRoX3RheCArIHByaWNlLndpdGhfdGF4LnZhbHVlIDogbnVsbCxcbiAgICAgICAgICAgICAgICB3aXRob3V0X3RheDogcHJpY2UgJiYgcHJpY2Uud2l0aG91dF90YXggPyB3aXRob3V0X3RheCArIHByaWNlLndpdGhvdXRfdGF4LnZhbHVlIDogbnVsbCxcbiAgICAgICAgICAgICAgICBtb25leV93aXRoX3RheDogbW9uZXlfd2l0aF90YXggfHwgKChwcmljZSAmJiBwcmljZS53aXRoX3RheCkgPyBleHRyYWN0TW9uZXkocHJpY2Uud2l0aF90YXguZm9ybWF0dGVkLCB0aGlzLmNvbnRleHQubW9uZXkpIDogbnVsbCksXG4gICAgICAgICAgICAgICAgbW9uZXlfd2l0aG91dF90YXg6IG1vbmV5X3dpdGhvdXRfdGF4IHx8ICgocHJpY2UgJiYgcHJpY2Uud2l0aG91dF90YXgpID8gZXh0cmFjdE1vbmV5KHByaWNlLndpdGhvdXRfdGF4LmZvcm1hdHRlZCwgdGhpcy5jb250ZXh0Lm1vbmV5KSA6IG51bGwpLFxuICAgICAgICAgICAgfSksIHt9KTtcblxuICAgICAgICBjb25zdCAkd2l0aFRheCA9ICQoJ1tkYXRhLXRvdGFsLXdpdGgtdGF4XScsIHRoaXMuJGFsc29Cb3VnaHRFbCk7XG4gICAgICAgIGNvbnN0ICR3aXRob3V0VGF4ID0gJCgnW2RhdGEtdG90YWwtd2l0aG91dC10YXhdJywgdGhpcy4kYWxzb0JvdWdodEVsKTtcblxuICAgICAgICBpZiAodG90YWwud2l0aF90YXgpIHtcbiAgICAgICAgICAgICQoJ1tkYXRhLXByaWNlXScsICR3aXRoVGF4KS5odG1sKHRoaXMuY3VycmVuY3lGb3JtYXQodG90YWwud2l0aF90YXgsIHRvdGFsLm1vbmV5X3dpdGhfdGF4KSk7XG4gICAgICAgICAgICAkd2l0aFRheC5zaG93KCk7XG4gICAgICAgICAgICBpZiAodG90YWwud2l0aG91dF90YXgpIHtcbiAgICAgICAgICAgICAgICAkKCdbZGF0YS10YXgtbGFiZWxdJywgJHdpdGhUYXgpLnNob3coKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJCgnW2RhdGEtdGF4LWxhYmVsXScsICR3aXRoVGF4KS5oaWRlKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAkd2l0aFRheC5oaWRlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodG90YWwud2l0aG91dF90YXgpIHtcbiAgICAgICAgICAgICQoJ1tkYXRhLXByaWNlXScsICR3aXRob3V0VGF4KS5odG1sKHRoaXMuY3VycmVuY3lGb3JtYXQodG90YWwud2l0aG91dF90YXgsIHRvdGFsLm1vbmV5X3dpdGhvdXRfdGF4KSk7XG4gICAgICAgICAgICAkd2l0aG91dFRheC5zaG93KCk7XG4gICAgICAgICAgICBpZiAodG90YWwud2l0aF90YXgpIHtcbiAgICAgICAgICAgICAgICAkKCdbZGF0YS10YXgtbGFiZWxdJywgJHdpdGhvdXRUYXgpLnNob3coKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJCgnW2RhdGEtdGF4LWxhYmVsXScsICR3aXRob3V0VGF4KS5oaWRlKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAkd2l0aG91dFRheC5oaWRlKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBmaXhDb2xsYXBzaWJsZUFEQShjb2xsYXBzaWJsZSkge1xuICAgICAgICBpZiAoY29sbGFwc2libGUuaXNDb2xsYXBzZWQpIHtcbiAgICAgICAgICAgIGNvbGxhcHNpYmxlLiR0YXJnZXQuZmluZCgnZm9ybSwgaW5wdXQsIHNlbGVjdCwgdGV4dGFyZWEsIGJ1dHRvbicpLmF0dHIoJ3RhYmluZGV4JywgJy0xJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb2xsYXBzaWJsZS4kdGFyZ2V0LmZpbmQoJ2Zvcm0sIGlucHV0LCBzZWxlY3QsIHRleHRhcmVhLCBidXR0b24nKS5yZW1vdmVBdHRyKCd0YWJpbmRleCcpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgb25BZGRBbGxCdXR0b25DbGljayhlKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcblxuICAgICAgICAkKCdbZGF0YS1hbHNvLWJvdWdodC1jaGVja2JveF0nLCB0aGlzLiRhbHNvQm91Z2h0RWwpXG4gICAgICAgICAgICAucHJvcCgnY2hlY2tlZCcsIHRydWUpXG4gICAgICAgICAgICAudHJpZ2dlcignY2hhbmdlJyk7XG4gICAgfVxuXG4gICAgb25BZGRTZWxlY3RlZEJ1dHRvbkNsaWNrKGUpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLmFkZFNlbGVjdGVkUHJvZHVjdHNUb0NhcnQoKTtcbiAgICB9XG5cbiAgICBvbkFsc29Cb3VnaHRDaGVja2JveENoYW5nZSgkcHJvZHVjdEVsLCBlKSB7XG4gICAgICAgIGNvbnN0ICRjYiA9ICQoZS50YXJnZXQpO1xuICAgICAgICBjb25zdCAkdG9nZ2xlID0gJHByb2R1Y3RFbC5maW5kKCdbZGF0YS1vcHRpb25zLWNvbGxhcHNpYmxlXScpLmZpcnN0KCk7XG4gICAgICAgIGNvbnN0ICRsYWJlbCA9ICQoYGxhYmVsW2Zvcj1cIiR7JGNiLmF0dHIoJ2lkJyl9XCJdYCwgdGhpcy4kYWxzb0JvdWdodEVsKTtcbiAgICAgICAgY29uc3QgJHRodW1iID0gJChgW2RhdGEtdGh1bWJuYWlsLXByb2R1Y3QtaWQ9XCIkeyRwcm9kdWN0RWwuZGF0YSgncHJvZHVjdElkJyl9XCJdYCwgdGhpcy4kYWxzb0JvdWdodEVsKTtcblxuICAgICAgICAvLyBvcGVuIChjbG9zZSkgcHJvZHVjdCBvcHRpb25zIGZvcm0gaWYgY2hlY2tib3ggaXMgY2hlY2tlZCAodW5jaGVja2VkKVxuICAgICAgICBpZiAoJGNiLnByb3AoJ2NoZWNrZWQnKSkge1xuICAgICAgICAgICAgJGxhYmVsLmFkZENsYXNzKCdpcy1jaGVja2VkJyk7XG4gICAgICAgICAgICAkdGh1bWIuYWRkQ2xhc3MoJ2lzLWNoZWNrZWQnKTtcbiAgICAgICAgICAgIGlmICghJHRvZ2dsZS5oYXNDbGFzcygnaXMtb3BlbicpKSB7XG4gICAgICAgICAgICAgICAgJHRvZ2dsZS50cmlnZ2VyKCdjbGljaycpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgJGxhYmVsLnJlbW92ZUNsYXNzKCdpcy1jaGVja2VkJyk7XG4gICAgICAgICAgICAkdGh1bWIucmVtb3ZlQ2xhc3MoJ2lzLWNoZWNrZWQnKTtcbiAgICAgICAgICAgIGlmICgkdG9nZ2xlLmhhc0NsYXNzKCdpcy1vcGVuJykpIHtcbiAgICAgICAgICAgICAgICAkdG9nZ2xlLnRyaWdnZXIoJ2NsaWNrJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnVwZGF0ZVRvdGFsUHJpY2UoKTtcbiAgICAgICAgdGhpcy51cGRhdGVBZGRTZWxlY3RlZFRvQ2FydEJ1dHRvbigpO1xuICAgIH1cblxuICAgIG9uT3B0aW9uc09wZW4oJHByb2R1Y3RFbCkge1xuICAgICAgICBpZiAoJHByb2R1Y3RFbC5kYXRhKCdwcm9kdWN0RGV0YWlscycpKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5sb2FkUHJvZHVjdERldGFpbHMoJHByb2R1Y3RFbCk7XG4gICAgfVxuXG4gICAgYXN5bmMgbG9hZFByb2R1Y3REZXRhaWxzKCRwcm9kdWN0RWwpIHtcbiAgICAgICAgY29uc3QgcHJvZHVjdElkID0gJHByb2R1Y3RFbC5kYXRhKCdwcm9kdWN0SWQnKTtcbiAgICAgICAgY29uc3QgJGNvbnRlbnQgPSAkcHJvZHVjdEVsLmZpbmQoJ1tkYXRhLXByb2R1Y3QtY29udGVudF0nKTtcblxuICAgICAgICAkY29udGVudC5odG1sKE11c3RhY2hlLnJlbmRlcih0aGlzLmxvYWRpbmdUZW1wbGF0ZSwgeyBsb2FkaW5nSW1nOiB0aGlzLmNvbnRleHQubG9hZGluZ0ltZyB9LCBudWxsLCB0aGlzLnRlbXBsYXRlQ3VzdG9tVGFncykpO1xuXG4gICAgICAgIGF3YWl0IG5ldyBQcm9taXNlKHJlc29sdmUgPT4ge1xuICAgICAgICAgICAgdXRpbHMuYXBpLnByb2R1Y3QuZ2V0QnlJZChwcm9kdWN0SWQsIHsgdGVtcGxhdGU6ICdwYXBhdGhlbWVzL2Fsc28tYm91Z2h0L3Byb2R1Y3QtZGV0YWlscycgfSwgKGVyciwgcmVzcCkgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChlcnIgfHwgIXJlc3ApIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICBcbiAgICAgICAgICAgICAgICAkY29udGVudC5odG1sKCQocmVzcCkuaHRtbCgpKTtcbiAgICBcbiAgICAgICAgICAgICAgICBjb25zdCBwcm9kdWN0ID0gbmV3IFByb2R1Y3REZXRhaWxzKCRwcm9kdWN0RWwsIF8uZXh0ZW5kKHRoaXMuY29udGV4dCwgeyBlbmFibGVBbHNvQm91Z2h0OiBmYWxzZSB9KSwgbnVsbCwgdHJ1ZSk7XG4gICAgXG4gICAgICAgICAgICAgICAgLy8gbGlzdGVuIHByaWNlIGNoYW5nZVxuICAgICAgICAgICAgICAgIHByb2R1Y3QuJHNjb3BlLm9uKCdwcmljZS1jaGFuZ2UnLCAoKSA9PiB0aGlzLnVwZGF0ZVRvdGFsUHJpY2UoKSk7XG4gICAgXG4gICAgICAgICAgICAgICAgLy8gc3RvcmUgdGhlIHByb2R1Y3Qgb2JqZWN0IGZvciBsYXRlciB1c2VcbiAgICAgICAgICAgICAgICB0aGlzLnByb2R1Y3RzLnB1c2gocHJvZHVjdCk7XG4gICAgICAgICAgICAgICAgJHByb2R1Y3RFbC5kYXRhKCdwcm9kdWN0RGV0YWlscycsIHByb2R1Y3QpO1xuICAgIFxuICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlVG90YWxQcmljZSgpO1xuXG4gICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHVwZGF0ZUFkZFNlbGVjdGVkVG9DYXJ0QnV0dG9uKCkge1xuICAgICAgICBjb25zdCAkYWxsID0gJCgnW2RhdGEtYWxzby1ib3VnaHQtY2hlY2tib3hdJywgdGhpcy4kYWxzb0JvdWdodEVsKTtcbiAgICAgICAgY29uc3QgJGNoZWNrZWQgPSAkYWxsLmZpbHRlcignOmNoZWNrZWQnKTtcbiAgICAgICAgY29uc3QgJGJ0bnMgPSAkKCdbZGF0YS1idXR0b25zXScsIHRoaXMuJGFsc29Cb3VnaHRFbCk7XG5cbiAgICAgICAgaWYgKCRjaGVja2VkLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIGNvbnN0IHN0ciA9ICRjaGVja2VkLmxlbmd0aCA9PT0gJGFsbC5sZW5ndGhcbiAgICAgICAgICAgICAgICA/ICgkY2hlY2tlZC5sZW5ndGggPD0gdGhpcy5hbGxOdW1iZXJUZXh0cy5sZW5ndGggPyB0aGlzLmFsbE51bWJlclRleHRzWyRjaGVja2VkLmxlbmd0aCAtIDFdIDogJGNoZWNrZWQubGVuZ3RoKVxuICAgICAgICAgICAgICAgIDogKCRjaGVja2VkLmxlbmd0aCA8PSB0aGlzLm51bWJlclRleHRzLmxlbmd0aCA/IHRoaXMubnVtYmVyVGV4dHNbJGNoZWNrZWQubGVuZ3RoIC0gMV0gOiAkY2hlY2tlZC5sZW5ndGgpO1xuICAgICAgICAgICAgY29uc3QgJGJ0biA9ICQoJ1tkYXRhLWFkZC1zZWxlY3RlZF0nLCB0aGlzLiRhbHNvQm91Z2h0RWwpO1xuICAgICAgICAgICAgY29uc3QgdGV4dCA9IFN0cmluZygkYnRuLmRhdGEoJ29yaWdpbmFsVGV4dCcpIHx8ICRidG4uaHRtbCgpKTtcbiAgICAgICAgICAgICRidG4uZGF0YSgnb3JpZ2luYWxUZXh0JywgdGV4dCkuaHRtbCh0ZXh0LnJlcGxhY2UoJyVzdHIlJywgc3RyKSk7XG4gICAgICAgICAgICAkYnRucy5hZGRDbGFzcygnc2hvdycpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgJGJ0bnMucmVtb3ZlQ2xhc3MoJ3Nob3cnKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8vIE5vIGxvbmdlciB1c2VkLiBLZWVwIGZvciBvdGhlciB0aGlyZC1wYXJ0eSBzY3JpcHRzIGNvbXBhdGliaWxpdHkuXG4gICAgLyoqXG4gICAgICogUHJvbWlzZSB0byBDYWxsIGFmdGVyIHRoZSBwYXJlbnQgcHJvZHVjdCBpcyBhZGRlZCB0byBhZGQgYWxzby1ib3VnaHQgcHJvZHVjdHMuXG4gICAgICovXG4gICAgYXN5bmMgcGFyZW50UHJvZHVjdEFkZGVkVG9DYXJ0KCkge1xuICAgICAgICAvLyBjb25zb2xlLmxvZygncGFyZW50IHByb2R1Y3QgYWRkZWQnKTtcblxuICAgICAgICBjb25zdCBwcm9taXNlcyA9IFtdO1xuICAgICAgICBsZXQgc3VjY2VzcyA9IHRydWU7XG5cbiAgICAgICAgdGhpcy5wcm9kdWN0cy5mb3JFYWNoKHByb2R1Y3QgPT4ge1xuICAgICAgICAgICAgaWYgKHByb2R1Y3QuJHNjb3BlLmZpbmQoJ1tkYXRhLWFsc28tYm91Z2h0LWNoZWNrYm94XTpjaGVja2VkJykubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgICAgIHByb21pc2VzLnB1c2goYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgICAgICAgYXdhaXQgdGhpcy5hZGRQcm9kdWN0VG9DYXJ0KHByb2R1Y3QpOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXVudXNlZC1leHByZXNzaW9uc1xuICAgICAgICAgICAgICAgICAgICAgICAgYXdhaXQgZGVsYXkoMTAwMCk7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tdW51c2VkLWV4cHJlc3Npb25zXG4gICAgICAgICAgICAgICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHN1Y2Nlc3MgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICBhd2FpdCBwcm9taXNlU2VyaWFsKHByb21pc2VzKTsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby11bnVzZWQtZXhwcmVzc2lvbnNcbiAgICAgICAgcmV0dXJuIHN1Y2Nlc3M7XG4gICAgfVxuXG4gICAgXG5cbiAgICBhc3luYyBhZGRTZWxlY3RlZFByb2R1Y3RzVG9DYXJ0KCkge1xuICAgICAgICBjb25zdCBwcm9kdWN0SWRzID0gJCgnW2RhdGEtYWxzby1ib3VnaHQtY2hlY2tib3hdOmNoZWNrZWQnLCB0aGlzLiRhbHNvQm91Z2h0RWwpXG4gICAgICAgICAgICAuZ2V0KClcbiAgICAgICAgICAgIC5tYXAoZWwgPT4gJChlbCkudmFsKCkpO1xuXG4gICAgICAgIGNvbnN0IHJlc3VsdHMgPSBbXTtcbiAgICAgICAgbGV0IHN1Y2Nlc3MgPSB0cnVlO1xuXG4gICAgICAgIC8vIGFkZCBwYXJlbnQgcHJvZHVjdCB0byBjYXJ0XG4gICAgICAgIGlmIChwcm9kdWN0SWRzLmluZGV4T2YodGhpcy5wYXJlbnRQcm9kdWN0RGV0YWlscy5wcm9kdWN0SWQpID4gLTEpIHtcbiAgICAgICAgICAgIHN1Y2Nlc3MgPSByZXBvcnRGb3JtVmFsaWRpdHkodGhpcy5wYXJlbnRQcm9kdWN0RGV0YWlscy4kZm9ybS5nZXQoMCkpO1xuICAgICAgICAgICAgaWYgKHN1Y2Nlc3MpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBbZXJyLCByZXNwXSA9IGF3YWl0IHRoaXMucGFyZW50UHJvZHVjdERldGFpbHMuYWRkUHJvZHVjdFRvQ2FydEFzeW5jKCk7XG4gICAgICAgICAgICAgICAgY29uc3QgZXJyb3JNc2cgPSBlcnIgfHwgcmVzcC5kYXRhLmVycm9yO1xuICAgICAgICAgICAgICAgIGlmIChlcnJvck1zZykge1xuICAgICAgICAgICAgICAgICAgICBhd2FpdCBzd2FsKHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHQ6IGVycm9yTXNnLFxuICAgICAgICAgICAgICAgICAgICAgICAgdHlwZTogJ2Vycm9yJyxcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgIHN1Y2Nlc3MgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICByZXN1bHRzLnB1c2goe1xuICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdDogdGhpcy5wYXJlbnRQcm9kdWN0RGV0YWlscyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlc3AsXG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgIFxuICAgICAgICAgICAgICAgICAgICAkKGBbZGF0YS1hbHNvLWJvdWdodC1jaGVja2JveF1bdmFsdWU9XCIke3RoaXMucGFyZW50UHJvZHVjdERldGFpbHMucHJvZHVjdElkfVwiXWAsIHRoaXMuJGFsc29Cb3VnaHRFbClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5wcm9wKCdjaGVja2VkJywgZmFsc2UpXG4gICAgICAgICAgICAgICAgICAgICAgICAudHJpZ2dlcignY2hhbmdlJyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgJHByb2R1Y3RFbHMgPSAkKCdbZGF0YS1wcm9kdWN0LWlkXScsIHRoaXMuJGFsc29Cb3VnaHRFbCkubm90KCdbZGF0YS1wYXJlbnQtcHJvZHVjdF0nKTtcblxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHByb2R1Y3RJZHMubGVuZ3RoICYmIHN1Y2Nlc3M7IGkrKykge1xuICAgICAgICAgICAgY29uc3QgcHJvZHVjdElkID0gcHJvZHVjdElkc1tpXTtcblxuICAgICAgICAgICAgaWYgKCFwcm9kdWN0SWQgfHwgcHJvZHVjdElkID09IHRoaXMucGFyZW50UHJvZHVjdERldGFpbHMucHJvZHVjdElkKSB7XG4gICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbnN0ICRwcm9kdWN0RWwgPSAkcHJvZHVjdEVscy5maWx0ZXIoYFtkYXRhLXByb2R1Y3QtaWQ9XCIke3Byb2R1Y3RJZH1cIl1gKTtcblxuICAgICAgICAgICAgaWYgKCRwcm9kdWN0RWwubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICghJHByb2R1Y3RFbC5kYXRhKCdwcm9kdWN0RGV0YWlscycpKSB7XG4gICAgICAgICAgICAgICAgYXdhaXQgdGhpcy5sb2FkUHJvZHVjdERldGFpbHMoJHByb2R1Y3RFbCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbnN0IHByb2R1Y3QgPSAkcHJvZHVjdEVsLmRhdGEoJ3Byb2R1Y3REZXRhaWxzJyk7XG5cbiAgICAgICAgICAgIGlmICghcHJvZHVjdCkge1xuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgXG4gICAgICAgICAgICBzdWNjZXNzID0gcmVwb3J0Rm9ybVZhbGlkaXR5KHByb2R1Y3QuJGZvcm0uZ2V0KDApKTtcbiAgICAgICAgICAgIGlmIChzdWNjZXNzKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgW2VyciwgcmVzcF0gPSBhd2FpdCBwcm9kdWN0LmFkZFByb2R1Y3RUb0NhcnRBc3luYygpO1xuICAgICAgICAgICAgICAgIGNvbnN0IGVycm9yTXNnID0gZXJyIHx8IHJlc3AuZGF0YS5lcnJvcjtcbiAgICAgICAgICAgICAgICBpZiAoZXJyb3JNc2cpIHtcbiAgICAgICAgICAgICAgICAgICAgYXdhaXQgc3dhbCh7XG4gICAgICAgICAgICAgICAgICAgICAgICB0ZXh0OiBlcnJvck1zZyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU6ICdlcnJvcicsXG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICBzdWNjZXNzID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgcmVzdWx0cy5wdXNoKHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3QsXG4gICAgICAgICAgICAgICAgICAgICAgICByZXNwLFxuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICBcbiAgICAgICAgICAgICAgICAgICAgJCgnW2RhdGEtYWxzby1ib3VnaHQtY2hlY2tib3hdJywgcHJvZHVjdC4kc2NvcGUpXG4gICAgICAgICAgICAgICAgICAgICAgICAucHJvcCgnY2hlY2tlZCcsIGZhbHNlKVxuICAgICAgICAgICAgICAgICAgICAgICAgLnRyaWdnZXIoJ2NoYW5nZScpO1xuICAgIFxuICAgICAgICAgICAgICAgICAgICBpZiAoaSA8IHByb2R1Y3RJZHMubGVuZ3RoIC0gMSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgYXdhaXQgZGVsYXkoMjAwKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgLy8gb3BlbiB0aGUgcHJvZHVjdCBmb3JtXG4gICAgICAgICAgICAgICAgY29uc3QgJHRvZ2dsZSA9ICQoJ1tkYXRhLW9wdGlvbnMtY29sbGFwc2libGVdJywgcHJvZHVjdC4kc2NvcGUpO1xuICAgICAgICAgICAgICAgIGlmICghJHRvZ2dsZS5oYXNDbGFzcygnaXMtb3BlbicpKSB7XG4gICAgICAgICAgICAgICAgICAgICR0b2dnbGUudHJpZ2dlcignY2xpY2snKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAocmVzdWx0cy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICBjb25zdCB7IHByb2R1Y3QsIHJlc3AgfSA9IHJlc3VsdHNbMF07XG5cbiAgICAgICAgICAgIC8vIE9wZW4gcHJldmlldyBtb2RhbCBhbmQgdXBkYXRlIGNvbnRlbnRcbiAgICAgICAgICAgIGlmIChwcm9kdWN0LnByZXZpZXdNb2RhbCkge1xuICAgICAgICAgICAgICAgIC8vIFN1cGVybWFya2V0IE9CUFMgTW9kXG4gICAgICAgICAgICAgICAgY29uc3QgbW9kYWwgPSBkZWZhdWx0TW9kYWwoKTtcbiAgICAgICAgICAgICAgICBtb2RhbC5jbG9zZSgpO1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLmNvbnRleHQuYWRkX3RvX2NhcnRfcG9wdXAgIT09ICdoaWRlJykge1xuICAgICAgICAgICAgICAgICAgICBwcm9kdWN0LnByZXZpZXdNb2RhbC5vcGVuKCk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgcHJvZHVjdC51cGRhdGVDYXJ0Q29udGVudChwcm9kdWN0LnByZXZpZXdNb2RhbCwgcmVzcC5kYXRhLmNhcnRfaXRlbS5pZCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIC8vIGlmIG5vIG1vZGFsLCByZWRpcmVjdCB0byB0aGUgY2FydCBwYWdlXG4gICAgICAgICAgICAgICAgdGhpcy5yZWRpcmVjdFRvKHJlc3AuZGF0YS5jYXJ0X2l0ZW0uY2FydF91cmwgfHwgdGhpcy5jb250ZXh0LnVybHMuY2FydCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBhZGRQcm9kdWN0VG9DYXJ0KHByb2R1Y3QpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGZvcm0gPSAkKCdmb3JtW2RhdGEtY2FydC1pdGVtLWFkZF0nLCBwcm9kdWN0LiRzY29wZSkuZ2V0KDApO1xuICAgICAgICAgICAgY29uc3QgJGFkZFRvQ2FydEJ0biA9ICQoJyNmb3JtLWFjdGlvbi1hZGRUb0NhcnQnLCBwcm9kdWN0LiRzY29wZSk7XG4gICAgICAgICAgICBjb25zdCBvcmlnaW5hbEJ0blZhbCA9ICRhZGRUb0NhcnRCdG4udmFsKCk7XG4gICAgICAgICAgICBjb25zdCB3YWl0TWVzc2FnZSA9ICRhZGRUb0NhcnRCdG4uZGF0YSgnd2FpdE1lc3NhZ2UnKTtcbiAgICAgICAgICAgIGNvbnN0ICRlcnJvckJveCA9ICQoJ1tkYXRhLWVycm9yLWJveF0nLCBwcm9kdWN0LiRzY29wZSk7XG4gICAgICAgICAgICBjb25zdCAkZXJyb3JNc2cgPSAkKCdbZGF0YS1lcnJvci1tZXNzYWdlXScsIHByb2R1Y3QuJHNjb3BlKTtcbiAgICAgICAgICAgIGNvbnN0ICRjaGVja2JveCA9ICQoJ1tkYXRhLWFsc28tYm91Z2h0LWNoZWNrYm94XScsIHByb2R1Y3QuJHNjb3BlKTtcblxuICAgICAgICAgICAgLy8gRG8gbm90IGRvIEFKQVggaWYgYnJvd3NlciBkb2Vzbid0IHN1cHBvcnQgRm9ybURhdGFcbiAgICAgICAgICAgIGlmICh3aW5kb3cuRm9ybURhdGEgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgJGFkZFRvQ2FydEJ0blxuICAgICAgICAgICAgICAgIC52YWwod2FpdE1lc3NhZ2UpXG4gICAgICAgICAgICAgICAgLnByb3AoJ2Rpc2FibGVkJywgdHJ1ZSk7XG5cbiAgICAgICAgICAgIHByb2R1Y3QuJG92ZXJsYXkuc2hvdygpO1xuXG4gICAgICAgICAgICAvLyBBZGQgaXRlbSB0byBjYXJ0XG4gICAgICAgICAgICB1dGlscy5hcGkuY2FydC5pdGVtQWRkKHByb2R1Y3QuZmlsdGVyRW1wdHlGaWxlc0Zyb21Gb3JtKG5ldyBGb3JtRGF0YShmb3JtKSksIChlcnIsIHJlc3BvbnNlKSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgZXJyb3JNZXNzYWdlID0gZXJyIHx8IHJlc3BvbnNlLmRhdGEuZXJyb3I7XG5cbiAgICAgICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhmb3JtKTtcblxuICAgICAgICAgICAgICAgICRhZGRUb0NhcnRCdG5cbiAgICAgICAgICAgICAgICAgICAgLnZhbChvcmlnaW5hbEJ0blZhbClcbiAgICAgICAgICAgICAgICAgICAgLnByb3AoJ2Rpc2FibGVkJywgZmFsc2UpO1xuXG4gICAgICAgICAgICAgICAgcHJvZHVjdC4kb3ZlcmxheS5oaWRlKCk7XG5cbiAgICAgICAgICAgICAgICAvLyBHdWFyZCBzdGF0ZW1lbnRcbiAgICAgICAgICAgICAgICBpZiAoZXJyb3JNZXNzYWdlKSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKCdyZWplY3QgYWRkIHByb2R1Y3QnKTtcblxuICAgICAgICAgICAgICAgICAgICAkZXJyb3JNc2cuaHRtbChlcnJvck1lc3NhZ2UpO1xuICAgICAgICAgICAgICAgICAgICAkZXJyb3JCb3gucmVtb3ZlQ2xhc3MoJ3UtaGlkZGVuVmlzdWFsbHknKTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKCRlcnJvckJveC5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBzY3JvbGxUb0VsZW1lbnQoJGVycm9yQm94LmdldCgwKSk7XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICByZWplY3QoKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKCdyZXNvbHZlIGFkZCBwcm9kdWN0Jyk7XG4gICAgICAgICAgICAgICAgJGVycm9yTXNnLmVtcHR5KCk7XG4gICAgICAgICAgICAgICAgJGVycm9yQm94LmFkZENsYXNzKCd1LWhpZGRlblZpc3VhbGx5Jyk7XG4gICAgICAgICAgICAgICAgJGNoZWNrYm94LnByb3AoJ2NoZWNrZWQnLCBmYWxzZSkudHJpZ2dlcignY2hhbmdlJyk7XG5cbiAgICAgICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgfVxufVxuIiwiLyogZXNsaW50LWRpc2FibGUgY2FtZWxjYXNlICovXG5cbmZ1bmN0aW9uIF9mb3JtYXRNb25leShfYW1vdW50LCBfZGVjaW1hbENvdW50ID0gMiwgZGVjaW1hbCA9ICcuJywgdGhvdXNhbmRzID0gJywnKSB7XG4gICAgdHJ5IHtcbiAgICAgICAgbGV0IGRlY2ltYWxDb3VudCA9IE1hdGguYWJzKF9kZWNpbWFsQ291bnQpO1xuICAgICAgICBkZWNpbWFsQ291bnQgPSBOdW1iZXIuaXNOYU4oZGVjaW1hbENvdW50KSA/IDIgOiBkZWNpbWFsQ291bnQ7XG5cbiAgICAgICAgY29uc3QgbmVnYXRpdmVTaWduID0gX2Ftb3VudCA8IDAgPyAnLScgOiAnJztcbiAgICAgICAgY29uc3QgYW1vdW50ID0gTWF0aC5hYnMoTnVtYmVyKF9hbW91bnQpIHx8IDApLnRvRml4ZWQoZGVjaW1hbENvdW50KTtcblxuICAgICAgICBjb25zdCBpID0gcGFyc2VJbnQoYW1vdW50LCAxMCkudG9TdHJpbmcoKTtcbiAgICAgICAgY29uc3QgaiA9IChpLmxlbmd0aCA+IDMpID8gaS5sZW5ndGggJSAzIDogMDtcblxuICAgICAgICByZXR1cm4gbmVnYXRpdmVTaWduICsgKGogPyBpLnN1YnN0cigwLCBqKSArIHRob3VzYW5kcyA6ICcnKSArIGkuc3Vic3RyKGopLnJlcGxhY2UoLyhcXGR7M30pKD89XFxkKS9nLCBgJDEke3Rob3VzYW5kc31gKSArIChkZWNpbWFsQ291bnQgPyBkZWNpbWFsICsgTWF0aC5hYnMoYW1vdW50IC0gaSkudG9GaXhlZChkZWNpbWFsQ291bnQpLnNsaWNlKDIpIDogJycpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY3VycmVuY3lGb3JtYXQodmFsdWUsIHtcbiAgICBjdXJyZW5jeV90b2tlbiA9ICckJyxcbiAgICBjdXJyZW5jeV9sb2NhdGlvbiA9ICdsZWZ0JyxcbiAgICBkZWNpbWFsX3Rva2VuID0gJy4nLFxuICAgIGRlY2ltYWxfcGxhY2VzID0gMixcbiAgICB0aG91c2FuZHNfdG9rZW4gPSAnLCcsXG59ID0ge30pIHtcbiAgICBjb25zdCBfdmFsdWUgPSBfZm9ybWF0TW9uZXkodmFsdWUsIGRlY2ltYWxfcGxhY2VzLCBkZWNpbWFsX3Rva2VuLCB0aG91c2FuZHNfdG9rZW4pO1xuICAgIHJldHVybiBjdXJyZW5jeV9sb2NhdGlvbi50b0xvd2VyQ2FzZSgpID09PSAnbGVmdCcgPyBgJHtjdXJyZW5jeV90b2tlbn0ke192YWx1ZX1gIDogYCR7X3ZhbHVlfSR7Y3VycmVuY3lfdG9rZW59YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGV4dHJhY3RNb25leShwcmljZSwgZGVmYXVsdE1vbmV5ID0ge1xuICAgIGN1cnJlbmN5X3Rva2VuOiAnJCcsXG4gICAgY3VycmVuY3lfbG9jYXRpb246ICdsZWZ0JyxcbiAgICBkZWNpbWFsX3Rva2VuOiAnLicsXG4gICAgZGVjaW1hbF9wbGFjZXM6IDIsXG4gICAgdGhvdXNhbmRzX3Rva2VuOiAnLCcsXG59KSB7XG4gICAgY29uc3QgbW9uZXkgPSB7IC4uLmRlZmF1bHRNb25leSB9O1xuXG4gICAgaWYgKCFwcmljZSAmJiBwcmljZSAhPT0gMCkge1xuICAgICAgICByZXR1cm4gbW9uZXk7XG4gICAgfVxuXG4gICAgY29uc3QgbSA9IFN0cmluZyhwcmljZSkudHJpbSgpLm1hdGNoKC9eKFteMC05XSopKFswLTkuLF0qKShbXjAtOV0qKSQvKTtcbiAgICBjb25zdCBsZWZ0U3ltYm9sID0gU3RyaW5nKG1bMV0pLnRyaW0oKTtcbiAgICBjb25zdCB2YWx1ZSA9IFN0cmluZyhtWzJdKTtcbiAgICBjb25zdCByaWdodFN5bWJvbCA9IFN0cmluZyhtWzNdKS50cmltKCk7XG4gICAgY29uc3QgY29tbWFQb3NpdGlvbiA9IHZhbHVlLmluZGV4T2YoJywnKTtcbiAgICBjb25zdCBjb21tYUNvdW50ID0gKHZhbHVlLm1hdGNoKC8sL2cpIHx8IFtdKS5sZW5ndGg7XG4gICAgY29uc3QgZG90UG9zaXRpb24gPSB2YWx1ZS5pbmRleE9mKCcuJyk7XG4gICAgY29uc3QgZG90Q291bnQgPSAodmFsdWUubWF0Y2goL1xcLi9nKSB8fCBbXSkubGVuZ3RoO1xuXG4gICAgaWYgKGxlZnRTeW1ib2wpIHtcbiAgICAgICAgbW9uZXkuY3VycmVuY3lfdG9rZW4gPSBsZWZ0U3ltYm9sO1xuICAgICAgICBtb25leS5jdXJyZW5jeV9sb2NhdGlvbiA9ICdsZWZ0JztcbiAgICB9IGVsc2UgaWYgKHJpZ2h0U3ltYm9sKSB7XG4gICAgICAgIG1vbmV5LmN1cnJlbmN5X3Rva2VuID0gcmlnaHRTeW1ib2w7XG4gICAgICAgIG1vbmV5LmN1cnJlbmN5X2xvY2F0aW9uID0gJ3JpZ2h0JztcbiAgICB9XG5cbiAgICBpZiAoY29tbWFDb3VudC5sZW5ndGggPj0gMikge1xuICAgICAgICBtb25leS50aG91c2FuZHNfdG9rZW4gPSAnLCc7XG4gICAgICAgIG1vbmV5LmRlY2ltYWxfdG9rZW4gPSAnLic7XG4gICAgICAgIG1vbmV5LmRlY2ltYWxfcGxhY2VzID0gZG90UG9zaXRpb24gPiAtMSA/IHZhbHVlLmxlbmd0aCAtIGRvdFBvc2l0aW9uIC0gMSA6IDA7XG4gICAgfSBlbHNlIGlmIChkb3RDb3VudC5sZW5ndGggPj0gMikge1xuICAgICAgICBtb25leS50aG91c2FuZHNfdG9rZW4gPSAnLic7XG4gICAgICAgIG1vbmV5LmRlY2ltYWxfdG9rZW4gPSAnLCc7XG4gICAgICAgIG1vbmV5LmRlY2ltYWxfcGxhY2VzID0gY29tbWFQb3NpdGlvbiA+IC0xID8gdmFsdWUubGVuZ3RoIC0gY29tbWFQb3NpdGlvbiAtIDEgOiAwO1xuICAgIH0gZWxzZSBpZiAoY29tbWFQb3NpdGlvbiA+IGRvdFBvc2l0aW9uICYmIGRvdFBvc2l0aW9uID4gLTEpIHtcbiAgICAgICAgbW9uZXkudGhvdXNhbmRzX3Rva2VuID0gJy4nO1xuICAgICAgICBtb25leS5kZWNpbWFsX3Rva2VuID0gJywnO1xuICAgICAgICBtb25leS5kZWNpbWFsX3BsYWNlcyA9IHZhbHVlLmxlbmd0aCAtIGNvbW1hUG9zaXRpb24gLSAxO1xuICAgIH0gZWxzZSBpZiAoZG90UG9zaXRpb24gPiBjb21tYVBvc2l0aW9uICYmIGNvbW1hUG9zaXRpb24gPiAtMSkge1xuICAgICAgICBtb25leS50aG91c2FuZHNfdG9rZW4gPSAnLCc7XG4gICAgICAgIG1vbmV5LmRlY2ltYWxfdG9rZW4gPSAnLic7XG4gICAgICAgIG1vbmV5LmRlY2ltYWxfcGxhY2VzID0gdmFsdWUubGVuZ3RoIC0gZG90UG9zaXRpb24gLSAxO1xuICAgIH0gZWxzZSBpZiAoY29tbWFQb3NpdGlvbiA+IC0xKSB7XG4gICAgICAgIGlmICgodmFsdWUubGVuZ3RoIC0gY29tbWFQb3NpdGlvbiAtIDEpICUgMyA9PT0gMCkge1xuICAgICAgICAgICAgbW9uZXkudGhvdXNhbmRzX3Rva2VuID0gJywnO1xuICAgICAgICAgICAgbW9uZXkuZGVjaW1hbF90b2tlbiA9ICcuJztcbiAgICAgICAgICAgIG1vbmV5LmRlY2ltYWxfcGxhY2VzID0gMDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIG1vbmV5LnRob3VzYW5kc190b2tlbiA9ICcuJztcbiAgICAgICAgICAgIG1vbmV5LmRlY2ltYWxfdG9rZW4gPSAnLCc7XG4gICAgICAgICAgICBtb25leS5kZWNpbWFsX3BsYWNlcyA9IHZhbHVlLmxlbmd0aCAtIGNvbW1hUG9zaXRpb24gLSAxO1xuICAgICAgICB9XG4gICAgfSBlbHNlIGlmIChkb3RQb3NpdGlvbiA+IC0xKSB7XG4gICAgICAgIGlmICgodmFsdWUubGVuZ3RoIC0gZG90UG9zaXRpb24gLSAxKSAlIDMgPT09IDApIHtcbiAgICAgICAgICAgIG1vbmV5LnRob3VzYW5kc190b2tlbiA9ICcuJztcbiAgICAgICAgICAgIG1vbmV5LmRlY2ltYWxfdG9rZW4gPSAnLCc7XG4gICAgICAgICAgICBtb25leS5kZWNpbWFsX3BsYWNlcyA9IDA7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBtb25leS50aG91c2FuZHNfdG9rZW4gPSAnLCc7XG4gICAgICAgICAgICBtb25leS5kZWNpbWFsX3Rva2VuID0gJy4nO1xuICAgICAgICAgICAgbW9uZXkuZGVjaW1hbF9wbGFjZXMgPSB2YWx1ZS5sZW5ndGggLSBkb3RQb3NpdGlvbiAtIDE7XG4gICAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGNvbW1hUG9zaXRpb24gPT09IC0xICYmIGRvdFBvc2l0aW9uID09PSAtMSkge1xuICAgICAgICBtb25leS5kZWNpbWFsX3BsYWNlcyA9IDA7XG4gICAgfVxuXG4gICAgcmV0dXJuIG1vbmV5O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0Q29va2llKGNuYW1lLCBjdmFsdWUsIHNlYykge1xuICAgIGNvbnN0IGQgPSBuZXcgRGF0ZSgpO1xuICAgIGQuc2V0VGltZShkLmdldFRpbWUoKSArIHNlYyAqIDEwMDApO1xuICAgIGNvbnN0IGV4cGlyZXMgPSBgZXhwaXJlcz0ke2QudG9VVENTdHJpbmcoKX1gO1xuICAgIGRvY3VtZW50LmNvb2tpZSA9IGAke2NuYW1lfT0ke2N2YWx1ZX07JHtleHBpcmVzfTtwYXRoPS9gO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Q29va2llKGNuYW1lKSB7XG4gICAgY29uc3QgbmFtZSA9IGAke2NuYW1lfT1gO1xuICAgIGNvbnN0IGRlY29kZWRDb29raWUgPSBkZWNvZGVVUklDb21wb25lbnQoZG9jdW1lbnQuY29va2llKTtcbiAgICBjb25zdCBjYSA9IGRlY29kZWRDb29raWUuc3BsaXQoJzsnKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNhLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGxldCBjID0gY2FbaV07XG4gICAgICAgIHdoaWxlIChjLmNoYXJBdCgwKSA9PT0gJyAnKSB7XG4gICAgICAgICAgICBjID0gYy5zdWJzdHJpbmcoMSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGMuaW5kZXhPZihuYW1lKSA9PT0gMCkge1xuICAgICAgICAgICAgcmV0dXJuIGMuc3Vic3RyaW5nKG5hbWUubGVuZ3RoLCBjLmxlbmd0aCk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuICcnO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbG9hZFN0eWxlKHVybCkge1xuICAgIGlmIChBcnJheS5mcm9tKGRvY3VtZW50LmdldEVsZW1lbnRzQnlUYWdOYW1lKCdsaW5rJykpLmZpbHRlcihlbCA9PiBlbC5ocmVmID09PSB1cmwpLmxlbmd0aCA+IDApIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICAkKCc8bGluaz48L2xpbms+JykuYXR0cih7IHJlbDogJ3N0eWxlc2hlZXQnLCBocmVmOiB1cmwgfSkuYXBwZW5kVG8oJ2hlYWQnKTtcbn1cblxuZXhwb3J0IGRlZmF1bHQge307XG4iLCJpbXBvcnQgdXRpbHMgZnJvbSAnQGJpZ2NvbW1lcmNlL3N0ZW5jaWwtdXRpbHMnO1xuaW1wb3J0ICdmb3VuZGF0aW9uLXNpdGVzJztcbmltcG9ydCAnZm91bmRhdGlvbi1zaXRlcy9qcy9mb3VuZGF0aW9uL2ZvdW5kYXRpb24ucmV2ZWFsJztcbmltcG9ydCBmb3VuZGF0aW9uIGZyb20gJy4uL2dsb2JhbC9mb3VuZGF0aW9uJzsgLy8gU3VwZXJtYXJrZXRcbmltcG9ydCAnc2xpY2stY2Fyb3VzZWwnO1xuaW1wb3J0IEltYWdlR2FsbGVyeSBmcm9tICcuLi9wcm9kdWN0L2ltYWdlLWdhbGxlcnknO1xuaW1wb3J0IG1vZGFsRmFjdG9yeSwgeyBkZWZhdWx0TW9kYWwsIE1vZGFsRXZlbnRzLCBzaG93QWxlcnRNb2RhbCB9IGZyb20gJy4uL2dsb2JhbC9tb2RhbCc7XG5pbXBvcnQgeyBpc0VtcHR5LCBpc1BsYWluT2JqZWN0IH0gZnJvbSAnbG9kYXNoJztcbmltcG9ydCBXaXNobGlzdCBmcm9tICcuLi93aXNobGlzdCc7XG5pbXBvcnQgYmFubmVyVXRpbHMgZnJvbSAnLi91dGlscy9iYW5uZXItdXRpbHMnO1xuaW1wb3J0IGN1cnJlbmN5U2VsZWN0b3IgZnJvbSAnLi4vZ2xvYmFsL2N1cnJlbmN5LXNlbGVjdG9yJztcbmltcG9ydCBBbHNvQm91Z2h0IGZyb20gJy4uLy4uL3BhcGF0aGVtZXMvYWxzby1ib3VnaHQnOyAvLyBQYXBhdGhlbWVzIC0gQWxzb0JvdWdodFxuaW1wb3J0IG1lZGlhUXVlcnlMaXN0RmFjdG9yeSBmcm9tICcuL21lZGlhLXF1ZXJ5LWxpc3QnOyAvLyBwYXBhdGhlbWVzLWJlYXV0aWZ5XG5pbXBvcnQgeyBzY3JvbGxUb3AgfSBmcm9tICcuLi8uLi9wYXBhdGhlbWVzL3RoZW1lLXV0aWxzJzsgLy8gcGFwYXRoZW1lcy1iZWF1dGlmeVxuXG5jb25zdCBtZWRpdW1NZWRpYVF1ZXJ5TGlzdCA9IG1lZGlhUXVlcnlMaXN0RmFjdG9yeSgnbWVkaXVtJyk7IC8vIHBhcGF0aGVtZXMtYmVhdXRpZnlcblxuLy8gU3VwZXJtYXJrZXQgLSBPQlBTIE1vZFxuLyogZXNsaW50LWRpc2FibGUgKi9cbmZ1bmN0aW9uIHNoYWtlKCRlbCwgc2V0dGluZ3MpIHtcbiAgICBpZiAodHlwZW9mIHNldHRpbmdzID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICBzZXR0aW5ncyA9IHt9O1xuICAgIH1cblxuICAgIGlmICh0eXBlb2Ygc2V0dGluZ3MuaW50ZXJ2YWwgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHNldHRpbmdzLmludGVydmFsID0gMTAwO1xuICAgIH1cblxuICAgIGlmICh0eXBlb2Ygc2V0dGluZ3MuZGlzdGFuY2UgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHNldHRpbmdzLmRpc3RhbmNlID0gMTA7XG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiBzZXR0aW5ncy50aW1lcyA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgc2V0dGluZ3MudGltZXMgPSA0O1xuICAgIH1cblxuICAgIGlmICh0eXBlb2Ygc2V0dGluZ3MuY29tcGxldGUgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHNldHRpbmdzLmNvbXBsZXRlID0gZnVuY3Rpb24gKCkgeyB9O1xuICAgIH1cblxuICAgICRlbC5jc3MoJ3Bvc2l0aW9uJywgJ3JlbGF0aXZlJyk7XG5cbiAgICBmb3IgKGxldCBpdGVyID0gMDsgaXRlciA8IChzZXR0aW5ncy50aW1lcyArIDEpOyBpdGVyKyspIHtcbiAgICAgICAgJGVsLmFuaW1hdGUoeyBsZWZ0OiAoKGl0ZXIgJSAyID09PSAwID8gc2V0dGluZ3MuZGlzdGFuY2UgOiBzZXR0aW5ncy5kaXN0YW5jZSAqIC0xKSkgfSwgc2V0dGluZ3MuaW50ZXJ2YWwpO1xuICAgIH1cblxuICAgICRlbC5hbmltYXRlKHsgbGVmdDogMCB9LCBzZXR0aW5ncy5pbnRlcnZhbCwgc2V0dGluZ3MuY29tcGxldGUpO1xufVxuLyogZXNsaW50LWVuYWJsZSAqL1xuXG4vLyBTdXBlcm1hcmtldDogRml4IFByaWNlIG5vdCB1cGRhdGUgd2hlbiBhIHByb2R1Y3Qgb3B0aW9uIGlzIGNoZWNrZWRcbmZ1bmN0aW9uIHN1cGVybWFya2V0U2VyaWFsaXplKCRmb3JtKSB7XG4gICAgY29uc3QgYXNzb2MgPSAkZm9ybS5zZXJpYWxpemVBcnJheSgpLnJlZHVjZSgoX2Fzc29jLCB7IG5hbWUsIHZhbHVlIH0pID0+IHtcbiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXBhcmFtLXJlYXNzaWduXG4gICAgICAgIF9hc3NvY1tuYW1lXSA9IHZhbHVlO1xuICAgICAgICByZXR1cm4gX2Fzc29jO1xuICAgIH0sIHt9KTtcbiAgICByZXR1cm4gJC5wYXJhbShhc3NvYyk7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFByb2R1Y3REZXRhaWxzIHtcbiAgICBjb25zdHJ1Y3Rvcigkc2NvcGVBcmcsIGNvbnRleHQsIHByb2R1Y3RBdHRyaWJ1dGVzRGF0YSA9IHt9KSB7IC8vIFBhcGF0aGVtZXMgQWxzbyBCb3VnaHQgTU9EXG4gICAgICAgIC8vIFBhcGF0aGVtZXMgQWxzbyBCb3VnaHQgTU9EIHt7e1xuICAgICAgICBjb25zdCAkc2NvcGUgPSBjb250ZXh0LmVuYWJsZUFsc29Cb3VnaHQgPyAkc2NvcGVBcmcuZmluZCgnW2RhdGEtYWxzby1ib3VnaHQtcGFyZW50LXNjb3BlXScpIDogJHNjb3BlQXJnO1xuICAgICAgICB0aGlzLiRwcm9kdWN0Vmlld1Njb3BlID0gJHNjb3BlQXJnO1xuICAgICAgICAvLyB9fX1cblxuXG4gICAgICAgIHRoaXMuJG92ZXJsYXkgPSAkKCdbZGF0YS1jYXJ0LWl0ZW0tYWRkXSAubG9hZGluZ092ZXJsYXknKTtcbiAgICAgICAgdGhpcy4kc2NvcGUgPSAkc2NvcGU7XG4gICAgICAgIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG5cbiAgICAgICAgLy8gcGFwYXRoZW1lczogbmVlZCBmb3IgYnVsay1vcmRlciBsYXlvdXRcbiAgICAgICAgdGhpcy4kY2FyZCA9IGNvbnRleHQuJGNhcmQ7XG4gICAgICAgIHRoaXMuJGNhcmRCdWxrT3JkZXJPcHRpb25zID0gY29udGV4dC4kY2FyZEJ1bGtPcmRlck9wdGlvbnM7XG4gICAgICAgIHRoaXMuY2xvc2VRdWlja1ZpZXcgPSBjb250ZXh0LmNsb3NlUXVpY2tWaWV3O1xuXG4gICAgICAgIHRoaXMuaW1hZ2VHYWxsZXJ5ID0gbmV3IEltYWdlR2FsbGVyeSgkKCdbZGF0YS1pbWFnZS1nYWxsZXJ5XScsIHRoaXMuJHNjb3BlKSk7XG4gICAgICAgIHRoaXMuaW1hZ2VHYWxsZXJ5LmluaXQoKTtcbiAgICAgICAgdGhpcy5saXN0ZW5RdWFudGl0eUNoYW5nZSgpO1xuICAgICAgICB0aGlzLmxpc3RlblF1YW50aXR5S2dDaGFuZ2UoKTsgLy8gSW5wdXQgdmFsdWUgd2VpZ2h0IHRvIHJlcHJlc2VudCBraWxvZ3JhbXNcbiAgICAgICAgdGhpcy5pbml0UmFkaW9BdHRyaWJ1dGVzKCk7XG4gICAgICAgIGZvdW5kYXRpb24oJChkb2N1bWVudCkpOyAvLyBTdXBlcm1hcmtldFxuICAgICAgICB0aGlzLmluaXRDdXN0b21UYWJzKCk7IC8vIFBhcGF0aGVtZXMgLSBTdXBlcm1hcmtldFxuXG4gICAgICAgIFdpc2hsaXN0LmxvYWQodGhpcy5jb250ZXh0KTtcbiAgICAgICAgdGhpcy5nZXRUYWJSZXF1ZXN0cygpO1xuXG4gICAgICAgIGlmIChjb250ZXh0LmVuYWJsZUFsc29Cb3VnaHQpIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgeyBhbHNvQm91Z2h0T3B0aW9ucyB9ID0gd2luZG93LnN1cGVybWFya2V0VGhlbWVFeHRyYUNvbmZpZyB8fCB7fTtcbiAgICAgICAgICAgICAgICB0aGlzLmFsc29Cb3VnaHQgPSBuZXcgQWxzb0JvdWdodCh0aGlzLCBhbHNvQm91Z2h0T3B0aW9ucyk7XG4gICAgICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgICAgICAvKiBlc2xpbnQtZGlzYWJsZSAqL2NvbnNvbGUuZXJyb3IoLi4ub29fdHgoYDY4MjA0NTA0Nl85NF8xNl85NF8zNF8xMWAsZXJyKSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCAkZm9ybSA9ICQoJ2Zvcm1bZGF0YS1jYXJ0LWl0ZW0tYWRkXScsICRzY29wZSk7XG4gICAgICAgIGNvbnN0ICRwcm9kdWN0T3B0aW9uc0VsZW1lbnQgPSAkKCdbZGF0YS1wcm9kdWN0LW9wdGlvbi1jaGFuZ2VdJywgJGZvcm0pO1xuICAgICAgICBjb25zdCBoYXNPcHRpb25zID0gKCRwcm9kdWN0T3B0aW9uc0VsZW1lbnQuaHRtbCgpIHx8ICcnKS50cmltKCkubGVuZ3RoO1xuICAgICAgICBjb25zdCBoYXNEZWZhdWx0T3B0aW9ucyA9ICRwcm9kdWN0T3B0aW9uc0VsZW1lbnQuZmluZCgnW2RhdGEtZGVmYXVsdF0nKS5sZW5ndGg7XG5cbiAgICAgICAgaWYgKCRmb3JtWzBdLmNoZWNrVmFsaWRpdHkoKSkge1xuICAgICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0RGV0YWlsc0RhdGEoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudG9nZ2xlV2FsbGV0QnV0dG9uc1Zpc2liaWxpdHkoZmFsc2UpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gcGFwYXRoZW1lcy1jaGlhcmEgZWRpdGVkIGZvciBhbHNvLWJvdWdodFxuICAgICAgICB0aGlzLnByaWNlID0gbnVsbDtcbiAgICAgICAgdGhpcy5wcm9kdWN0SWQgPSAkKCdpbnB1dFtuYW1lPVwicHJvZHVjdF9pZFwiXScsIHRoaXMuJHNjb3BlKS52YWwoKTtcbiAgICAgICAgdGhpcy4kZm9ybSA9ICRmb3JtO1xuXG4gICAgICAgIC8vIFBhcGF0aGVtZXMgLSBTdXBlcm1hcmtldDogRml4IGNsaWNrIHJldmlld3MgbGluayBvcGVuIHRhYlxuICAgICAgICAkKCdhW2hyZWYqPVwiI3RhYi1yZXZpZXdzXCJdJywgJHNjb3BlKS5vbignY2xpY2snLCAoZXZlbnQpID0+IHtcbiAgICAgICAgICAgIGlmICghJChldmVudC50YXJnZXQpLmlzKCcudGFiLXRpdGxlJykpIHtcbiAgICAgICAgICAgICAgICAkKCdbZGF0YS10YWJdIGFbaHJlZj1cIiN0YWItcmV2aWV3c1wiXScsICRzY29wZSkuY2xpY2soKS5zY3JvbGxUb3AoMCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgICRwcm9kdWN0T3B0aW9uc0VsZW1lbnQub24oJ2NoYW5nZScsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIHRoaXMucHJvZHVjdE9wdGlvbnNDaGFuZ2VkKGV2ZW50KTtcbiAgICAgICAgICAgIHRoaXMuc2V0UHJvZHVjdFZhcmlhbnQoKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgJGZvcm0ub24oJ3N1Ym1pdCcsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIHRoaXMuYWRkUHJvZHVjdFRvQ2FydChldmVudCwgJGZvcm1bMF0pO1xuICAgICAgICB9KTtcblxuICAgICAgICAvLyBwYXBhdGhlbWVzOiBuZWVkIGZvciBidWxrLW9yZGVyIGxheW91dFxuICAgICAgICAkZm9ybS5maW5kKCcjZm9ybS1hY3Rpb24tYWRkVG9DYXJ0TGF0ZXInKS5vbignY2xpY2snLCAoZXZlbnQpID0+IHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICB0aGlzLmFkZFByb2R1Y3RUb0NhcnRMYXRlcihldmVudCwgJGZvcm1bMF0pO1xuICAgICAgICB9KTtcblxuICAgICAgICAvLyBVcGRhdGUgcHJvZHVjdCBhdHRyaWJ1dGVzLiBBbHNvIHVwZGF0ZSB0aGUgaW5pdGlhbCB2aWV3IGluIGNhc2UgaXRlbXMgYXJlIG9vc1xuICAgICAgICAvLyBvciBoYXZlIGRlZmF1bHQgdmFyaWFudCBwcm9wZXJ0aWVzIHRoYXQgY2hhbmdlIHRoZSB2aWV3XG4gICAgICAgIGlmICgoaXNFbXB0eShwcm9kdWN0QXR0cmlidXRlc0RhdGEpIHx8IGhhc0RlZmF1bHRPcHRpb25zKSAmJiBoYXNPcHRpb25zKSB7XG4gICAgICAgICAgICBjb25zdCAkcHJvZHVjdElkID0gJCgnW25hbWU9XCJwcm9kdWN0X2lkXCJdJywgJGZvcm0pLnZhbCgpO1xuXG4gICAgICAgICAgICB1dGlscy5hcGkucHJvZHVjdEF0dHJpYnV0ZXMub3B0aW9uQ2hhbmdlKCRwcm9kdWN0SWQsIHN1cGVybWFya2V0U2VyaWFsaXplKCRmb3JtKSwgJ3Byb2R1Y3RzL2J1bGstZGlzY291bnQtcmF0ZXMnLCAoZXJyLCByZXNwb25zZSkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0IGF0dHJpYnV0ZXNEYXRhID0gcmVzcG9uc2UuZGF0YSB8fCB7fTtcbiAgICAgICAgICAgICAgICBjb25zdCBhdHRyaWJ1dGVzQ29udGVudCA9IHJlc3BvbnNlLmNvbnRlbnQgfHwge307XG4gICAgICAgICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhhdHRyaWJ1dGVzRGF0YSk7XG4gICAgICAgICAgICAgICAgaWYgKGhhc0RlZmF1bHRPcHRpb25zIHx8IGNvbnRleHQuZm9yY2VVcGRhdGVWaWV3KSB7IC8vIHBhcGF0aGVtZXM6IGJ1bGstb3JkZXIgbGF5b3V0IGVkaXRlZFxuICAgICAgICAgICAgICAgICAgICB0aGlzLnVwZGF0ZVZpZXcoYXR0cmlidXRlc0RhdGEsIGF0dHJpYnV0ZXNDb250ZW50KTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnVwZGF0ZURlZmF1bHRBdHRyaWJ1dGVzRm9yT09TKGF0dHJpYnV0ZXNEYXRhKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlUHJvZHVjdEF0dHJpYnV0ZXMocHJvZHVjdEF0dHJpYnV0ZXNEYXRhKTtcbiAgICAgICAgICAgIGJhbm5lclV0aWxzLmRpc3BhdGNoUHJvZHVjdEJhbm5lckV2ZW50KHByb2R1Y3RBdHRyaWJ1dGVzRGF0YSk7XG4gICAgICAgIH1cblxuICAgICAgICAkcHJvZHVjdE9wdGlvbnNFbGVtZW50LnNob3coKTtcblxuICAgICAgICB0aGlzLnByZXZpZXdNb2RhbCA9IG1vZGFsRmFjdG9yeSgnI3ByZXZpZXdNb2RhbCcpWzBdO1xuXG4gICAgICAgIC8vIFN1cGVybWFya2V0XG4gICAgICAgIGlmICh0aGlzLnByZXZpZXdNb2RhbCkge1xuICAgICAgICAgICAgdGhpcy5wcmV2aWV3TW9kYWwuJG1vZGFsLmFkZENsYXNzKCdwcmV2aWV3LW1vZGFsJykuYWRkQ2xhc3MoYHByZXZpZXctbW9kYWwtLSR7Y29udGV4dC5hZGRfdG9fY2FydF9wb3B1cH1gKTtcbiAgICAgICAgICAgIGlmIChjb250ZXh0LmFkZF90b19jYXJ0X3BvcHVwID09PSAnbWluaScpIHtcbiAgICAgICAgICAgICAgICAvLyB1bmJpbmQgb3Blbi9jbG9zZSBldmVudCBvZiB0aGUgb3JpZ2luYWwgbW9kYWxcbiAgICAgICAgICAgICAgICB0aGlzLnByZXZpZXdNb2RhbC4kbW9kYWwub2ZmKE1vZGFsRXZlbnRzLm9wZW4sIHRoaXMucHJldmlld01vZGFsLm9uTW9kYWxPcGVuKTtcbiAgICAgICAgICAgICAgICB0aGlzLnByZXZpZXdNb2RhbC4kbW9kYWwub2ZmKE1vZGFsRXZlbnRzLmNsb3NlLCB0aGlzLnByZXZpZXdNb2RhbC5vbk1vZGFsQ2xvc2UpO1xuXG4gICAgICAgICAgICAgICAgLy8gYmluZCBvcGVuL2NsYXNzIGV2ZW50IGZvciBtaW5pIHByZXZpZXcgbW9kYWxcbiAgICAgICAgICAgICAgICB0aGlzLnByZXZpZXdNb2RhbC5vbk1vZGFsT3BlbiA9IHRoaXMub25NaW5pUHJldmlld01vZGFsT3Blbi5iaW5kKHRoaXMucHJldmlld01vZGFsKTtcbiAgICAgICAgICAgICAgICB0aGlzLnByZXZpZXdNb2RhbC5vbk1vZGFsQ2xvc2UgPSB0aGlzLm9uTWluaVByZXZpZXdNb2RhbENsb3NlLmJpbmQodGhpcy5wcmV2aWV3TW9kYWwpO1xuICAgICAgICAgICAgICAgIHRoaXMucHJldmlld01vZGFsLiRtb2RhbC5vbihNb2RhbEV2ZW50cy5vcGVuLCB0aGlzLnByZXZpZXdNb2RhbC5vbk1vZGFsT3Blbik7XG4gICAgICAgICAgICAgICAgdGhpcy5wcmV2aWV3TW9kYWwuJG1vZGFsLm9uKE1vZGFsRXZlbnRzLmNsb3NlLCB0aGlzLnByZXZpZXdNb2RhbC5vbk1vZGFsQ2xvc2UpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gcGFwYXRoZW1lcy1iZWF1dGlmeVxuICAgICAgICB0aGlzLmluaXRUYWJTY3JvbGxUb1ZpZXdwb3J0KCk7XG4gICAgICAgIHRoaXMuaW5pdEdvVG9UYWIoKTtcblxuICAgICAgICAvLyBOZWVkIGZvciBwYXBhdGhlbWVzLW1xcG8gKyBhbHNvYm91Z2h0IHYyIGNvbXBsaWFuY2VcbiAgICAgICAgdGhpcy4kc2NvcGUuZGF0YSgncHJvZHVjdERldGFpbHNJbnN0YW5jZScsIHRoaXMpO1xuICAgICAgICB1dGlscy5ob29rcy5lbWl0KCdwcm9kdWN0LXByb2R1Y3RkZXRhaWxzLWluaXQnLCB0aGlzKTtcblxuICAgICAgICAvLyBDaGlhcmE6IGRyb3Bkb3duIGNvbG9yIHN3YXRjaGVzXG4gICAgICAgIGlmICh0aGlzLmNvbnRleHQuc3dhdGNoX29wdGlvbl9kaXNwbGF5X3R5cGUgPT09ICdkcm9wZG93bicgfHwgdGhpcy5jb250ZXh0LnN3YXRjaF9vcHRpb25fZGlzcGxheV90eXBlID09PSAnYm90aCcpIHtcbiAgICAgICAgICAgIGltcG9ydCgnLi4vLi4vcGFwYXRoZW1lcy9kcm9wZG93bi1zd2F0Y2hlcycpXG4gICAgICAgICAgICAgICAgLnRoZW4obW9kdWxlID0+IG1vZHVsZS5kZWZhdWx0KHRoaXMsIHtcbiAgICAgICAgICAgICAgICAgICAgaGlkZU9yaWdpbmFsU3dhdGNoZXM6IHRoaXMuY29udGV4dC5zd2F0Y2hfb3B0aW9uX2Rpc3BsYXlfdHlwZSA9PT0gJ2Ryb3Bkb3duJyxcbiAgICAgICAgICAgICAgICB9KSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBwYXBhdGhlbWVzLWJlYXV0aWZ5XG4gICAgaW5pdFRhYlNjcm9sbFRvVmlld3BvcnQoKSB7XG4gICAgICAgIGNvbnN0ICRib2R5ID0gJCgnYm9keScpO1xuICAgICAgICBjb25zdCAkcXVpY2tWaWV3ID0gdGhpcy4kc2NvcGUuY2xvc2VzdCgnLnF1aWNrVmlldycpLmZpcnN0KCk7XG4gICAgICAgICRxdWlja1ZpZXcuY3NzKCdwb3NpdGlvbicsICdyZWxhdGl2ZScpO1xuICAgICAgICBcbiAgICAgICAgbGV0IHJlc3VtZVN0aWNreUhlYWRlcjtcbiAgICAgICAgXG4gICAgICAgIGNvbnN0IHNjcm9sbFRvVmlldyA9IGVsID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICR0YXJnZXQgPSAkKCQoZWwpLmF0dHIoJ2hyZWYnKSwgdGhpcy4kc2NvcGUpLmZpcnN0KCk7XG4gICAgICAgICAgICBpZiAoJHF1aWNrVmlldy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICAgICAgbGV0IGggPSAkcXVpY2tWaWV3LnNjcm9sbFRvcCgpO1xuICAgICAgICAgICAgICAgIGxldCAkZWwgPSAkdGFyZ2V0O1xuICAgICAgICAgICAgICAgIGxldCBpID0gMDtcbiAgICAgICAgICAgICAgICB3aGlsZSAoISRlbC5pcygnLnF1aWNrVmlldycpICYmICRlbC5sZW5ndGggPiAwICYmIGkrKyA8IDIwKSB7XG4gICAgICAgICAgICAgICAgICAgIGggKz0gJGVsLnBvc2l0aW9uKCkudG9wO1xuICAgICAgICAgICAgICAgICAgICAkZWwgPSAkZWwub2Zmc2V0UGFyZW50KCk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgJHF1aWNrVmlldy5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICAgICAgc2Nyb2xsVG9wOiBoIC0gNTAsXG4gICAgICAgICAgICAgICAgfSwgMzAwKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJCgnaHRtbCwgYm9keScpLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgICAgICBzY3JvbGxUb3A6ICR0YXJnZXQub2Zmc2V0KCkudG9wIC0gNTAsXG4gICAgICAgICAgICAgICAgfSwge1xuICAgICAgICAgICAgICAgICAgICBkdXJhdGlvbjogMzAwLFxuICAgICAgICAgICAgICAgICAgICAvLyBza2lwIHN0aWNreSBoZWFkZXIgd2hpbGUgc2Nyb2xsaW5nIHRvIHRoZSB0YWIgY29udGVudFxuICAgICAgICAgICAgICAgICAgICBzdGFydDogKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgY2xlYXJUaW1lb3V0KHJlc3VtZVN0aWNreUhlYWRlcik7XG4gICAgICAgICAgICAgICAgICAgICAgICAkYm9keS5hZGRDbGFzcygnX3NraXBDaGVja1Njcm9sbFVwU3RpY2t5SGVhZGVyJyk7XG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIGNvbXBsZXRlOiAoKSA9PiAkKCdodG1sLCBib2R5JykuY2xlYXJRdWV1ZSgpLFxuICAgICAgICAgICAgICAgICAgICBhbHdheXM6ICgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsZWFyVGltZW91dChyZXN1bWVTdGlja3lIZWFkZXIpXG4gICAgICAgICAgICAgICAgICAgICAgICByZXN1bWVTdGlja3lIZWFkZXIgPSBzZXRUaW1lb3V0KCgpID0+ICRib2R5LnJlbW92ZUNsYXNzKCdfc2tpcENoZWNrU2Nyb2xsVXBTdGlja3lIZWFkZXInKSwgMjAwKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9O1xuXG4gICAgICAgICQoJy5wcm9kdWN0Vmlldy1kZXNjcmlwdGlvbiAudGFiJywgdGhpcy4kc2NvcGUpXG4gICAgICAgICAgICAub24oJ29wZW5lZCcsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgICAgICBpZiAobWVkaXVtTWVkaWFRdWVyeUxpc3QubWF0Y2hlcykge1xuICAgICAgICAgICAgICAgICAgICBzY3JvbGxUb1ZpZXcoJChldmVudC50YXJnZXQpLmZpbmQoJ2EnKS5nZXQoMCkpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIHBhcGF0aGVtZXMtYmVhdXRpZnlcbiAgICBpbml0R29Ub1RhYigpIHtcbiAgICAgICAgJCgnW2RhdGEtZ290b3RhYl0nLCB0aGlzLiRzY29wZSkub24oJ2NsaWNrJywgKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgY29uc3QgJGVsID0gJChldmVudC5jdXJyZW50VGFyZ2V0KTtcbiAgICAgICAgICAgIGNvbnN0IGhyZWYgPSAkZWwuYXR0cignaHJlZicpO1xuXG4gICAgICAgICAgICBpZiAobWVkaXVtTWVkaWFRdWVyeUxpc3QubWF0Y2hlcykge1xuICAgICAgICAgICAgICAgIGNvbnN0ICR0YXJnZXQgPSB0aGlzLiRzY29wZS5maW5kKCdbZGF0YS10YWJdJykuZmluZChgYVtocmVmPVwiJHtocmVmfVwiYCkuZmlyc3QoKTtcbiAgICAgICAgICAgICAgICAkdGFyZ2V0LnRyaWdnZXIoJ2NsaWNrJyk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGNvbnN0ICR0YXJnZXQgPSB0aGlzLiRzY29wZS5maW5kKGhyZWYpLmZpcnN0KCk7XG4gICAgICAgICAgICAgICAgc2Nyb2xsVG9wKCR0YXJnZXQub2Zmc2V0KCkudG9wIC0gMTAwKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogaHR0cHM6Ly9zdGFja292ZXJmbG93LmNvbS9xdWVzdGlvbnMvNDk2NzI5OTIvYWpheC1yZXF1ZXN0LWZhaWxzLXdoZW4tc2VuZGluZy1mb3JtZGF0YS1pbmNsdWRpbmctZW1wdHktZmlsZS1pbnB1dC1pbi1zYWZhcmlcbiAgICAgKiBTYWZhcmkgYnJvd3NlciB3aXRoIGpxdWVyeSAzLjMuMSBoYXMgYW4gaXNzdWUgdXBsb2FkaW5nIGVtcHR5IGZpbGUgcGFyYW1ldGVycy4gVGhpcyBmdW5jdGlvbiByZW1vdmVzIGFueSBlbXB0eSBmaWxlcyBmcm9tIHRoZSBmb3JtIHBhcmFtc1xuICAgICAqIEBwYXJhbSBmb3JtRGF0YTogRm9ybURhdGEgb2JqZWN0XG4gICAgICogQHJldHVybnMgRm9ybURhdGEgb2JqZWN0XG4gICAgICovXG4gICAgZmlsdGVyRW1wdHlGaWxlc0Zyb21Gb3JtKGZvcm1EYXRhKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBmb3IgKGNvbnN0IFtrZXksIHZhbF0gb2YgZm9ybURhdGEpIHtcbiAgICAgICAgICAgICAgICBpZiAodmFsIGluc3RhbmNlb2YgRmlsZSAmJiAhdmFsLm5hbWUgJiYgIXZhbC5zaXplKSB7XG4gICAgICAgICAgICAgICAgICAgIGZvcm1EYXRhLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgLyogZXNsaW50LWRpc2FibGUgKi9jb25zb2xlLmVycm9yKC4uLm9vX3R4KGA2ODIwNDUwNDZfMjczXzEyXzI3M18yOF8xMWAsZSkpOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLWNvbnNvbGVcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gZm9ybURhdGE7XG4gICAgfVxuXG4gICAgc2V0UHJvZHVjdFZhcmlhbnQoKSB7XG4gICAgICAgIGNvbnN0IHVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMgPSBbXTtcbiAgICAgICAgY29uc3Qgb3B0aW9ucyA9IFtdO1xuXG4gICAgICAgIHRoaXMuJHNjb3BlLmZpbmQoJ1tkYXRhLXByb2R1Y3QtYXR0cmlidXRlXScpLmVhY2goKGluZGV4LCB2YWx1ZSkgPT4geyAvLyBwYXBhdGhlbWVzOiBmaXggc2VsZWN0b3IgZG9uJ3QgcmVzcGVjdCB0aGUgc2NvcGVcbiAgICAgICAgICAgIGNvbnN0IG9wdGlvbkxhYmVsID0gdmFsdWUuY2hpbGRyZW5bMF0uaW5uZXJUZXh0O1xuICAgICAgICAgICAgY29uc3Qgb3B0aW9uVGl0bGUgPSBvcHRpb25MYWJlbC5zcGxpdCgnOicpWzBdLnRyaW0oKTtcbiAgICAgICAgICAgIGNvbnN0IHJlcXVpcmVkID0gb3B0aW9uTGFiZWwudG9Mb3dlckNhc2UoKS5pbmNsdWRlcygncmVxdWlyZWQnKTtcbiAgICAgICAgICAgIGNvbnN0IHR5cGUgPSB2YWx1ZS5nZXRBdHRyaWJ1dGUoJ2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUnKTtcblxuICAgICAgICAgICAgaWYgKCh0eXBlID09PSAnaW5wdXQtZmlsZScgfHwgdHlwZSA9PT0gJ2lucHV0LXRleHQnIHx8IHR5cGUgPT09ICdpbnB1dC1udW1iZXInKSAmJiB2YWx1ZS5xdWVyeVNlbGVjdG9yKCdpbnB1dCcpLnZhbHVlID09PSAnJyAmJiByZXF1aXJlZCkge1xuICAgICAgICAgICAgICAgIHVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMucHVzaCh2YWx1ZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICh0eXBlID09PSAndGV4dGFyZWEnICYmIHZhbHVlLnF1ZXJ5U2VsZWN0b3IoJ3RleHRhcmVhJykudmFsdWUgPT09ICcnICYmIHJlcXVpcmVkKSB7XG4gICAgICAgICAgICAgICAgdW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcy5wdXNoKHZhbHVlKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHR5cGUgPT09ICdkYXRlJykge1xuICAgICAgICAgICAgICAgIGNvbnN0IGlzU2F0aXNmaWVkID0gQXJyYXkuZnJvbSh2YWx1ZS5xdWVyeVNlbGVjdG9yQWxsKCdzZWxlY3QnKSkuZXZlcnkoKHNlbGVjdCkgPT4gc2VsZWN0LnNlbGVjdGVkSW5kZXggIT09IDApO1xuXG4gICAgICAgICAgICAgICAgaWYgKGlzU2F0aXNmaWVkKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGRhdGVTdHJpbmcgPSBBcnJheS5mcm9tKHZhbHVlLnF1ZXJ5U2VsZWN0b3JBbGwoJ3NlbGVjdCcpKS5tYXAoKHgpID0+IHgudmFsdWUpLmpvaW4oJy0nKTtcbiAgICAgICAgICAgICAgICAgICAgb3B0aW9ucy5wdXNoKGAke29wdGlvblRpdGxlfToke2RhdGVTdHJpbmd9YCk7XG5cbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmIChyZXF1aXJlZCkge1xuICAgICAgICAgICAgICAgICAgICB1bnNhdGlzZmllZFJlcXVpcmVkRmllbGRzLnB1c2godmFsdWUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHR5cGUgPT09ICdzZXQtc2VsZWN0Jykge1xuICAgICAgICAgICAgICAgIGNvbnN0IHNlbGVjdCA9IHZhbHVlLnF1ZXJ5U2VsZWN0b3IoJ3NlbGVjdCcpO1xuICAgICAgICAgICAgICAgIGNvbnN0IHNlbGVjdGVkSW5kZXggPSBzZWxlY3Quc2VsZWN0ZWRJbmRleDtcblxuICAgICAgICAgICAgICAgIGlmIChzZWxlY3RlZEluZGV4ICE9PSAwKSB7XG4gICAgICAgICAgICAgICAgICAgIG9wdGlvbnMucHVzaChgJHtvcHRpb25UaXRsZX06JHtzZWxlY3Qub3B0aW9uc1tzZWxlY3RlZEluZGV4XS5pbm5lclRleHR9YCk7XG5cbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmIChyZXF1aXJlZCkge1xuICAgICAgICAgICAgICAgICAgICB1bnNhdGlzZmllZFJlcXVpcmVkRmllbGRzLnB1c2godmFsdWUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHR5cGUgPT09ICdzZXQtcmVjdGFuZ2xlJyB8fCB0eXBlID09PSAnc2V0LXJhZGlvJyB8fCB0eXBlID09PSAnc3dhdGNoJyB8fCB0eXBlID09PSAnaW5wdXQtY2hlY2tib3gnIHx8IHR5cGUgPT09ICdwcm9kdWN0LWxpc3QnKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgY2hlY2tlZCA9IHZhbHVlLnF1ZXJ5U2VsZWN0b3IoJ2lucHV0OmNoZWNrZWQnKTsgLy8gcGFwYXRoZW1lcy1iZWF1dGlmeSBlZGl0ZWRcbiAgICAgICAgICAgICAgICBpZiAoY2hlY2tlZCkge1xuICAgICAgICAgICAgICAgICAgICBpZiAodHlwZSA9PT0gJ3NldC1yZWN0YW5nbGUnIHx8IHR5cGUgPT09ICdzZXQtcmFkaW8nIHx8IHR5cGUgPT09ICdwcm9kdWN0LWxpc3QnKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBsYWJlbCA9IGNoZWNrZWQubGFiZWxzID8gY2hlY2tlZC5sYWJlbHNbMF0uaW5uZXJUZXh0IDogJChgbGFiZWxbZm9yPSR7Y2hlY2tlZC5pZH1dYCkuZmlyc3QoKS50ZXh0KCk7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAobGFiZWwpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcHRpb25zLnB1c2goYCR7b3B0aW9uVGl0bGV9OiR7bGFiZWx9YCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICBpZiAodHlwZSA9PT0gJ3N3YXRjaCcpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGxhYmVsID0gY2hlY2tlZC5sYWJlbHMgPyBjaGVja2VkLmxhYmVsc1swXS5jaGlsZHJlblswXSA6ICQoYGxhYmVsW2Zvcj0ke2NoZWNrZWQuaWR9XWApLmNoaWxkcmVuKCkuZ2V0KDApO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGxhYmVsKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW9ucy5wdXNoKGAke29wdGlvblRpdGxlfToke2xhYmVsLnRpdGxlfWApO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgaWYgKHR5cGUgPT09ICdpbnB1dC1jaGVja2JveCcpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG9wdGlvbnMucHVzaChgJHtvcHRpb25UaXRsZX06WWVzYCk7XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKHR5cGUgPT09ICdpbnB1dC1jaGVja2JveCcpIHtcbiAgICAgICAgICAgICAgICAgICAgb3B0aW9ucy5wdXNoKGAke29wdGlvblRpdGxlfTpOb2ApO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmIChyZXF1aXJlZCkge1xuICAgICAgICAgICAgICAgICAgICB1bnNhdGlzZmllZFJlcXVpcmVkRmllbGRzLnB1c2godmFsdWUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgbGV0IHByb2R1Y3RWYXJpYW50ID0gdW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcy5sZW5ndGggPT09IDAgPyBvcHRpb25zLnNvcnQoKS5qb2luKCcsICcpIDogJ3Vuc2F0aXNmaWVkJztcbiAgICAgICAgY29uc3QgdmlldyA9ICQoJy5wcm9kdWN0VmlldycpO1xuXG4gICAgICAgIGlmIChwcm9kdWN0VmFyaWFudCkge1xuICAgICAgICAgICAgcHJvZHVjdFZhcmlhbnQgPSBwcm9kdWN0VmFyaWFudCA9PT0gJ3Vuc2F0aXNmaWVkJyA/ICcnIDogcHJvZHVjdFZhcmlhbnQ7XG4gICAgICAgICAgICBpZiAodmlldy5hdHRyKCdkYXRhLWV2ZW50LXR5cGUnKSkge1xuICAgICAgICAgICAgICAgIHZpZXcuYXR0cignZGF0YS1wcm9kdWN0LXZhcmlhbnQnLCBwcm9kdWN0VmFyaWFudCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGNvbnN0IHByb2R1Y3ROYW1lID0gdmlldy5maW5kKCcucHJvZHVjdFZpZXctdGl0bGUnKVswXS5pbm5lclRleHQ7XG4gICAgICAgICAgICAgICAgY29uc3QgY2FyZCA9ICQoYFtkYXRhLW5hbWU9JHtKU09OLnN0cmluZ2lmeShwcm9kdWN0TmFtZSl9XWApOyAvLyBGaXhlZCBieSBQYXBhVGhlbWVzXG4gICAgICAgICAgICAgICAgY2FyZC5hdHRyKCdkYXRhLXByb2R1Y3QtdmFyaWFudCcsIHByb2R1Y3RWYXJpYW50KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8vIHBhcGF0aGVtZXM6IG5lZWQgZm9yIGJ1bGstb3JkZXIgbGF5b3V0XG4gICAgY3JlYXRlU2VsZWN0ZWRPcHRpb25zSHRtbCgpIHtcbiAgICAgICAgY29uc3QgJGRsID0gJCgnPGRsPjwvZGw+Jyk7XG5cbiAgICAgICAgdGhpcy4kc2NvcGUuZmluZCgnW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGVdJykuZWFjaCgoaW5kZXgsIGVsKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBvcHRpb25UaXRsZSA9IGVsLmNoaWxkcmVuWzBdPy5jaGlsZE5vZGVzWzBdPy5ub2RlVmFsdWU/LnNwbGl0KCc6JylbMF0udHJpbSgpO1xuICAgICAgICAgICAgY29uc3QgdHlwZSA9IGVsLmdldEF0dHJpYnV0ZSgnZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZScpO1xuXG4gICAgICAgICAgICBpZiAodHlwZSA9PT0gJ2RhdGUnKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgaXNTYXRpc2ZpZWQgPSBBcnJheS5mcm9tKGVsLnF1ZXJ5U2VsZWN0b3JBbGwoJ3NlbGVjdCcpKS5ldmVyeSgoc2VsZWN0KSA9PiBzZWxlY3Quc2VsZWN0ZWRJbmRleCAhPT0gMCk7XG5cbiAgICAgICAgICAgICAgICBpZiAoaXNTYXRpc2ZpZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgZGF0ZVN0cmluZyA9IEFycmF5LmZyb20oZWwucXVlcnlTZWxlY3RvckFsbCgnc2VsZWN0JykpLm1hcCgoeCkgPT4geC52YWx1ZSkuam9pbignLScpO1xuICAgICAgICAgICAgICAgICAgICAkKCc8ZHQ+PC9kdD4nKS50ZXh0KG9wdGlvblRpdGxlKS5hcHBlbmRUbygkZGwpO1xuICAgICAgICAgICAgICAgICAgICAkKCc8ZGQ+PC9kZD4nKS50ZXh0KGRhdGVTdHJpbmcpLmFwcGVuZFRvKCRkbCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIGlmICh0eXBlID09PSAnc2V0LXNlbGVjdCcpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBzZWxlY3QgPSBlbC5xdWVyeVNlbGVjdG9yKCdzZWxlY3QnKTtcbiAgICAgICAgICAgICAgICBjb25zdCBzZWxlY3RlZEluZGV4ID0gc2VsZWN0LnNlbGVjdGVkSW5kZXg7XG5cbiAgICAgICAgICAgICAgICBpZiAoc2VsZWN0ZWRJbmRleCAhPT0gMCkge1xuICAgICAgICAgICAgICAgICAgICAkKCc8ZHQ+PC9kdD4nKS50ZXh0KG9wdGlvblRpdGxlKS5hcHBlbmRUbygkZGwpO1xuICAgICAgICAgICAgICAgICAgICAkKCc8ZGQ+PC9kZD4nKS50ZXh0KHNlbGVjdC5vcHRpb25zW3NlbGVjdGVkSW5kZXhdLmlubmVyVGV4dCkuYXBwZW5kVG8oJGRsKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHR5cGUgPT09ICdzZXQtcmVjdGFuZ2xlJyB8fCB0eXBlID09PSAnc2V0LXJhZGlvJyB8fCB0eXBlID09PSAnc3dhdGNoJyB8fCB0eXBlID09PSAnaW5wdXQtY2hlY2tib3gnIHx8IHR5cGUgPT09ICdwcm9kdWN0LWxpc3QnKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgY2hlY2tlZCA9IGVsLnF1ZXJ5U2VsZWN0b3IoJzpjaGVja2VkJyk7XG4gICAgICAgICAgICAgICAgaWYgKGNoZWNrZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHR5cGUgPT09ICdzZXQtcmVjdGFuZ2xlJyB8fCB0eXBlID09PSAnc2V0LXJhZGlvJyB8fCB0eXBlID09PSAncHJvZHVjdC1saXN0JyB8fCB0eXBlID09PSAnaW5wdXQtY2hlY2tib3gnKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBsYWJlbCA9IGNoZWNrZWQubGFiZWxzID8gY2hlY2tlZC5sYWJlbHNbMF0uaW5uZXJUZXh0IDogJChgbGFiZWxbZm9yPSR7Y2hlY2tlZC5pZH1dYCkuZmlyc3QoKS50ZXh0KCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAkKCc8ZHQ+PC9kdD4nKS50ZXh0KG9wdGlvblRpdGxlKS5hcHBlbmRUbygkZGwpO1xuICAgICAgICAgICAgICAgICAgICAgICAgJCgnPGRkPjwvZGQ+JykudGV4dChsYWJlbCkuYXBwZW5kVG8oJGRsKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIGlmICh0eXBlID09PSAnc3dhdGNoJykge1xuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IHZhbHVlTGFiZWw7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoY2hlY2tlZC50YWdOYW1lID09PSAnT1BUSU9OJykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlTGFiZWwgPSBjaGVja2VkLmlubmVyVGV4dDtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgbGFiZWwgPSBjaGVja2VkLmxhYmVscyA/IGNoZWNrZWQubGFiZWxzWzBdLmNoaWxkcmVuWzBdIDogJChgbGFiZWxbZm9yPSR7Y2hlY2tlZC5pZH1dYCkuY2hpbGRyZW4oKS5nZXQoMCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWVMYWJlbCA9IGxhYmVsLnRpdGxlO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgJCgnPGR0PjwvZHQ+JykudGV4dChvcHRpb25UaXRsZSkuYXBwZW5kVG8oJGRsKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICQoJzxkZD48L2RkPicpLnRleHQodmFsdWVMYWJlbCkuYXBwZW5kVG8oJGRsKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gJ2lucHV0LWZpbGUnKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgaW5wdXQgPSBlbC5xdWVyeVNlbGVjdG9yKCdpbnB1dFt0eXBlPVwiZmlsZVwiXScpO1xuICAgICAgICAgICAgICAgIGlmIChpbnB1dC5maWxlcy5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAgICAgJCgnPGR0PjwvZHQ+JykudGV4dChvcHRpb25UaXRsZSkuYXBwZW5kVG8oJGRsKTtcbiAgICAgICAgICAgICAgICAgICAgJCgnPGRkPjwvZGQ+JykudGV4dChpbnB1dC5maWxlc1swXS5uYW1lKS5hcHBlbmRUbygkZGwpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gJ3RleHRhcmVhJykge1xuICAgICAgICAgICAgICAgIGNvbnN0IHRleHRhcmVhID0gZWwucXVlcnlTZWxlY3RvcigndGV4dGFyZWEnKTtcbiAgICAgICAgICAgICAgICBpZiAodGV4dGFyZWEudmFsdWUpIHtcbiAgICAgICAgICAgICAgICAgICAgJCgnPGR0PjwvZHQ+JykudGV4dChvcHRpb25UaXRsZSkuYXBwZW5kVG8oJGRsKTtcbiAgICAgICAgICAgICAgICAgICAgJCgnPGRkPjwvZGQ+JykudGV4dCh0ZXh0YXJlYS52YWx1ZSkuYXBwZW5kVG8oJGRsKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGNvbnN0IGlucHV0ID0gZWwucXVlcnlTZWxlY3RvcignaW5wdXQnKTtcbiAgICAgICAgICAgICAgICBpZiAoaW5wdXQudmFsdWUpIHtcbiAgICAgICAgICAgICAgICAgICAgJCgnPGR0PjwvZHQ+JykudGV4dChvcHRpb25UaXRsZSkuYXBwZW5kVG8oJGRsKTtcbiAgICAgICAgICAgICAgICAgICAgJCgnPGRkPjwvZGQ+JykudGV4dChpbnB1dC52YWx1ZSkuYXBwZW5kVG8oJGRsKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHJldHVybiAkZGwuY2hpbGRyZW4oKS5sZW5ndGggPiAwID8gJGRsLnByb3AoJ291dGVySFRNTCcpIDogJyc7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogU2luY2UgJHByb2R1Y3RWaWV3IGNhbiBiZSBkeW5hbWljYWxseSBpbnNlcnRlZCB1c2luZyByZW5kZXJfd2l0aCxcbiAgICAgKiBXZSBoYXZlIHRvIHJldHJpZXZlIHRoZSByZXNwZWN0aXZlIGVsZW1lbnRzXG4gICAgICpcbiAgICAgKiBAcGFyYW0gJHNjb3BlXG4gICAgICovXG4gICAgZ2V0Vmlld01vZGVsKCRzY29wZSkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgJHByaWNlV2l0aFRheDogJCgnW2RhdGEtcHJvZHVjdC1wcmljZS13aXRoLXRheF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgJHByaWNlV2l0aG91dFRheDogJCgnW2RhdGEtcHJvZHVjdC1wcmljZS13aXRob3V0LXRheF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgcnJwV2l0aFRheDoge1xuICAgICAgICAgICAgICAgICRkaXY6ICQoJy5ycnAtcHJpY2UtLXdpdGhUYXgnLCAkc2NvcGUpLFxuICAgICAgICAgICAgICAgICRzcGFuOiAkKCdbZGF0YS1wcm9kdWN0LXJycC13aXRoLXRheF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHJycFdpdGhvdXRUYXg6IHtcbiAgICAgICAgICAgICAgICAkZGl2OiAkKCcucnJwLXByaWNlLS13aXRob3V0VGF4JywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkc3BhbjogJCgnW2RhdGEtcHJvZHVjdC1ycnAtcHJpY2Utd2l0aG91dC10YXhdJywgJHNjb3BlKSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBub25TYWxlV2l0aFRheDoge1xuICAgICAgICAgICAgICAgICRkaXY6ICQoJy5ub24tc2FsZS1wcmljZS0td2l0aFRheCcsICRzY29wZSksXG4gICAgICAgICAgICAgICAgJHNwYW46ICQoJ1tkYXRhLXByb2R1Y3Qtbm9uLXNhbGUtcHJpY2Utd2l0aC10YXhdJywgJHNjb3BlKSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBub25TYWxlV2l0aG91dFRheDoge1xuICAgICAgICAgICAgICAgICRkaXY6ICQoJy5ub24tc2FsZS1wcmljZS0td2l0aG91dFRheCcsICRzY29wZSksXG4gICAgICAgICAgICAgICAgJHNwYW46ICQoJ1tkYXRhLXByb2R1Y3Qtbm9uLXNhbGUtcHJpY2Utd2l0aG91dC10YXhdJywgJHNjb3BlKSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBwcmljZVNhdmVkOiB7XG4gICAgICAgICAgICAgICAgJGRpdjogJCgnLnByaWNlLXNlY3Rpb24tLXNhdmluZycsICRzY29wZSksXG4gICAgICAgICAgICAgICAgJHNwYW46ICQoJ1tkYXRhLXByb2R1Y3QtcHJpY2Utc2F2ZWRdJywgJHNjb3BlKSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBwcmljZU5vd0xhYmVsOiB7XG4gICAgICAgICAgICAgICAgJHNwYW46ICQoJy5wcmljZS1ub3ctbGFiZWwnLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHByaWNlTGFiZWw6IHtcbiAgICAgICAgICAgICAgICAkc3BhbjogJCgnLnByaWNlLWxhYmVsJywgJHNjb3BlKSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAkd2VpZ2h0OiAkKCcucHJvZHVjdFZpZXctaW5mbyBbZGF0YS1wcm9kdWN0LXdlaWdodF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgJGluY3JlbWVudHM6ICQoJy5mb3JtLWZpZWxkLS1pbmNyZW1lbnRzIDppbnB1dCcsICRzY29wZSksXG4gICAgICAgICAgICAvL0Zvcm0ga2dcbiAgICAgICAgICAgICRpbmNyZW1lbnRzS2c6ICQoJy5mb3JtLWZpZWxkLS1pbmNyZW1lbnRzS2cgOmlucHV0JywgJHNjb3BlKSxcbiAgICAgICAgICAgICRhZGRUb0NhcnQ6ICQoJyNmb3JtLWFjdGlvbi1hZGRUb0NhcnQnLCAkc2NvcGUpLFxuICAgICAgICAgICAgJHdpc2hsaXN0VmFyaWF0aW9uOiAkKCdbZGF0YS13aXNobGlzdC1hZGRdIFtuYW1lPVwidmFyaWF0aW9uX2lkXCJdJywgJHNjb3BlKSxcbiAgICAgICAgICAgIHN0b2NrOiB7XG4gICAgICAgICAgICAgICAgJGNvbnRhaW5lcjogJCgnLmZvcm0tZmllbGQtLXN0b2NrLCAucHJvZHVjdFZpZXctaW5mby1uYW1lLS1zdG9jaywgLnByb2R1Y3RWaWV3LWluZm8tdmFsdWUtLXN0b2NrJywgJHNjb3BlKSwgLy8gcGFwYXRoZW1lcy1iZWF1dGlmeSBlZGl0ZWRcbiAgICAgICAgICAgICAgICAkaW5wdXQ6ICQoJ1tkYXRhLXByb2R1Y3Qtc3RvY2tdJywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkYmFkZ2U6ICQoJy5wcm9kdWN0Vmlldy1zdG9ja0xhYmVsJywgJHNjb3BlKSwgLy8gcGFwYXRoZW1lcy1iZWF1dGlmeVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHNrdToge1xuICAgICAgICAgICAgICAgICRsYWJlbDogJCgnZHQuc2t1LWxhYmVsJywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkdmFsdWU6ICQoJ1tkYXRhLXByb2R1Y3Qtc2t1XScsICRzY29wZSksXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgdXBjOiB7XG4gICAgICAgICAgICAgICAgJGxhYmVsOiAkKCdkdC51cGMtbGFiZWwnLCAkc2NvcGUpLFxuICAgICAgICAgICAgICAgICR2YWx1ZTogJCgnW2RhdGEtcHJvZHVjdC11cGNdJywgJHNjb3BlKSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBtcG46IHtcbiAgICAgICAgICAgICAgICAkbGFiZWw6ICQoJ2R0Lm1wbi1sYWJlbCcsICRzY29wZSksXG4gICAgICAgICAgICAgICAgJHZhbHVlOiAkKCdbZGF0YS1wcm9kdWN0LW1wbl0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIC8vIHF1YW50aXR5OiB7XG4gICAgICAgICAgICAvLyAgICAgJHRleHQ6ICQoJy5pbmNyZW1lbnRUb3RhbCcsICRzY29wZSksXG4gICAgICAgICAgICAvLyAgICAgJGlucHV0OiAkKCdbbmFtZT1xdHlcXFxcW1xcXFxdXScsICRzY29wZSksXG4gICAgICAgICAgICAvLyB9LFxuICAgICAgICAgICAgLy8gcXVhbnRpdHlLZzoge1xuICAgICAgICAgICAgLy8gICAgICR0ZXh0OiAkKCcuaW5jcmVtZW50VG90YWwnLCAkc2NvcGUpLFxuICAgICAgICAgICAgLy8gICAgICRpbnB1dDogJCgnW25hbWU9cXR5MlxcXFxbXFxcXF1dJywgJHNjb3BlKSxcbiAgICAgICAgICAgIC8vIH0sXG4gICAgICAgICAgICAvLyBUaGlzIG9iamVjdCByZXByZXNlbnRzIHRoZSAncXVhbnRpdHknIG9mIHBpZWNlc1xuICAgICAgICAgICAgcXVhbnRpdHk6IHtcbiAgICAgICAgICAgICAgICAkdGV4dDogJCgnLmluY3JlbWVudFRvdGFsJywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkaW5wdXQ6ICQoJ1tuYW1lPXF0eTJcXFxcW1xcXFxdXScsICRzY29wZSksXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgLy8gVGhpcyBvYmplY3QgcmVwcmVzZW50cyB0aGUgJ3F1YW50aXR5S2cnIG9mIGtpbG9ncmFtc1xuICAgICAgICAgICAgcXVhbnRpdHlLZzoge1xuICAgICAgICAgICAgICAgICR0ZXh0OiAkKCcuaW5jcmVtZW50VG90YWwnLCAkc2NvcGUpLFxuICAgICAgICAgICAgICAgICRpbnB1dDogJCgnW25hbWU9cXR5XFxcXFtcXFxcXV0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICRidWxrUHJpY2luZzogJCgnLnByb2R1Y3RWaWV3LWluZm8tYnVsa1ByaWNpbmcnLCAkc2NvcGUpLFxuICAgICAgICAgICAgJHdhbGxldEJ1dHRvbnM6ICQoJ1tkYXRhLWFkZC10by1jYXJ0LXdhbGxldC1idXR0b25zXScsICRzY29wZSksXG4gICAgICAgIH07XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQ2hlY2tzIGlmIHRoZSBjdXJyZW50IHdpbmRvdyBpcyBiZWluZyBydW4gaW5zaWRlIGFuIGlmcmFtZVxuICAgICAqIEByZXR1cm5zIHtib29sZWFufVxuICAgICAqL1xuICAgIGlzUnVubmluZ0luSWZyYW1lKCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgcmV0dXJuIHdpbmRvdy5zZWxmICE9PSB3aW5kb3cudG9wO1xuICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqXG4gICAgICogSGFuZGxlIHByb2R1Y3Qgb3B0aW9ucyBjaGFuZ2VzXG4gICAgICpcbiAgICAgKi9cbiAgICBwcm9kdWN0T3B0aW9uc0NoYW5nZWQoZXZlbnQpIHtcbiAgICAgICAgY29uc3QgJGNoYW5nZWRPcHRpb24gPSAkKGV2ZW50LnRhcmdldCk7XG4gICAgICAgIGNvbnN0ICRmb3JtID0gJGNoYW5nZWRPcHRpb24ucGFyZW50cygnZm9ybScpO1xuICAgICAgICBjb25zdCBwcm9kdWN0SWQgPSAkKCdbbmFtZT1cInByb2R1Y3RfaWRcIl0nLCAkZm9ybSkudmFsKCk7XG5cbiAgICAgICAgLy8gRG8gbm90IHRyaWdnZXIgYW4gYWpheCByZXF1ZXN0IGlmIGl0J3MgYSBmaWxlIG9yIGlmIHRoZSBicm93c2VyIGRvZXNuJ3Qgc3VwcG9ydCBGb3JtRGF0YVxuICAgICAgICBpZiAoJGNoYW5nZWRPcHRpb24uYXR0cigndHlwZScpID09PSAnZmlsZScgfHwgd2luZG93LkZvcm1EYXRhID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFN1cGVybWFya2V0OiBkaXNwbGF5IHNlbGVjdGVkIHN3YXRjaCB0aXRsZVxuICAgICAgICBpZiAoJGNoYW5nZWRPcHRpb24uZGF0YSgncHJvZHVjdEF0dHJpYnV0ZUxhYmVsJykpIHtcbiAgICAgICAgICAgICRjaGFuZ2VkT3B0aW9uXG4gICAgICAgICAgICAgICAgLmNsb3Nlc3QoJ1tkYXRhLXByb2R1Y3QtYXR0cmlidXRlXScpXG4gICAgICAgICAgICAgICAgLmZpbmQoJ1tkYXRhLW9wdGlvbi12YWx1ZV0nKVxuICAgICAgICAgICAgICAgIC5odG1sKCRjaGFuZ2VkT3B0aW9uLmRhdGEoJ3Byb2R1Y3RBdHRyaWJ1dGVMYWJlbCcpKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHV0aWxzLmFwaS5wcm9kdWN0QXR0cmlidXRlcy5vcHRpb25DaGFuZ2UocHJvZHVjdElkLCBzdXBlcm1hcmtldFNlcmlhbGl6ZSgkZm9ybSksICdwcm9kdWN0cy9idWxrLWRpc2NvdW50LXJhdGVzJywgKGVyciwgcmVzcG9uc2UpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHByb2R1Y3RBdHRyaWJ1dGVzRGF0YSA9IHJlc3BvbnNlLmRhdGEgfHwge307XG4gICAgICAgICAgICBjb25zdCBwcm9kdWN0QXR0cmlidXRlc0NvbnRlbnQgPSByZXNwb25zZS5jb250ZW50IHx8IHt9O1xuICAgICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhwcm9kdWN0QXR0cmlidXRlc0RhdGEpO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVWaWV3KHByb2R1Y3RBdHRyaWJ1dGVzRGF0YSwgcHJvZHVjdEF0dHJpYnV0ZXNDb250ZW50KTtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlUHJvZHVjdERldGFpbHNEYXRhKCk7XG4gICAgICAgICAgICBiYW5uZXJVdGlscy5kaXNwYXRjaFByb2R1Y3RCYW5uZXJFdmVudChwcm9kdWN0QXR0cmlidXRlc0RhdGEpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBzaG93UHJvZHVjdEltYWdlKGltYWdlKSB7XG4gICAgICAgIGlmIChpc1BsYWluT2JqZWN0KGltYWdlKSkge1xuICAgICAgICAgICAgY29uc3Qgem9vbUltYWdlVXJsID0gdXRpbHMudG9vbHMuaW1hZ2VTcmNzZXQuZ2V0U3Jjc2V0KFxuICAgICAgICAgICAgICAgIGltYWdlLmRhdGEsXG4gICAgICAgICAgICAgICAgeyAnMXgnOiB0aGlzLmNvbnRleHQuem9vbV9zaXplIH0sXG4gICAgICAgICAgICAgICAgLypcbiAgICAgICAgICAgICAgICAgICAgU2hvdWxkIG1hdGNoIHpvb20gc2l6ZSB1c2VkIGZvciBkYXRhLXpvb20taW1hZ2UgaW5cbiAgICAgICAgICAgICAgICAgICAgY29tcG9uZW50cy9wcm9kdWN0cy9wcm9kdWN0LXZpZXcuaHRtbFxuICAgICAgICAgICAgICAgICAgICBOb3RlIHRoYXQgdGhpcyB3aWxsIG9ubHkgYmUgdXNlZCBhcyBhIGZhbGxiYWNrIGltYWdlIGZvciBicm93c2VycyB0aGF0IGRvIG5vdCBzdXBwb3J0IHNyY3NldFxuICAgICAgICAgICAgICAgICAgICBBbHNvIG5vdGUgdGhhdCBnZXRTcmNzZXQgcmV0dXJucyBhIHNpbXBsZSBzcmMgc3RyaW5nIHdoZW4gZXhhY3RseSBvbmUgc2l6ZSBpcyBwcm92aWRlZFxuICAgICAgICAgICAgICAgICovXG4gICAgICAgICAgICApO1xuXG4gICAgICAgICAgICBjb25zdCBtYWluSW1hZ2VVcmwgPSB1dGlscy50b29scy5pbWFnZVNyY3NldC5nZXRTcmNzZXQoXG4gICAgICAgICAgICAgICAgaW1hZ2UuZGF0YSxcbiAgICAgICAgICAgICAgICB7ICcxeCc6IHRoaXMuY29udGV4dC5wcm9kdWN0X3NpemUgfSxcbiAgICAgICAgICAgICAgICAvKlxuICAgICAgICAgICAgICAgICAgICBTaG91bGQgbWF0Y2ggZmFsbGJhY2sgaW1hZ2Ugc2l6ZSB1c2VkIGZvciB0aGUgbWFpbiBwcm9kdWN0IGltYWdlIGluXG4gICAgICAgICAgICAgICAgICAgIGNvbXBvbmVudHMvcHJvZHVjdHMvcHJvZHVjdC12aWV3Lmh0bWxcbiAgICAgICAgICAgICAgICAgICAgTm90ZSB0aGF0IHRoaXMgd2lsbCBvbmx5IGJlIHVzZWQgYXMgYSBmYWxsYmFjayBpbWFnZSBmb3IgYnJvd3NlcnMgdGhhdCBkbyBub3Qgc3VwcG9ydCBzcmNzZXRcbiAgICAgICAgICAgICAgICAgICAgQWxzbyBub3RlIHRoYXQgZ2V0U3Jjc2V0IHJldHVybnMgYSBzaW1wbGUgc3JjIHN0cmluZyB3aGVuIGV4YWN0bHkgb25lIHNpemUgaXMgcHJvdmlkZWRcbiAgICAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgKTtcblxuICAgICAgICAgICAgY29uc3QgbWFpbkltYWdlU3Jjc2V0ID0gdGhpcy5jb250ZXh0LnByb2R1Y3RfaW1hZ2VfcmVzcG9uc2l2ZSA/IHV0aWxzLnRvb2xzLmltYWdlU3Jjc2V0LmdldFNyY3NldChpbWFnZS5kYXRhKSA6ICcnO1xuXG4gICAgICAgICAgICB0aGlzLmltYWdlR2FsbGVyeS5zZXRBbHRlcm5hdGVJbWFnZSh7XG4gICAgICAgICAgICAgICAgLy8gbWFpbkltYWdlVXJsOiBgJHttYWluSW1hZ2VVcmx9P2ltYnlwYXNzPW9uYCxcbiAgICAgICAgICAgICAgICAvLyB6b29tSW1hZ2VVcmw6IGAke3pvb21JbWFnZVVybH0/aW1ieXBhc3M9b25gLFxuICAgICAgICAgICAgICAgIG1haW5JbWFnZVVybCxcbiAgICAgICAgICAgICAgICB6b29tSW1hZ2VVcmwsXG4gICAgICAgICAgICAgICAgbWFpbkltYWdlU3Jjc2V0LFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmltYWdlR2FsbGVyeS5yZXN0b3JlSW1hZ2UoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8vIC8qKlxuICAgIC8vICAqXG4gICAgLy8gICogSGFuZGxlIGFjdGlvbiB3aGVuIHRoZSBzaG9wcGVyIGNsaWNrcyBvbiArIC8gLSBmb3IgcXVhbnRpdHlcbiAgICAvLyAgKlxuICAgIC8vICAqL1xuICAgIC8vIGxpc3RlblF1YW50aXR5Q2hhbmdlKCkge1xuICAgIC8vICAgICB0aGlzLiRzY29wZS5vbignY2xpY2snLCAnW2RhdGEtcXVhbnRpdHktY2hhbmdlXSBidXR0b24nLCBldmVudCA9PiB7XG4gICAgLy8gICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIC8vICAgICAgICAgY29uc3QgJHRhcmdldCA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XG4gICAgLy8gICAgICAgICBjb25zdCB2aWV3TW9kZWwgPSB0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSk7XG4gICAgLy8gICAgICAgICBjb25zdCAkaW5wdXQgPSB2aWV3TW9kZWwucXVhbnRpdHkuJGlucHV0O1xuICAgIC8vICAgICAgICAgY29uc3QgcXVhbnRpdHlNaW4gPSBwYXJzZUludCgkaW5wdXQuZGF0YSgncXVhbnRpdHlNaW4nKSwgMTApO1xuICAgIC8vICAgICAgICAgY29uc3QgcXVhbnRpdHlNYXggPSBwYXJzZUludCgkaW5wdXQuZGF0YSgncXVhbnRpdHlNYXgnKSwgMTApO1xuXG4gICAgLy8gICAgICAgICBsZXQgcXR5ID0gcGFyc2VJbnQoJGlucHV0LnZhbCgpLCAxMCk7XG5cbiAgICAvLyAgICAgICAgIC8vIElmIGFjdGlvbiBpcyBpbmNyZW1lbnRpbmdcbiAgICAvLyAgICAgICAgIGlmICgkdGFyZ2V0LmRhdGEoJ2FjdGlvbicpID09PSAnaW5jJykge1xuICAgIC8vICAgICAgICAgICAgIC8vIElmIHF1YW50aXR5IG1heCBvcHRpb24gaXMgc2V0XG4gICAgLy8gICAgICAgICAgICAgaWYgKHF1YW50aXR5TWF4ID4gMCkge1xuICAgIC8vICAgICAgICAgICAgICAgICAvLyBDaGVjayBxdWFudGl0eSBkb2VzIG5vdCBleGNlZWQgbWF4XG4gICAgLy8gICAgICAgICAgICAgICAgIGlmICgocXR5ICsgMSkgPD0gcXVhbnRpdHlNYXgpIHtcbiAgICAvLyAgICAgICAgICAgICAgICAgICAgIHF0eSsrO1xuICAgIC8vICAgICAgICAgICAgICAgICB9XG4gICAgLy8gICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAvLyAgICAgICAgICAgICAgICAgcXR5Kys7XG4gICAgLy8gICAgICAgICAgICAgfVxuICAgIC8vICAgICAgICAgfSBlbHNlIGlmIChxdHkgPiAxKSB7XG4gICAgLy8gICAgICAgICAgICAgLy8gSWYgcXVhbnRpdHkgbWluIG9wdGlvbiBpcyBzZXRcbiAgICAvLyAgICAgICAgICAgICBpZiAocXVhbnRpdHlNaW4gPiAwKSB7XG4gICAgLy8gICAgICAgICAgICAgICAgIC8vIENoZWNrIHF1YW50aXR5IGRvZXMgbm90IGZhbGwgYmVsb3cgbWluXG4gICAgLy8gICAgICAgICAgICAgICAgIGlmICgocXR5IC0gMSkgPj0gcXVhbnRpdHlNaW4pIHtcbiAgICAvLyAgICAgICAgICAgICAgICAgICAgIHF0eS0tO1xuICAgIC8vICAgICAgICAgICAgICAgICB9XG4gICAgLy8gICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAvLyAgICAgICAgICAgICAgICAgcXR5LS07XG4gICAgLy8gICAgICAgICAgICAgfVxuICAgIC8vICAgICAgICAgfVxuXG4gICAgLy8gICAgICAgICAvLyB1cGRhdGUgaGlkZGVuIGlucHV0XG4gICAgLy8gICAgICAgICB2aWV3TW9kZWwucXVhbnRpdHkuJGlucHV0LnZhbChxdHkpO1xuICAgIC8vICAgICAgICAgLy8gdXBkYXRlIHRleHRcbiAgICAvLyAgICAgICAgIHZpZXdNb2RlbC5xdWFudGl0eS4kdGV4dC50ZXh0KHF0eSk7XG5cbiAgICAvLyAgICAgICAgIHRoaXMudXBkYXRlUHJvZHVjdERldGFpbHNEYXRhKCk7XG4gICAgLy8gICAgIH0pO1xuXG4gICAgLy8gICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgLy8gICAgIC8vIEdpYW8gLSBzdXBlcm1hcmtldDpcbiAgICAvLyAgICAgLy8gRml4IHByb2JsZW0gd2hlbiBlbnRlciBvbiBxdWFudGl0eSBib3ggd29uJ3QgZGVjcmVhc2UgMSB1bml0XG4gICAgLy8gICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgLy8gICAgIHRoaXMuZ2V0Vmlld01vZGVsKHRoaXMuJHNjb3BlKS5xdWFudGl0eS4kaW5wdXQub24oJ2tleXByZXNzJywgKGV2ZW50KSA9PiB7XG4gICAgLy8gICAgICAgICBpZiAoZXZlbnQua2V5Q29kZSA9PT0gMTMpIHtcbiAgICAvLyAgICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIC8vICAgICAgICAgfVxuICAgIC8vICAgICB9KTtcblxuICAgIC8vICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgLy8gICAgIHRoaXMuJHNjb3BlLm9uKCdrZXl1cCcsICcuZm9ybS1pbnB1dC0taW5jcmVtZW50VG90YWwnLCAoKSA9PiB7XG4gICAgLy8gICAgICAgICB0aGlzLnVwZGF0ZVByb2R1Y3REZXRhaWxzRGF0YSgpO1xuICAgIC8vICAgICB9KTtcbiAgICAvLyB9XG5cbiAgICAvLyAvKipcbiAgICAvLyAgKlxuICAgIC8vICAqIEhhbmRsZSBhY3Rpb24gd2hlbiB0aGUgc2hvcHBlciBjbGlja3Mgb24gKyAvIC0gZm9yIHF1YW50aXR5IHRvIEtnXG4gICAgLy8gICpcbiAgICAvLyAgKi9cbiAgICAvLyBsaXN0ZW5RdWFudGl0eUtnQ2hhbmdlKCkge1xuICAgIC8vICAgICB0aGlzLiRzY29wZS5vbignY2xpY2snLCAnW2RhdGEtcXVhbnRpdHktY2hhbmdlLWtnXSBidXR0b24nLCBldmVudCA9PiB7XG4gICAgLy8gICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIC8vICAgICAgICAgY29uc3QgJHRhcmdldCA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XG4gICAgLy8gICAgICAgICBjb25zdCB2aWV3TW9kZWwgPSB0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSk7XG4gICAgLy8gICAgICAgICBjb25zdCAkaW5wdXQgPSB2aWV3TW9kZWwucXVhbnRpdHlLZy4kaW5wdXQ7XG4gICAgLy8gICAgICAgICBjb25zdCBrZ01pbiA9IHBhcnNlSW50KCRpbnB1dC5kYXRhKCdxdWFudGl0eU1pbicpLCAxMCk7XG4gICAgLy8gICAgICAgICAvLyBjb25zdCBrZ01heCA9IHBhcnNlSW50KCRpbnB1dC5kYXRhKCdxdWFudGl0eU1heCcpLCAxMCk7XG4gICAgLy8gICAgICAgICBjb25zdCB3ZWlnaHRQZXJVbml0ID0gJCgnLmZvcm0taW5wdXQtLWluY3JlbWVudFRvdGFsJykudmFsKCk7XG4gICAgLy8gICAgICAgICBsZXQgcXR5ID0gcGFyc2VJbnQoJGlucHV0LnZhbCgpLCAxMCk7XG5cbiAgICAvLyAgICAgICAgIC8vIElmIGFjdGlvbiBpcyBpbmNyZW1lbnRpbmdcbiAgICAvLyAgICAgICAgIGlmICgkdGFyZ2V0LmRhdGEoJ2FjdGlvbicpID09PSAnaW5jLWtnJykge1xuICAgIC8vICAgICAgICAgICAgIC8vIEluY3JlbWVudGFyIGVuIGVsIHBlc28gZGUgdW5hIHVuaWRhZFxuICAgIC8vICAgICAgICAgICAgIGNvbnN0IG5ld0tnID0gcXR5ICsgd2VpZ2h0UGVyVW5pdDtcbiAgICAvLyAgICAgICAgICAgICAvLyBJZiBxdWFudGl0eSBtYXggb3B0aW9uIGlzIHNldFxuICAgIC8vICAgICAgICAgICAgIGlmIChrZ01pbiA+IDAgJiYgbmV3S2cgPD0ga2dNaW4pIHtcbiAgICAvLyAgICAgICAgICAgICAgICAgLy8gQ2hlY2sgcXVhbnRpdHkgZG9lcyBub3QgZXhjZWVkIG1heFxuICAgIC8vICAgICAgICAgICAgICAgICBpZiAoKHF0eSArIDEpIDw9IHF0eSkge1xuICAgIC8vICAgICAgICAgICAgICAgICAgICAgcXR5Kz0ga2dNaW47XG4gICAgLy8gICAgICAgICAgICAgICAgIH1cbiAgICAvLyAgICAgICAgICAgICB9IGVsc2Uge1xuICAgIC8vICAgICAgICAgICAgICAgICBxdHkrPSBrZ01pbjtcbiAgICAvLyAgICAgICAgICAgICB9XG4gICAgLy8gICAgICAgICB9IGVsc2UgaWYgKHF0eSA+IDEpIHtcbiAgICAvLyAgICAgICAgICAgICAvLyBJZiBxdWFudGl0eSBtaW4gb3B0aW9uIGlzIHNldFxuICAgIC8vICAgICAgICAgICAgIGlmIChrZ01pbiA+IDApIHtcbiAgICAvLyAgICAgICAgICAgICAgICAgLy8gQ2hlY2sgcXVhbnRpdHkgZG9lcyBub3QgZmFsbCBiZWxvdyBtaW5cbiAgICAvLyAgICAgICAgICAgICAgICAgaWYgKChxdHkgLSAxKSA+PSBrZ01pbikge1xuICAgIC8vICAgICAgICAgICAgICAgICAgICAgcXR5LT0ga2dNaW47XG4gICAgLy8gICAgICAgICAgICAgICAgIH1cbiAgICAvLyAgICAgICAgICAgICB9IGVsc2Uge1xuICAgIC8vICAgICAgICAgICAgICAgICBxdHktPSBrZ01pbjtcbiAgICAvLyAgICAgICAgICAgICB9XG4gICAgLy8gICAgICAgICB9XG5cbiAgICAvLyAgICAgICAgIC8vIHVwZGF0ZSBoaWRkZW4gaW5wdXRcbiAgICAvLyAgICAgICAgIHZpZXdNb2RlbC5xdWFudGl0eUtnLiRpbnB1dC52YWwocXR5KyspO1xuICAgIC8vICAgICAgICAgLy8gdXBkYXRlIHRleHRcbiAgICAvLyAgICAgICAgIHZpZXdNb2RlbC5xdWFudGl0eUtnLiR0ZXh0LnRleHQocXR5KyspO1xuXG4gICAgLy8gICAgICAgICB0aGlzLnVwZGF0ZVByb2R1Y3REZXRhaWxzRGF0YSgpO1xuICAgIC8vICAgICB9KTtcblxuICAgIC8vICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgIC8vICAgICAvLyBHaWFvIC0gc3VwZXJtYXJrZXQ6XG4gICAgLy8gICAgIC8vIEZpeCBwcm9ibGVtIHdoZW4gZW50ZXIgb24gcXVhbnRpdHkgYm94IHdvbid0IGRlY3JlYXNlIDEgdW5pdFxuICAgIC8vICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgIC8vICAgICB0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSkucXVhbnRpdHkuJGlucHV0Lm9uKCdrZXlwcmVzcycsIChldmVudCkgPT4ge1xuICAgIC8vICAgICAgICAgaWYgKGV2ZW50LmtleUNvZGUgPT09IDEzKSB7XG4gICAgLy8gICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAvLyAgICAgICAgIH1cbiAgICAvLyAgICAgfSk7XG5cbiAgICAvLyAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICBcbiAgICAvLyAgICAgdGhpcy4kc2NvcGUub24oJ2tleXVwJywgJy5mb3JtLWlucHV0LS1pbmNyZW1lbnRUb3RhbEtnJywgKCkgPT4ge1xuICAgIC8vICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0RGV0YWlsc0RhdGEoKTtcbiAgICAvLyAgICAgfSk7XG4gICAgLy8gfVxuXG4gICAgLyoqID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG4gICAgLyoqIEN1c3RvbSBzY3JpcHQgZm9yIEtHIGFuZCBQSUVDRVMgKi9cbiAgICAvLyBsaXN0ZW5RdWFudGl0eUNoYW5nZSgpIHtcbiAgICAvLyAgICAgdGhpcy4kc2NvcGUub24oJ2NsaWNrJywgJ1tkYXRhLXF1YW50aXR5LWNoYW5nZV0gYnV0dG9uJywgZXZlbnQgPT4ge1xuICAgIC8vICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAvLyAgICAgICAgIGNvbnN0ICR0YXJnZXQgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpO1xuICAgIC8vICAgICAgICAgY29uc3Qgdmlld01vZGVsID0gdGhpcy5nZXRWaWV3TW9kZWwodGhpcy4kc2NvcGUpO1xuICAgIC8vICAgICAgICAgY29uc3QgJGlucHV0ID0gdmlld01vZGVsLnF1YW50aXR5LiRpbnB1dDtcbiAgICAvLyAgICAgICAgIGNvbnN0IHF1YW50aXR5TWluID0gcGFyc2VJbnQoJGlucHV0LmRhdGEoJ3F1YW50aXR5TWluJyksIDEwKTtcbiAgICAvLyAgICAgICAgIGNvbnN0IHF1YW50aXR5TWF4ID0gcGFyc2VJbnQoJGlucHV0LmRhdGEoJ3F1YW50aXR5TWF4JyksIDEwKTtcblxuICAgIC8vICAgICAgICAgbGV0IHF0eSA9IHBhcnNlSW50KCRpbnB1dC52YWwoKSwgMTApO1xuXG4gICAgLy8gICAgICAgICAvLyBJZiBhY3Rpb24gaXMgaW5jcmVtZW50aW5nXG4gICAgLy8gICAgICAgICBpZiAoJHRhcmdldC5kYXRhKCdhY3Rpb24nKSA9PT0gJ2luYycpIHtcbiAgICAvLyAgICAgICAgICAgICAvLyBJZiBxdWFudGl0eSBtYXggb3B0aW9uIGlzIHNldFxuICAgIC8vICAgICAgICAgICAgIGlmIChxdWFudGl0eU1heCA+IDApIHtcbiAgICAvLyAgICAgICAgICAgICAgICAgLy8gQ2hlY2sgcXVhbnRpdHkgZG9lcyBub3QgZXhjZWVkIG1heFxuICAgIC8vICAgICAgICAgICAgICAgICBpZiAoKHF0eSArIDEpIDw9IHF1YW50aXR5TWF4KSB7XG4gICAgLy8gICAgICAgICAgICAgICAgICAgICBxdHkrKztcbiAgICAvLyAgICAgICAgICAgICAgICAgfVxuICAgIC8vICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgLy8gICAgICAgICAgICAgICAgIHF0eSsrO1xuICAgIC8vICAgICAgICAgICAgIH1cbiAgICAvLyAgICAgICAgIH0gZWxzZSBpZiAocXR5ID4gMSkge1xuICAgIC8vICAgICAgICAgICAgIC8vIElmIHF1YW50aXR5IG1pbiBvcHRpb24gaXMgc2V0XG4gICAgLy8gICAgICAgICAgICAgaWYgKHF1YW50aXR5TWluID4gMCkge1xuICAgIC8vICAgICAgICAgICAgICAgICAvLyBDaGVjayBxdWFudGl0eSBkb2VzIG5vdCBmYWxsIGJlbG93IG1pblxuICAgIC8vICAgICAgICAgICAgICAgICBpZiAoKHF0eSAtIDEpID49IHF1YW50aXR5TWluKSB7XG4gICAgLy8gICAgICAgICAgICAgICAgICAgICBxdHktLTtcbiAgICAvLyAgICAgICAgICAgICAgICAgfVxuICAgIC8vICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgLy8gICAgICAgICAgICAgICAgIHF0eS0tO1xuICAgIC8vICAgICAgICAgICAgIH1cbiAgICAvLyAgICAgICAgIH1cblxuICAgIC8vICAgICAgICAgLy8gdXBkYXRlIGhpZGRlbiBpbnB1dFxuICAgIC8vICAgICAgICAgdmlld01vZGVsLnF1YW50aXR5LiRpbnB1dC52YWwocXR5KTtcbiAgICAvLyAgICAgICAgIC8vIHVwZGF0ZSB0ZXh0XG4gICAgLy8gICAgICAgICB2aWV3TW9kZWwucXVhbnRpdHkuJHRleHQudGV4dChxdHkpO1xuXG4gICAgLy8gICAgICAgICAvLyBTaW5jcm9uaXphciBjb24gS0dcbiAgICAvLyAgICAgICAgIHRoaXMuc3luY1BpZWNlc1RvS2cocXR5KTtcblxuICAgIC8vICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0RGV0YWlsc0RhdGEoKTtcbiAgICAvLyAgICAgfSk7XG5cbiAgICAvLyAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAvLyAgICAgLy8gR2lhbyAtIHN1cGVybWFya2V0OlxuICAgIC8vICAgICAvLyBGaXggcHJvYmxlbSB3aGVuIGVudGVyIG9uIHF1YW50aXR5IGJveCB3b24ndCBkZWNyZWFzZSAxIHVuaXRcbiAgICAvLyAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAvLyAgICAgdGhpcy5nZXRWaWV3TW9kZWwodGhpcy4kc2NvcGUpLnF1YW50aXR5LiRpbnB1dC5vbigna2V5cHJlc3MnLCAoZXZlbnQpID0+IHtcbiAgICAvLyAgICAgICAgIGlmIChldmVudC5rZXlDb2RlID09PSAxMykge1xuICAgIC8vICAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgLy8gICAgICAgICB9XG4gICAgLy8gICAgIH0pO1xuXG4gICAgLy8gICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAvLyAgICAgdGhpcy4kc2NvcGUub24oJ2tleXVwJywgJy5mb3JtLWlucHV0LS1pbmNyZW1lbnRUb3RhbCcsICgpID0+IHtcbiAgICAvLyAgICAgICAgIC8vIFNpbmNyb25pemFyIGN1YW5kbyBzZSBlc2NyaWJlIG1hbnVhbG1lbnRlIGVuIHBpZXphc1xuICAgIC8vICAgICAgICAgY29uc3QgcXR5ID0gcGFyc2VJbnQodGhpcy5nZXRWaWV3TW9kZWwodGhpcy4kc2NvcGUpLnF1YW50aXR5LiRpbnB1dC52YWwoKSwgMTApIHx8IDE7XG4gICAgLy8gICAgICAgICB0aGlzLnN5bmNQaWVjZXNUb0tnKHF0eSk7XG4gICAgLy8gICAgICAgICB0aGlzLnVwZGF0ZVByb2R1Y3REZXRhaWxzRGF0YSgpO1xuICAgIC8vICAgICB9KTtcbiAgICAvLyB9XG5cbiAgICAvLyAvKipcbiAgICAvLyAgKlxuICAgIC8vICAqIEhhbmRsZSBhY3Rpb24gd2hlbiB0aGUgc2hvcHBlciBjbGlja3Mgb24gKyAvIC0gZm9yIHF1YW50aXR5IHRvIEtnXG4gICAgLy8gICpcbiAgICAvLyAgKi9cbiAgICAvLyBsaXN0ZW5RdWFudGl0eUtnQ2hhbmdlKCkge1xuICAgIC8vICAgICB0aGlzLiRzY29wZS5vbignY2xpY2snLCAnW2RhdGEtcXVhbnRpdHktY2hhbmdlLWtnXSBidXR0b24nLCBldmVudCA9PiB7XG4gICAgLy8gICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIC8vICAgICAgICAgY29uc3QgJHRhcmdldCA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XG4gICAgLy8gICAgICAgICBjb25zdCB2aWV3TW9kZWwgPSB0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSk7XG4gICAgLy8gICAgICAgICBjb25zdCAkaW5wdXQgPSB2aWV3TW9kZWwucXVhbnRpdHlLZy4kaW5wdXQ7XG4gICAgLy8gICAgICAgICBjb25zdCBrZ01pbiA9IHBhcnNlSW50KCRpbnB1dC5kYXRhKCdxdWFudGl0eU1pbicpLCAxMCk7XG4gICAgLy8gICAgICAgICBjb25zdCBrZ01heCA9IHBhcnNlSW50KCRpbnB1dC5kYXRhKCdxdWFudGl0eU1heCcpLCAxMCk7XG5cbiAgICAvLyAgICAgICAgIGxldCBrZyA9IHBhcnNlSW50KCRpbnB1dC52YWwoKSwgMTApO1xuXG4gICAgLy8gICAgICAgICAvLyBJZiBhY3Rpb24gaXMgaW5jcmVtZW50aW5nXG4gICAgLy8gICAgICAgICBpZiAoJHRhcmdldC5kYXRhKCdhY3Rpb24nKSA9PT0gJ2luYy1rZycpIHtcbiAgICAvLyAgICAgICAgICAgICAvLyBJbmNyZW1lbnRhciBlbiBlbCBwZXNvIGRlIHVuYSB1bmlkYWRcbiAgICAvLyAgICAgICAgICAgICAvLyBjb25zdCBuZXdLZyA9IGtnICsga2dNaW47XG4gICAgLy8gICAgICAgICAgICAgaWYgKGtnTWluID4gMCkge1xuICAgIC8vICAgICAgICAgICAgICAgICBrZys9IGtnTWluO1xuICAgIC8vICAgICAgICAgICAgIH0gZWxzZSBpZiAoa2dNaW4gPT09IDApIHtcbiAgICAvLyAgICAgICAgICAgICAgICAga2crPSBrZ01pbjtcbiAgICAvLyAgICAgICAgICAgICB9XG4gICAgLy8gICAgICAgICB9IGVsc2UgaWYgKGtnID4gMSl7XG4gICAgLy8gICAgICAgICAgICAgLy8gRGVjcmVtZW50YXIgZW4gZWwgcGVzbyBkZSB1bmEgdW5pZGFkXG4gICAgLy8gICAgICAgICAgICAgaWYgKGtnTWluID49IGtnKSB7XG4gICAgLy8gICAgICAgICAgICAgICAgIC8vIENoZWNrIHF1YW50aXR5IGRvZXMgbm90IGZhbGwgYmVsb3cgbWluXG4gICAgLy8gICAgICAgICAgICAgICAgIGlmIChrZyA+IGtnTWluKSB7XG4gICAgLy8gICAgICAgICAgICAgICAgICAgICBrZy09IGtnTWluO1xuICAgIC8vICAgICAgICAgICAgICAgICB9XG4gICAgLy8gICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAvLyAgICAgICAgICAgICAgICAga2ctPSBrZ01pbjtcbiAgICAvLyAgICAgICAgICAgICB9XG4gICAgLy8gICAgICAgICB9XG5cbiAgICAvLyAgICAgICAgIC8vIHVwZGF0ZSBoaWRkZW4gaW5wdXRcbiAgICAvLyAgICAgICAgIHZpZXdNb2RlbC5xdWFudGl0eUtnLiRpbnB1dC52YWwoa2cpO1xuICAgIC8vICAgICAgICAgLy8gdXBkYXRlIHRleHRcbiAgICAvLyAgICAgICAgIHZpZXdNb2RlbC5xdWFudGl0eUtnLiR0ZXh0LnRleHQoa2cpO1xuXG4gICAgLy8gICAgICAgICAvLyBTaW5jcm9uaXphciBjb24gUGllemFzXG4gICAgLy8gICAgICAgICB0aGlzLnN5bmNLZ1RvUGllY2VzKGtnKTtcblxuICAgIC8vICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0RGV0YWlsc0RhdGEoKTtcbiAgICAvLyAgICAgfSk7XG5cbiAgICAvLyAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAvLyAgICAgLy8gR2lhbyAtIHN1cGVybWFya2V0OlxuICAgIC8vICAgICAvLyBGaXggcHJvYmxlbSB3aGVuIGVudGVyIG9uIHF1YW50aXR5IGJveCB3b24ndCBkZWNyZWFzZSAxIHVuaXRcbiAgICAvLyAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAvLyAgICAgdGhpcy5nZXRWaWV3TW9kZWwodGhpcy4kc2NvcGUpLnF1YW50aXR5S2cuJGlucHV0Lm9uKCdrZXlwcmVzcycsIChldmVudCkgPT4ge1xuICAgIC8vICAgICAgICAgaWYgKGV2ZW50LmtleUNvZGUgPT09IDEzKSB7XG4gICAgLy8gICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAvLyAgICAgICAgIH1cbiAgICAvLyAgICAgfSk7XG5cbiAgICAvLyAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgIC8vICAgICB0aGlzLiRzY29wZS5vbigna2V5dXAnLCAnLmZvcm0taW5wdXQtLWluY3JlbWVudFRvdGFsS2cnLCAoKSA9PiB7XG4gICAgLy8gICAgICAgICAvLyBTaW5jcm9uaXphciBjdWFuZG8gc2UgZXNjcmliZSBtYW51YWxtZW50ZSBlbiBLR1xuICAgIC8vICAgICAgICAgY29uc3Qga2cgPSBwYXJzZUludCh0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSkucXVhbnRpdHlLZy4kaW5wdXQudmFsKCksIDEwKTtcbiAgICAvLyAgICAgICAgIHRoaXMuc3luY0tnVG9QaWVjZXMoa2cpO1xuICAgIC8vICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0RGV0YWlsc0RhdGEoKTtcbiAgICAvLyAgICAgfSk7XG4gICAgLy8gfVxuICAgIFxuICAgIFxuICAgIGxpc3RlblF1YW50aXR5Q2hhbmdlKCkge1xuICAgICAgICB0aGlzLiRzY29wZS5vbignY2xpY2snLCAnW2RhdGEtcXVhbnRpdHktY2hhbmdlLWtnXSBidXR0b24nLCBldmVudCA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgY29uc3QgJHRhcmdldCA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XG4gICAgICAgICAgICBjb25zdCB2aWV3TW9kZWwgPSB0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSk7XG4gICAgICAgICAgICBjb25zdCAkaW5wdXQgPSB2aWV3TW9kZWwucXVhbnRpdHlLZy4kaW5wdXQ7XG4gICAgICAgICAgICBjb25zdCBrZ01pbiA9IHBhcnNlSW50KCRpbnB1dC5kYXRhKCdxdWFudGl0eU1pbicpLCAxMCk7XG4gICAgICAgICAgICBjb25zdCBrZ01heCA9IHBhcnNlSW50KCRpbnB1dC5kYXRhKCdxdWFudGl0eU1heCcpLCAxMCk7XG5cbiAgICAgICAgICAgIGxldCBrZyA9IHBhcnNlSW50KCRpbnB1dC52YWwoKSwgMTApO1xuXG4gICAgICAgICAgICAvLyBJZiBhY3Rpb24gaXMgaW5jcmVtZW50aW5nXG4gICAgICAgICAgICBpZiAoJHRhcmdldC5kYXRhKCdhY3Rpb24nKSA9PT0gJ2luYy1rZycpIHtcbiAgICAgICAgICAgICAgICAvLyBJbmNyZW1lbnRhciBlbiBlbCBwZXNvIGRlIHVuYSB1bmlkYWRcbiAgICAgICAgICAgICAgICAvLyBjb25zdCBuZXdLZyA9IGtnICsga2dNaW47XG4gICAgICAgICAgICAgICAgaWYgKGtnTWluID4gMCkge1xuICAgICAgICAgICAgICAgICAgICBrZys9IGtnTWluO1xuICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoa2dNaW4gPT09IDApIHtcbiAgICAgICAgICAgICAgICAgICAga2crPSBrZ01pbjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGtnID4gMSl7XG4gICAgICAgICAgICAgICAgLy8gRGVjcmVtZW50YXIgZW4gZWwgcGVzbyBkZSB1bmEgdW5pZGFkXG4gICAgICAgICAgICAgICAgaWYgKGtnTWluID49IGtnKSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIENoZWNrIHF1YW50aXR5IGRvZXMgbm90IGZhbGwgYmVsb3cgbWluXG4gICAgICAgICAgICAgICAgICAgIGlmIChrZyA+IGtnTWluKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBrZy09IGtnTWluO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAga2ctPSBrZ01pbjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIHVwZGF0ZSBoaWRkZW4gaW5wdXRcbiAgICAgICAgICAgIHZpZXdNb2RlbC5xdWFudGl0eUtnLiRpbnB1dC52YWwoa2cpO1xuICAgICAgICAgICAgLy8gdXBkYXRlIHRleHRcbiAgICAgICAgICAgIHZpZXdNb2RlbC5xdWFudGl0eUtnLiR0ZXh0LnRleHQoa2cpO1xuXG4gICAgICAgICAgICAvLyBTaW5jcm9uaXphciBjb24gUGllemFzXG4gICAgICAgICAgICB0aGlzLnN5bmNLZ1RvUGllY2VzKGtnKTtcblxuICAgICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0RGV0YWlsc0RhdGEoKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgLy8gR2lhbyAtIHN1cGVybWFya2V0OlxuICAgICAgICAvLyBGaXggcHJvYmxlbSB3aGVuIGVudGVyIG9uIHF1YW50aXR5IGJveCB3b24ndCBkZWNyZWFzZSAxIHVuaXRcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgdGhpcy5nZXRWaWV3TW9kZWwodGhpcy4kc2NvcGUpLnF1YW50aXR5S2cuJGlucHV0Lm9uKCdrZXlwcmVzcycsIChldmVudCkgPT4ge1xuICAgICAgICAgICAgaWYgKGV2ZW50LmtleUNvZGUgPT09IDEzKSB7XG4gICAgICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICB0aGlzLiRzY29wZS5vbigna2V5dXAnLCAnLmZvcm0taW5wdXQtLWluY3JlbWVudFRvdGFsS2cnLCAoKSA9PiB7XG4gICAgICAgICAgICAvLyBTaW5jcm9uaXphciBjdWFuZG8gc2UgZXNjcmliZSBtYW51YWxtZW50ZSBlbiBLR1xuICAgICAgICAgICAgY29uc3Qga2cgPSBwYXJzZUludCh0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSkucXVhbnRpdHlLZy4kaW5wdXQudmFsKCksIDEwKTtcbiAgICAgICAgICAgIHRoaXMuc3luY0tnVG9QaWVjZXMoa2cpO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0RGV0YWlsc0RhdGEoKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICpcbiAgICAgKiBIYW5kbGUgYWN0aW9uIHdoZW4gdGhlIHNob3BwZXIgY2xpY2tzIG9uICsgLyAtIGZvciBxdWFudGl0eSB0byBLZ1xuICAgICAqXG4gICAgICovXG4gICAgbGlzdGVuUXVhbnRpdHlLZ0NoYW5nZSgpIHtcbiAgICAgICAgLy89PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgICAgICB0aGlzLiRzY29wZS5vbignY2xpY2snLCAnW2RhdGEtcXVhbnRpdHktY2hhbmdlXSBidXR0b24nLCBldmVudCA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgY29uc3QgJHRhcmdldCA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XG4gICAgICAgICAgICBjb25zdCB2aWV3TW9kZWwgPSB0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSk7XG4gICAgICAgICAgICBjb25zdCAkaW5wdXQgPSB2aWV3TW9kZWwucXVhbnRpdHkuJGlucHV0O1xuICAgICAgICAgICAgY29uc3QgcXVhbnRpdHlNaW4gPSBwYXJzZUludCgkaW5wdXQuZGF0YSgncXVhbnRpdHlNaW4nKSwgMTApO1xuICAgICAgICAgICAgY29uc3QgcXVhbnRpdHlNYXggPSBwYXJzZUludCgkaW5wdXQuZGF0YSgncXVhbnRpdHlNYXgnKSwgMTApO1xuXG4gICAgICAgICAgICBsZXQgcXR5ID0gcGFyc2VJbnQoJGlucHV0LnZhbCgpLCAxMCk7XG5cbiAgICAgICAgICAgIC8vIElmIGFjdGlvbiBpcyBpbmNyZW1lbnRpbmdcbiAgICAgICAgICAgIGlmICgkdGFyZ2V0LmRhdGEoJ2FjdGlvbicpID09PSAnaW5jJykge1xuICAgICAgICAgICAgICAgIC8vIElmIHF1YW50aXR5IG1heCBvcHRpb24gaXMgc2V0XG4gICAgICAgICAgICAgICAgaWYgKHF1YW50aXR5TWF4ID4gMCkge1xuICAgICAgICAgICAgICAgICAgICAvLyBDaGVjayBxdWFudGl0eSBkb2VzIG5vdCBleGNlZWQgbWF4XG4gICAgICAgICAgICAgICAgICAgIGlmICgocXR5ICsgMSkgPD0gcXVhbnRpdHlNYXgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHF0eSsrO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgcXR5Kys7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIGlmIChxdHkgPiAxKSB7XG4gICAgICAgICAgICAgICAgLy8gSWYgcXVhbnRpdHkgbWluIG9wdGlvbiBpcyBzZXRcbiAgICAgICAgICAgICAgICBpZiAocXVhbnRpdHlNaW4gPiAwKSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIENoZWNrIHF1YW50aXR5IGRvZXMgbm90IGZhbGwgYmVsb3cgbWluXG4gICAgICAgICAgICAgICAgICAgIGlmICgocXR5IC0gMSkgPj0gcXVhbnRpdHlNaW4pIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHF0eS0tO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgcXR5LS07XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvLyB1cGRhdGUgaGlkZGVuIGlucHV0XG4gICAgICAgICAgICB2aWV3TW9kZWwucXVhbnRpdHkuJGlucHV0LnZhbChxdHkpO1xuICAgICAgICAgICAgLy8gdXBkYXRlIHRleHRcbiAgICAgICAgICAgIHZpZXdNb2RlbC5xdWFudGl0eS4kdGV4dC50ZXh0KHF0eSk7XG5cbiAgICAgICAgICAgIC8vIFNpbmNyb25pemFyIGNvbiBLR1xuICAgICAgICAgICAgdGhpcy5zeW5jUGllY2VzVG9LZyhxdHkpO1xuXG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVByb2R1Y3REZXRhaWxzRGF0YSgpO1xuICAgICAgICB9KTtcblxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAvLyBHaWFvIC0gc3VwZXJtYXJrZXQ6XG4gICAgICAgIC8vIEZpeCBwcm9ibGVtIHdoZW4gZW50ZXIgb24gcXVhbnRpdHkgYm94IHdvbid0IGRlY3JlYXNlIDEgdW5pdFxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICB0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSkucXVhbnRpdHkuJGlucHV0Lm9uKCdrZXlwcmVzcycsIChldmVudCkgPT4ge1xuICAgICAgICAgICAgaWYgKGV2ZW50LmtleUNvZGUgPT09IDEzKSB7XG4gICAgICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICB0aGlzLiRzY29wZS5vbigna2V5dXAnLCAnLmZvcm0taW5wdXQtLWluY3JlbWVudFRvdGFsJywgKCkgPT4ge1xuICAgICAgICAgICAgLy8gU2luY3Jvbml6YXIgY3VhbmRvIHNlIGVzY3JpYmUgbWFudWFsbWVudGUgZW4gcGllemFzXG4gICAgICAgICAgICBjb25zdCBxdHkgPSBwYXJzZUludCh0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSkucXVhbnRpdHkuJGlucHV0LnZhbCgpLCAxMCkgfHwgMTtcbiAgICAgICAgICAgIHRoaXMuc3luY1BpZWNlc1RvS2cocXR5KTtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlUHJvZHVjdERldGFpbHNEYXRhKCk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFNpbmNyb25pemFyIGRlIFBpZXphcyBhIEtpbG9ncmFtb3NcbiAgICAgKi9cbiAgICBzeW5jUGllY2VzVG9LZyhwaWVjZXMpIHtcbiAgICAgICAgY29uc3Qgdmlld01vZGVsID0gdGhpcy5nZXRWaWV3TW9kZWwodGhpcy4kc2NvcGUpO1xuICAgICAgICBpZiAoIXZpZXdNb2RlbC5xdWFudGl0eUtnKSByZXR1cm47XG5cbiAgICAgICAgY29uc3QgJGtnSW5wdXQgPSB2aWV3TW9kZWwucXVhbnRpdHlLZy4kaW5wdXQ7XG4gICAgICAgIGNvbnN0IGtnTWluID0gcGFyc2VJbnQoJGtnSW5wdXQuZGF0YSgncXVhbnRpdHlNaW4nKSwgMTApO1xuICAgICAgICBcbiAgICAgICAgLy8gY29uc3Qga2cgPSBwaWVjZXMgKiBrZ01pbjtcbiAgICAgICAgY29uc3Qga2cgPSBrZ01pbiAqIHBpZWNlcztcbiAgICAgICAgXG4gICAgICAgIC8vIEFjdHVhbGl6YXIgaW5wdXQgZGUgS0dcbiAgICAgICAgJGtnSW5wdXQudmFsKGtnKTtcbiAgICAgICAgaWYgKHZpZXdNb2RlbC5xdWFudGl0eUtnLiR0ZXh0KSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwucXVhbnRpdHlLZy4kdGV4dC50ZXh0KGtnKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFNpbmNyb25pemFyIGRlIEtpbG9ncmFtb3MgYSBQaWV6YXNcbiAgICAgKi9cbiAgICBzeW5jS2dUb1BpZWNlcyhrZykge1xuICAgICAgICBjb25zdCB2aWV3TW9kZWwgPSB0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSk7XG4gICAgICAgIGlmICghdmlld01vZGVsLnF1YW50aXR5KSByZXR1cm47XG5cbiAgICAgICAgY29uc3QgJHBpZWNlc0lucHV0ID0gdmlld01vZGVsLnF1YW50aXR5LiRpbnB1dDtcbiAgICAgICAgY29uc3Qga2dNaW4gPSBwYXJzZUludCh0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSkucXVhbnRpdHlLZy4kaW5wdXQuZGF0YSgncXVhbnRpdHlNaW4nKSwgMTApO1xuICAgICAgICBcbiAgICAgICAgY29uc3QgcGllY2VzID0gTWF0aC5yb3VuZChrZyAvIGtnTWluKTtcbiAgICAgICAgXG4gICAgICAgIC8vIEFjdHVhbGl6YXIgaW5wdXQgZGUgcGllemFzXG4gICAgICAgICRwaWVjZXNJbnB1dC52YWwocGllY2VzKTtcbiAgICAgICAgaWYgKHZpZXdNb2RlbC5xdWFudGl0eS4kdGV4dCkge1xuICAgICAgICAgICAgdmlld01vZGVsLnF1YW50aXR5LiR0ZXh0LnRleHQocGllY2VzKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8vIHBhcGF0aGVtZXMtY2hpYXJhIGFkZGVkIGZvciBhbHNvLWJvdWdodFxuICAgIGFkZFByb2R1Y3RUb0NhcnRBc3luYygpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKHJlc29sdmUgPT4ge1xuICAgICAgICAgICAgY29uc3QgJGZvcm0gPSAkKCdmb3JtW2RhdGEtY2FydC1pdGVtLWFkZF0nLCB0aGlzLiRzY29wZSk7XG4gICAgICAgICAgICBjb25zdCBmb3JtID0gJGZvcm0uZ2V0KDApO1xuICAgICAgICAgICAgY29uc3QgJGFkZFRvQ2FydEJ0biA9ICQoJyNmb3JtLWFjdGlvbi1hZGRUb0NhcnQnLCB0aGlzLiRzY29wZSk7XG4gICAgICAgICAgICBjb25zdCBvcmlnaW5hbEJ0blZhbCA9ICRhZGRUb0NhcnRCdG4udmFsKCk7XG4gICAgICAgICAgICBjb25zdCB3YWl0TWVzc2FnZSA9ICRhZGRUb0NhcnRCdG4uZGF0YSgnd2FpdE1lc3NhZ2UnKTtcblxuICAgICAgICAgICAgLy8gRG8gbm90IGRvIEFKQVggaWYgYnJvd3NlciBkb2Vzbid0IHN1cHBvcnQgRm9ybURhdGFcbiAgICAgICAgICAgIGlmICh3aW5kb3cuRm9ybURhdGEgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgJGFkZFRvQ2FydEJ0blxuICAgICAgICAgICAgICAgIC52YWwod2FpdE1lc3NhZ2UpXG4gICAgICAgICAgICAgICAgLnByb3AoJ2Rpc2FibGVkJywgdHJ1ZSk7XG5cbiAgICAgICAgICAgIHRoaXMuJG92ZXJsYXkuc2hvdygpO1xuXG4gICAgICAgICAgICAvLyBBZGQgaXRlbSB0byBjYXJ0XG4gICAgICAgICAgICB1dGlscy5hcGkuY2FydC5pdGVtQWRkKHRoaXMuZmlsdGVyRW1wdHlGaWxlc0Zyb21Gb3JtKG5ldyBGb3JtRGF0YShmb3JtKSksIGFzeW5jIChlcnIsIHJlc3BvbnNlKSA9PiB7IC8vIEFsc29Cb3VnaHQgTW9kXG4gICAgICAgICAgICAgICAgY29uc3QgZXJyb3JNZXNzYWdlID0gZXJyIHx8IHJlc3BvbnNlLmRhdGEuZXJyb3I7XG5cbiAgICAgICAgICAgICAgICAkYWRkVG9DYXJ0QnRuXG4gICAgICAgICAgICAgICAgICAgIC52YWwob3JpZ2luYWxCdG5WYWwpXG4gICAgICAgICAgICAgICAgICAgIC5wcm9wKCdkaXNhYmxlZCcsIGZhbHNlKTtcblxuICAgICAgICAgICAgICAgIHRoaXMuJG92ZXJsYXkuaGlkZSgpO1xuXG4gICAgICAgICAgICAgICAgcmVzb2x2ZShbZXJyLCByZXNwb25zZV0pO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqXG4gICAgICogQWRkIGEgcHJvZHVjdCB0byBjYXJ0XG4gICAgICpcbiAgICAgKi9cbiAgICBhZGRQcm9kdWN0VG9DYXJ0KGV2ZW50LCBmb3JtKSB7XG4gICAgICAgIGNvbnN0ICRhZGRUb0NhcnRCdG4gPSAkKCcjZm9ybS1hY3Rpb24tYWRkVG9DYXJ0JywgJChldmVudC50YXJnZXQpKTtcbiAgICAgICAgY29uc3Qgb3JpZ2luYWxCdG5WYWwgPSAkYWRkVG9DYXJ0QnRuLnZhbCgpO1xuICAgICAgICBjb25zdCB3YWl0TWVzc2FnZSA9ICRhZGRUb0NhcnRCdG4uZGF0YSgnd2FpdE1lc3NhZ2UnKTtcblxuICAgICAgICAvLyBEbyBub3QgZG8gQUpBWCBpZiBicm93c2VyIGRvZXNuJ3Qgc3VwcG9ydCBGb3JtRGF0YVxuICAgICAgICBpZiAod2luZG93LkZvcm1EYXRhID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFByZXZlbnQgZGVmYXVsdFxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgICAgICRhZGRUb0NhcnRCdG5cbiAgICAgICAgICAgIC52YWwod2FpdE1lc3NhZ2UpXG4gICAgICAgICAgICAucHJvcCgnZGlzYWJsZWQnLCB0cnVlKTtcblxuICAgICAgICB0aGlzLiRvdmVybGF5LnNob3coKTtcblxuICAgICAgICAvLyBBZGQgaXRlbSB0byBjYXJ0XG4gICAgICAgIHV0aWxzLmFwaS5jYXJ0Lml0ZW1BZGQodGhpcy5maWx0ZXJFbXB0eUZpbGVzRnJvbUZvcm0obmV3IEZvcm1EYXRhKGZvcm0pKSwgYXN5bmMgKGVyciwgcmVzcG9uc2UpID0+IHtcbiAgICAgICAgICAgIGlmIChyZXNwb25zZSAmJiByZXNwb25zZS5kYXRhICYmIHJlc3BvbnNlLmRhdGEuY2FydF9pZCkge1xuICAgICAgICAgICAgICAgIGN1cnJlbmN5U2VsZWN0b3IocmVzcG9uc2UuZGF0YS5jYXJ0X2lkKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbnN0IGVycm9yTWVzc2FnZSA9IGVyciB8fCByZXNwb25zZS5kYXRhLmVycm9yO1xuXG4gICAgICAgICAgICAkYWRkVG9DYXJ0QnRuXG4gICAgICAgICAgICAgICAgLnZhbChvcmlnaW5hbEJ0blZhbClcbiAgICAgICAgICAgICAgICAucHJvcCgnZGlzYWJsZWQnLCBmYWxzZSk7XG5cbiAgICAgICAgICAgIHRoaXMuJG92ZXJsYXkuaGlkZSgpO1xuXG4gICAgICAgICAgICAvLyBHdWFyZCBzdGF0ZW1lbnRcbiAgICAgICAgICAgIGlmIChlcnJvck1lc3NhZ2UpIHtcbiAgICAgICAgICAgICAgICAvLyBTdHJpcCB0aGUgSFRNTCBmcm9tIHRoZSBlcnJvciBtZXNzYWdlXG4gICAgICAgICAgICAgICAgY29uc3QgdG1wID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnRElWJyk7XG4gICAgICAgICAgICAgICAgdG1wLmlubmVySFRNTCA9IGVycm9yTWVzc2FnZTtcblxuICAgICAgICAgICAgICAgIHJldHVybiBzaG93QWxlcnRNb2RhbCh0bXAudGV4dENvbnRlbnQgfHwgdG1wLmlubmVyVGV4dCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIFBhcGF0aGVtZXMgLSBTdXBlcm1hcmtldDogU3VwcG9ydCByZWRpcmVjdCB0byBjYXJ0IHBhZ2UgYWZ0ZXIgYWRkZWQgdG8gY2FydFxuICAgICAgICAgICAgaWYgKHRoaXMuY29udGV4dC5yZWRpcmVjdF9jYXJ0KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5yZWRpcmVjdFRvKHJlc3BvbnNlLmRhdGEuY2FydF9pdGVtLmNhcnRfdXJsIHx8IHRoaXMuY29udGV4dC51cmxzLmNhcnQpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gT3BlbiBwcmV2aWV3IG1vZGFsIGFuZCB1cGRhdGUgY29udGVudFxuICAgICAgICAgICAgaWYgKHRoaXMucHJldmlld01vZGFsKSB7XG4gICAgICAgICAgICAgICAgLy8gU3VwZXJtYXJrZXQgT0JQUyBNb2RcbiAgICAgICAgICAgICAgICBjb25zdCBtb2RhbCA9IGRlZmF1bHRNb2RhbCgpO1xuICAgICAgICAgICAgICAgIG1vZGFsLmNsb3NlKCk7XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuY29udGV4dC5hZGRfdG9fY2FydF9wb3B1cCAhPT0gJ2hpZGUnKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMucHJldmlld01vZGFsLm9wZW4oKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAod2luZG93LkFwcGxlUGF5U2Vzc2lvbikge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnByZXZpZXdNb2RhbC4kbW9kYWwuYWRkQ2xhc3MoJ2FwcGxlLXBheS1zdXBwb3J0ZWQnKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICB0aGlzLnVwZGF0ZUNhcnRDb250ZW50KHRoaXMucHJldmlld01vZGFsLCByZXNwb25zZS5kYXRhLmNhcnRfaXRlbS5pZCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMuJG92ZXJsYXkuc2hvdygpO1xuICAgICAgICAgICAgICAgIC8vIGlmIG5vIG1vZGFsLCByZWRpcmVjdCB0byB0aGUgY2FydCBwYWdlXG4gICAgICAgICAgICAgICAgdGhpcy5yZWRpcmVjdFRvKHJlc3BvbnNlLmRhdGEuY2FydF9pdGVtLmNhcnRfdXJsIHx8IHRoaXMuY29udGV4dC51cmxzLmNhcnQpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBwYXBhdGhlbWVzOiBuZWVkIGZvciBidWxrLW9yZGVyIGxheW91dFxuICAgIGFkZFByb2R1Y3RUb0NhcnRMYXRlcihldmVudCwgZm9ybSkge1xuICAgICAgICBpZiAoZm9ybS5yZXBvcnRWYWxpZGl0eSAmJiAhZm9ybS5yZXBvcnRWYWxpZGl0eSgpKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy4kY2FyZEJ1bGtPcmRlck9wdGlvbnMpIHtcbiAgICAgICAgICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZCgnZm9ybVtkYXRhLWNhcnQtaXRlbS1hZGRdJyk7XG4gICAgICAgICAgICAkZm9ybS5hZGRDbGFzcygndS1oaWRkZW5WaXN1YWxseScpO1xuXG4gICAgICAgICAgICAvLyBVcGRhdGUgcHJpY2UgYW5kIHF0eSBvZiB0aGUgYnVsay1vcmRlciBpdGVtXG4gICAgICAgICAgICBpZiAodGhpcy4kY2FyZCkge1xuICAgICAgICAgICAgICAgIGNvbnN0IHZpZXdNb2RlbCA9IHRoaXMuZ2V0Vmlld01vZGVsKHRoaXMuJHNjb3BlKTtcbiAgICAgICAgICAgICAgICBjb25zdCAkY2FyZFByaWNlV2l0aFRheCA9IHRoaXMuJGNhcmQuZmluZCgnW2RhdGEtcHJvZHVjdC1wcmljZS13aXRoLXRheF0nKTtcbiAgICAgICAgICAgICAgICBjb25zdCAkY2FyZFByaWNlV2l0aG91dFRheCA9IHRoaXMuJGNhcmQuZmluZCgnW2RhdGEtcHJvZHVjdC1wcmljZS13aXRob3V0LXRheF0nKTtcbiAgICAgICAgICAgICAgICBjb25zdCAkYm9QcmljZUZvcm1hdHRlZCA9IHRoaXMuJGNhcmQuZmluZCgnW2RhdGEtYnVsa29yZGVyLXByaWNlLWZvcm1hdHRlZF0nKTtcbiAgICAgICAgICAgICAgICBjb25zdCAkYm9QcmljZVZhbHVlID0gdGhpcy4kY2FyZC5maW5kKCdbZGF0YS1idWxrb3JkZXItcHJpY2UtdmFsdWVdJyk7XG5cbiAgICAgICAgICAgICAgICBpZiAodmlld01vZGVsLiRwcmljZVdpdGhUYXgubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBwcmljZUZvcm1hdHRlZCA9IHZpZXdNb2RlbC4kcHJpY2VXaXRoVGF4Lmh0bWwoKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgcHJpY2VWYWx1ZSA9IHZpZXdNb2RlbC4kcHJpY2VXaXRoVGF4LmRhdGEoJ3ByaWNlVmFsdWUnKTtcblxuICAgICAgICAgICAgICAgICAgICAkY2FyZFByaWNlV2l0aFRheC5odG1sKHByaWNlRm9ybWF0dGVkKTtcblxuICAgICAgICAgICAgICAgICAgICBpZiAoJGNhcmRQcmljZVdpdGhUYXgubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgJGJvUHJpY2VGb3JtYXR0ZWQuZGF0YSgnYnVsa29yZGVyUHJpY2VGb3JtYXR0ZWQnLCBwcmljZUZvcm1hdHRlZCk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChwcmljZVZhbHVlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgJGJvUHJpY2VWYWx1ZS5kYXRhKCdidWxrb3JkZXJQcmljZVZhbHVlJywgcHJpY2VWYWx1ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAodmlld01vZGVsLiRwcmljZVdpdGhvdXRUYXgubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBwcmljZUZvcm1hdHRlZCA9IHZpZXdNb2RlbC4kcHJpY2VXaXRob3V0VGF4Lmh0bWwoKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgcHJpY2VWYWx1ZSA9IHZpZXdNb2RlbC4kcHJpY2VXaXRob3V0VGF4LmRhdGEoJ3ByaWNlVmFsdWUnKTtcblxuICAgICAgICAgICAgICAgICAgICAkY2FyZFByaWNlV2l0aG91dFRheC5odG1sKHByaWNlRm9ybWF0dGVkKTtcblxuICAgICAgICAgICAgICAgICAgICBpZiAoJGNhcmRQcmljZVdpdGhvdXRUYXgubGVuZ3RoID4gMCAmJiAkY2FyZFByaWNlV2l0aFRheC5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICRib1ByaWNlRm9ybWF0dGVkLmRhdGEoJ2J1bGtvcmRlclByaWNlRm9ybWF0dGVkJywgcHJpY2VGb3JtYXR0ZWQpO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAocHJpY2VWYWx1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICRib1ByaWNlVmFsdWUuZGF0YSgnYnVsa29yZGVyUHJpY2VWYWx1ZScsIHByaWNlVmFsdWUpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgLy8gVXBkYXRlIGNhcmQgcXVhbnRpdHkgYm94XG4gICAgICAgICAgICAgICAgY29uc3QgcXR5ID0gdmlld01vZGVsLnF1YW50aXR5LiRpbnB1dC52YWwoKSB8fCAxO1xuICAgICAgICAgICAgICAgIGNvbnN0IG1pblF0eSA9IHZpZXdNb2RlbC5xdWFudGl0eS4kaW5wdXQuZGF0YSgncXVhbnRpdHlNaW4nKTtcbiAgICAgICAgICAgICAgICBjb25zdCBtYXhRdHkgPSB2aWV3TW9kZWwucXVhbnRpdHkuJGlucHV0LmRhdGEoJ3F1YW50aXR5TWF4Jyk7XG4gICAgICAgICAgICAgICAgY29uc3QgJGNhcmRRdHkgPSB0aGlzLiRjYXJkLmZpbmQoJ1tkYXRhLXF1YW50aXR5LWNoYW5nZV0gaW5wdXQnKTtcbiAgICAgICAgICAgICAgICBpZiAobWluUXR5KSB7XG4gICAgICAgICAgICAgICAgICAgICRjYXJkUXR5LmF0dHIoJ2RhdGEtcXVhbnRpdHktbWluJywgbWluUXR5KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgaWYgKG1heFF0eSkge1xuICAgICAgICAgICAgICAgICAgICAkY2FyZFF0eS5hdHRyKCdkYXRhLXF1YW50aXR5LW1heCcsIG1heFF0eSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICRjYXJkUXR5LnZhbChxdHkpLnRyaWdnZXIoJ2NoYW5nZScpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvLyBJbnNlcnQgdGhlIGFkZCB0byBjYXJ0IGZvcm0gdG8gdGhlIGJ1bGstb3JkZXIgaXRlbVxuICAgICAgICAgICAgdGhpcy4kY2FyZEJ1bGtPcmRlck9wdGlvbnNcbiAgICAgICAgICAgICAgICAuaHRtbCh0aGlzLmNyZWF0ZVNlbGVjdGVkT3B0aW9uc0h0bWwoKSlcbiAgICAgICAgICAgICAgICAuYXBwZW5kKCRmb3JtKTtcblxuICAgICAgICAgICAgLy8gcmVtb3ZlIElEIHRvIGF2b2lkIGR1cGxpY2F0ZSBJRCBpbiB0aGUgRE9NXG4gICAgICAgICAgICAkZm9ybS5maW5kKCdbaWRdJykuZWFjaCgoX2luZGV4LCBlbCkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0ICRlbCA9ICQoZWwpO1xuICAgICAgICAgICAgICAgICRlbC5hdHRyKCdkYXRhLWxhc3QtZWxlbWVudC1pZCcsICRlbC5hdHRyKCdpZCcpKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignaWQnKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHR5cGVvZiB0aGlzLmNsb3NlUXVpY2tWaWV3ID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICB0aGlzLmNsb3NlUXVpY2tWaWV3KCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBHZXQgY2FydCBjb250ZW50c1xuICAgICAqXG4gICAgICogQHBhcmFtIHtTdHJpbmd9IGNhcnRJdGVtSWRcbiAgICAgKiBAcGFyYW0ge0Z1bmN0aW9ufSBvbkNvbXBsZXRlXG4gICAgICovXG4gICAgZ2V0Q2FydENvbnRlbnQoY2FydEl0ZW1JZCwgb25Db21wbGV0ZSkge1xuICAgICAgICBjb25zdCBvcHRpb25zID0ge1xuICAgICAgICAgICAgdGVtcGxhdGU6ICdjYXJ0L3ByZXZpZXcnLFxuICAgICAgICAgICAgcGFyYW1zOiB7XG4gICAgICAgICAgICAgICAgc3VnZ2VzdDogY2FydEl0ZW1JZCxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBjb25maWc6IHtcbiAgICAgICAgICAgICAgICBjYXJ0OiB7XG4gICAgICAgICAgICAgICAgICAgIHN1Z2dlc3Rpb25zOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBsaW1pdDogNCxcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfTtcblxuICAgICAgICB1dGlscy5hcGkuY2FydC5nZXRDb250ZW50KG9wdGlvbnMsIG9uQ29tcGxldGUpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFJlZGlyZWN0IHRvIHVybFxuICAgICAqXG4gICAgICogQHBhcmFtIHtTdHJpbmd9IHVybFxuICAgICAqL1xuICAgIHJlZGlyZWN0VG8odXJsKSB7XG4gICAgICAgIGlmICh0aGlzLmlzUnVubmluZ0luSWZyYW1lKCkgJiYgIXdpbmRvdy5pZnJhbWVTZGspIHtcbiAgICAgICAgICAgIHdpbmRvdy50b3AubG9jYXRpb24gPSB1cmw7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB3aW5kb3cubG9jYXRpb24gPSB1cmw7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBVcGRhdGUgY2FydCBjb250ZW50XG4gICAgICpcbiAgICAgKiBAcGFyYW0ge01vZGFsfSBtb2RhbFxuICAgICAqIEBwYXJhbSB7U3RyaW5nfSBjYXJ0SXRlbUlkXG4gICAgICogQHBhcmFtIHtGdW5jdGlvbn0gb25Db21wbGV0ZVxuICAgICAqL1xuICAgIHVwZGF0ZUNhcnRDb250ZW50KG1vZGFsLCBjYXJ0SXRlbUlkLCBvbkNvbXBsZXRlKSB7XG4gICAgICAgIHRoaXMuZ2V0Q2FydENvbnRlbnQoY2FydEl0ZW1JZCwgKGVyciwgcmVzcG9uc2UpID0+IHtcbiAgICAgICAgICAgIGlmIChlcnIpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIG1vZGFsLnVwZGF0ZUNvbnRlbnQocmVzcG9uc2UpO1xuICAgICAgICAgICAgdGhpcy5hcHBseU1vZGFsQXV0b0Nsb3NlKG1vZGFsKTsgLy8gU3VwZXJtYXJrZXRcblxuICAgICAgICAgICAgLy8gVXBkYXRlIGNhcnQgY291bnRlclxuICAgICAgICAgICAgY29uc3QgJGJvZHkgPSAkKCdib2R5Jyk7XG4gICAgICAgICAgICBjb25zdCAkY2FydFF1YW50aXR5ID0gJCgnW2RhdGEtY2FydC1xdWFudGl0eV0nLCBtb2RhbC4kY29udGVudCk7XG4gICAgICAgICAgICBjb25zdCAkY2FydENvdW50ZXIgPSAkKCcubmF2VXNlci1hY3Rpb24gLmNhcnQtY291bnQnKTtcbiAgICAgICAgICAgIGNvbnN0IHF1YW50aXR5ID0gJGNhcnRRdWFudGl0eS5kYXRhKCdjYXJ0UXVhbnRpdHknKSB8fCAwO1xuXG4gICAgICAgICAgICAkY2FydENvdW50ZXIuYWRkQ2xhc3MoJ2NhcnQtY291bnQtLXBvc2l0aXZlJyk7XG4gICAgICAgICAgICAkYm9keS50cmlnZ2VyKCdjYXJ0LXF1YW50aXR5LXVwZGF0ZScsIHF1YW50aXR5KTtcblxuICAgICAgICAgICAgaWYgKG9uQ29tcGxldGUpIHtcbiAgICAgICAgICAgICAgICBvbkNvbXBsZXRlKHJlc3BvbnNlKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gU3VwZXJtYXJrZXQgLSBPQlBTIE1vZFxuICAgICAgICAgICAgc2hha2UoJCgnLm5hdlVzZXItaXRlbS0tY2FydCA+IC5uYXZVc2VyLWFjdGlvbicpKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogU2hvdyBhbiBtZXNzYWdlIGJveCBpZiBhIG1lc3NhZ2UgaXMgcGFzc2VkXG4gICAgICogSGlkZSB0aGUgYm94IGlmIHRoZSBtZXNzYWdlIGlzIGVtcHR5XG4gICAgICogQHBhcmFtICB7U3RyaW5nfSBtZXNzYWdlXG4gICAgICovXG4gICAgc2hvd01lc3NhZ2VCb3gobWVzc2FnZSkge1xuICAgICAgICBjb25zdCAkbWVzc2FnZUJveCA9ICQoJy5wcm9kdWN0QXR0cmlidXRlcy1tZXNzYWdlJywgdGhpcy4kc2NvcGUpOyAvLyBQYXBhdGhlbWVzIGZpeCBtaXNzaW5nICRzY29wZVxuXG4gICAgICAgIGlmIChtZXNzYWdlKSB7XG4gICAgICAgICAgICAkKCcuYWxlcnRCb3gtbWVzc2FnZScsICRtZXNzYWdlQm94KS50ZXh0KG1lc3NhZ2UpO1xuICAgICAgICAgICAgJG1lc3NhZ2VCb3guc2hvdygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgJG1lc3NhZ2VCb3guaGlkZSgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogSGlkZSB0aGUgcHJpY2luZyBlbGVtZW50cyB0aGF0IHdpbGwgc2hvdyB1cCBvbmx5IHdoZW4gdGhlIHByaWNlIGV4aXN0cyBpbiBBUElcbiAgICAgKiBAcGFyYW0gdmlld01vZGVsXG4gICAgICovXG4gICAgY2xlYXJQcmljaW5nTm90Rm91bmQodmlld01vZGVsKSB7XG4gICAgICAgIHZpZXdNb2RlbC5ycnBXaXRoVGF4LiRkaXYuaGlkZSgpO1xuICAgICAgICB2aWV3TW9kZWwucnJwV2l0aG91dFRheC4kZGl2LmhpZGUoKTtcbiAgICAgICAgdmlld01vZGVsLm5vblNhbGVXaXRoVGF4LiRkaXYuaGlkZSgpO1xuICAgICAgICB2aWV3TW9kZWwubm9uU2FsZVdpdGhvdXRUYXguJGRpdi5oaWRlKCk7XG4gICAgICAgIHZpZXdNb2RlbC5wcmljZVNhdmVkLiRkaXYuaGlkZSgpO1xuICAgICAgICB2aWV3TW9kZWwucHJpY2VOb3dMYWJlbC4kc3Bhbi5oaWRlKCk7XG4gICAgICAgIHZpZXdNb2RlbC5wcmljZUxhYmVsLiRzcGFuLmhpZGUoKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBVcGRhdGUgdGhlIHZpZXcgb2YgcHJpY2UsIG1lc3NhZ2VzLCBTS1UgYW5kIHN0b2NrIG9wdGlvbnMgd2hlbiBhIHByb2R1Y3Qgb3B0aW9uIGNoYW5nZXNcbiAgICAgKiBAcGFyYW0gIHtPYmplY3R9IGRhdGEgUHJvZHVjdCBhdHRyaWJ1dGUgZGF0YVxuICAgICAqL1xuICAgIHVwZGF0ZVByaWNlVmlldyh2aWV3TW9kZWwsIHByaWNlKSB7XG4gICAgICAgIHRoaXMuY2xlYXJQcmljaW5nTm90Rm91bmQodmlld01vZGVsKTtcblxuICAgICAgICBpZiAocHJpY2Uud2l0aF90YXgpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZUxhYmVsLiRzcGFuLnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC4kcHJpY2VXaXRoVGF4Lmh0bWwocHJpY2Uud2l0aF90YXguZm9ybWF0dGVkKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC4kcHJpY2VXaXRoVGF4LmRhdGEoJ3ByaWNlVmFsdWUnLCBwcmljZS53aXRoX3RheC52YWx1ZSk7IC8vIHBhcGF0aGVtZXM6IG5lZWQgZm9yIGJ1bGstb3JkZXIgbGF5b3V0XG5cbiAgICAgICAgICAgIC8vIHBhcGF0aGVtZXMtYmVhdXRpZnlcbiAgICAgICAgICAgIGlmIChwcmljZS5ycnBfd2l0aF90YXggfHwgcHJpY2Uubm9uX3NhbGVfcHJpY2Vfd2l0aF90YXgpIHtcbiAgICAgICAgICAgICAgICB2aWV3TW9kZWwuJHByaWNlV2l0aFRheC5hZGRDbGFzcygnX2hhc1NhbGUnKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdmlld01vZGVsLiRwcmljZVdpdGhUYXgucmVtb3ZlQ2xhc3MoJ19oYXNTYWxlJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAocHJpY2Uud2l0aG91dF90YXgpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZUxhYmVsLiRzcGFuLnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC4kcHJpY2VXaXRob3V0VGF4Lmh0bWwocHJpY2Uud2l0aG91dF90YXguZm9ybWF0dGVkKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC4kcHJpY2VXaXRob3V0VGF4LmRhdGEoJ3ByaWNlVmFsdWUnLCBwcmljZS53aXRob3V0X3RheC52YWx1ZSk7IC8vIHBhcGF0aGVtZXM6IG5lZWQgZm9yIGJ1bGstb3JkZXIgbGF5b3V0XG5cbiAgICAgICAgICAgIC8vIHBhcGF0aGVtZXMtYmVhdXRpZnlcbiAgICAgICAgICAgIGlmIChwcmljZS5ycnBfd2l0aG91dF90YXggfHwgcHJpY2Uubm9uX3NhbGVfcHJpY2Vfd2l0aG91dF90YXgpIHtcbiAgICAgICAgICAgICAgICB2aWV3TW9kZWwuJHByaWNlV2l0aG91dFRheC5hZGRDbGFzcygnX2hhc1NhbGUnKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdmlld01vZGVsLiRwcmljZVdpdGhvdXRUYXgucmVtb3ZlQ2xhc3MoJ19oYXNTYWxlJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAocHJpY2UucnJwX3dpdGhfdGF4KSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwucnJwV2l0aFRheC4kZGl2LnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ycnBXaXRoVGF4LiRzcGFuLmh0bWwocHJpY2UucnJwX3dpdGhfdGF4LmZvcm1hdHRlZCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAocHJpY2UucnJwX3dpdGhvdXRfdGF4KSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwucnJwV2l0aG91dFRheC4kZGl2LnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ycnBXaXRob3V0VGF4LiRzcGFuLmh0bWwocHJpY2UucnJwX3dpdGhvdXRfdGF4LmZvcm1hdHRlZCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAocHJpY2Uuc2F2ZWQpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZVNhdmVkLiRkaXYuc2hvdygpO1xuICAgICAgICAgICAgdmlld01vZGVsLnByaWNlU2F2ZWQuJHNwYW4uaHRtbChwcmljZS5zYXZlZC5mb3JtYXR0ZWQpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHByaWNlLm5vbl9zYWxlX3ByaWNlX3dpdGhfdGF4KSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwucHJpY2VMYWJlbC4kc3Bhbi5oaWRlKCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwubm9uU2FsZVdpdGhUYXguJGRpdi5zaG93KCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwucHJpY2VOb3dMYWJlbC4kc3Bhbi5zaG93KCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwubm9uU2FsZVdpdGhUYXguJHNwYW4uaHRtbChwcmljZS5ub25fc2FsZV9wcmljZV93aXRoX3RheC5mb3JtYXR0ZWQpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHByaWNlLm5vbl9zYWxlX3ByaWNlX3dpdGhvdXRfdGF4KSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwucHJpY2VMYWJlbC4kc3Bhbi5oaWRlKCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwubm9uU2FsZVdpdGhvdXRUYXguJGRpdi5zaG93KCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwucHJpY2VOb3dMYWJlbC4kc3Bhbi5zaG93KCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwubm9uU2FsZVdpdGhvdXRUYXguJHNwYW4uaHRtbChwcmljZS5ub25fc2FsZV9wcmljZV93aXRob3V0X3RheC5mb3JtYXR0ZWQpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogVXBkYXRlIHRoZSB2aWV3IG9mIHByaWNlLCBtZXNzYWdlcywgU0tVIGFuZCBzdG9jayBvcHRpb25zIHdoZW4gYSBwcm9kdWN0IG9wdGlvbiBjaGFuZ2VzXG4gICAgICogQHBhcmFtICB7T2JqZWN0fSBkYXRhIFByb2R1Y3QgYXR0cmlidXRlIGRhdGFcbiAgICAgKi9cbiAgICB1cGRhdGVWaWV3KGRhdGEsIGNvbnRlbnQgPSBudWxsKSB7XG4gICAgICAgIGNvbnN0IHZpZXdNb2RlbCA9IHRoaXMuZ2V0Vmlld01vZGVsKHRoaXMuJHNjb3BlKTtcblxuICAgICAgICB0aGlzLnNob3dNZXNzYWdlQm94KGRhdGEuc3RvY2tfbWVzc2FnZSB8fCBkYXRhLnB1cmNoYXNpbmdfbWVzc2FnZSk7XG5cbiAgICAgICAgaWYgKGRhdGEucHJpY2UgaW5zdGFuY2VvZiBPYmplY3QpIHtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlUHJpY2VWaWV3KHZpZXdNb2RlbCwgZGF0YS5wcmljZSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoZGF0YS53ZWlnaHQgaW5zdGFuY2VvZiBPYmplY3QpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC4kd2VpZ2h0Lmh0bWwoZGF0YS53ZWlnaHQuZm9ybWF0dGVkKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFNldCB2YXJpYXRpb25faWQgaWYgaXQgZXhpc3RzIGZvciBhZGRpbmcgdG8gd2lzaGxpc3RcbiAgICAgICAgaWYgKGRhdGEudmFyaWFudElkKSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwuJHdpc2hsaXN0VmFyaWF0aW9uLnZhbChkYXRhLnZhcmlhbnRJZCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBJZiBTS1UgaXMgYXZhaWxhYmxlXG4gICAgICAgIGlmIChkYXRhLnNrdSkge1xuICAgICAgICAgICAgdmlld01vZGVsLnNrdS4kdmFsdWUudGV4dChkYXRhLnNrdSk7XG4gICAgICAgICAgICB2aWV3TW9kZWwuc2t1LiRsYWJlbC5zaG93KCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwuc2t1LiRsYWJlbC5oaWRlKCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwuc2t1LiR2YWx1ZS50ZXh0KCcnKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIElmIFVQQyBpcyBhdmFpbGFibGVcbiAgICAgICAgaWYgKGRhdGEudXBjKSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwudXBjLiR2YWx1ZS50ZXh0KGRhdGEudXBjKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC51cGMuJGxhYmVsLnNob3coKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC51cGMuJGxhYmVsLmhpZGUoKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC51cGMuJHZhbHVlLnRleHQoJycpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gSWYgTVBOIGlzIGF2YWlsYWJsZVxuICAgICAgICBpZiAoZGF0YS5tcG4pIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5tcG4uJHZhbHVlLnRleHQoZGF0YS5tcG4pO1xuICAgICAgICAgICAgdmlld01vZGVsLm1wbi4kbGFiZWwuc2hvdygpO1xuICAgICAgICB9IGVsc2UgaWYgKHZpZXdNb2RlbC5tcG4uJHZhbHVlLmRhdGEoJ29yaWdpbmFsTXBuJykpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5tcG4uJHZhbHVlLnRleHQodmlld01vZGVsLm1wbi4kdmFsdWUuZGF0YSgnb3JpZ2luYWxNcG4nKSk7XG4gICAgICAgICAgICB2aWV3TW9kZWwubXBuLiRsYWJlbC5zaG93KCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwubXBuLiRsYWJlbC5oaWRlKCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwubXBuLiR2YWx1ZS50ZXh0KCcnKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIGlmIHN0b2NrIHZpZXcgaXMgb24gKENQIHNldHRpbmdzKVxuICAgICAgICBpZiAodmlld01vZGVsLnN0b2NrLiRjb250YWluZXIubGVuZ3RoICYmIHR5cGVvZiBkYXRhLnN0b2NrID09PSAnbnVtYmVyJykge1xuICAgICAgICAgICAgLy8gaWYgdGhlIHN0b2NrIGNvbnRhaW5lciBpcyBoaWRkZW4sIHNob3dcbiAgICAgICAgICAgIHZpZXdNb2RlbC5zdG9jay4kY29udGFpbmVyLnJlbW92ZUNsYXNzKCd1LWhpZGRlblZpc3VhbGx5Jyk7XG5cbiAgICAgICAgICAgIHZpZXdNb2RlbC5zdG9jay4kaW5wdXQudGV4dChkYXRhLnN0b2NrKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5zdG9jay4kY29udGFpbmVyLmFkZENsYXNzKCd1LWhpZGRlblZpc3VhbGx5Jyk7XG4gICAgICAgICAgICB2aWV3TW9kZWwuc3RvY2suJGlucHV0LnRleHQoZGF0YS5zdG9jayk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBwYXBhdGhlbWVzLWJlYXV0aWZ5OiBzaG93IC8gaGlkZSBzdG9jayBiYWRnZVxuICAgICAgICBpZiAoZGF0YS5pbnN0b2NrICYmIGRhdGEucHVyY2hhc2FibGUpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5zdG9jay4kYmFkZ2UucmVtb3ZlQ2xhc3MoJ19vdXRzdG9jaycpLmVhY2goKGksIGVsKSA9PiB7XG4gICAgICAgICAgICAgICAgJChlbCkudGV4dCgkKGVsKS5kYXRhKCdpbnN0b2NrTWVzc2FnZScpKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gdmlld01vZGVsLnN0b2NrLiRiYWRnZS5hZGRDbGFzcygnX291dHN0b2NrJykudGV4dChkYXRhLnN0b2NrX21lc3NhZ2UgfHwgZGF0YS5wdXJjaGFzaW5nX21lc3NhZ2UpO1xuICAgICAgICAgICAgdmlld01vZGVsLnN0b2NrLiRiYWRnZS5hZGRDbGFzcygnX291dHN0b2NrJykuZWFjaCgoaSwgZWwpID0+IHtcbiAgICAgICAgICAgICAgICAkKGVsKS50ZXh0KCQoZWwpLmRhdGEoJ291dHN0b2NrTWVzc2FnZScpKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy51cGRhdGVEZWZhdWx0QXR0cmlidXRlc0Zvck9PUyhkYXRhKTtcbiAgICAgICAgdGhpcy51cGRhdGVXYWxsZXRCdXR0b25zVmlldyhkYXRhKTtcblxuICAgICAgICAvLyBJZiBCdWxrIFByaWNpbmcgcmVuZGVyZWQgSFRNTCBpcyBhdmFpbGFibGVcbiAgICAgICAgaWYgKGRhdGEuYnVsa19kaXNjb3VudF9yYXRlcyAmJiBjb250ZW50KSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwuJGJ1bGtQcmljaW5nLmh0bWwoY29udGVudCk7XG4gICAgICAgIH0gZWxzZSBpZiAodHlwZW9mIChkYXRhLmJ1bGtfZGlzY291bnRfcmF0ZXMpICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgdmlld01vZGVsLiRidWxrUHJpY2luZy5odG1sKCcnKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChkYXRhLnB1cmNoYXNhYmxlKSB7XG4gICAgICAgICAgICB0aGlzLiRzY29wZS5maW5kKCcuX2FkZFRvQ2FydFZpc2liaWxpdHknKS5maWx0ZXIoJzpoaWRkZW4nKS5zaG93KCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICB1cGRhdGVXYWxsZXRCdXR0b25zVmlldyhkYXRhKSB7XG4gICAgICAgIHRoaXMudG9nZ2xlV2FsbGV0QnV0dG9uc1Zpc2liaWxpdHkoZGF0YS5wdXJjaGFzYWJsZSAmJiBkYXRhLmluc3RvY2spO1xuICAgIH1cblxuICAgIHRvZ2dsZVdhbGxldEJ1dHRvbnNWaXNpYmlsaXR5KHNob3VsZFNob3cpIHtcbiAgICAgICAgY29uc3Qgdmlld01vZGVsID0gdGhpcy5nZXRWaWV3TW9kZWwodGhpcy4kc2NvcGUpO1xuXG4gICAgICAgIGlmIChzaG91bGRTaG93KSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwuJHdhbGxldEJ1dHRvbnMuc2hvdygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdmlld01vZGVsLiR3YWxsZXRCdXR0b25zLmhpZGUoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHVwZGF0ZURlZmF1bHRBdHRyaWJ1dGVzRm9yT09TKGRhdGEpIHtcbiAgICAgICAgY29uc3Qgdmlld01vZGVsID0gdGhpcy5nZXRWaWV3TW9kZWwodGhpcy4kc2NvcGUpO1xuICAgICAgICBpZiAoIWRhdGEucHVyY2hhc2FibGUgfHwgIWRhdGEuaW5zdG9jaykge1xuICAgICAgICAgICAgdmlld01vZGVsLiRhZGRUb0NhcnQucHJvcCgnZGlzYWJsZWQnLCB0cnVlKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC4kaW5jcmVtZW50cy5wcm9wKCdkaXNhYmxlZCcsIHRydWUpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdmlld01vZGVsLiRhZGRUb0NhcnQucHJvcCgnZGlzYWJsZWQnLCBmYWxzZSk7XG4gICAgICAgICAgICB2aWV3TW9kZWwuJGluY3JlbWVudHMucHJvcCgnZGlzYWJsZWQnLCBmYWxzZSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBIaWRlIG9yIG1hcmsgYXMgdW5hdmFpbGFibGUgb3V0IG9mIHN0b2NrIGF0dHJpYnV0ZXMgaWYgZW5hYmxlZFxuICAgICAqIEBwYXJhbSAge09iamVjdH0gZGF0YSBQcm9kdWN0IGF0dHJpYnV0ZSBkYXRhXG4gICAgICovXG4gICAgdXBkYXRlUHJvZHVjdEF0dHJpYnV0ZXMoZGF0YSkge1xuICAgICAgICBjb25zdCBiZWhhdmlvciA9IGRhdGEub3V0X29mX3N0b2NrX2JlaGF2aW9yO1xuICAgICAgICBjb25zdCBpblN0b2NrSWRzID0gZGF0YS5pbl9zdG9ja19hdHRyaWJ1dGVzO1xuICAgICAgICBjb25zdCBvdXRPZlN0b2NrRGVmYXVsdE1lc3NhZ2UgPSB0aGlzLmNvbnRleHQub3V0T2ZTdG9ja0RlZmF1bHRNZXNzYWdlO1xuICAgICAgICBsZXQgb3V0T2ZTdG9ja01lc3NhZ2UgPSBkYXRhLm91dF9vZl9zdG9ja19tZXNzYWdlO1xuXG4gICAgICAgIC8vIHBhcGF0aGVtZXMtY2hpYXJhIGVkaXRlZCBmb3IgYWxzby1ib3VnaHRcbiAgICAgICAgdGhpcy5wcmljZSA9IGRhdGEucHJpY2U7XG4gICAgICAgIHRoaXMuJHNjb3BlLnRyaWdnZXIoJ3ByaWNlLWNoYW5nZScpO1xuXG4gICAgICAgIHRoaXMuc2hvd1Byb2R1Y3RJbWFnZShkYXRhLmltYWdlKTtcblxuICAgICAgICBpZiAoYmVoYXZpb3IgIT09ICdoaWRlX29wdGlvbicgJiYgYmVoYXZpb3IgIT09ICdsYWJlbF9vcHRpb24nKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAob3V0T2ZTdG9ja01lc3NhZ2UpIHtcbiAgICAgICAgICAgIG91dE9mU3RvY2tNZXNzYWdlID0gYCAoJHtvdXRPZlN0b2NrTWVzc2FnZX0pYDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIG91dE9mU3RvY2tNZXNzYWdlID0gYCAoJHtvdXRPZlN0b2NrRGVmYXVsdE1lc3NhZ2V9KWA7XG4gICAgICAgIH1cblxuICAgICAgICAkKCdbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS12YWx1ZV0nLCB0aGlzLiRzY29wZSkuZWFjaCgoaSwgYXR0cmlidXRlKSA9PiB7XG4gICAgICAgICAgICBjb25zdCAkYXR0cmlidXRlID0gJChhdHRyaWJ1dGUpO1xuICAgICAgICAgICAgY29uc3QgYXR0cklkID0gcGFyc2VJbnQoJGF0dHJpYnV0ZS5kYXRhKCdwcm9kdWN0QXR0cmlidXRlVmFsdWUnKSwgMTApO1xuXG5cbiAgICAgICAgICAgIGlmIChpblN0b2NrSWRzLmluZGV4T2YoYXR0cklkKSAhPT0gLTEpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmVuYWJsZUF0dHJpYnV0ZSgkYXR0cmlidXRlLCBiZWhhdmlvciwgb3V0T2ZTdG9ja01lc3NhZ2UpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0aGlzLmRpc2FibGVBdHRyaWJ1dGUoJGF0dHJpYnV0ZSwgYmVoYXZpb3IsIG91dE9mU3RvY2tNZXNzYWdlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgdGhpcy4kc2NvcGUudHJpZ2dlcigndXBkYXRlUHJvZHVjdEF0dHJpYnV0ZXMnKTsgLy8gcGFwYXRoZW1lcy1iZWF1dGlmeSBmb3IgZHJvcGRvd24tc3dhdGNoZXNcbiAgICB9XG5cbiAgICB1cGRhdGVQcm9kdWN0RGV0YWlsc0RhdGEoKSB7XG4gICAgICAgIC8vIHBhcGF0aGVtZXMtc3VwZXJtYXJrZXQ6XG4gICAgICAgIC8vIFN0b3AgaWYgcHJvZHVjdCBpcyBhbHNvLWJvdWdodCBwcm9kdWN0IChGQlQpIHRvIHByZXZlbnQgaW5jb3JyZWN0IHByaWNlIGZyb20gcXVpY2sgcGF5bWVudCBidXR0b25cbiAgICAgICAgaWYgKHRoaXMuJHNjb3BlLmNsb3Nlc3QoJ1tkYXRhLWFsc28tYm91Z2h0XScpLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZCgnZm9ybVtkYXRhLWNhcnQtaXRlbS1hZGRdJyk7IC8vIHBhcGF0aGVtZXM6IGZpeCBzZWxlY3RvciBkb24ndCByZXNwZWN0IHRoZSBzY29wZVxuICAgICAgICBjb25zdCBmb3JtRGF0YUl0ZW1zID0gJGZvcm0uc2VyaWFsaXplQXJyYXkoKTtcblxuICAgICAgICBjb25zdCBwcm9kdWN0RGV0YWlscyA9IHt9O1xuXG4gICAgICAgIGZvciAoY29uc3QgZm9ybURhdGFJdGVtIG9mIGZvcm1EYXRhSXRlbXMpIHtcbiAgICAgICAgICAgIGNvbnN0IHsgbmFtZSwgdmFsdWUgfSA9IGZvcm1EYXRhSXRlbTtcblxuICAgICAgICAgICAgaWYgKG5hbWUgPT09ICdwcm9kdWN0X2lkJykge1xuICAgICAgICAgICAgICAgIHByb2R1Y3REZXRhaWxzLnByb2R1Y3RJZCA9IE51bWJlcih2YWx1ZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChuYW1lID09PSAncXR5W10nKSB7XG4gICAgICAgICAgICAgICAgcHJvZHVjdERldGFpbHMucXVhbnRpdHkgPSBOdW1iZXIodmFsdWUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAobmFtZS5tYXRjaCgvYXR0cmlidXRlLykpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBwcm9kdWN0T3B0aW9uID0ge1xuICAgICAgICAgICAgICAgICAgICBvcHRpb25JZDogTnVtYmVyKG5hbWUubWF0Y2goL1xcZCsvZylbMF0pLFxuICAgICAgICAgICAgICAgICAgICBvcHRpb25WYWx1ZTogdmFsdWUsXG4gICAgICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgICAgIHByb2R1Y3REZXRhaWxzLm9wdGlvblNlbGVjdGlvbnMgPSBwcm9kdWN0RGV0YWlscz8ub3B0aW9uU2VsZWN0aW9uc1xuICAgICAgICAgICAgICAgICAgICA/IFsuLi5wcm9kdWN0RGV0YWlscy5vcHRpb25TZWxlY3Rpb25zLCBwcm9kdWN0T3B0aW9uXVxuICAgICAgICAgICAgICAgICAgICA6IFtwcm9kdWN0T3B0aW9uXTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGRvY3VtZW50LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KCdvblByb2R1Y3RVcGRhdGUnLCB7XG4gICAgICAgICAgICBidWJibGVzOiB0cnVlLFxuICAgICAgICAgICAgZGV0YWlsOiB7IHByb2R1Y3REZXRhaWxzIH0sXG4gICAgICAgIH0pKTtcbiAgICB9XG5cbiAgICBkaXNhYmxlQXR0cmlidXRlKCRhdHRyaWJ1dGUsIGJlaGF2aW9yLCBvdXRPZlN0b2NrTWVzc2FnZSkge1xuICAgICAgICBpZiAodGhpcy5nZXRBdHRyaWJ1dGVUeXBlKCRhdHRyaWJ1dGUpID09PSAnc2V0LXNlbGVjdCcpIHtcbiAgICAgICAgICAgIHJldHVybiB0aGlzLmRpc2FibGVTZWxlY3RPcHRpb25BdHRyaWJ1dGUoJGF0dHJpYnV0ZSwgYmVoYXZpb3IsIG91dE9mU3RvY2tNZXNzYWdlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChiZWhhdmlvciA9PT0gJ2hpZGVfb3B0aW9uJykge1xuICAgICAgICAgICAgJGF0dHJpYnV0ZS5oaWRlKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAkYXR0cmlidXRlLmFkZENsYXNzKCd1bmF2YWlsYWJsZScpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZGlzYWJsZVNlbGVjdE9wdGlvbkF0dHJpYnV0ZSgkYXR0cmlidXRlLCBiZWhhdmlvciwgb3V0T2ZTdG9ja01lc3NhZ2UpIHtcbiAgICAgICAgY29uc3QgJHNlbGVjdCA9ICRhdHRyaWJ1dGUucGFyZW50KCk7XG5cbiAgICAgICAgaWYgKGJlaGF2aW9yID09PSAnaGlkZV9vcHRpb24nKSB7XG4gICAgICAgICAgICAkYXR0cmlidXRlLnRvZ2dsZU9wdGlvbihmYWxzZSk7XG4gICAgICAgICAgICAvLyBJZiB0aGUgYXR0cmlidXRlIGlzIHRoZSBzZWxlY3RlZCBvcHRpb24gaW4gYSBzZWxlY3QgZHJvcGRvd24sIHNlbGVjdCB0aGUgZmlyc3Qgb3B0aW9uIChNRVJDLTYzOSlcbiAgICAgICAgICAgIGlmICgkc2VsZWN0LnZhbCgpID09PSAkYXR0cmlidXRlLmF0dHIoJ3ZhbHVlJykpIHtcbiAgICAgICAgICAgICAgICAkc2VsZWN0WzBdLnNlbGVjdGVkSW5kZXggPSAwO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgJGF0dHJpYnV0ZS5odG1sKCRhdHRyaWJ1dGUuaHRtbCgpLnJlcGxhY2Uob3V0T2ZTdG9ja01lc3NhZ2UsICcnKSArIG91dE9mU3RvY2tNZXNzYWdlKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGVuYWJsZUF0dHJpYnV0ZSgkYXR0cmlidXRlLCBiZWhhdmlvciwgb3V0T2ZTdG9ja01lc3NhZ2UpIHtcbiAgICAgICAgaWYgKHRoaXMuZ2V0QXR0cmlidXRlVHlwZSgkYXR0cmlidXRlKSA9PT0gJ3NldC1zZWxlY3QnKSB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5lbmFibGVTZWxlY3RPcHRpb25BdHRyaWJ1dGUoJGF0dHJpYnV0ZSwgYmVoYXZpb3IsIG91dE9mU3RvY2tNZXNzYWdlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChiZWhhdmlvciA9PT0gJ2hpZGVfb3B0aW9uJykge1xuICAgICAgICAgICAgJGF0dHJpYnV0ZS5zaG93KCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAkYXR0cmlidXRlLnJlbW92ZUNsYXNzKCd1bmF2YWlsYWJsZScpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZW5hYmxlU2VsZWN0T3B0aW9uQXR0cmlidXRlKCRhdHRyaWJ1dGUsIGJlaGF2aW9yLCBvdXRPZlN0b2NrTWVzc2FnZSkge1xuICAgICAgICBpZiAoYmVoYXZpb3IgPT09ICdoaWRlX29wdGlvbicpIHtcbiAgICAgICAgICAgICRhdHRyaWJ1dGUudG9nZ2xlT3B0aW9uKHRydWUpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgJGF0dHJpYnV0ZS5odG1sKCRhdHRyaWJ1dGUuaHRtbCgpLnJlcGxhY2Uob3V0T2ZTdG9ja01lc3NhZ2UsICcnKSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBnZXRBdHRyaWJ1dGVUeXBlKCRhdHRyaWJ1dGUpIHtcbiAgICAgICAgY29uc3QgJHBhcmVudCA9ICRhdHRyaWJ1dGUuY2xvc2VzdCgnW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGVdJyk7XG5cbiAgICAgICAgcmV0dXJuICRwYXJlbnQgPyAkcGFyZW50LmRhdGEoJ3Byb2R1Y3RBdHRyaWJ1dGUnKSA6IG51bGw7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQWxsb3cgcmFkaW8gYnV0dG9ucyB0byBnZXQgZGVzZWxlY3RlZFxuICAgICAqL1xuICAgIGluaXRSYWRpb0F0dHJpYnV0ZXMoKSB7XG4gICAgICAgICQoJ1tkYXRhLXByb2R1Y3QtYXR0cmlidXRlXSBpbnB1dFt0eXBlPVwicmFkaW9cIl0nLCB0aGlzLiRzY29wZSkuZWFjaCgoaSwgcmFkaW8pID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICRyYWRpbyA9ICQocmFkaW8pO1xuXG4gICAgICAgICAgICAvLyBPbmx5IGJpbmQgdG8gY2xpY2sgb25jZVxuICAgICAgICAgICAgaWYgKCRyYWRpby5hdHRyKCdkYXRhLXN0YXRlJykgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgICRyYWRpby5vbignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGlmICgkcmFkaW8uZGF0YSgnc3RhdGUnKSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgJHJhZGlvLnByb3AoJ2NoZWNrZWQnLCBmYWxzZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAkcmFkaW8uZGF0YSgnc3RhdGUnLCBmYWxzZSk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICRyYWRpby50cmlnZ2VyKCdjaGFuZ2UnKTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICRyYWRpby5kYXRhKCdzdGF0ZScsIHRydWUpO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgdGhpcy5pbml0UmFkaW9BdHRyaWJ1dGVzKCk7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICRyYWRpby5hdHRyKCdkYXRhLXN0YXRlJywgJHJhZGlvLnByb3AoJ2NoZWNrZWQnKSk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIENoZWNrIGZvciBmcmFnbWVudCBpZGVudGlmaWVyIGluIFVSTCByZXF1ZXN0aW5nIGEgc3BlY2lmaWMgdGFiXG4gICAgICovXG4gICAgZ2V0VGFiUmVxdWVzdHMoKSB7XG4gICAgICAgIGlmICh3aW5kb3cubG9jYXRpb24uaGFzaCAmJiB3aW5kb3cubG9jYXRpb24uaGFzaC5pbmRleE9mKCcjdGFiLScpID09PSAwKSB7XG4gICAgICAgICAgICBjb25zdCAkYWN0aXZlVGFiID0gJCgnLnRhYnMnKS5oYXMoYFtocmVmPScke3dpbmRvdy5sb2NhdGlvbi5oYXNofSddYCk7XG4gICAgICAgICAgICBjb25zdCAkdGFiQ29udGVudCA9ICQoYCR7d2luZG93LmxvY2F0aW9uLmhhc2h9YCk7XG5cbiAgICAgICAgICAgIGlmICgkYWN0aXZlVGFiLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgICAkYWN0aXZlVGFiLmZpbmQoJy50YWInKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ2lzLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgIC5oYXMoYFtocmVmPScke3dpbmRvdy5sb2NhdGlvbi5oYXNofSddYClcbiAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdpcy1hY3RpdmUnKTtcblxuICAgICAgICAgICAgICAgICR0YWJDb250ZW50LmFkZENsYXNzKCdpcy1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAuc2libGluZ3MoKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ2lzLWFjdGl2ZScpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogSW5pdCBjdXN0b20gdGFicyBieSBwYXJzaW5nIHByb2R1Y3QgZGVzY3JpcHRpb25cbiAgICAgKiAoQWRkZWQgYnkgUGFwYXRoZW1lcyAtIFN1cGVybWFya2V0KVxuICAgICAqL1xuICAgIGluaXRDdXN0b21UYWJzKCkge1xuICAgICAgICBjb25zdCAkY3VzdG9tVGFicyA9ICQoJ1tkYXRhLWN1c3RvbS10YWJdJywgdGhpcy4kc2NvcGUpO1xuICAgICAgICBpZiAoJGN1c3RvbVRhYnMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCAkdGFicyA9ICQoJy5wcm9kdWN0Vmlldy1kZXNjcmlwdGlvbiA+IC50YWJzJywgdGhpcy4kc2NvcGUpO1xuICAgICAgICBjb25zdCAkdGFic0NvbnRlbnQgPSAkKCcucHJvZHVjdFZpZXctZGVzY3JpcHRpb24gPiAudGFicy1jb250ZW50cycsIHRoaXMuJHNjb3BlKTtcblxuICAgICAgICBpZiAoJHRhYnMubGVuZ3RoID09PSAwIHx8ICR0YWJzQ29udGVudC5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgICRjdXN0b21UYWJzLmVhY2goKGksIGVsKSA9PiB7XG4gICAgICAgICAgICBjb25zdCAkZWwgPSAkKGVsKTtcbiAgICAgICAgICAgIGNvbnN0ICR0aXRsZSA9ICRlbC5maW5kKCdbZGF0YS1jdXN0b20tdGFiLXRpdGxlXScpO1xuICAgICAgICAgICAgY29uc3QgdGl0bGUgPSAkdGl0bGUuaHRtbCgpO1xuXG4gICAgICAgICAgICBsZXQgZXhwYW5kID0gJHRpdGxlLmRhdGEoJ2V4cGFuZCcpO1xuXG4gICAgICAgICAgICBpZiAoIWV4cGFuZCkge1xuICAgICAgICAgICAgICAgIGV4cGFuZCA9ICdWaWV3IEFsbCc7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGxldCBjbG9zZSA9ICR0aXRsZS5kYXRhKCdjbG9zZScpO1xuXG4gICAgICAgICAgICBpZiAoIWNsb3NlKSB7XG4gICAgICAgICAgICAgICAgY2xvc2UgPSAnQ2xvc2UnO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAkdGl0bGUucmVtb3ZlKCk7XG5cbiAgICAgICAgICAgIGNvbnN0IGNvbnRlbnQgPSAkZWwuaHRtbCgpO1xuXG4gICAgICAgICAgICAkZWwucmVtb3ZlKCk7XG5cbiAgICAgICAgICAgICR0YWJzLmFwcGVuZChgPGxpIGNsYXNzPVwidGFiIHRhYi0tY3VzdG9tIHRhYi0tY3VzdG9tLSR7aX1cIj48YSBjbGFzcz1cInRhYi10aXRsZVwiIGhyZWY9XCIjdGFiLWN1c3RvbS0ke2l9XCI+JHt0aXRsZX08L2E+PC9saT5gKTtcbiAgICAgICAgICAgICR0YWJzQ29udGVudC5hcHBlbmQoYDxkaXYgY2xhc3M9XCJ0YWItY29udGVudCB0YWItY29udGVudC0tY3VzdG9tIHRhYi1jb250ZW50LS1jdXN0b20tJHtpfVwiIGlkPVwidGFiLWN1c3RvbS0ke2l9XCIgZGF0YS1wYXBhdGhlbWVzLW1vYmlsZS1jb2xsYXBzZT48aDIgY2xhc3M9XCJiZWF1dGlmeV9fcGFnZS1oZWFkaW5nXCI+JHt0aXRsZX08L2gyPjxkaXYgY2xhc3M9XCJwcm9kdWN0Vmlldy1jdXN0b20tdGFiQ29udGVudCBwYXBhdGhlbWVzLW1vYmlsZS1jb2xsYXBzZS1jb250ZW50XCIgZGF0YS1wYXBhdGhlbWVzLW1vYmlsZS1jb2xsYXBzZS1jb250ZW50PiR7Y29udGVudH08L2Rpdj48YSBocmVmPVwiI1wiIGNsYXNzPVwicGFwYXRoZW1lcy1tb2JpbGUtY29sbGFwc2UtaGFuZGxlXCIgZGF0YS1wYXBhdGhlbWVzLW1vYmlsZS1jb2xsYXBzZS1oYW5kbGU+PHNwYW4gY2xhc3M9XCJvblwiPiR7ZXhwYW5kfTwvc3Bhbj48c3BhbiBjbGFzcz1cIm9mZlwiPiR7Y2xvc2V9PC9zcGFuPjwvYT48L2Rpdj5gKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gUGFwYXRoZW1lcyAtIFN1cGVybWFya2V0XG4gICAgb25NaW5pUHJldmlld01vZGFsT3BlbigpIHtcbiAgICAgICAgJCgnYm9keScpLmFkZENsYXNzKCdoYXMtYWN0aXZlTW9kYWwtLW1pbmlQcmV2aWV3Jyk7XG4gICAgfVxuXG4gICAgLy8gUGFwYXRoZW1lcyAtIFN1cGVybWFya2V0XG4gICAgb25NaW5pUHJldmlld01vZGFsQ2xvc2UoKSB7XG4gICAgICAgICQoJ2JvZHknKS5yZW1vdmVDbGFzcygnaGFzLWFjdGl2ZU1vZGFsLS1taW5pUHJldmlldycpO1xuICAgICAgICBpZiAodHlwZW9mIHRoaXMuYXV0b0Nsb3NlVGltZXIgIT09ICd1bmRlZmluZWQnICYmIHRoaXMuYXV0b0Nsb3NlVGltZXIpIHtcbiAgICAgICAgICAgIHdpbmRvdy5jbGVhckludGVydmFsKHRoaXMuYXV0b0Nsb3NlVGltZXIpO1xuICAgICAgICAgICAgdGhpcy5hdXRvQ2xvc2VUaW1lciA9IG51bGw7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBQYXBhdGhlbWVzIC0gU3VwZXJtYXJrZXRcbiAgICBhcHBseU1vZGFsQXV0b0Nsb3NlKG1vZGFsKSB7XG4gICAgICAgIGNvbnN0ICRhdXRvQ2xvc2VFbCA9IG1vZGFsLiRtb2RhbC5maW5kKCdbZGF0YS1hdXRvLWNsb3NlXScpO1xuICAgICAgICBpZiAoJGF1dG9DbG9zZUVsLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIGxldCBzZWMgPSAkYXV0b0Nsb3NlRWwuZGF0YSgnYXV0b0Nsb3NlJykgfHwgNTtcbiAgICAgICAgICAgIGNvbnN0ICRjb3VudCA9ICRhdXRvQ2xvc2VFbC5maW5kKCcuY291bnQnKTtcbiAgICAgICAgICAgICRjb3VudC5odG1sKHNlYyk7XG5cbiAgICAgICAgICAgIG1vZGFsLmF1dG9DbG9zZVRpbWVyID0gd2luZG93LnNldEludGVydmFsKCgpID0+IHsgLy8gZXNsaW50LWRpc2FibGUtbGluZVxuICAgICAgICAgICAgICAgIGlmIChzZWMgPiAxKSB7XG4gICAgICAgICAgICAgICAgICAgIHNlYy0tO1xuICAgICAgICAgICAgICAgICAgICAkY291bnQuaHRtbChzZWMpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIHdpbmRvdy5jbGVhckludGVydmFsKG1vZGFsLmF1dG9DbG9zZVRpbWVyKTtcbiAgICAgICAgICAgICAgICAgICAgbW9kYWwuYXV0b0Nsb3NlVGltZXIgPSBudWxsOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lXG4gICAgICAgICAgICAgICAgICAgIG1vZGFsLmNsb3NlKCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSwgMTAwMCk7XG4gICAgICAgIH1cbiAgICB9XG59XG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAqLy8qIGM4IGlnbm9yZSBzdGFydCAqLy8qIGVzbGludC1kaXNhYmxlICovO2Z1bmN0aW9uIG9vX2NtKCl7dHJ5e3JldHVybiAoMCxldmFsKShcImdsb2JhbFRoaXMuX2NvbnNvbGVfbmluamFcIikgfHwgKDAsZXZhbCkoXCIvKiBodHRwczovL2dpdGh1Yi5jb20vd2FsbGFieWpzL2NvbnNvbGUtbmluamEjaG93LWRvZXMtaXQtd29yayAqLyd1c2Ugc3RyaWN0JztmdW5jdGlvbiBfMHg1ZWI3KCl7dmFyIF8weDUzMTJjYj1bJzMyNTZ3UkV3Tk8nLCduZWdhdGl2ZVplcm8nLCdzdGFydHNXaXRoJywndG9VcHBlckNhc2UnLCdORUdBVElWRV9JTkZJTklUWScsJ2RlZmF1bHRMaW1pdHMnLCdsZW5ndGgnLCdfY29ubmVjdGVkJywnNWtqY1NWeicsJ3dlYnBhY2snLCcyMTM2MDZWbmlRVk4nLCdvcmlnaW4nLCdiaWdpbnQnLCdfY29ubmVjdGluZycsJ2dldCcsJ3RoZW4nLCdTeW1ib2wnLCdNYXAnLCdpbmRleCcsJ2Z1bmNOYW1lJywncmVzZXRXaGVuUXVpZXRNcycsJ19pc01hcCcsJ3R5cGUnLCcyMjQxV2lWYVJSJywnb2JqZWN0Jywnd2FybicsJ25vZGVNb2R1bGVzJywnbm9kZScsJzE3NjcwNDA3ODYyNzInLCcxMjg0OTIwRFlRV2R1JywnX2hhc01hcE9uSXRzUGF0aCcsJ3NvcnRQcm9wcycsJ2xvZ2dlclxcXFx4MjBmYWlsZWRcXFxceDIwdG9cXFxceDIwY29ubmVjdFxcXFx4MjB0b1xcXFx4MjBob3N0LFxcXFx4MjBzZWVcXFxceDIwJywnX3NldE5vZGVMYWJlbCcsJ25vdycsJ2hvc3RuYW1lJywnUE9TSVRJVkVfSU5GSU5JVFknLCdleHByZXNzaW9uc1RvRXZhbHVhdGUnLCc0Nzg3Mzg4ZnJEWHJtJywndG90YWxTdHJMZW5ndGgnLCcnLCdyZWR1Y2VPbkNvdW50JywnYXV0b0V4cGFuZExpbWl0JywnX3dlYlNvY2tldEVycm9yRG9jc0xpbmsnLCc0OTk2NCcsJ2JhY2tncm91bmQ6XFxcXHgyMHJnYigzMCwzMCwzMCk7XFxcXHgyMGNvbG9yOlxcXFx4MjByZ2IoMjU1LDIxMyw5MiknLCdfcHJvY2Vzc1RyZWVOb2RlUmVzdWx0JywnZWRnZScsJ19jb25uZWN0QXR0ZW1wdENvdW50JywnX3dzJywnXFxcXHgyMHNlcnZlcicsJ2xvZ2dlclxcXFx4MjB3ZWJzb2NrZXRcXFxceDIwZXJyb3InLCcxNDM3NzgzYVl3Wm9BJywncmVkdWNlTGltaXRzJywndW5zaGlmdCcsJ3Vua25vd24nLCdvbmVycm9yJywncmVwbGFjZScsJ2hydGltZScsJ19IVE1MQWxsQ29sbGVjdGlvbicsJ2V4cElkJywnY29uc29sZScsJ3JlbG9hZCcsJ3Jvb3RfZXhwX2lkJywncGFyZW50JywnYWxsU3RyTGVuZ3RoJywnc3RyTGVuZ3RoJywnc2V0dGVyJywnc29ydCcsJ19jb25zb2xlX25pbmphJywnX2NhcElmU3RyaW5nJywncm9vdF9leHAnLCdyZXR1cm5cXFxceDIwaW1wb3J0KHVybC5wYXRoVG9GaWxlVVJMKHBhdGguam9pbihub2RlTW9kdWxlcyxcXFxceDIwXFxcXHgyN3dzL2luZGV4LmpzXFxcXHgyNykpLnRvU3RyaW5nKCkpOycsJ3VuZGVmaW5lZCcsJ190eXBlJywnX3BfJywnX3NvY2tldCcsJ19zZXROb2RlUXVlcnlQYXRoJywnJywnbG9nJywncG9ydCcsJ19oYXNTZXRPbkl0c1BhdGgnLCdjYXBwZWQnLCdfcF9uYW1lJywnaG9zdCcsJ3JlZHVjZWRMaW1pdHMnLCcxMjcuMC4wLjEnLCdbb2JqZWN0XFxcXHgyMFNldF0nLCdvbm1lc3NhZ2UnLCd2YWx1ZScsJ19jbGVhbk5vZGUnLCdyZXNvbHZlR2V0dGVycycsJ2xvZ2dlclxcXFx4MjBmYWlsZWRcXFxceDIwdG9cXFxceDIwY29ubmVjdFxcXFx4MjB0b1xcXFx4MjBob3N0Jywnc3Vic3RyJywncGVyZm9ybWFuY2UnLCdhdXRvRXhwYW5kUHJldmlvdXNPYmplY3RzJywncHJvdG90eXBlJywnb25vcGVuJywnX2FsbG93ZWRUb1NlbmQnLCdfZ2V0T3duUHJvcGVydHlOYW1lcycsJ190cmVlTm9kZVByb3BlcnRpZXNCZWZvcmVGdWxsVmFsdWUnLCdpbmRleE9mJywnaW1wb3J0KFxcXFx4MjdwYXRoXFxcXHgyNyknLCdzbGljZScsJ2JpbmQnLCdfdHJlZU5vZGVQcm9wZXJ0aWVzQWZ0ZXJGdWxsVmFsdWUnLCdjb25zdHJ1Y3RvcicsJ1tvYmplY3RcXFxceDIwRGF0ZV0nLCdwZXJMb2dwb2ludCcsJ3BvcCcsJ19zZXROb2RlRXhwYW5kYWJsZVN0YXRlJywnJWNcXFxceDIwQ29uc29sZVxcXFx4MjBOaW5qYVxcXFx4MjBleHRlbnNpb25cXFxceDIwaXNcXFxceDIwY29ubmVjdGVkXFxcXHgyMHRvXFxcXHgyMCcsJ2NhbGwnLCdudWxsJywnY3VycmVudCcsJ3NlcmlhbGl6ZScsJ3JlYWR5U3RhdGUnLCdbb2JqZWN0XFxcXHgyMEJpZ0ludF0nLCdfZ2V0T3duUHJvcGVydHlTeW1ib2xzJywnX2lzU2V0JywnMTA3ODA4NUFGc3JvVCcsJ2F1dG9FeHBhbmQnLCdjb3VudCcsJ3RyYWNlJywndmFsdWVPZicsJ2lzRXhwcmVzc2lvblRvRXZhbHVhdGUnLCdfYWxsb3dlZFRvQ29ubmVjdE9uU2VuZCcsJ3RpbWUnLCd0b0xvd2VyQ2FzZScsJ2dhdGV3YXkuZG9ja2VyLmludGVybmFsJywncGF0aCcsJ2hpdHMnLCdyZXNvbHZlJywnX2FkZGl0aW9uYWxNZXRhZGF0YScsJ2Zyb21DaGFyQ29kZScsJ3N0YWNrJyxbXFxcImxvY2FsaG9zdFxcXCIsXFxcIjEyNy4wLjAuMVxcXCIsXFxcImV4YW1wbGUuY3lwcmVzcy5pb1xcXCIsXFxcIjEwLjAuMi4yXFxcIixcXFwiREVTS1RPUC1FNTFUUkw0XFxcIixcXFwiMTkyLjE2OC4xLjY2XFxcIl0sJ25leHQuanMnLCdfYWRkUHJvcGVydHknLCdfZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yJywndmVyc2lvbnMnLCdzeW1ib2wnLCdjbG9zZScsJ19xdW90ZWRSZWdFeHAnLCdtYXAnLCdTZXQnLCdkZWZhdWx0JywnTkVYVF9SVU5USU1FJywnTnVtYmVyJywnX2luTmV4dEVkZ2UnLCdhcmdzJywnX3NvcnRQcm9wcycsJ19uaW5qYUlnbm9yZU5leHRFcnJvcicsJ3NlbmQnLCdvbmNsb3NlJywncHVzaCcsJ3VucmVmJywnZXJyb3InLCdmYWlsZWRcXFxceDIwdG9cXFxceDIwY29ubmVjdFxcXFx4MjB0b1xcXFx4MjBob3N0OlxcXFx4MjAnLCczMzg0N3VvY1lWUicsJ3Byb2Nlc3MnLCdnZXRXZWJTb2NrZXRDbGFzcycsJ2F1dG9FeHBhbmRQcm9wZXJ0eUNvdW50JywnaXRlcmF0b3InLCdyZWR1Y2VQb2xpY3knLCdfaW5Ccm93c2VyJywnQ29uc29sZVxcXFx4MjBOaW5qYVxcXFx4MjBmYWlsZWRcXFxceDIwdG9cXFxceDIwc2VuZFxcXFx4MjBsb2dzLFxcXFx4MjByZXN0YXJ0aW5nXFxcXHgyMHRoZVxcXFx4MjBwcm9jZXNzXFxcXHgyMG1heVxcXFx4MjBoZWxwO1xcXFx4MjBhbHNvXFxcXHgyMHNlZVxcXFx4MjAnLCc3NzEwZGhaYW50JywndG9TdHJpbmcnLCdyb290RXhwcmVzc2lvbicsJ2FycmF5JywnZXhwbycsJ19tYXhDb25uZWN0QXR0ZW1wdENvdW50JywnY2hhckF0JywnZWxlbWVudHMnLCdldmVudFJlY2VpdmVkQ2FsbGJhY2snLCdmb3JFYWNoJywnX2Rpc3Bvc2VXZWJzb2NrZXQnLCdfb2JqZWN0VG9TdHJpbmcnLCdtb2R1bGVzJywnMS4wLjAnLCdcXFxceDIwYnJvd3NlcicsJ0Jvb2xlYW4nLCdmdW5jdGlvbicsJ19XZWJTb2NrZXQnLCdlbnYnLCdyZWR1Y2VPbkFjY3VtdWxhdGVkUHJvY2Vzc2luZ1RpbWVNcycsJ2VuZHNXaXRoJywnRXJyb3InLCdfZXh0ZW5kZWRXYXJuaW5nJywnbWF0Y2gnLCdfaXNVbmRlZmluZWQnLCdwb3NpdGl2ZUluZmluaXR5JywnX3NldE5vZGVQZXJtaXNzaW9ucycsJy4uLicsJ3VybCcsJ3Jlc2V0T25Qcm9jZXNzaW5nVGltZUF2ZXJhZ2VNcycsJ2dldHRlcicsJ25lZ2F0aXZlSW5maW5pdHknLCdfYmxhY2tsaXN0ZWRQcm9wZXJ0eScsJ19TeW1ib2wnLCduYW1lJywnb3NOYW1lJywnQnVmZmVyJywnZW11bGF0b3InLCdwZXJmX2hvb2tzJywnW29iamVjdFxcXFx4MjBBcnJheV0nLCdzdGFja1RyYWNlTGltaXQnLCdQcm9taXNlJywnX1dlYlNvY2tldENsYXNzJywnY2FwcGVkRWxlbWVudHMnLCdfaXNOZWdhdGl2ZVplcm8nLCdnbG9iYWwnLCdjYXRjaCcsJ19kYXRlVG9TdHJpbmcnLCdub0Z1bmN0aW9ucycsJ19yZWNvbm5lY3RUaW1lb3V0JywnX2Nvbm5lY3RUb0hvc3ROb3cnLCd0ZXN0JywnX3NldE5vZGVJZCcsJ3N0cmluZycsJ2ZhaWxlZFxcXFx4MjB0b1xcXFx4MjBmaW5kXFxcXHgyMGFuZFxcXFx4MjBsb2FkXFxcXHgyMFdlYlNvY2tldCcsJ19hZGRMb2FkTm9kZScsJ19zZW5kRXJyb3JNZXNzYWdlJywnbG9jYXRpb24nLCdfY29uc29sZU5pbmphQWxsb3dlZFRvU3RhcnQnLCc0T0JyaEtmJywncHJvcHMnLCdfaGFzU3ltYm9sUHJvcGVydHlPbkl0c1BhdGgnLCdsZXZlbCcsJ19pc1ByaW1pdGl2ZVR5cGUnLCdfaXNBcnJheScsJ2RvY2tlcml6ZWRBcHAnLCdpbmNsdWRlcycsJ19zZXROb2RlRXhwcmVzc2lvblBhdGgnLCdyZWFjdC1uYXRpdmUnLCdjb25jYXQnLCdjb3ZlcmFnZScsJ0hUTUxBbGxDb2xsZWN0aW9uJywnMScsJ19hdHRlbXB0VG9SZWNvbm5lY3RTaG9ydGx5JywnbWVzc2FnZScsJ3NwbGl0JywndGltZVN0YW1wJywnX2NvbnNvbGVfbmluamFfc2Vzc2lvbicsJ251bWJlcicsJ2Rpc2FibGVkVHJhY2UnLCdfcHJvcGVydHknLCdzZWVcXFxceDIwaHR0cHM6Ly90aW55dXJsLmNvbS8ydnQ4anh6d1xcXFx4MjBmb3JcXFxceDIwbW9yZVxcXFx4MjBpbmZvLicsJ19wcm9wZXJ0eU5hbWUnLCdfYWRkT2JqZWN0UHJvcGVydHknLCdkZXB0aCcsJ1N0cmluZycsJ19hZGRGdW5jdGlvbnNOb2RlJywnZGF0YScsJ19rZXlTdHJSZWdFeHAnLCdnZXRPd25Qcm9wZXJ0eVN5bWJvbHMnLCdhdXRvRXhwYW5kTWF4RGVwdGgnLCduaW5qYVN1cHByZXNzQ29uc29sZScsJ191bmRlZmluZWQnLCdXZWJTb2NrZXQnLCdlbGFwc2VkJ107XzB4NWViNz1mdW5jdGlvbigpe3JldHVybiBfMHg1MzEyY2I7fTtyZXR1cm4gXzB4NWViNygpO312YXIgXzB4NTQ4ZjBlPV8weDQ5ZGQ7KGZ1bmN0aW9uKF8weDNiOGVhMCxfMHhiMDkxMDEpe3ZhciBfMHgyNzY4NDc9XzB4NDlkZCxfMHgxMzE5OGU9XzB4M2I4ZWEwKCk7d2hpbGUoISFbXSl7dHJ5e3ZhciBfMHhlZWJiMjM9LXBhcnNlSW50KF8weDI3Njg0NygweDEzMCkpLzB4MSoocGFyc2VJbnQoXzB4Mjc2ODQ3KDB4MTMyKSkvMHgyKSstcGFyc2VJbnQoXzB4Mjc2ODQ3KDB4MTVjKSkvMHgzK3BhcnNlSW50KF8weDI3Njg0NygweDIwYSkpLzB4NCooLXBhcnNlSW50KF8weDI3Njg0NygweDFhMCkpLzB4NSkrLXBhcnNlSW50KF8weDI3Njg0NygweDE0ZSkpLzB4NitwYXJzZUludChfMHgyNzY4NDcoMHgxNDUpKS8weDcrcGFyc2VJbnQoXzB4Mjc2ODQ3KDB4MTI4KSkvMHg4KigtcGFyc2VJbnQoXzB4Mjc2ODQ3KDB4MTNmKSkvMHg5KSstcGFyc2VJbnQoXzB4Mjc2ODQ3KDB4MWNmKSkvMHhhKigtcGFyc2VJbnQoXzB4Mjc2ODQ3KDB4MWM3KSkvMHhiKTtpZihfMHhlZWJiMjM9PT1fMHhiMDkxMDEpYnJlYWs7ZWxzZSBfMHgxMzE5OGVbJ3B1c2gnXShfMHgxMzE5OGVbJ3NoaWZ0J10oKSk7fWNhdGNoKF8weDNiNDMzYil7XzB4MTMxOThlWydwdXNoJ10oXzB4MTMxOThlWydzaGlmdCddKCkpO319fShfMHg1ZWI3LDB4Njg3MTEpKTtmdW5jdGlvbiB6KF8weDMxM2IyMyxfMHgyMjlmNmMsXzB4MTFhNmZmLF8weDMyODNiZixfMHg1ZjIzMGIsXzB4MTAyMzJkKXt2YXIgXzB4YTg1OTYxPV8weDQ5ZGQsXzB4NDhkZjMxLF8weDI5MTMxNSxfMHg1NTk1NjYsXzB4MzdiNDI1O3RoaXNbXzB4YTg1OTYxKDB4MWZjKV09XzB4MzEzYjIzLHRoaXNbXzB4YTg1OTYxKDB4MTdjKV09XzB4MjI5ZjZjLHRoaXNbJ3BvcnQnXT1fMHgxMWE2ZmYsdGhpc1tfMHhhODU5NjEoMHgxNDIpXT1fMHgzMjgzYmYsdGhpc1tfMHhhODU5NjEoMHgxMGEpXT1fMHg1ZjIzMGIsdGhpc1tfMHhhODU5NjEoMHgxZDcpXT1fMHgxMDIzMmQsdGhpc1snX2FsbG93ZWRUb1NlbmQnXT0hMHgwLHRoaXNbJ19hbGxvd2VkVG9Db25uZWN0T25TZW5kJ109ITB4MCx0aGlzW18weGE4NTk2MSgweDEyZildPSEweDEsdGhpc1tfMHhhODU5NjEoMHgxMzUpXT0hMHgxLHRoaXNbXzB4YTg1OTYxKDB4MWJkKV09KChfMHgyOTEzMTU9KF8weDQ4ZGYzMT1fMHgzMTNiMjNbXzB4YTg1OTYxKDB4MWM4KV0pPT1udWxsP3ZvaWQgMHgwOl8weDQ4ZGYzMVtfMHhhODU5NjEoMHgxZTEpXSk9PW51bGw/dm9pZCAweDA6XzB4MjkxMzE1W18weGE4NTk2MSgweDFiYildKT09PV8weGE4NTk2MSgweDE1NyksdGhpc1tfMHhhODU5NjEoMHgxY2QpXT0hKChfMHgzN2I0MjU9KF8weDU1OTU2Nj10aGlzW18weGE4NTk2MSgweDFmYyldW18weGE4NTk2MSgweDFjOCldKT09bnVsbD92b2lkIDB4MDpfMHg1NTk1NjZbXzB4YTg1OTYxKDB4MWI0KV0pIT1udWxsJiZfMHgzN2I0MjVbJ25vZGUnXSkmJiF0aGlzW18weGE4NTk2MSgweDFiZCldLHRoaXNbXzB4YTg1OTYxKDB4MWY5KV09bnVsbCx0aGlzW18weGE4NTk2MSgweDE1OCldPTB4MCx0aGlzWydfbWF4Q29ubmVjdEF0dGVtcHRDb3VudCddPTB4MTQsdGhpc1snX3dlYlNvY2tldEVycm9yRG9jc0xpbmsnXT0naHR0cHM6Ly90aW55dXJsLmNvbS8zN3g4Yjc5dCcsdGhpc1snX3NlbmRFcnJvck1lc3NhZ2UnXT0odGhpc1tfMHhhODU5NjEoMHgxY2QpXT8nQ29uc29sZVxcXFx4MjBOaW5qYVxcXFx4MjBmYWlsZWRcXFxceDIwdG9cXFxceDIwc2VuZFxcXFx4MjBsb2dzLFxcXFx4MjByZWZyZXNoaW5nXFxcXHgyMHRoZVxcXFx4MjBwYWdlXFxcXHgyMG1heVxcXFx4MjBoZWxwO1xcXFx4MjBhbHNvXFxcXHgyMHNlZVxcXFx4MjAnOl8weGE4NTk2MSgweDFjZSkpK3RoaXNbJ193ZWJTb2NrZXRFcnJvckRvY3NMaW5rJ107fXpbXzB4NTQ4ZjBlKDB4MTg4KV1bXzB4NTQ4ZjBlKDB4MWM5KV09YXN5bmMgZnVuY3Rpb24oKXt2YXIgXzB4MTZkMmZjPV8weDU0OGYwZSxfMHgzMWZlY2QsXzB4MWY1YzcwO2lmKHRoaXNbXzB4MTZkMmZjKDB4MWY5KV0pcmV0dXJuIHRoaXNbXzB4MTZkMmZjKDB4MWY5KV07bGV0IF8weGZiMzZjZDtpZih0aGlzW18weDE2ZDJmYygweDFjZCldfHx0aGlzWydfaW5OZXh0RWRnZSddKV8weGZiMzZjZD10aGlzW18weDE2ZDJmYygweDFmYyldW18weDE2ZDJmYygweDEyNildO2Vsc2V7aWYoKF8weDMxZmVjZD10aGlzW18weDE2ZDJmYygweDFmYyldW18weDE2ZDJmYygweDFjOCldKSE9bnVsbCYmXzB4MzFmZWNkW18weDE2ZDJmYygweDFlMCldKV8weGZiMzZjZD0oXzB4MWY1YzcwPXRoaXNbXzB4MTZkMmZjKDB4MWZjKV1bXzB4MTZkMmZjKDB4MWM4KV0pPT1udWxsP3ZvaWQgMHgwOl8weDFmNWM3MFtfMHgxNmQyZmMoMHgxZTApXTtlbHNlIHRyeXtfMHhmYjM2Y2Q9KGF3YWl0IG5ldyBGdW5jdGlvbihfMHgxNmQyZmMoMHgxYWEpLF8weDE2ZDJmYygweDFlYiksJ25vZGVNb2R1bGVzJyxfMHgxNmQyZmMoMHgxNzApKShhd2FpdCgweDAsZXZhbCkoXzB4MTZkMmZjKDB4MThlKSksYXdhaXQoMHgwLGV2YWwpKCdpbXBvcnQoXFxcXHgyN3VybFxcXFx4MjcpJyksdGhpc1tfMHgxNmQyZmMoMHgxNDIpXSkpW18weDE2ZDJmYygweDFiYSldO31jYXRjaHt0cnl7XzB4ZmIzNmNkPXJlcXVpcmUocmVxdWlyZShfMHgxNmQyZmMoMHgxYWEpKVsnam9pbiddKHRoaXNbXzB4MTZkMmZjKDB4MTQyKV0sJ3dzJykpO31jYXRjaHt0aHJvdyBuZXcgRXJyb3IoXzB4MTZkMmZjKDB4MjA1KSk7fX19cmV0dXJuIHRoaXNbXzB4MTZkMmZjKDB4MWY5KV09XzB4ZmIzNmNkLF8weGZiMzZjZDt9LHpbXzB4NTQ4ZjBlKDB4MTg4KV1bJ19jb25uZWN0VG9Ib3N0Tm93J109ZnVuY3Rpb24oKXt2YXIgXzB4MzkzMmIzPV8weDU0OGYwZTt0aGlzW18weDM5MzJiMygweDEzNSldfHx0aGlzW18weDM5MzJiMygweDEyZildfHx0aGlzW18weDM5MzJiMygweDE1OCldPj10aGlzW18weDM5MzJiMygweDFkNCldfHwodGhpc1tfMHgzOTMyYjMoMHgxYTYpXT0hMHgxLHRoaXNbXzB4MzkzMmIzKDB4MTM1KV09ITB4MCx0aGlzWydfY29ubmVjdEF0dGVtcHRDb3VudCddKyssdGhpc1snX3dzJ109bmV3IFByb21pc2UoKF8weDIzOWRkZSxfMHgzMDlkOWEpPT57dmFyIF8weDRhNGFlYj1fMHgzOTMyYjM7dGhpc1tfMHg0YTRhZWIoMHgxYzkpXSgpW18weDRhNGFlYigweDEzNyldKF8weDIzNTc5ZD0+e3ZhciBfMHgyOWE4NGQ9XzB4NGE0YWViO2xldCBfMHg0MDE5ZjA9bmV3IF8weDIzNTc5ZCgnd3M6Ly8nKyghdGhpc1tfMHgyOWE4NGQoMHgxY2QpXSYmdGhpc1snZG9ja2VyaXplZEFwcCddP18weDI5YTg0ZCgweDFhOSk6dGhpc1snaG9zdCddKSsnOicrdGhpc1tfMHgyOWE4NGQoMHgxNzgpXSk7XzB4NDAxOWYwW18weDI5YTg0ZCgweDE2MCldPSgpPT57dmFyIF8weDRkNDU2Zj1fMHgyOWE4NGQ7dGhpc1snX2FsbG93ZWRUb1NlbmQnXT0hMHgxLHRoaXNbXzB4NGQ0NTZmKDB4MWQ5KV0oXzB4NDAxOWYwKSx0aGlzWydfYXR0ZW1wdFRvUmVjb25uZWN0U2hvcnRseSddKCksXzB4MzA5ZDlhKG5ldyBFcnJvcihfMHg0ZDQ1NmYoMHgxNWIpKSk7fSxfMHg0MDE5ZjBbJ29ub3BlbiddPSgpPT57dmFyIF8weDMzODIyNz1fMHgyOWE4NGQ7dGhpc1tfMHgzMzgyMjcoMHgxY2QpXXx8XzB4NDAxOWYwW18weDMzODIyNygweDE3NCldJiZfMHg0MDE5ZjBbXzB4MzM4MjI3KDB4MTc0KV1bJ3VucmVmJ10mJl8weDQwMTlmMFtfMHgzMzgyMjcoMHgxNzQpXVtfMHgzMzgyMjcoMHgxYzQpXSgpLF8weDIzOWRkZShfMHg0MDE5ZjApO30sXzB4NDAxOWYwW18weDI5YTg0ZCgweDFjMildPSgpPT57dmFyIF8weDQ5NGE0Yz1fMHgyOWE4NGQ7dGhpc1tfMHg0OTRhNGMoMHgxYTYpXT0hMHgwLHRoaXNbXzB4NDk0YTRjKDB4MWQ5KV0oXzB4NDAxOWYwKSx0aGlzW18weDQ5NGE0YygweDExMildKCk7fSxfMHg0MDE5ZjBbXzB4MjlhODRkKDB4MTgwKV09XzB4MzE2MGFkPT57dmFyIF8weDJiZDRiNT1fMHgyOWE4NGQ7dHJ5e2lmKCEoXzB4MzE2MGFkIT1udWxsJiZfMHgzMTYwYWRbXzB4MmJkNGI1KDB4MTIwKV0pfHwhdGhpc1tfMHgyYmQ0YjUoMHgxZDcpXSlyZXR1cm47bGV0IF8weGJkNmFmPUpTT05bJ3BhcnNlJ10oXzB4MzE2MGFkW18weDJiZDRiNSgweDEyMCldKTt0aGlzWydldmVudFJlY2VpdmVkQ2FsbGJhY2snXShfMHhiZDZhZlsnbWV0aG9kJ10sXzB4YmQ2YWZbXzB4MmJkNGI1KDB4MWJlKV0sdGhpc1snZ2xvYmFsJ10sdGhpc1tfMHgyYmQ0YjUoMHgxY2QpXSk7fWNhdGNoe319O30pW18weDRhNGFlYigweDEzNyldKF8weDFlMTE1ZD0+KHRoaXNbXzB4NGE0YWViKDB4MTJmKV09ITB4MCx0aGlzW18weDRhNGFlYigweDEzNSldPSEweDEsdGhpc1tfMHg0YTRhZWIoMHgxYTYpXT0hMHgxLHRoaXNbXzB4NGE0YWViKDB4MThhKV09ITB4MCx0aGlzWydfY29ubmVjdEF0dGVtcHRDb3VudCddPTB4MCxfMHgxZTExNWQpKVtfMHg0YTRhZWIoMHgxZmQpXShfMHgzMDcwMTY9Pih0aGlzW18weDRhNGFlYigweDEyZildPSEweDEsdGhpc1tfMHg0YTRhZWIoMHgxMzUpXT0hMHgxLGNvbnNvbGVbXzB4NGE0YWViKDB4MTQxKV0oXzB4NGE0YWViKDB4MTQ4KSt0aGlzW18weDRhNGFlYigweDE1MyldKSxfMHgzMDlkOWEobmV3IEVycm9yKF8weDRhNGFlYigweDFjNikrKF8weDMwNzAxNiYmXzB4MzA3MDE2W18weDRhNGFlYigweDExMyldKSkpKSk7fSkpO30selsncHJvdG90eXBlJ11bXzB4NTQ4ZjBlKDB4MWQ5KV09ZnVuY3Rpb24oXzB4NTgzNjMyKXt2YXIgXzB4MTNhZGM0PV8weDU0OGYwZTt0aGlzW18weDEzYWRjNCgweDEyZildPSEweDEsdGhpc1snX2Nvbm5lY3RpbmcnXT0hMHgxO3RyeXtfMHg1ODM2MzJbXzB4MTNhZGM0KDB4MWMyKV09bnVsbCxfMHg1ODM2MzJbXzB4MTNhZGM0KDB4MTYwKV09bnVsbCxfMHg1ODM2MzJbXzB4MTNhZGM0KDB4MTg5KV09bnVsbDt9Y2F0Y2h7fXRyeXtfMHg1ODM2MzJbXzB4MTNhZGM0KDB4MTljKV08MHgyJiZfMHg1ODM2MzJbXzB4MTNhZGM0KDB4MWI2KV0oKTt9Y2F0Y2h7fX0seltfMHg1NDhmMGUoMHgxODgpXVtfMHg1NDhmMGUoMHgxMTIpXT1mdW5jdGlvbigpe3ZhciBfMHg1MDM2YTU9XzB4NTQ4ZjBlO2NsZWFyVGltZW91dCh0aGlzW18weDUwMzZhNSgweDIwMCldKSwhKHRoaXNbXzB4NTAzNmE1KDB4MTU4KV0+PXRoaXNbXzB4NTAzNmE1KDB4MWQ0KV0pJiYodGhpc1tfMHg1MDM2YTUoMHgyMDApXT1zZXRUaW1lb3V0KCgpPT57dmFyIF8weDNjZjc5Nz1fMHg1MDM2YTUsXzB4MTVjMjdmO3RoaXNbXzB4M2NmNzk3KDB4MTJmKV18fHRoaXNbXzB4M2NmNzk3KDB4MTM1KV18fCh0aGlzW18weDNjZjc5NygweDIwMSldKCksKF8weDE1YzI3Zj10aGlzWydfd3MnXSk9PW51bGx8fF8weDE1YzI3ZltfMHgzY2Y3OTcoMHgxZmQpXSgoKT0+dGhpc1tfMHgzY2Y3OTcoMHgxMTIpXSgpKSk7fSwweDFmNCksdGhpc1snX3JlY29ubmVjdFRpbWVvdXQnXVsndW5yZWYnXSYmdGhpc1tfMHg1MDM2YTUoMHgyMDApXVtfMHg1MDM2YTUoMHgxYzQpXSgpKTt9LHpbXzB4NTQ4ZjBlKDB4MTg4KV1bXzB4NTQ4ZjBlKDB4MWMxKV09YXN5bmMgZnVuY3Rpb24oXzB4MzI0NmZiKXt2YXIgXzB4M2E0MWM1PV8weDU0OGYwZTt0cnl7aWYoIXRoaXNbXzB4M2E0MWM1KDB4MThhKV0pcmV0dXJuO3RoaXNbXzB4M2E0MWM1KDB4MWE2KV0mJnRoaXNbXzB4M2E0MWM1KDB4MjAxKV0oKSwoYXdhaXQgdGhpc1tfMHgzYTQxYzUoMHgxNTkpXSlbXzB4M2E0MWM1KDB4MWMxKV0oSlNPTlsnc3RyaW5naWZ5J10oXzB4MzI0NmZiKSk7fWNhdGNoKF8weDJjMDE2Mil7dGhpc1tfMHgzYTQxYzUoMHgxZTUpXT9jb25zb2xlWyd3YXJuJ10odGhpc1tfMHgzYTQxYzUoMHgyMDcpXSsnOlxcXFx4MjAnKyhfMHgyYzAxNjImJl8weDJjMDE2MltfMHgzYTQxYzUoMHgxMTMpXSkpOih0aGlzW18weDNhNDFjNSgweDFlNSldPSEweDAsY29uc29sZVtfMHgzYTQxYzUoMHgxNDEpXSh0aGlzW18weDNhNDFjNSgweDIwNyldKyc6XFxcXHgyMCcrKF8weDJjMDE2MiYmXzB4MmMwMTYyWydtZXNzYWdlJ10pLF8weDMyNDZmYikpLHRoaXNbXzB4M2E0MWM1KDB4MThhKV09ITB4MSx0aGlzW18weDNhNDFjNSgweDExMildKCk7fX07ZnVuY3Rpb24gSChfMHg3MDhmZTEsXzB4M2FkOWJiLF8weDFmMzU3YyxfMHg1YzNkNzIsXzB4NTdkYTJhLF8weDhiZmQxYyxfMHg1NDcxOTQsXzB4NDI3YWUwPW5lKXt2YXIgXzB4MzViOWNiPV8weDU0OGYwZTtsZXQgXzB4MWExYjM5PV8weDFmMzU3Y1tfMHgzNWI5Y2IoMHgxMTQpXSgnLCcpWydtYXAnXShfMHgxNzc5ZmU9Pnt2YXIgXzB4NzVlNGU1PV8weDM1YjljYixfMHgxYzEwNjYsXzB4MjdkMzMxLF8weDI4ZTFmNixfMHhiZGJhNDksXzB4NDhhMDgzLF8weDNlOWI1YyxfMHgyODIzOTIsXzB4MWZlNzg3O3RyeXtpZighXzB4NzA4ZmUxW18weDc1ZTRlNSgweDExNildKXtsZXQgXzB4Nzg2YTMyPSgoXzB4MjdkMzMxPShfMHgxYzEwNjY9XzB4NzA4ZmUxW18weDc1ZTRlNSgweDFjOCldKT09bnVsbD92b2lkIDB4MDpfMHgxYzEwNjZbXzB4NzVlNGU1KDB4MWI0KV0pPT1udWxsP3ZvaWQgMHgwOl8weDI3ZDMzMVtfMHg3NWU0ZTUoMHgxNDMpXSl8fCgoXzB4YmRiYTQ5PShfMHgyOGUxZjY9XzB4NzA4ZmUxWydwcm9jZXNzJ10pPT1udWxsP3ZvaWQgMHgwOl8weDI4ZTFmNltfMHg3NWU0ZTUoMHgxZTEpXSk9PW51bGw/dm9pZCAweDA6XzB4YmRiYTQ5W18weDc1ZTRlNSgweDFiYildKT09PV8weDc1ZTRlNSgweDE1Nyk7KF8weDU3ZGEyYT09PV8weDc1ZTRlNSgweDFiMSl8fF8weDU3ZGEyYT09PSdyZW1peCd8fF8weDU3ZGEyYT09PSdhc3Rybyd8fF8weDU3ZGEyYT09PSdhbmd1bGFyJykmJihfMHg1N2RhMmErPV8weDc4NmEzMj9fMHg3NWU0ZTUoMHgxNWEpOl8weDc1ZTRlNSgweDFkZCkpO2xldCBfMHg0YWY5YjM9Jyc7XzB4NTdkYTJhPT09XzB4NzVlNGU1KDB4MTBkKSYmKF8weDRhZjliMz0oKChfMHgyODIzOTI9KF8weDNlOWI1Yz0oXzB4NDhhMDgzPV8weDcwOGZlMVtfMHg3NWU0ZTUoMHgxZDMpXSk9PW51bGw/dm9pZCAweDA6XzB4NDhhMDgzW18weDc1ZTRlNSgweDFkYildKT09bnVsbD92b2lkIDB4MDpfMHgzZTliNWNbJ0V4cG9EZXZpY2UnXSk9PW51bGw/dm9pZCAweDA6XzB4MjgyMzkyW18weDc1ZTRlNSgweDFmMildKXx8XzB4NzVlNGU1KDB4MWY0KSlbXzB4NzVlNGU1KDB4MWE4KV0oKSxfMHg0YWY5YjMmJihfMHg1N2RhMmErPSdcXFxceDIwJytfMHg0YWY5YjMsKF8weDRhZjliMz09PSdhbmRyb2lkJ3x8XzB4NGFmOWIzPT09J2VtdWxhdG9yJyYmKChfMHgxZmU3ODc9XzB4NzA4ZmUxW18weDc1ZTRlNSgweDIwOCldKT09bnVsbD92b2lkIDB4MDpfMHgxZmU3ODdbXzB4NzVlNGU1KDB4MTRiKV0pPT09JzEwLjAuMi4yJykmJihfMHgzYWQ5YmI9JzEwLjAuMi4yJykpKSxfMHg3MDhmZTFbXzB4NzVlNGU1KDB4MTE2KV09eydpZCc6K25ldyBEYXRlKCksJ3Rvb2wnOl8weDU3ZGEyYX0sXzB4NTQ3MTk0JiZfMHg1N2RhMmEmJiFfMHg3ODZhMzImJihfMHg0YWY5YjM/Y29uc29sZVtfMHg3NWU0ZTUoMHgxNzcpXSgnQ29uc29sZVxcXFx4MjBOaW5qYVxcXFx4MjBleHRlbnNpb25cXFxceDIwaXNcXFxceDIwY29ubmVjdGVkXFxcXHgyMHRvXFxcXHgyMCcrXzB4NGFmOWIzKycsXFxcXHgyMHNlZVxcXFx4MjBodHRwczovL3Rpbnl1cmwuY29tLzJ2dDhqeHp3XFxcXHgyMGZvclxcXFx4MjBtb3JlXFxcXHgyMGluZm8uJyk6Y29uc29sZVtfMHg3NWU0ZTUoMHgxNzcpXShfMHg3NWU0ZTUoMHgxOTcpKyhfMHg1N2RhMmFbXzB4NzVlNGU1KDB4MWQ1KV0oMHgwKVtfMHg3NWU0ZTUoMHgxMmIpXSgpK18weDU3ZGEyYVsnc3Vic3RyJ10oMHgxKSkrJywnLF8weDc1ZTRlNSgweDE1NSksXzB4NzVlNGU1KDB4MTFhKSkpO31sZXQgXzB4MjI5ZDYxPW5ldyB6KF8weDcwOGZlMSxfMHgzYWQ5YmIsXzB4MTc3OWZlLF8weDVjM2Q3MixfMHg4YmZkMWMsXzB4NDI3YWUwKTtyZXR1cm4gXzB4MjI5ZDYxW18weDc1ZTRlNSgweDFjMSldW18weDc1ZTRlNSgweDE5MCldKF8weDIyOWQ2MSk7fWNhdGNoKF8weDIwN2Y2NSl7cmV0dXJuIGNvbnNvbGVbXzB4NzVlNGU1KDB4MTQxKV0oXzB4NzVlNGU1KDB4MTg0KSxfMHgyMDdmNjUmJl8weDIwN2Y2NVtfMHg3NWU0ZTUoMHgxMTMpXSksKCk9Pnt9O319KTtyZXR1cm4gXzB4M2NhMmZlPT5fMHgxYTFiMzlbJ2ZvckVhY2gnXShfMHg1NzA2Njk9Pl8weDU3MDY2OShfMHgzY2EyZmUpKTt9ZnVuY3Rpb24gbmUoXzB4ZmJhMDFiLF8weDU3OTVhYyxfMHg1MjZlNmQsXzB4MjNmMGJjKXt2YXIgXzB4ODhlODdlPV8weDU0OGYwZTtfMHgyM2YwYmMmJl8weGZiYTAxYj09PV8weDg4ZTg3ZSgweDE2NikmJl8weDUyNmU2ZFtfMHg4OGU4N2UoMHgyMDgpXVtfMHg4OGU4N2UoMHgxNjYpXSgpO31mdW5jdGlvbiBiKF8weDFjMDM1ZCl7dmFyIF8weDMzZmJiYz1fMHg1NDhmMGUsXzB4MzhlZmMzLF8weGQyYWVjOTtsZXQgXzB4MmE3NWI5PWZ1bmN0aW9uKF8weDQ0OGRiZixfMHgzYmMxMmYpe3JldHVybiBfMHgzYmMxMmYtXzB4NDQ4ZGJmO30sXzB4MjJiYjI3O2lmKF8weDFjMDM1ZFtfMHgzM2ZiYmMoMHgxODYpXSlfMHgyMmJiMjc9ZnVuY3Rpb24oKXt2YXIgXzB4NTMxMGUwPV8weDMzZmJiYztyZXR1cm4gXzB4MWMwMzVkW18weDUzMTBlMCgweDE4NildW18weDUzMTBlMCgweDE0YSldKCk7fTtlbHNle2lmKF8weDFjMDM1ZFtfMHgzM2ZiYmMoMHgxYzgpXSYmXzB4MWMwMzVkWydwcm9jZXNzJ11bXzB4MzNmYmJjKDB4MTYyKV0mJigoXzB4ZDJhZWM5PShfMHgzOGVmYzM9XzB4MWMwMzVkWydwcm9jZXNzJ10pPT1udWxsP3ZvaWQgMHgwOl8weDM4ZWZjM1tfMHgzM2ZiYmMoMHgxZTEpXSk9PW51bGw/dm9pZCAweDA6XzB4ZDJhZWM5W18weDMzZmJiYygweDFiYildKSE9PV8weDMzZmJiYygweDE1NykpXzB4MjJiYjI3PWZ1bmN0aW9uKCl7dmFyIF8weDRlOTA5Mz1fMHgzM2ZiYmM7cmV0dXJuIF8weDFjMDM1ZFsncHJvY2VzcyddW18weDRlOTA5MygweDE2MildKCk7fSxfMHgyYTc1Yjk9ZnVuY3Rpb24oXzB4M2M3NmQ4LF8weDUyNzI3Mil7cmV0dXJuIDB4M2U4KihfMHg1MjcyNzJbMHgwXS1fMHgzYzc2ZDhbMHgwXSkrKF8weDUyNzI3MlsweDFdLV8weDNjNzZkOFsweDFdKS8weGY0MjQwO307ZWxzZSB0cnl7bGV0IHtwZXJmb3JtYW5jZTpfMHgzZDY4MzF9PXJlcXVpcmUoXzB4MzNmYmJjKDB4MWY1KSk7XzB4MjJiYjI3PWZ1bmN0aW9uKCl7cmV0dXJuIF8weDNkNjgzMVsnbm93J10oKTt9O31jYXRjaHtfMHgyMmJiMjc9ZnVuY3Rpb24oKXtyZXR1cm4rbmV3IERhdGUoKTt9O319cmV0dXJueydlbGFwc2VkJzpfMHgyYTc1YjksJ3RpbWVTdGFtcCc6XzB4MjJiYjI3LCdub3cnOigpPT5EYXRlWydub3cnXSgpfTt9ZnVuY3Rpb24gWChfMHgzNzU5YzIsXzB4MzI3ZjYwLF8weDRlZjg0Zil7dmFyIF8weDNjMzFhYz1fMHg1NDhmMGUsXzB4YTkyZWZlLF8weDNkZTY3ZixfMHg4ZWNlMWEsXzB4MTY5NTlkLF8weDVjOTNiZixfMHgzYmE0Y2YsXzB4NDFmMzUxO2lmKF8weDM3NTljMltfMHgzYzMxYWMoMHgyMDkpXSE9PXZvaWQgMHgwKXJldHVybiBfMHgzNzU5YzJbXzB4M2MzMWFjKDB4MjA5KV07bGV0IF8weDU0NzRiOD0oKF8weDNkZTY3Zj0oXzB4YTkyZWZlPV8weDM3NTljMltfMHgzYzMxYWMoMHgxYzgpXSk9PW51bGw/dm9pZCAweDA6XzB4YTkyZWZlW18weDNjMzFhYygweDFiNCldKT09bnVsbD92b2lkIDB4MDpfMHgzZGU2N2ZbXzB4M2MzMWFjKDB4MTQzKV0pfHwoKF8weDE2OTU5ZD0oXzB4OGVjZTFhPV8weDM3NTljMltfMHgzYzMxYWMoMHgxYzgpXSk9PW51bGw/dm9pZCAweDA6XzB4OGVjZTFhWydlbnYnXSk9PW51bGw/dm9pZCAweDA6XzB4MTY5NTlkW18weDNjMzFhYygweDFiYildKT09PV8weDNjMzFhYygweDE1NyksXzB4MmU1MDg2PSEhKF8weDRlZjg0Zj09PV8weDNjMzFhYygweDEwZCkmJigoXzB4NWM5M2JmPV8weDM3NTljMltfMHgzYzMxYWMoMHgxZDMpXSk9PW51bGw/dm9pZCAweDA6XzB4NWM5M2JmWydtb2R1bGVzJ10pKTtmdW5jdGlvbiBfMHgxNjViZjYoXzB4MzI3ZDVhKXt2YXIgXzB4MjE5OGZmPV8weDNjMzFhYztpZihfMHgzMjdkNWFbXzB4MjE5OGZmKDB4MTJhKV0oJy8nKSYmXzB4MzI3ZDVhW18weDIxOThmZigweDFlMyldKCcvJykpe2xldCBfMHg0ZWU0Njk9bmV3IFJlZ0V4cChfMHgzMjdkNWFbXzB4MjE5OGZmKDB4MThmKV0oMHgxLC0weDEpKTtyZXR1cm4gXzB4MWE3NDNjPT5fMHg0ZWU0NjlbXzB4MjE5OGZmKDB4MjAyKV0oXzB4MWE3NDNjKTt9ZWxzZXtpZihfMHgzMjdkNWFbXzB4MjE5OGZmKDB4MTBiKV0oJyonKXx8XzB4MzI3ZDVhW18weDIxOThmZigweDEwYildKCc/Jykpe2xldCBfMHgzYzZmOWU9bmV3IFJlZ0V4cCgnXicrXzB4MzI3ZDVhW18weDIxOThmZigweDE2MSldKC9cXFxcLi9nLFN0cmluZ1tfMHgyMTk4ZmYoMHgxYWUpXSgweDVjKSsnLicpWydyZXBsYWNlJ10oL1xcXFwqL2csJy4qJylbXzB4MjE5OGZmKDB4MTYxKV0oL1xcXFw/L2csJy4nKStTdHJpbmdbXzB4MjE5OGZmKDB4MWFlKV0oMHgyNCkpO3JldHVybiBfMHgxZWQ3NTc9Pl8weDNjNmY5ZVtfMHgyMTk4ZmYoMHgyMDIpXShfMHgxZWQ3NTcpO31lbHNlIHJldHVybiBfMHg5MzRmMzA9Pl8weDkzNGYzMD09PV8weDMyN2Q1YTt9fWxldCBfMHgyNzZmYmM9XzB4MzI3ZjYwW18weDNjMzFhYygweDFiOCldKF8weDE2NWJmNik7cmV0dXJuIF8weDM3NTljMlsnX2NvbnNvbGVOaW5qYUFsbG93ZWRUb1N0YXJ0J109XzB4NTQ3NGI4fHwhXzB4MzI3ZjYwLCFfMHgzNzU5YzJbJ19jb25zb2xlTmluamFBbGxvd2VkVG9TdGFydCddJiYoKF8weDNiYTRjZj1fMHgzNzU5YzJbXzB4M2MzMWFjKDB4MjA4KV0pPT1udWxsP3ZvaWQgMHgwOl8weDNiYTRjZltfMHgzYzMxYWMoMHgxNGIpXSkmJihfMHgzNzU5YzJbJ19jb25zb2xlTmluamFBbGxvd2VkVG9TdGFydCddPV8weDI3NmZiY1snc29tZSddKF8weDU5M2Q2Mz0+XzB4NTkzZDYzKF8weDM3NTljMltfMHgzYzMxYWMoMHgyMDgpXVtfMHgzYzMxYWMoMHgxNGIpXSkpKSxfMHgyZTUwODYmJiFfMHgzNzU5YzJbXzB4M2MzMWFjKDB4MjA5KV0mJiEoKF8weDQxZjM1MT1fMHgzNzU5YzJbXzB4M2MzMWFjKDB4MjA4KV0pIT1udWxsJiZfMHg0MWYzNTFbXzB4M2MzMWFjKDB4MTRiKV0pJiYoXzB4Mzc1OWMyW18weDNjMzFhYygweDIwOSldPSEweDApLF8weDM3NTljMltfMHgzYzMxYWMoMHgyMDkpXTt9ZnVuY3Rpb24gSihfMHgyMDExZGYsXzB4NWFmMWM0LF8weDFjYWVlNixfMHgyYmRlOWYsXzB4M2Y4M2U3LF8weDFlODY3NSl7dmFyIF8weDE5ZmI5OT1fMHg1NDhmMGU7XzB4MjAxMWRmPV8weDIwMTFkZixfMHg1YWYxYzQ9XzB4NWFmMWM0LF8weDFjYWVlNj1fMHgxY2FlZTYsXzB4MmJkZTlmPV8weDJiZGU5ZixfMHgzZjgzZTc9XzB4M2Y4M2U3LF8weDNmODNlNz1fMHgzZjgzZTd8fHt9LF8weDNmODNlN1tfMHgxOWZiOTkoMHgxMmQpXT1fMHgzZjgzZTdbXzB4MTlmYjk5KDB4MTJkKV18fHt9LF8weDNmODNlN1tfMHgxOWZiOTkoMHgxN2QpXT1fMHgzZjgzZTdbXzB4MTlmYjk5KDB4MTdkKV18fHt9LF8weDNmODNlN1tfMHgxOWZiOTkoMHgxY2MpXT1fMHgzZjgzZTdbJ3JlZHVjZVBvbGljeSddfHx7fSxfMHgzZjgzZTdbJ3JlZHVjZVBvbGljeSddW18weDE5ZmI5OSgweDE5NCldPV8weDNmODNlN1sncmVkdWNlUG9saWN5J11bXzB4MTlmYjk5KDB4MTk0KV18fHt9LF8weDNmODNlN1tfMHgxOWZiOTkoMHgxY2MpXVtfMHgxOWZiOTkoMHgxZmMpXT1fMHgzZjgzZTdbXzB4MTlmYjk5KDB4MWNjKV1bXzB4MTlmYjk5KDB4MWZjKV18fHt9O2xldCBfMHgxMGEyNzY9eydwZXJMb2dwb2ludCc6eydyZWR1Y2VPbkNvdW50JzpfMHgzZjgzZTdbXzB4MTlmYjk5KDB4MWNjKV1bXzB4MTlmYjk5KDB4MTk0KV1bXzB4MTlmYjk5KDB4MTUxKV18fDB4MzIsJ3JlZHVjZU9uQWNjdW11bGF0ZWRQcm9jZXNzaW5nVGltZU1zJzpfMHgzZjgzZTdbJ3JlZHVjZVBvbGljeSddWydwZXJMb2dwb2ludCddW18weDE5ZmI5OSgweDFlMildfHwweDY0LCdyZXNldFdoZW5RdWlldE1zJzpfMHgzZjgzZTdbXzB4MTlmYjk5KDB4MWNjKV1bJ3BlckxvZ3BvaW50J11bXzB4MTlmYjk5KDB4MTNjKV18fDB4MWY0LCdyZXNldE9uUHJvY2Vzc2luZ1RpbWVBdmVyYWdlTXMnOl8weDNmODNlN1tfMHgxOWZiOTkoMHgxY2MpXVtfMHgxOWZiOTkoMHgxOTQpXVtfMHgxOWZiOTkoMHgxZWMpXXx8MHg2NH0sJ2dsb2JhbCc6eydyZWR1Y2VPbkNvdW50JzpfMHgzZjgzZTdbXzB4MTlmYjk5KDB4MWNjKV1bXzB4MTlmYjk5KDB4MWZjKV1bXzB4MTlmYjk5KDB4MTUxKV18fDB4M2U4LCdyZWR1Y2VPbkFjY3VtdWxhdGVkUHJvY2Vzc2luZ1RpbWVNcyc6XzB4M2Y4M2U3W18weDE5ZmI5OSgweDFjYyldW18weDE5ZmI5OSgweDFmYyldW18weDE5ZmI5OSgweDFlMildfHwweDEyYywncmVzZXRXaGVuUXVpZXRNcyc6XzB4M2Y4M2U3W18weDE5ZmI5OSgweDFjYyldW18weDE5ZmI5OSgweDFmYyldW18weDE5ZmI5OSgweDEzYyldfHwweDMyLCdyZXNldE9uUHJvY2Vzc2luZ1RpbWVBdmVyYWdlTXMnOl8weDNmODNlN1sncmVkdWNlUG9saWN5J11bXzB4MTlmYjk5KDB4MWZjKV1bJ3Jlc2V0T25Qcm9jZXNzaW5nVGltZUF2ZXJhZ2VNcyddfHwweDY0fX0sXzB4MzUyOGJiPWIoXzB4MjAxMWRmKSxfMHg1ZTc0MmI9XzB4MzUyOGJiW18weDE5ZmI5OSgweDEyNyldLF8weDFlODc3Mz1fMHgzNTI4YmJbXzB4MTlmYjk5KDB4MTE1KV07ZnVuY3Rpb24gXzB4M2I3OThjKCl7dmFyIF8weGY4OGY5ND1fMHgxOWZiOTk7dGhpc1tfMHhmODhmOTQoMHgxMjEpXT0vXig/ISg/OmRvfGlmfGlufGZvcnxsZXR8bmV3fHRyeXx2YXJ8Y2FzZXxlbHNlfGVudW18ZXZhbHxmYWxzZXxudWxsfHRoaXN8dHJ1ZXx2b2lkfHdpdGh8YnJlYWt8Y2F0Y2h8Y2xhc3N8Y29uc3R8c3VwZXJ8dGhyb3d8d2hpbGV8eWllbGR8ZGVsZXRlfGV4cG9ydHxpbXBvcnR8cHVibGljfHJldHVybnxzdGF0aWN8c3dpdGNofHR5cGVvZnxkZWZhdWx0fGV4dGVuZHN8ZmluYWxseXxwYWNrYWdlfHByaXZhdGV8Y29udGludWV8ZGVidWdnZXJ8ZnVuY3Rpb258YXJndW1lbnRzfGludGVyZmFjZXxwcm90ZWN0ZWR8aW1wbGVtZW50c3xpbnN0YW5jZW9mKSQpW18kYS16QS1aXFxcXHhBMC1cXFxcdUZGRkZdW18kYS16QS1aMC05XFxcXHhBMC1cXFxcdUZGRkZdKiQvLHRoaXNbJ19udW1iZXJSZWdFeHAnXT0vXigwfFsxLTldWzAtOV0qKSQvLHRoaXNbXzB4Zjg4Zjk0KDB4MWI3KV09LycoW15cXFxcXFxcXCddfFxcXFxcXFxcJykqJy8sdGhpc1tfMHhmODhmOTQoMHgxMjUpXT1fMHgyMDExZGZbXzB4Zjg4Zjk0KDB4MTcxKV0sdGhpc1tfMHhmODhmOTQoMHgxNjMpXT1fMHgyMDExZGZbXzB4Zjg4Zjk0KDB4MTEwKV0sdGhpc1tfMHhmODhmOTQoMHgxYjMpXT1PYmplY3RbJ2dldE93blByb3BlcnR5RGVzY3JpcHRvciddLHRoaXNbXzB4Zjg4Zjk0KDB4MThiKV09T2JqZWN0WydnZXRPd25Qcm9wZXJ0eU5hbWVzJ10sdGhpc1tfMHhmODhmOTQoMHgxZjApXT1fMHgyMDExZGZbXzB4Zjg4Zjk0KDB4MTM4KV0sdGhpc1snX3JlZ0V4cFRvU3RyaW5nJ109UmVnRXhwW18weGY4OGY5NCgweDE4OCldWyd0b1N0cmluZyddLHRoaXNbXzB4Zjg4Zjk0KDB4MWZlKV09RGF0ZVtfMHhmODhmOTQoMHgxODgpXVtfMHhmODhmOTQoMHgxZDApXTt9XzB4M2I3OThjW18weDE5ZmI5OSgweDE4OCldWydzZXJpYWxpemUnXT1mdW5jdGlvbihfMHgyMTY2MTEsXzB4NWVmZjNjLF8weDk4ZDRmNyxfMHg1OTFiZDgpe3ZhciBfMHgxN2I1MWM9XzB4MTlmYjk5LF8weDUwOTdlNj10aGlzLF8weDRkZGYxYT1fMHg5OGQ0ZjdbJ2F1dG9FeHBhbmQnXTtmdW5jdGlvbiBfMHgyY2YzOTYoXzB4YTlkNGVjLF8weDRiMzNmMyxfMHg1YmI5N2Qpe3ZhciBfMHgzZjgyYmY9XzB4NDlkZDtfMHg0YjMzZjNbXzB4M2Y4MmJmKDB4MTNlKV09XzB4M2Y4MmJmKDB4MTVmKSxfMHg0YjMzZjNbXzB4M2Y4MmJmKDB4MWM1KV09XzB4YTlkNGVjW18weDNmODJiZigweDExMyldLF8weDE1OGFkMj1fMHg1YmI5N2RbXzB4M2Y4MmJmKDB4MTQzKV1bXzB4M2Y4MmJmKDB4MTlhKV0sXzB4NWJiOTdkW18weDNmODJiZigweDE0MyldW18weDNmODJiZigweDE5YSldPV8weDRiMzNmMyxfMHg1MDk3ZTZbXzB4M2Y4MmJmKDB4MThjKV0oXzB4NGIzM2YzLF8weDViYjk3ZCk7fWxldCBfMHg0MjY4YTEsXzB4NGE4ZDIwLF8weGZiYmFlPV8weDIwMTFkZltfMHgxN2I1MWMoMHgxMjQpXTtfMHgyMDExZGZbXzB4MTdiNTFjKDB4MTI0KV09ITB4MCxfMHgyMDExZGZbXzB4MTdiNTFjKDB4MTY1KV0mJihfMHg0MjY4YTE9XzB4MjAxMWRmW18weDE3YjUxYygweDE2NSldW18weDE3YjUxYygweDFjNSldLF8weDRhOGQyMD1fMHgyMDExZGZbXzB4MTdiNTFjKDB4MTY1KV1bXzB4MTdiNTFjKDB4MTQxKV0sXzB4NDI2OGExJiYoXzB4MjAxMWRmW18weDE3YjUxYygweDE2NSldW18weDE3YjUxYygweDFjNSldPWZ1bmN0aW9uKCl7fSksXzB4NGE4ZDIwJiYoXzB4MjAxMWRmW18weDE3YjUxYygweDE2NSldW18weDE3YjUxYygweDE0MSldPWZ1bmN0aW9uKCl7fSkpO3RyeXt0cnl7XzB4OThkNGY3W18weDE3YjUxYygweDEwNyldKyssXzB4OThkNGY3W18weDE3YjUxYygweDFhMSldJiZfMHg5OGQ0ZjdbJ2F1dG9FeHBhbmRQcmV2aW91c09iamVjdHMnXVtfMHgxN2I1MWMoMHgxYzMpXShfMHg1ZWZmM2MpO3ZhciBfMHhhYWExMWQsXzB4NWM2M2YyLF8weDIzMWZhMixfMHgzZjAzYTYsXzB4NDRjMWE1PVtdLF8weDdlNGY0YT1bXSxfMHgzNDg1NDUsXzB4NGNjMmU5PXRoaXNbXzB4MTdiNTFjKDB4MTcyKV0oXzB4NWVmZjNjKSxfMHgxMzNhMWQ9XzB4NGNjMmU5PT09J2FycmF5JyxfMHgzNDc4ZDM9ITB4MSxfMHg0NTlkZjI9XzB4NGNjMmU5PT09J2Z1bmN0aW9uJyxfMHg0NTRkNTE9dGhpc1tfMHgxN2I1MWMoMHgxMDgpXShfMHg0Y2MyZTkpLF8weDU2MzA4ND10aGlzWydfaXNQcmltaXRpdmVXcmFwcGVyVHlwZSddKF8weDRjYzJlOSksXzB4MzIwZDNjPV8weDQ1NGQ1MXx8XzB4NTYzMDg0LF8weDU1MjliNT17fSxfMHg1NDJjZTA9MHgwLF8weDQyM2FiYj0hMHgxLF8weDE1OGFkMixfMHgxMzAxMGM9L14oKFsxLTldezF9WzAtOV0qKXwwKSQvO2lmKF8weDk4ZDRmN1tfMHgxN2I1MWMoMHgxMWQpXSl7aWYoXzB4MTMzYTFkKXtpZihfMHg1YzYzZjI9XzB4NWVmZjNjWydsZW5ndGgnXSxfMHg1YzYzZjI+XzB4OThkNGY3W18weDE3YjUxYygweDFkNildKXtmb3IoXzB4MjMxZmEyPTB4MCxfMHgzZjAzYTY9XzB4OThkNGY3WydlbGVtZW50cyddLF8weGFhYTExZD1fMHgyMzFmYTI7XzB4YWFhMTFkPF8weDNmMDNhNjtfMHhhYWExMWQrKylfMHg3ZTRmNGFbXzB4MTdiNTFjKDB4MWMzKV0oXzB4NTA5N2U2W18weDE3YjUxYygweDFiMildKF8weDQ0YzFhNSxfMHg1ZWZmM2MsXzB4NGNjMmU5LF8weGFhYTExZCxfMHg5OGQ0ZjcpKTtfMHgyMTY2MTFbXzB4MTdiNTFjKDB4MWZhKV09ITB4MDt9ZWxzZXtmb3IoXzB4MjMxZmEyPTB4MCxfMHgzZjAzYTY9XzB4NWM2M2YyLF8weGFhYTExZD1fMHgyMzFmYTI7XzB4YWFhMTFkPF8weDNmMDNhNjtfMHhhYWExMWQrKylfMHg3ZTRmNGFbXzB4MTdiNTFjKDB4MWMzKV0oXzB4NTA5N2U2W18weDE3YjUxYygweDFiMildKF8weDQ0YzFhNSxfMHg1ZWZmM2MsXzB4NGNjMmU5LF8weGFhYTExZCxfMHg5OGQ0ZjcpKTt9XzB4OThkNGY3W18weDE3YjUxYygweDFjYSldKz1fMHg3ZTRmNGFbXzB4MTdiNTFjKDB4MTJlKV07fWlmKCEoXzB4NGNjMmU5PT09XzB4MTdiNTFjKDB4MTk5KXx8XzB4NGNjMmU5PT09XzB4MTdiNTFjKDB4MTcxKSkmJiFfMHg0NTRkNTEmJl8weDRjYzJlOSE9PV8weDE3YjUxYygweDExZSkmJl8weDRjYzJlOSE9PV8weDE3YjUxYygweDFmMykmJl8weDRjYzJlOSE9PV8weDE3YjUxYygweDEzNCkpe3ZhciBfMHgxM2JkYzc9XzB4NTkxYmQ4W18weDE3YjUxYygweDIwYildfHxfMHg5OGQ0ZjdbXzB4MTdiNTFjKDB4MjBiKV07aWYodGhpc1snX2lzU2V0J10oXzB4NWVmZjNjKT8oXzB4YWFhMTFkPTB4MCxfMHg1ZWZmM2NbJ2ZvckVhY2gnXShmdW5jdGlvbihfMHg0ZTI2OGIpe3ZhciBfMHgxYWE3NmY9XzB4MTdiNTFjO2lmKF8weDU0MmNlMCsrLF8weDk4ZDRmN1snYXV0b0V4cGFuZFByb3BlcnR5Q291bnQnXSsrLF8weDU0MmNlMD5fMHgxM2JkYzcpe18weDQyM2FiYj0hMHgwO3JldHVybjt9aWYoIV8weDk4ZDRmN1tfMHgxYWE3NmYoMHgxYTUpXSYmXzB4OThkNGY3W18weDFhYTc2ZigweDFhMSldJiZfMHg5OGQ0ZjdbXzB4MWFhNzZmKDB4MWNhKV0+XzB4OThkNGY3W18weDFhYTc2ZigweDE1MildKXtfMHg0MjNhYmI9ITB4MDtyZXR1cm47fV8weDdlNGY0YVtfMHgxYWE3NmYoMHgxYzMpXShfMHg1MDk3ZTZbJ19hZGRQcm9wZXJ0eSddKF8weDQ0YzFhNSxfMHg1ZWZmM2MsXzB4MWFhNzZmKDB4MWI5KSxfMHhhYWExMWQrKyxfMHg5OGQ0ZjcsZnVuY3Rpb24oXzB4NTZhZmU4KXtyZXR1cm4gZnVuY3Rpb24oKXtyZXR1cm4gXzB4NTZhZmU4O307fShfMHg0ZTI2OGIpKSk7fSkpOnRoaXNbXzB4MTdiNTFjKDB4MTNkKV0oXzB4NWVmZjNjKSYmXzB4NWVmZjNjW18weDE3YjUxYygweDFkOCldKGZ1bmN0aW9uKF8weDRiNDM2OCxfMHg0YTVjY2Upe3ZhciBfMHgzZjk5OTM9XzB4MTdiNTFjO2lmKF8weDU0MmNlMCsrLF8weDk4ZDRmN1snYXV0b0V4cGFuZFByb3BlcnR5Q291bnQnXSsrLF8weDU0MmNlMD5fMHgxM2JkYzcpe18weDQyM2FiYj0hMHgwO3JldHVybjt9aWYoIV8weDk4ZDRmN1tfMHgzZjk5OTMoMHgxYTUpXSYmXzB4OThkNGY3W18weDNmOTk5MygweDFhMSldJiZfMHg5OGQ0ZjdbJ2F1dG9FeHBhbmRQcm9wZXJ0eUNvdW50J10+XzB4OThkNGY3W18weDNmOTk5MygweDE1MildKXtfMHg0MjNhYmI9ITB4MDtyZXR1cm47fXZhciBfMHhhYjc5MWI9XzB4NGE1Y2NlWyd0b1N0cmluZyddKCk7XzB4YWI3OTFiW18weDNmOTk5MygweDEyZSldPjB4NjQmJihfMHhhYjc5MWI9XzB4YWI3OTFiWydzbGljZSddKDB4MCwweDY0KStfMHgzZjk5OTMoMHgxZWEpKSxfMHg3ZTRmNGFbXzB4M2Y5OTkzKDB4MWMzKV0oXzB4NTA5N2U2W18weDNmOTk5MygweDFiMildKF8weDQ0YzFhNSxfMHg1ZWZmM2MsXzB4M2Y5OTkzKDB4MTM5KSxfMHhhYjc5MWIsXzB4OThkNGY3LGZ1bmN0aW9uKF8weDI0NjBjYSl7cmV0dXJuIGZ1bmN0aW9uKCl7cmV0dXJuIF8weDI0NjBjYTt9O30oXzB4NGI0MzY4KSkpO30pLCFfMHgzNDc4ZDMpe3RyeXtmb3IoXzB4MzQ4NTQ1IGluIF8weDVlZmYzYylpZighKF8weDEzM2ExZCYmXzB4MTMwMTBjWyd0ZXN0J10oXzB4MzQ4NTQ1KSkmJiF0aGlzW18weDE3YjUxYygweDFlZildKF8weDVlZmYzYyxfMHgzNDg1NDUsXzB4OThkNGY3KSl7aWYoXzB4NTQyY2UwKyssXzB4OThkNGY3W18weDE3YjUxYygweDFjYSldKyssXzB4NTQyY2UwPl8weDEzYmRjNyl7XzB4NDIzYWJiPSEweDA7YnJlYWs7fWlmKCFfMHg5OGQ0ZjdbXzB4MTdiNTFjKDB4MWE1KV0mJl8weDk4ZDRmN1tfMHgxN2I1MWMoMHgxYTEpXSYmXzB4OThkNGY3W18weDE3YjUxYygweDFjYSldPl8weDk4ZDRmN1tfMHgxN2I1MWMoMHgxNTIpXSl7XzB4NDIzYWJiPSEweDA7YnJlYWs7fV8weDdlNGY0YVtfMHgxN2I1MWMoMHgxYzMpXShfMHg1MDk3ZTZbXzB4MTdiNTFjKDB4MTFjKV0oXzB4NDRjMWE1LF8weDU1MjliNSxfMHg1ZWZmM2MsXzB4NGNjMmU5LF8weDM0ODU0NSxfMHg5OGQ0ZjcpKTt9fWNhdGNoe31pZihfMHg1NTI5YjVbJ19wX2xlbmd0aCddPSEweDAsXzB4NDU5ZGYyJiYoXzB4NTUyOWI1W18weDE3YjUxYygweDE3YildPSEweDApLCFfMHg0MjNhYmIpe3ZhciBfMHg1MTY5NTA9W11bXzB4MTdiNTFjKDB4MTBlKV0odGhpc1tfMHgxN2I1MWMoMHgxOGIpXShfMHg1ZWZmM2MpKVsnY29uY2F0J10odGhpc1tfMHgxN2I1MWMoMHgxOWUpXShfMHg1ZWZmM2MpKTtmb3IoXzB4YWFhMTFkPTB4MCxfMHg1YzYzZjI9XzB4NTE2OTUwW18weDE3YjUxYygweDEyZSldO18weGFhYTExZDxfMHg1YzYzZjI7XzB4YWFhMTFkKyspaWYoXzB4MzQ4NTQ1PV8weDUxNjk1MFtfMHhhYWExMWRdLCEoXzB4MTMzYTFkJiZfMHgxMzAxMGNbXzB4MTdiNTFjKDB4MjAyKV0oXzB4MzQ4NTQ1Wyd0b1N0cmluZyddKCkpKSYmIXRoaXNbXzB4MTdiNTFjKDB4MWVmKV0oXzB4NWVmZjNjLF8weDM0ODU0NSxfMHg5OGQ0ZjcpJiYhXzB4NTUyOWI1W3R5cGVvZiBfMHgzNDg1NDUhPV8weDE3YjUxYygweDFiNSk/XzB4MTdiNTFjKDB4MTczKStfMHgzNDg1NDVbJ3RvU3RyaW5nJ10oKTpfMHgzNDg1NDVdKXtpZihfMHg1NDJjZTArKyxfMHg5OGQ0ZjdbXzB4MTdiNTFjKDB4MWNhKV0rKyxfMHg1NDJjZTA+XzB4MTNiZGM3KXtfMHg0MjNhYmI9ITB4MDticmVhazt9aWYoIV8weDk4ZDRmN1snaXNFeHByZXNzaW9uVG9FdmFsdWF0ZSddJiZfMHg5OGQ0ZjdbXzB4MTdiNTFjKDB4MWExKV0mJl8weDk4ZDRmN1tfMHgxN2I1MWMoMHgxY2EpXT5fMHg5OGQ0ZjdbXzB4MTdiNTFjKDB4MTUyKV0pe18weDQyM2FiYj0hMHgwO2JyZWFrO31fMHg3ZTRmNGFbXzB4MTdiNTFjKDB4MWMzKV0oXzB4NTA5N2U2W18weDE3YjUxYygweDExYyldKF8weDQ0YzFhNSxfMHg1NTI5YjUsXzB4NWVmZjNjLF8weDRjYzJlOSxfMHgzNDg1NDUsXzB4OThkNGY3KSk7fX19fX1pZihfMHgyMTY2MTFbJ3R5cGUnXT1fMHg0Y2MyZTksXzB4MzIwZDNjPyhfMHgyMTY2MTFbXzB4MTdiNTFjKDB4MTgxKV09XzB4NWVmZjNjW18weDE3YjUxYygweDFhNCldKCksdGhpc1tfMHgxN2I1MWMoMHgxNmUpXShfMHg0Y2MyZTksXzB4MjE2NjExLF8weDk4ZDRmNyxfMHg1OTFiZDgpKTpfMHg0Y2MyZTk9PT0nZGF0ZSc/XzB4MjE2NjExW18weDE3YjUxYygweDE4MSldPXRoaXNbXzB4MTdiNTFjKDB4MWZlKV1bXzB4MTdiNTFjKDB4MTk4KV0oXzB4NWVmZjNjKTpfMHg0Y2MyZTk9PT1fMHgxN2I1MWMoMHgxMzQpP18weDIxNjYxMVsndmFsdWUnXT1fMHg1ZWZmM2NbXzB4MTdiNTFjKDB4MWQwKV0oKTpfMHg0Y2MyZTk9PT0nUmVnRXhwJz9fMHgyMTY2MTFbXzB4MTdiNTFjKDB4MTgxKV09dGhpc1snX3JlZ0V4cFRvU3RyaW5nJ11bXzB4MTdiNTFjKDB4MTk4KV0oXzB4NWVmZjNjKTpfMHg0Y2MyZTk9PT1fMHgxN2I1MWMoMHgxYjUpJiZ0aGlzW18weDE3YjUxYygweDFmMCldP18weDIxNjYxMVtfMHgxN2I1MWMoMHgxODEpXT10aGlzW18weDE3YjUxYygweDFmMCldW18weDE3YjUxYygweDE4OCldW18weDE3YjUxYygweDFkMCldW18weDE3YjUxYygweDE5OCldKF8weDVlZmYzYyk6IV8weDk4ZDRmN1tfMHgxN2I1MWMoMHgxMWQpXSYmIShfMHg0Y2MyZTk9PT1fMHgxN2I1MWMoMHgxOTkpfHxfMHg0Y2MyZTk9PT0ndW5kZWZpbmVkJykmJihkZWxldGUgXzB4MjE2NjExWyd2YWx1ZSddLF8weDIxNjYxMVtfMHgxN2I1MWMoMHgxN2EpXT0hMHgwKSxfMHg0MjNhYmImJihfMHgyMTY2MTFbJ2NhcHBlZFByb3BzJ109ITB4MCksXzB4MTU4YWQyPV8weDk4ZDRmN1tfMHgxN2I1MWMoMHgxNDMpXVsnY3VycmVudCddLF8weDk4ZDRmN1tfMHgxN2I1MWMoMHgxNDMpXVtfMHgxN2I1MWMoMHgxOWEpXT1fMHgyMTY2MTEsdGhpc1tfMHgxN2I1MWMoMHgxOGMpXShfMHgyMTY2MTEsXzB4OThkNGY3KSxfMHg3ZTRmNGFbXzB4MTdiNTFjKDB4MTJlKV0pe2ZvcihfMHhhYWExMWQ9MHgwLF8weDVjNjNmMj1fMHg3ZTRmNGFbXzB4MTdiNTFjKDB4MTJlKV07XzB4YWFhMTFkPF8weDVjNjNmMjtfMHhhYWExMWQrKylfMHg3ZTRmNGFbXzB4YWFhMTFkXShfMHhhYWExMWQpO31fMHg0NGMxYTVbXzB4MTdiNTFjKDB4MTJlKV0mJihfMHgyMTY2MTFbJ3Byb3BzJ109XzB4NDRjMWE1KTt9Y2F0Y2goXzB4NTg0OTY0KXtfMHgyY2YzOTYoXzB4NTg0OTY0LF8weDIxNjYxMSxfMHg5OGQ0ZjcpO310aGlzWydfYWRkaXRpb25hbE1ldGFkYXRhJ10oXzB4NWVmZjNjLF8weDIxNjYxMSksdGhpc1tfMHgxN2I1MWMoMHgxOTEpXShfMHgyMTY2MTEsXzB4OThkNGY3KSxfMHg5OGQ0ZjdbXzB4MTdiNTFjKDB4MTQzKV1bXzB4MTdiNTFjKDB4MTlhKV09XzB4MTU4YWQyLF8weDk4ZDRmN1snbGV2ZWwnXS0tLF8weDk4ZDRmN1tfMHgxN2I1MWMoMHgxYTEpXT1fMHg0ZGRmMWEsXzB4OThkNGY3WydhdXRvRXhwYW5kJ10mJl8weDk4ZDRmN1tfMHgxN2I1MWMoMHgxODcpXVtfMHgxN2I1MWMoMHgxOTUpXSgpO31maW5hbGx5e18weDQyNjhhMSYmKF8weDIwMTFkZltfMHgxN2I1MWMoMHgxNjUpXVsnZXJyb3InXT1fMHg0MjY4YTEpLF8weDRhOGQyMCYmKF8weDIwMTFkZlsnY29uc29sZSddW18weDE3YjUxYygweDE0MSldPV8weDRhOGQyMCksXzB4MjAxMWRmW18weDE3YjUxYygweDEyNCldPV8weGZiYmFlO31yZXR1cm4gXzB4MjE2NjExO30sXzB4M2I3OThjW18weDE5ZmI5OSgweDE4OCldWydfZ2V0T3duUHJvcGVydHlTeW1ib2xzJ109ZnVuY3Rpb24oXzB4NGMyOGE3KXt2YXIgXzB4ZDIxNDhkPV8weDE5ZmI5OTtyZXR1cm4gT2JqZWN0W18weGQyMTQ4ZCgweDEyMildP09iamVjdFtfMHhkMjE0OGQoMHgxMjIpXShfMHg0YzI4YTcpOltdO30sXzB4M2I3OThjWydwcm90b3R5cGUnXVtfMHgxOWZiOTkoMHgxOWYpXT1mdW5jdGlvbihfMHgyNzQzMmMpe3ZhciBfMHgxMTdmOWE9XzB4MTlmYjk5O3JldHVybiEhKF8weDI3NDMyYyYmXzB4MjAxMWRmWydTZXQnXSYmdGhpc1tfMHgxMTdmOWEoMHgxZGEpXShfMHgyNzQzMmMpPT09XzB4MTE3ZjlhKDB4MTdmKSYmXzB4Mjc0MzJjW18weDExN2Y5YSgweDFkOCldKTt9LF8weDNiNzk4Y1tfMHgxOWZiOTkoMHgxODgpXVtfMHgxOWZiOTkoMHgxZWYpXT1mdW5jdGlvbihfMHgzMjcxNzIsXzB4MWJmMDJkLF8weDY4YzUwNil7dmFyIF8weDQyZDg5NT1fMHgxOWZiOTk7aWYoIV8weDY4YzUwNltfMHg0MmQ4OTUoMHgxODMpXSl7bGV0IF8weDMxZjNjNj10aGlzW18weDQyZDg5NSgweDFiMyldKF8weDMyNzE3MixfMHgxYmYwMmQpO2lmKF8weDMxZjNjNiYmXzB4MzFmM2M2W18weDQyZDg5NSgweDEzNildKXJldHVybiEweDA7fXJldHVybiBfMHg2OGM1MDZbXzB4NDJkODk1KDB4MWZmKV0/dHlwZW9mIF8weDMyNzE3MltfMHgxYmYwMmRdPT1fMHg0MmQ4OTUoMHgxZGYpOiEweDE7fSxfMHgzYjc5OGNbJ3Byb3RvdHlwZSddW18weDE5ZmI5OSgweDE3MildPWZ1bmN0aW9uKF8weDRiNGZmNyl7dmFyIF8weDg5YTk4Nz1fMHgxOWZiOTksXzB4MmRmNDJhPScnO3JldHVybiBfMHgyZGY0MmE9dHlwZW9mIF8weDRiNGZmNyxfMHgyZGY0MmE9PT1fMHg4OWE5ODcoMHgxNDApP3RoaXNbXzB4ODlhOTg3KDB4MWRhKV0oXzB4NGI0ZmY3KT09PSdbb2JqZWN0XFxcXHgyMEFycmF5XSc/XzB4MmRmNDJhPV8weDg5YTk4NygweDFkMik6dGhpc1tfMHg4OWE5ODcoMHgxZGEpXShfMHg0YjRmZjcpPT09XzB4ODlhOTg3KDB4MTkzKT9fMHgyZGY0MmE9J2RhdGUnOnRoaXNbXzB4ODlhOTg3KDB4MWRhKV0oXzB4NGI0ZmY3KT09PV8weDg5YTk4NygweDE5ZCk/XzB4MmRmNDJhPSdiaWdpbnQnOl8weDRiNGZmNz09PW51bGw/XzB4MmRmNDJhPV8weDg5YTk4NygweDE5OSk6XzB4NGI0ZmY3W18weDg5YTk4NygweDE5MildJiYoXzB4MmRmNDJhPV8weDRiNGZmN1tfMHg4OWE5ODcoMHgxOTIpXVtfMHg4OWE5ODcoMHgxZjEpXXx8XzB4MmRmNDJhKTpfMHgyZGY0MmE9PT0ndW5kZWZpbmVkJyYmdGhpc1tfMHg4OWE5ODcoMHgxNjMpXSYmXzB4NGI0ZmY3IGluc3RhbmNlb2YgdGhpc1snX0hUTUxBbGxDb2xsZWN0aW9uJ10mJihfMHgyZGY0MmE9J0hUTUxBbGxDb2xsZWN0aW9uJyksXzB4MmRmNDJhO30sXzB4M2I3OThjW18weDE5ZmI5OSgweDE4OCldWydfb2JqZWN0VG9TdHJpbmcnXT1mdW5jdGlvbihfMHg0ZWE0YTMpe3ZhciBfMHhlNjVhYzI9XzB4MTlmYjk5O3JldHVybiBPYmplY3RbXzB4ZTY1YWMyKDB4MTg4KV1bXzB4ZTY1YWMyKDB4MWQwKV1bJ2NhbGwnXShfMHg0ZWE0YTMpO30sXzB4M2I3OThjWydwcm90b3R5cGUnXVtfMHgxOWZiOTkoMHgxMDgpXT1mdW5jdGlvbihfMHg0ODYxODYpe3ZhciBfMHg1OWRlMTg9XzB4MTlmYjk5O3JldHVybiBfMHg0ODYxODY9PT0nYm9vbGVhbid8fF8weDQ4NjE4Nj09PV8weDU5ZGUxOCgweDIwNCl8fF8weDQ4NjE4Nj09PSdudW1iZXInO30sXzB4M2I3OThjW18weDE5ZmI5OSgweDE4OCldWydfaXNQcmltaXRpdmVXcmFwcGVyVHlwZSddPWZ1bmN0aW9uKF8weDU3YjUzZil7dmFyIF8weDNkNDA0Yz1fMHgxOWZiOTk7cmV0dXJuIF8weDU3YjUzZj09PV8weDNkNDA0YygweDFkZSl8fF8weDU3YjUzZj09PSdTdHJpbmcnfHxfMHg1N2I1M2Y9PT1fMHgzZDQwNGMoMHgxYmMpO30sXzB4M2I3OThjWydwcm90b3R5cGUnXVtfMHgxOWZiOTkoMHgxYjIpXT1mdW5jdGlvbihfMHg1MWQ3ZTksXzB4MzZmZmY5LF8weDUzOGQwYyxfMHgzMmRkYmUsXzB4MTBlY2FkLF8weDZkYjExNil7dmFyIF8weDMyN2ZlZT10aGlzO3JldHVybiBmdW5jdGlvbihfMHg1ZjIxMmEpe3ZhciBfMHg0NTc3NmE9XzB4NDlkZCxfMHg0ODBkMWU9XzB4MTBlY2FkW18weDQ1Nzc2YSgweDE0MyldW18weDQ1Nzc2YSgweDE5YSldLF8weDIyNzBiNj1fMHgxMGVjYWRbJ25vZGUnXVsnaW5kZXgnXSxfMHgzMjQyYTk9XzB4MTBlY2FkWydub2RlJ11bJ3BhcmVudCddO18weDEwZWNhZFtfMHg0NTc3NmEoMHgxNDMpXVtfMHg0NTc3NmEoMHgxNjgpXT1fMHg0ODBkMWUsXzB4MTBlY2FkW18weDQ1Nzc2YSgweDE0MyldW18weDQ1Nzc2YSgweDEzYSldPXR5cGVvZiBfMHgzMmRkYmU9PSdudW1iZXInP18weDMyZGRiZTpfMHg1ZjIxMmEsXzB4NTFkN2U5W18weDQ1Nzc2YSgweDFjMyldKF8weDMyN2ZlZVtfMHg0NTc3NmEoMHgxMTkpXShfMHgzNmZmZjksXzB4NTM4ZDBjLF8weDMyZGRiZSxfMHgxMGVjYWQsXzB4NmRiMTE2KSksXzB4MTBlY2FkWydub2RlJ11bXzB4NDU3NzZhKDB4MTY4KV09XzB4MzI0MmE5LF8weDEwZWNhZFsnbm9kZSddW18weDQ1Nzc2YSgweDEzYSldPV8weDIyNzBiNjt9O30sXzB4M2I3OThjW18weDE5ZmI5OSgweDE4OCldW18weDE5ZmI5OSgweDExYyldPWZ1bmN0aW9uKF8weDRmZmYyNCxfMHhmMDYwY2QsXzB4MzViOTY5LF8weDUyZWViMSxfMHg0NmMyMGUsXzB4MmUwOGE3LF8weDM4OGM1ZCl7dmFyIF8weDExZjBhNz1fMHgxOWZiOTksXzB4MjYxYjJjPXRoaXM7cmV0dXJuIF8weGYwNjBjZFt0eXBlb2YgXzB4NDZjMjBlIT1fMHgxMWYwYTcoMHgxYjUpP18weDExZjBhNygweDE3MykrXzB4NDZjMjBlW18weDExZjBhNygweDFkMCldKCk6XzB4NDZjMjBlXT0hMHgwLGZ1bmN0aW9uKF8weDNhNDc1ZSl7dmFyIF8weDJmNWQzMT1fMHgxMWYwYTcsXzB4MmI5ZDZjPV8weDJlMDhhN1tfMHgyZjVkMzEoMHgxNDMpXVsnY3VycmVudCddLF8weDRiMjQ4Yj1fMHgyZTA4YTdbXzB4MmY1ZDMxKDB4MTQzKV1bXzB4MmY1ZDMxKDB4MTNhKV0sXzB4YmVkODI5PV8weDJlMDhhN1snbm9kZSddWydwYXJlbnQnXTtfMHgyZTA4YTdbXzB4MmY1ZDMxKDB4MTQzKV1bXzB4MmY1ZDMxKDB4MTY4KV09XzB4MmI5ZDZjLF8weDJlMDhhN1tfMHgyZjVkMzEoMHgxNDMpXVtfMHgyZjVkMzEoMHgxM2EpXT1fMHgzYTQ3NWUsXzB4NGZmZjI0W18weDJmNWQzMSgweDFjMyldKF8weDI2MWIyY1tfMHgyZjVkMzEoMHgxMTkpXShfMHgzNWI5NjksXzB4NTJlZWIxLF8weDQ2YzIwZSxfMHgyZTA4YTcsXzB4Mzg4YzVkKSksXzB4MmUwOGE3W18weDJmNWQzMSgweDE0MyldW18weDJmNWQzMSgweDE2OCldPV8weGJlZDgyOSxfMHgyZTA4YTdbXzB4MmY1ZDMxKDB4MTQzKV1bXzB4MmY1ZDMxKDB4MTNhKV09XzB4NGIyNDhiO307fSxfMHgzYjc5OGNbXzB4MTlmYjk5KDB4MTg4KV1bXzB4MTlmYjk5KDB4MTE5KV09ZnVuY3Rpb24oXzB4MWJmNDlmLF8weDEwYWM5NixfMHg1N2RmYTYsXzB4ZWU3MzIyLF8weDU5OGMzZil7dmFyIF8weDMyNjQ4Nj1fMHgxOWZiOTksXzB4NTdmZDU1PXRoaXM7XzB4NTk4YzNmfHwoXzB4NTk4YzNmPWZ1bmN0aW9uKF8weDQ2YjQ2OSxfMHg1NWMzNmQpe3JldHVybiBfMHg0NmI0NjlbXzB4NTVjMzZkXTt9KTt2YXIgXzB4NDMzMWJhPV8weDU3ZGZhNltfMHgzMjY0ODYoMHgxZDApXSgpLF8weDU4ZGIyZj1fMHhlZTczMjJbXzB4MzI2NDg2KDB4MTRkKV18fHt9LF8weDU2ZmJjMD1fMHhlZTczMjJbXzB4MzI2NDg2KDB4MTFkKV0sXzB4MjhhODk1PV8weGVlNzMyMlsnaXNFeHByZXNzaW9uVG9FdmFsdWF0ZSddO3RyeXt2YXIgXzB4NGQzMzU0PXRoaXNbXzB4MzI2NDg2KDB4MTNkKV0oXzB4MWJmNDlmKSxfMHg0Zjg3MDk9XzB4NDMzMWJhO18weDRkMzM1NCYmXzB4NGY4NzA5WzB4MF09PT0nXFxcXHgyNycmJihfMHg0Zjg3MDk9XzB4NGY4NzA5W18weDMyNjQ4NigweDE4NSldKDB4MSxfMHg0Zjg3MDlbXzB4MzI2NDg2KDB4MTJlKV0tMHgyKSk7dmFyIF8weDE1NDgxZT1fMHhlZTczMjJbXzB4MzI2NDg2KDB4MTRkKV09XzB4NThkYjJmW18weDMyNjQ4NigweDE3MykrXzB4NGY4NzA5XTtfMHgxNTQ4MWUmJihfMHhlZTczMjJbXzB4MzI2NDg2KDB4MTFkKV09XzB4ZWU3MzIyW18weDMyNjQ4NigweDExZCldKzB4MSksXzB4ZWU3MzIyW18weDMyNjQ4NigweDFhNSldPSEhXzB4MTU0ODFlO3ZhciBfMHgzYTYxZDk9dHlwZW9mIF8weDU3ZGZhNj09XzB4MzI2NDg2KDB4MWI1KSxfMHgxZTE3OTI9eyduYW1lJzpfMHgzYTYxZDl8fF8weDRkMzM1ND9fMHg0MzMxYmE6dGhpc1tfMHgzMjY0ODYoMHgxMWIpXShfMHg0MzMxYmEpfTtpZihfMHgzYTYxZDkmJihfMHgxZTE3OTJbJ3N5bWJvbCddPSEweDApLCEoXzB4MTBhYzk2PT09J2FycmF5J3x8XzB4MTBhYzk2PT09XzB4MzI2NDg2KDB4MWU0KSkpe3ZhciBfMHg0NTAzYTA9dGhpc1tfMHgzMjY0ODYoMHgxYjMpXShfMHgxYmY0OWYsXzB4NTdkZmE2KTtpZihfMHg0NTAzYTAmJihfMHg0NTAzYTBbJ3NldCddJiYoXzB4MWUxNzkyW18weDMyNjQ4NigweDE2YildPSEweDApLF8weDQ1MDNhMFtfMHgzMjY0ODYoMHgxMzYpXSYmIV8weDE1NDgxZSYmIV8weGVlNzMyMltfMHgzMjY0ODYoMHgxODMpXSkpcmV0dXJuIF8weDFlMTc5MltfMHgzMjY0ODYoMHgxZWQpXT0hMHgwLHRoaXNbXzB4MzI2NDg2KDB4MTU2KV0oXzB4MWUxNzkyLF8weGVlNzMyMiksXzB4MWUxNzkyO312YXIgXzB4MzJhMzZlO3RyeXtfMHgzMmEzNmU9XzB4NTk4YzNmKF8weDFiZjQ5ZixfMHg1N2RmYTYpO31jYXRjaChfMHg0NGFhYTYpe3JldHVybiBfMHgxZTE3OTI9eyduYW1lJzpfMHg0MzMxYmEsJ3R5cGUnOl8weDMyNjQ4NigweDE1ZiksJ2Vycm9yJzpfMHg0NGFhYTZbJ21lc3NhZ2UnXX0sdGhpc1tfMHgzMjY0ODYoMHgxNTYpXShfMHgxZTE3OTIsXzB4ZWU3MzIyKSxfMHgxZTE3OTI7fXZhciBfMHgyN2VhZWM9dGhpc1tfMHgzMjY0ODYoMHgxNzIpXShfMHgzMmEzNmUpLF8weDFkZDhjZj10aGlzWydfaXNQcmltaXRpdmVUeXBlJ10oXzB4MjdlYWVjKTtpZihfMHgxZTE3OTJbXzB4MzI2NDg2KDB4MTNlKV09XzB4MjdlYWVjLF8weDFkZDhjZil0aGlzW18weDMyNjQ4NigweDE1NildKF8weDFlMTc5MixfMHhlZTczMjIsXzB4MzJhMzZlLGZ1bmN0aW9uKCl7dmFyIF8weDE0YWVjZj1fMHgzMjY0ODY7XzB4MWUxNzkyWyd2YWx1ZSddPV8weDMyYTM2ZVtfMHgxNGFlY2YoMHgxYTQpXSgpLCFfMHgxNTQ4MWUmJl8weDU3ZmQ1NVsnX2NhcElmU3RyaW5nJ10oXzB4MjdlYWVjLF8weDFlMTc5MixfMHhlZTczMjIse30pO30pO2Vsc2V7dmFyIF8weDFmZDYyNj1fMHhlZTczMjJbXzB4MzI2NDg2KDB4MWExKV0mJl8weGVlNzMyMltfMHgzMjY0ODYoMHgxMDcpXTxfMHhlZTczMjJbXzB4MzI2NDg2KDB4MTIzKV0mJl8weGVlNzMyMltfMHgzMjY0ODYoMHgxODcpXVtfMHgzMjY0ODYoMHgxOGQpXShfMHgzMmEzNmUpPDB4MCYmXzB4MjdlYWVjIT09XzB4MzI2NDg2KDB4MWRmKSYmXzB4ZWU3MzIyWydhdXRvRXhwYW5kUHJvcGVydHlDb3VudCddPF8weGVlNzMyMltfMHgzMjY0ODYoMHgxNTIpXTtfMHgxZmQ2MjZ8fF8weGVlNzMyMltfMHgzMjY0ODYoMHgxMDcpXTxfMHg1NmZiYzB8fF8weDE1NDgxZT90aGlzW18weDMyNjQ4NigweDE5YildKF8weDFlMTc5MixfMHgzMmEzNmUsXzB4ZWU3MzIyLF8weDE1NDgxZXx8e30pOnRoaXNbXzB4MzI2NDg2KDB4MTU2KV0oXzB4MWUxNzkyLF8weGVlNzMyMixfMHgzMmEzNmUsZnVuY3Rpb24oKXt2YXIgXzB4MTg3NTc2PV8weDMyNjQ4NjtfMHgyN2VhZWM9PT0nbnVsbCd8fF8weDI3ZWFlYz09PSd1bmRlZmluZWQnfHwoZGVsZXRlIF8weDFlMTc5MltfMHgxODc1NzYoMHgxODEpXSxfMHgxZTE3OTJbXzB4MTg3NTc2KDB4MTdhKV09ITB4MCk7fSk7fXJldHVybiBfMHgxZTE3OTI7fWZpbmFsbHl7XzB4ZWU3MzIyW18weDMyNjQ4NigweDE0ZCldPV8weDU4ZGIyZixfMHhlZTczMjJbXzB4MzI2NDg2KDB4MTFkKV09XzB4NTZmYmMwLF8weGVlNzMyMltfMHgzMjY0ODYoMHgxYTUpXT1fMHgyOGE4OTU7fX0sXzB4M2I3OThjW18weDE5ZmI5OSgweDE4OCldW18weDE5ZmI5OSgweDE2ZSldPWZ1bmN0aW9uKF8weDU2ZTRkNCxfMHg5NjYzYjQsXzB4NGNhOWI0LF8weDRmOGE2MSl7dmFyIF8weDI4OTI0ND1fMHgxOWZiOTksXzB4NTQzMTcwPV8weDRmOGE2MVsnc3RyTGVuZ3RoJ118fF8weDRjYTliNFsnc3RyTGVuZ3RoJ107aWYoKF8weDU2ZTRkND09PV8weDI4OTI0NCgweDIwNCl8fF8weDU2ZTRkND09PV8weDI4OTI0NCgweDExZSkpJiZfMHg5NjYzYjRbXzB4Mjg5MjQ0KDB4MTgxKV0pe2xldCBfMHgyYjk3ODE9XzB4OTY2M2I0W18weDI4OTI0NCgweDE4MSldW18weDI4OTI0NCgweDEyZSldO18weDRjYTliNFtfMHgyODkyNDQoMHgxNjkpXSs9XzB4MmI5NzgxLF8weDRjYTliNFtfMHgyODkyNDQoMHgxNjkpXT5fMHg0Y2E5YjRbXzB4Mjg5MjQ0KDB4MTRmKV0/KF8weDk2NjNiNFtfMHgyODkyNDQoMHgxN2EpXT0nJyxkZWxldGUgXzB4OTY2M2I0W18weDI4OTI0NCgweDE4MSldKTpfMHgyYjk3ODE+XzB4NTQzMTcwJiYoXzB4OTY2M2I0W18weDI4OTI0NCgweDE3YSldPV8weDk2NjNiNFtfMHgyODkyNDQoMHgxODEpXVsnc3Vic3RyJ10oMHgwLF8weDU0MzE3MCksZGVsZXRlIF8weDk2NjNiNFtfMHgyODkyNDQoMHgxODEpXSk7fX0sXzB4M2I3OThjWydwcm90b3R5cGUnXVtfMHgxOWZiOTkoMHgxM2QpXT1mdW5jdGlvbihfMHgyMGUyNDIpe3ZhciBfMHgyMmJjMTU9XzB4MTlmYjk5O3JldHVybiEhKF8weDIwZTI0MiYmXzB4MjAxMWRmW18weDIyYmMxNSgweDEzOSldJiZ0aGlzW18weDIyYmMxNSgweDFkYSldKF8weDIwZTI0Mik9PT0nW29iamVjdFxcXFx4MjBNYXBdJyYmXzB4MjBlMjQyW18weDIyYmMxNSgweDFkOCldKTt9LF8weDNiNzk4Y1tfMHgxOWZiOTkoMHgxODgpXVtfMHgxOWZiOTkoMHgxMWIpXT1mdW5jdGlvbihfMHg1MTQwNWUpe3ZhciBfMHgzMzk3NTM9XzB4MTlmYjk5O2lmKF8weDUxNDA1ZVtfMHgzMzk3NTMoMHgxZTYpXSgvXlxcXFxkKyQvKSlyZXR1cm4gXzB4NTE0MDVlO3ZhciBfMHhhMzI4MTU7dHJ5e18weGEzMjgxNT1KU09OWydzdHJpbmdpZnknXSgnJytfMHg1MTQwNWUpO31jYXRjaHtfMHhhMzI4MTU9J1xcXFx4MjInK3RoaXNbXzB4MzM5NzUzKDB4MWRhKV0oXzB4NTE0MDVlKSsnXFxcXHgyMic7fXJldHVybiBfMHhhMzI4MTVbXzB4MzM5NzUzKDB4MWU2KV0oL15cXFwiKFthLXpBLVpfXVthLXpBLVpfMC05XSopXFxcIiQvKT9fMHhhMzI4MTU9XzB4YTMyODE1W18weDMzOTc1MygweDE4NSldKDB4MSxfMHhhMzI4MTVbJ2xlbmd0aCddLTB4Mik6XzB4YTMyODE1PV8weGEzMjgxNVtfMHgzMzk3NTMoMHgxNjEpXSgvJy9nLCdcXFxceDVjXFxcXHgyNycpW18weDMzOTc1MygweDE2MSldKC9cXFxcXFxcXFxcXCIvZywnXFxcXHgyMicpW18weDMzOTc1MygweDE2MSldKC8oXlxcXCJ8XFxcIiQpL2csJ1xcXFx4MjcnKSxfMHhhMzI4MTU7fSxfMHgzYjc5OGNbXzB4MTlmYjk5KDB4MTg4KV1bJ19wcm9jZXNzVHJlZU5vZGVSZXN1bHQnXT1mdW5jdGlvbihfMHgxOWFhNmMsXzB4MTViZmQ2LF8weDU3ZGU0NixfMHgxN2UwZDUpe3ZhciBfMHg1MTM2ZDA9XzB4MTlmYjk5O3RoaXNbJ190cmVlTm9kZVByb3BlcnRpZXNCZWZvcmVGdWxsVmFsdWUnXShfMHgxOWFhNmMsXzB4MTViZmQ2KSxfMHgxN2UwZDUmJl8weDE3ZTBkNSgpLHRoaXNbXzB4NTEzNmQwKDB4MWFkKV0oXzB4NTdkZTQ2LF8weDE5YWE2YyksdGhpc1tfMHg1MTM2ZDAoMHgxOTEpXShfMHgxOWFhNmMsXzB4MTViZmQ2KTt9LF8weDNiNzk4Y1tfMHgxOWZiOTkoMHgxODgpXVtfMHgxOWZiOTkoMHgxOGMpXT1mdW5jdGlvbihfMHgzZDFlZTcsXzB4NzBlNWVhKXt2YXIgXzB4NTQ4YmNlPV8weDE5ZmI5OTt0aGlzWydfc2V0Tm9kZUlkJ10oXzB4M2QxZWU3LF8weDcwZTVlYSksdGhpc1tfMHg1NDhiY2UoMHgxNzUpXShfMHgzZDFlZTcsXzB4NzBlNWVhKSx0aGlzWydfc2V0Tm9kZUV4cHJlc3Npb25QYXRoJ10oXzB4M2QxZWU3LF8weDcwZTVlYSksdGhpc1tfMHg1NDhiY2UoMHgxZTkpXShfMHgzZDFlZTcsXzB4NzBlNWVhKTt9LF8weDNiNzk4Y1tfMHgxOWZiOTkoMHgxODgpXVtfMHgxOWZiOTkoMHgyMDMpXT1mdW5jdGlvbihfMHgzOTI3NixfMHgyOTczZTkpe30sXzB4M2I3OThjW18weDE5ZmI5OSgweDE4OCldW18weDE5ZmI5OSgweDE3NSldPWZ1bmN0aW9uKF8weDNkNTM1OCxfMHgxY2UwYmMpe30sXzB4M2I3OThjW18weDE5ZmI5OSgweDE4OCldW18weDE5ZmI5OSgweDE0OSldPWZ1bmN0aW9uKF8weDU0NjBjNyxfMHg1NzI2ZmMpe30sXzB4M2I3OThjW18weDE5ZmI5OSgweDE4OCldW18weDE5ZmI5OSgweDFlNyldPWZ1bmN0aW9uKF8weGIxODI0Nyl7dmFyIF8weDVhOTAzOD1fMHgxOWZiOTk7cmV0dXJuIF8weGIxODI0Nz09PXRoaXNbXzB4NWE5MDM4KDB4MTI1KV07fSxfMHgzYjc5OGNbXzB4MTlmYjk5KDB4MTg4KV1bXzB4MTlmYjk5KDB4MTkxKV09ZnVuY3Rpb24oXzB4YjMzNjJmLF8weDI1NzE3MSl7dmFyIF8weDI0ZTAwMj1fMHgxOWZiOTk7dGhpc1tfMHgyNGUwMDIoMHgxNDkpXShfMHhiMzM2MmYsXzB4MjU3MTcxKSx0aGlzW18weDI0ZTAwMigweDE5NildKF8weGIzMzYyZiksXzB4MjU3MTcxW18weDI0ZTAwMigweDE0NyldJiZ0aGlzW18weDI0ZTAwMigweDFiZildKF8weGIzMzYyZiksdGhpc1tfMHgyNGUwMDIoMHgxMWYpXShfMHhiMzM2MmYsXzB4MjU3MTcxKSx0aGlzWydfYWRkTG9hZE5vZGUnXShfMHhiMzM2MmYsXzB4MjU3MTcxKSx0aGlzW18weDI0ZTAwMigweDE4MildKF8weGIzMzYyZik7fSxfMHgzYjc5OGNbXzB4MTlmYjk5KDB4MTg4KV1bXzB4MTlmYjk5KDB4MWFkKV09ZnVuY3Rpb24oXzB4MmRiZDJmLF8weDM3YzViMSl7dmFyIF8weDMyMGVlNT1fMHgxOWZiOTk7dHJ5e18weDJkYmQyZiYmdHlwZW9mIF8weDJkYmQyZltfMHgzMjBlZTUoMHgxMmUpXT09XzB4MzIwZWU1KDB4MTE3KSYmKF8weDM3YzViMVtfMHgzMjBlZTUoMHgxMmUpXT1fMHgyZGJkMmZbXzB4MzIwZWU1KDB4MTJlKV0pO31jYXRjaHt9aWYoXzB4MzdjNWIxW18weDMyMGVlNSgweDEzZSldPT09XzB4MzIwZWU1KDB4MTE3KXx8XzB4MzdjNWIxW18weDMyMGVlNSgweDEzZSldPT09XzB4MzIwZWU1KDB4MWJjKSl7aWYoaXNOYU4oXzB4MzdjNWIxWyd2YWx1ZSddKSlfMHgzN2M1YjFbJ25hbiddPSEweDAsZGVsZXRlIF8weDM3YzViMVsndmFsdWUnXTtlbHNlIHN3aXRjaChfMHgzN2M1YjFbXzB4MzIwZWU1KDB4MTgxKV0pe2Nhc2UgTnVtYmVyW18weDMyMGVlNSgweDE0YyldOl8weDM3YzViMVtfMHgzMjBlZTUoMHgxZTgpXT0hMHgwLGRlbGV0ZSBfMHgzN2M1YjFbXzB4MzIwZWU1KDB4MTgxKV07YnJlYWs7Y2FzZSBOdW1iZXJbXzB4MzIwZWU1KDB4MTJjKV06XzB4MzdjNWIxW18weDMyMGVlNSgweDFlZSldPSEweDAsZGVsZXRlIF8weDM3YzViMVtfMHgzMjBlZTUoMHgxODEpXTticmVhaztjYXNlIDB4MDp0aGlzW18weDMyMGVlNSgweDFmYildKF8weDM3YzViMVsndmFsdWUnXSkmJihfMHgzN2M1YjFbXzB4MzIwZWU1KDB4MTI5KV09ITB4MCk7YnJlYWs7fX1lbHNlIF8weDM3YzViMVtfMHgzMjBlZTUoMHgxM2UpXT09PV8weDMyMGVlNSgweDFkZikmJnR5cGVvZiBfMHgyZGJkMmZbXzB4MzIwZWU1KDB4MWYxKV09PV8weDMyMGVlNSgweDIwNCkmJl8weDJkYmQyZltfMHgzMjBlZTUoMHgxZjEpXSYmXzB4MzdjNWIxWyduYW1lJ10mJl8weDJkYmQyZlsnbmFtZSddIT09XzB4MzdjNWIxWyduYW1lJ10mJihfMHgzN2M1YjFbXzB4MzIwZWU1KDB4MTNiKV09XzB4MmRiZDJmW18weDMyMGVlNSgweDFmMSldKTt9LF8weDNiNzk4Y1tfMHgxOWZiOTkoMHgxODgpXVtfMHgxOWZiOTkoMHgxZmIpXT1mdW5jdGlvbihfMHgzZmUzY2Upe3ZhciBfMHg1YmQ5ZGQ9XzB4MTlmYjk5O3JldHVybiAweDEvXzB4M2ZlM2NlPT09TnVtYmVyW18weDViZDlkZCgweDEyYyldO30sXzB4M2I3OThjW18weDE5ZmI5OSgweDE4OCldWydfc29ydFByb3BzJ109ZnVuY3Rpb24oXzB4MzAyNjQxKXt2YXIgXzB4MjBlZWExPV8weDE5ZmI5OTshXzB4MzAyNjQxW18weDIwZWVhMSgweDIwYildfHwhXzB4MzAyNjQxW18weDIwZWVhMSgweDIwYildW18weDIwZWVhMSgweDEyZSldfHxfMHgzMDI2NDFbXzB4MjBlZWExKDB4MTNlKV09PT1fMHgyMGVlYTEoMHgxZDIpfHxfMHgzMDI2NDFbJ3R5cGUnXT09PV8weDIwZWVhMSgweDEzOSl8fF8weDMwMjY0MVsndHlwZSddPT09XzB4MjBlZWExKDB4MWI5KXx8XzB4MzAyNjQxWydwcm9wcyddW18weDIwZWVhMSgweDE2YyldKGZ1bmN0aW9uKF8weDJlM2MwZixfMHg0NjY2NzEpe3ZhciBfMHgyZGVmMTI9XzB4MjBlZWExLF8weDI5OWNkMz1fMHgyZTNjMGZbXzB4MmRlZjEyKDB4MWYxKV1bXzB4MmRlZjEyKDB4MWE4KV0oKSxfMHg1NjlhOGM9XzB4NDY2NjcxW18weDJkZWYxMigweDFmMSldWyd0b0xvd2VyQ2FzZSddKCk7cmV0dXJuIF8weDI5OWNkMzxfMHg1NjlhOGM/LTB4MTpfMHgyOTljZDM+XzB4NTY5YThjPzB4MToweDA7fSk7fSxfMHgzYjc5OGNbJ3Byb3RvdHlwZSddW18weDE5ZmI5OSgweDExZildPWZ1bmN0aW9uKF8weDFmY2U1YyxfMHg1OTYwMGIpe3ZhciBfMHgyNzI3NzU9XzB4MTlmYjk5O2lmKCEoXzB4NTk2MDBiW18weDI3Mjc3NSgweDFmZildfHwhXzB4MWZjZTVjWydwcm9wcyddfHwhXzB4MWZjZTVjW18weDI3Mjc3NSgweDIwYildW18weDI3Mjc3NSgweDEyZSldKSl7Zm9yKHZhciBfMHg1YjA2MGQ9W10sXzB4NTc2NDgyPVtdLF8weDQ2OWI4ND0weDAsXzB4MTQxOWExPV8weDFmY2U1Y1tfMHgyNzI3NzUoMHgyMGIpXVtfMHgyNzI3NzUoMHgxMmUpXTtfMHg0NjliODQ8XzB4MTQxOWExO18weDQ2OWI4NCsrKXt2YXIgXzB4NTU0ZGJjPV8weDFmY2U1Y1tfMHgyNzI3NzUoMHgyMGIpXVtfMHg0NjliODRdO18weDU1NGRiY1sndHlwZSddPT09XzB4MjcyNzc1KDB4MWRmKT9fMHg1YjA2MGRbXzB4MjcyNzc1KDB4MWMzKV0oXzB4NTU0ZGJjKTpfMHg1NzY0ODJbJ3B1c2gnXShfMHg1NTRkYmMpO31pZighKCFfMHg1NzY0ODJbJ2xlbmd0aCddfHxfMHg1YjA2MGRbXzB4MjcyNzc1KDB4MTJlKV08PTB4MSkpe18weDFmY2U1Y1tfMHgyNzI3NzUoMHgyMGIpXT1fMHg1NzY0ODI7dmFyIF8weDVhYzRkOT17J2Z1bmN0aW9uc05vZGUnOiEweDAsJ3Byb3BzJzpfMHg1YjA2MGR9O3RoaXNbJ19zZXROb2RlSWQnXShfMHg1YWM0ZDksXzB4NTk2MDBiKSx0aGlzWydfc2V0Tm9kZUxhYmVsJ10oXzB4NWFjNGQ5LF8weDU5NjAwYiksdGhpc1snX3NldE5vZGVFeHBhbmRhYmxlU3RhdGUnXShfMHg1YWM0ZDkpLHRoaXNbJ19zZXROb2RlUGVybWlzc2lvbnMnXShfMHg1YWM0ZDksXzB4NTk2MDBiKSxfMHg1YWM0ZDlbJ2lkJ10rPSdcXFxceDIwZicsXzB4MWZjZTVjW18weDI3Mjc3NSgweDIwYildW18weDI3Mjc3NSgweDE1ZSldKF8weDVhYzRkOSk7fX19LF8weDNiNzk4Y1tfMHgxOWZiOTkoMHgxODgpXVtfMHgxOWZiOTkoMHgyMDYpXT1mdW5jdGlvbihfMHg1M2JiMzQsXzB4MjNlY2YyKXt9LF8weDNiNzk4Y1sncHJvdG90eXBlJ11bXzB4MTlmYjk5KDB4MTk2KV09ZnVuY3Rpb24oXzB4NTljODdkKXt9LF8weDNiNzk4Y1tfMHgxOWZiOTkoMHgxODgpXVtfMHgxOWZiOTkoMHgxMDkpXT1mdW5jdGlvbihfMHg0ODAzODUpe3ZhciBfMHgzYjc5YjE9XzB4MTlmYjk5O3JldHVybiBBcnJheVsnaXNBcnJheSddKF8weDQ4MDM4NSl8fHR5cGVvZiBfMHg0ODAzODU9PSdvYmplY3QnJiZ0aGlzW18weDNiNzliMSgweDFkYSldKF8weDQ4MDM4NSk9PT1fMHgzYjc5YjEoMHgxZjYpO30sXzB4M2I3OThjWydwcm90b3R5cGUnXVtfMHgxOWZiOTkoMHgxZTkpXT1mdW5jdGlvbihfMHgzMjc3ZTMsXzB4MTViYzIwKXt9LF8weDNiNzk4Y1tfMHgxOWZiOTkoMHgxODgpXVsnX2NsZWFuTm9kZSddPWZ1bmN0aW9uKF8weDNkMTJkYil7dmFyIF8weDFiYjkwYz1fMHgxOWZiOTk7ZGVsZXRlIF8weDNkMTJkYltfMHgxYmI5MGMoMHgxMDYpXSxkZWxldGUgXzB4M2QxMmRiW18weDFiYjkwYygweDE3OSldLGRlbGV0ZSBfMHgzZDEyZGJbXzB4MWJiOTBjKDB4MTQ2KV07fSxfMHgzYjc5OGNbXzB4MTlmYjk5KDB4MTg4KV1bXzB4MTlmYjk5KDB4MTBjKV09ZnVuY3Rpb24oXzB4ODA0Nzg1LF8weDQ2YjA5MCl7fTtsZXQgXzB4MWFiODEyPW5ldyBfMHgzYjc5OGMoKSxfMHg0MjUzZjU9eydwcm9wcyc6XzB4M2Y4M2U3W18weDE5ZmI5OSgweDEyZCldWydwcm9wcyddfHwweDY0LCdlbGVtZW50cyc6XzB4M2Y4M2U3W18weDE5ZmI5OSgweDEyZCldW18weDE5ZmI5OSgweDFkNildfHwweDY0LCdzdHJMZW5ndGgnOl8weDNmODNlN1tfMHgxOWZiOTkoMHgxMmQpXVtfMHgxOWZiOTkoMHgxNmEpXXx8MHg0MDAqMHgzMiwndG90YWxTdHJMZW5ndGgnOl8weDNmODNlN1snZGVmYXVsdExpbWl0cyddW18weDE5ZmI5OSgweDE0ZildfHwweDQwMCoweDMyLCdhdXRvRXhwYW5kTGltaXQnOl8weDNmODNlN1tfMHgxOWZiOTkoMHgxMmQpXVtfMHgxOWZiOTkoMHgxNTIpXXx8MHgxMzg4LCdhdXRvRXhwYW5kTWF4RGVwdGgnOl8weDNmODNlN1tfMHgxOWZiOTkoMHgxMmQpXVtfMHgxOWZiOTkoMHgxMjMpXXx8MHhhfSxfMHg1Y2NmMzI9eydwcm9wcyc6XzB4M2Y4M2U3W18weDE5ZmI5OSgweDE3ZCldW18weDE5ZmI5OSgweDIwYildfHwweDUsJ2VsZW1lbnRzJzpfMHgzZjgzZTdbXzB4MTlmYjk5KDB4MTdkKV1bXzB4MTlmYjk5KDB4MWQ2KV18fDB4NSwnc3RyTGVuZ3RoJzpfMHgzZjgzZTdbJ3JlZHVjZWRMaW1pdHMnXVtfMHgxOWZiOTkoMHgxNmEpXXx8MHgxMDAsJ3RvdGFsU3RyTGVuZ3RoJzpfMHgzZjgzZTdbXzB4MTlmYjk5KDB4MTdkKV1bXzB4MTlmYjk5KDB4MTRmKV18fDB4MTAwKjB4MywnYXV0b0V4cGFuZExpbWl0JzpfMHgzZjgzZTdbXzB4MTlmYjk5KDB4MTdkKV1bXzB4MTlmYjk5KDB4MTUyKV18fDB4MWUsJ2F1dG9FeHBhbmRNYXhEZXB0aCc6XzB4M2Y4M2U3WydyZWR1Y2VkTGltaXRzJ11bJ2F1dG9FeHBhbmRNYXhEZXB0aCddfHwweDJ9O2lmKF8weDFlODY3NSl7bGV0IF8weDJmM2EzNz1fMHgxYWI4MTJbJ3NlcmlhbGl6ZSddWydiaW5kJ10oXzB4MWFiODEyKTtfMHgxYWI4MTJbXzB4MTlmYjk5KDB4MTliKV09ZnVuY3Rpb24oXzB4NGY1OGRlLF8weDI5ZDdkMCxfMHgzMGI0NTksXzB4MWY1ZmRmKXtyZXR1cm4gXzB4MmYzYTM3KF8weDRmNThkZSxfMHgxZTg2NzUoXzB4MjlkN2QwKSxfMHgzMGI0NTksXzB4MWY1ZmRmKTt9O31mdW5jdGlvbiBfMHhjNjg4ODgoXzB4NTM1MDMxLF8weDMzNDBmYyxfMHgzMzdlNjYsXzB4MjIyNDJjLF8weDEyNGJmYSxfMHg1ZjFlMWYpe3ZhciBfMHg0NmZjNWU9XzB4MTlmYjk5O2xldCBfMHg1NmZiMGMsXzB4MjZhN2M5O3RyeXtfMHgyNmE3Yzk9XzB4MWU4NzczKCksXzB4NTZmYjBjPV8weDFjYWVlNltfMHgzMzQwZmNdLCFfMHg1NmZiMGN8fF8weDI2YTdjOS1fMHg1NmZiMGNbJ3RzJ10+XzB4MTBhMjc2WydwZXJMb2dwb2ludCddW18weDQ2ZmM1ZSgweDEzYyldJiZfMHg1NmZiMGNbXzB4NDZmYzVlKDB4MWEyKV0mJl8weDU2ZmIwY1tfMHg0NmZjNWUoMHgxYTcpXS9fMHg1NmZiMGNbXzB4NDZmYzVlKDB4MWEyKV08XzB4MTBhMjc2W18weDQ2ZmM1ZSgweDE5NCldWydyZXNldE9uUHJvY2Vzc2luZ1RpbWVBdmVyYWdlTXMnXT8oXzB4MWNhZWU2W18weDMzNDBmY109XzB4NTZmYjBjPXsnY291bnQnOjB4MCwndGltZSc6MHgwLCd0cyc6XzB4MjZhN2M5fSxfMHgxY2FlZTZbJ2hpdHMnXT17fSk6XzB4MjZhN2M5LV8weDFjYWVlNltfMHg0NmZjNWUoMHgxYWIpXVsndHMnXT5fMHgxMGEyNzZbXzB4NDZmYzVlKDB4MWZjKV1bXzB4NDZmYzVlKDB4MTNjKV0mJl8weDFjYWVlNltfMHg0NmZjNWUoMHgxYWIpXVtfMHg0NmZjNWUoMHgxYTIpXSYmXzB4MWNhZWU2W18weDQ2ZmM1ZSgweDFhYildW18weDQ2ZmM1ZSgweDFhNyldL18weDFjYWVlNltfMHg0NmZjNWUoMHgxYWIpXVsnY291bnQnXTxfMHgxMGEyNzZbXzB4NDZmYzVlKDB4MWZjKV1bXzB4NDZmYzVlKDB4MWVjKV0mJihfMHgxY2FlZTZbXzB4NDZmYzVlKDB4MWFiKV09e30pO2xldCBfMHgxMzVlZWQ9W10sXzB4NGRlMDU3PV8weDU2ZmIwY1tfMHg0NmZjNWUoMHgxNWQpXXx8XzB4MWNhZWU2W18weDQ2ZmM1ZSgweDFhYildW18weDQ2ZmM1ZSgweDE1ZCldP18weDVjY2YzMjpfMHg0MjUzZjUsXzB4NWVhNDcyPV8weDU3ZGU2NT0+e3ZhciBfMHgxZTY0YTA9XzB4NDZmYzVlO2xldCBfMHgyZjFmZjk9e307cmV0dXJuIF8weDJmMWZmOVtfMHgxZTY0YTAoMHgyMGIpXT1fMHg1N2RlNjVbXzB4MWU2NGEwKDB4MjBiKV0sXzB4MmYxZmY5W18weDFlNjRhMCgweDFkNildPV8weDU3ZGU2NVsnZWxlbWVudHMnXSxfMHgyZjFmZjlbXzB4MWU2NGEwKDB4MTZhKV09XzB4NTdkZTY1W18weDFlNjRhMCgweDE2YSldLF8weDJmMWZmOVsndG90YWxTdHJMZW5ndGgnXT1fMHg1N2RlNjVbXzB4MWU2NGEwKDB4MTRmKV0sXzB4MmYxZmY5W18weDFlNjRhMCgweDE1MildPV8weDU3ZGU2NVtfMHgxZTY0YTAoMHgxNTIpXSxfMHgyZjFmZjlbJ2F1dG9FeHBhbmRNYXhEZXB0aCddPV8weDU3ZGU2NVtfMHgxZTY0YTAoMHgxMjMpXSxfMHgyZjFmZjlbXzB4MWU2NGEwKDB4MTQ3KV09ITB4MSxfMHgyZjFmZjlbJ25vRnVuY3Rpb25zJ109IV8weDVhZjFjNCxfMHgyZjFmZjlbXzB4MWU2NGEwKDB4MTFkKV09MHgxLF8weDJmMWZmOVsnbGV2ZWwnXT0weDAsXzB4MmYxZmY5W18weDFlNjRhMCgweDE2NCldPV8weDFlNjRhMCgweDE2NyksXzB4MmYxZmY5W18weDFlNjRhMCgweDFkMSldPV8weDFlNjRhMCgweDE2ZiksXzB4MmYxZmY5W18weDFlNjRhMCgweDFhMSldPSEweDAsXzB4MmYxZmY5W18weDFlNjRhMCgweDE4NyldPVtdLF8weDJmMWZmOVtfMHgxZTY0YTAoMHgxY2EpXT0weDAsXzB4MmYxZmY5WydyZXNvbHZlR2V0dGVycyddPV8weDNmODNlN1sncmVzb2x2ZUdldHRlcnMnXSxfMHgyZjFmZjlbXzB4MWU2NGEwKDB4MTY5KV09MHgwLF8weDJmMWZmOVtfMHgxZTY0YTAoMHgxNDMpXT17J2N1cnJlbnQnOnZvaWQgMHgwLCdwYXJlbnQnOnZvaWQgMHgwLCdpbmRleCc6MHgwfSxfMHgyZjFmZjk7fTtmb3IodmFyIF8weDE5YzFjZj0weDA7XzB4MTljMWNmPF8weDEyNGJmYVtfMHg0NmZjNWUoMHgxMmUpXTtfMHgxOWMxY2YrKylfMHgxMzVlZWRbXzB4NDZmYzVlKDB4MWMzKV0oXzB4MWFiODEyW18weDQ2ZmM1ZSgweDE5YildKHsndGltZU5vZGUnOl8weDUzNTAzMT09PSd0aW1lJ3x8dm9pZCAweDB9LF8weDEyNGJmYVtfMHgxOWMxY2ZdLF8weDVlYTQ3MihfMHg0ZGUwNTcpLHt9KSk7aWYoXzB4NTM1MDMxPT09J3RyYWNlJ3x8XzB4NTM1MDMxPT09XzB4NDZmYzVlKDB4MWM1KSl7bGV0IF8weDExZDRmMD1FcnJvcltfMHg0NmZjNWUoMHgxZjcpXTt0cnl7RXJyb3JbXzB4NDZmYzVlKDB4MWY3KV09MHgxLzB4MCxfMHgxMzVlZWRbXzB4NDZmYzVlKDB4MWMzKV0oXzB4MWFiODEyW18weDQ2ZmM1ZSgweDE5YildKHsnc3RhY2tOb2RlJzohMHgwfSxuZXcgRXJyb3IoKVtfMHg0NmZjNWUoMHgxYWYpXSxfMHg1ZWE0NzIoXzB4NGRlMDU3KSx7J3N0ckxlbmd0aCc6MHgxLzB4MH0pKTt9ZmluYWxseXtFcnJvcltfMHg0NmZjNWUoMHgxZjcpXT1fMHgxMWQ0ZjA7fX1yZXR1cm57J21ldGhvZCc6XzB4NDZmYzVlKDB4MTc3KSwndmVyc2lvbic6XzB4MmJkZTlmLCdhcmdzJzpbeyd0cyc6XzB4MzM3ZTY2LCdzZXNzaW9uJzpfMHgyMjI0MmMsJ2FyZ3MnOl8weDEzNWVlZCwnaWQnOl8weDMzNDBmYywnY29udGV4dCc6XzB4NWYxZTFmfV19O31jYXRjaChfMHgyOWMzMDYpe3JldHVybnsnbWV0aG9kJzpfMHg0NmZjNWUoMHgxNzcpLCd2ZXJzaW9uJzpfMHgyYmRlOWYsJ2FyZ3MnOlt7J3RzJzpfMHgzMzdlNjYsJ3Nlc3Npb24nOl8weDIyMjQyYywnYXJncyc6W3sndHlwZSc6XzB4NDZmYzVlKDB4MTVmKSwnZXJyb3InOl8weDI5YzMwNiYmXzB4MjljMzA2W18weDQ2ZmM1ZSgweDExMyldfV0sJ2lkJzpfMHgzMzQwZmMsJ2NvbnRleHQnOl8weDVmMWUxZn1dfTt9ZmluYWxseXt0cnl7aWYoXzB4NTZmYjBjJiZfMHgyNmE3Yzkpe2xldCBfMHg1MmEyN2U9XzB4MWU4NzczKCk7XzB4NTZmYjBjW18weDQ2ZmM1ZSgweDFhMildKyssXzB4NTZmYjBjW18weDQ2ZmM1ZSgweDFhNyldKz1fMHg1ZTc0MmIoXzB4MjZhN2M5LF8weDUyYTI3ZSksXzB4NTZmYjBjWyd0cyddPV8weDUyYTI3ZSxfMHgxY2FlZTZbXzB4NDZmYzVlKDB4MWFiKV1bXzB4NDZmYzVlKDB4MWEyKV0rKyxfMHgxY2FlZTZbJ2hpdHMnXVtfMHg0NmZjNWUoMHgxYTcpXSs9XzB4NWU3NDJiKF8weDI2YTdjOSxfMHg1MmEyN2UpLF8weDFjYWVlNltfMHg0NmZjNWUoMHgxYWIpXVsndHMnXT1fMHg1MmEyN2UsKF8weDU2ZmIwY1tfMHg0NmZjNWUoMHgxYTIpXT5fMHgxMGEyNzZbXzB4NDZmYzVlKDB4MTk0KV1bXzB4NDZmYzVlKDB4MTUxKV18fF8weDU2ZmIwY1sndGltZSddPl8weDEwYTI3NlsncGVyTG9ncG9pbnQnXVsncmVkdWNlT25BY2N1bXVsYXRlZFByb2Nlc3NpbmdUaW1lTXMnXSkmJihfMHg1NmZiMGNbXzB4NDZmYzVlKDB4MTVkKV09ITB4MCksKF8weDFjYWVlNltfMHg0NmZjNWUoMHgxYWIpXVtfMHg0NmZjNWUoMHgxYTIpXT5fMHgxMGEyNzZbXzB4NDZmYzVlKDB4MWZjKV1bXzB4NDZmYzVlKDB4MTUxKV18fF8weDFjYWVlNltfMHg0NmZjNWUoMHgxYWIpXVsndGltZSddPl8weDEwYTI3NlsnZ2xvYmFsJ11bXzB4NDZmYzVlKDB4MWUyKV0pJiYoXzB4MWNhZWU2W18weDQ2ZmM1ZSgweDFhYildW18weDQ2ZmM1ZSgweDE1ZCldPSEweDApO319Y2F0Y2h7fX19cmV0dXJuIF8weGM2ODg4ODt9ZnVuY3Rpb24gRyhfMHgzNTdhM2Upe3ZhciBfMHgxYzFkNWM9XzB4NTQ4ZjBlO2lmKF8weDM1N2EzZSYmdHlwZW9mIF8weDM1N2EzZT09XzB4MWMxZDVjKDB4MTQwKSYmXzB4MzU3YTNlW18weDFjMWQ1YygweDE5MildKXN3aXRjaChfMHgzNTdhM2VbJ2NvbnN0cnVjdG9yJ11bXzB4MWMxZDVjKDB4MWYxKV0pe2Nhc2UgXzB4MWMxZDVjKDB4MWY4KTpyZXR1cm4gXzB4MzU3YTNlWydoYXNPd25Qcm9wZXJ0eSddKFN5bWJvbFtfMHgxYzFkNWMoMHgxY2IpXSk/UHJvbWlzZVtfMHgxYzFkNWMoMHgxYWMpXSgpOl8weDM1N2EzZTtjYXNlJ2JvdW5kXFxcXHgyMFByb21pc2UnOnJldHVybiBQcm9taXNlW18weDFjMWQ1YygweDFhYyldKCk7fXJldHVybiBfMHgzNTdhM2U7fWZ1bmN0aW9uIF8weDQ5ZGQoXzB4NDg3OTRiLF8weDIxNTIwMSl7dmFyIF8weDVlYjc4Nz1fMHg1ZWI3KCk7cmV0dXJuIF8weDQ5ZGQ9ZnVuY3Rpb24oXzB4NDlkZDY0LF8weDViOTEzNCl7XzB4NDlkZDY0PV8weDQ5ZGQ2NC0weDEwNjt2YXIgXzB4NDczNWYwPV8weDVlYjc4N1tfMHg0OWRkNjRdO3JldHVybiBfMHg0NzM1ZjA7fSxfMHg0OWRkKF8weDQ4Nzk0YixfMHgyMTUyMDEpO30oKF8weDRhYjFjNixfMHgzNzcwYWYsXzB4M2NlMmZjLF8weDNmNmIzMixfMHg0NzhmMmMsXzB4NWJmM2QxLF8weGZlNzU0YixfMHg1YTlkNzYsXzB4MWFhYjM2LF8weDNiYzI3YyxfMHg1N2Y0ZTcsXzB4NGZhNmMzKT0+e3ZhciBfMHhmNzM1Y2U9XzB4NTQ4ZjBlO2lmKF8weDRhYjFjNlsnX2NvbnNvbGVfbmluamEnXSlyZXR1cm4gXzB4NGFiMWM2WydfY29uc29sZV9uaW5qYSddO2xldCBfMHgzMTNhOGQ9eydjb25zb2xlTG9nJzooKT0+e30sJ2NvbnNvbGVUcmFjZSc6KCk9Pnt9LCdjb25zb2xlVGltZSc6KCk9Pnt9LCdjb25zb2xlVGltZUVuZCc6KCk9Pnt9LCdhdXRvTG9nJzooKT0+e30sJ2F1dG9Mb2dNYW55JzooKT0+e30sJ2F1dG9UcmFjZU1hbnknOigpPT57fSwnY292ZXJhZ2UnOigpPT57fSwnYXV0b1RyYWNlJzooKT0+e30sJ2F1dG9UaW1lJzooKT0+e30sJ2F1dG9UaW1lRW5kJzooKT0+e319O2lmKCFYKF8weDRhYjFjNixfMHg1YTlkNzYsXzB4NDc4ZjJjKSlyZXR1cm4gXzB4NGFiMWM2W18weGY3MzVjZSgweDE2ZCldPV8weDMxM2E4ZCxfMHg0YWIxYzZbJ19jb25zb2xlX25pbmphJ107bGV0IF8weDQxOGMwMT1iKF8weDRhYjFjNiksXzB4ZDc2NzI4PV8weDQxOGMwMVtfMHhmNzM1Y2UoMHgxMjcpXSxfMHgzZTU2ZDg9XzB4NDE4YzAxW18weGY3MzVjZSgweDExNSldLF8weDNlMjM3Mz1fMHg0MThjMDFbXzB4ZjczNWNlKDB4MTRhKV0sXzB4NDhmMmFkPXsnaGl0cyc6e30sJ3RzJzp7fX0sXzB4NTA1MDY2PUooXzB4NGFiMWM2LF8weDFhYWIzNixfMHg0OGYyYWQsXzB4NWJmM2QxLF8weDRmYTZjMyxfMHg0NzhmMmM9PT0nbmV4dC5qcyc/Rzp2b2lkIDB4MCksXzB4NDhjYjE1PShfMHgxN2IwMmUsXzB4MTU0ZWYzLF8weDNhMDVhMCxfMHg0NjM2MjUsXzB4NTFkYjUyLF8weDUwNDJkOSk9Pnt2YXIgXzB4MjdkZjU3PV8weGY3MzVjZTtsZXQgXzB4MTE1OWNlPV8weDRhYjFjNlsnX2NvbnNvbGVfbmluamEnXTt0cnl7cmV0dXJuIF8weDRhYjFjNlsnX2NvbnNvbGVfbmluamEnXT1fMHgzMTNhOGQsXzB4NTA1MDY2KF8weDE3YjAyZSxfMHgxNTRlZjMsXzB4M2EwNWEwLF8weDQ2MzYyNSxfMHg1MWRiNTIsXzB4NTA0MmQ5KTt9ZmluYWxseXtfMHg0YWIxYzZbXzB4MjdkZjU3KDB4MTZkKV09XzB4MTE1OWNlO319LF8weGNjNzQxMj1fMHhhYjRiMGM9PntfMHg0OGYyYWRbJ3RzJ11bXzB4YWI0YjBjXT1fMHgzZTU2ZDgoKTt9LF8weDNhZWI5Mz0oXzB4YmUyYTlkLF8weDM3ODYyYSk9Pnt2YXIgXzB4MzBlM2NiPV8weGY3MzVjZTtsZXQgXzB4Mzc2MjdkPV8weDQ4ZjJhZFsndHMnXVtfMHgzNzg2MmFdO2lmKGRlbGV0ZSBfMHg0OGYyYWRbJ3RzJ11bXzB4Mzc4NjJhXSxfMHgzNzYyN2Qpe2xldCBfMHg0NjQ2Mzk9XzB4ZDc2NzI4KF8weDM3NjI3ZCxfMHgzZTU2ZDgoKSk7XzB4NDVmNjQ4KF8weDQ4Y2IxNShfMHgzMGUzY2IoMHgxYTcpLF8weGJlMmE5ZCxfMHgzZTIzNzMoKSxfMHg1ZWZiN2QsW18weDQ2NDYzOV0sXzB4Mzc4NjJhKSk7fX0sXzB4NWIxNzBkPV8weDRiM2ExYz0+e3ZhciBfMHg1YTQzOWI9XzB4ZjczNWNlLF8weDFiZDBkMztyZXR1cm4gXzB4NDc4ZjJjPT09XzB4NWE0MzliKDB4MWIxKSYmXzB4NGFiMWM2WydvcmlnaW4nXSYmKChfMHgxYmQwZDM9XzB4NGIzYTFjPT1udWxsP3ZvaWQgMHgwOl8weDRiM2ExY1snYXJncyddKT09bnVsbD92b2lkIDB4MDpfMHgxYmQwZDNbXzB4NWE0MzliKDB4MTJlKV0pJiYoXzB4NGIzYTFjWydhcmdzJ11bMHgwXVsnb3JpZ2luJ109XzB4NGFiMWM2W18weDVhNDM5YigweDEzMyldKSxfMHg0YjNhMWM7fTtfMHg0YWIxYzZbXzB4ZjczNWNlKDB4MTZkKV09eydjb25zb2xlTG9nJzooXzB4MWY5MmEzLF8weDNkMWIzMik9Pnt2YXIgXzB4Mzg0ZGRjPV8weGY3MzVjZTtfMHg0YWIxYzZbXzB4Mzg0ZGRjKDB4MTY1KV1bXzB4Mzg0ZGRjKDB4MTc3KV1bXzB4Mzg0ZGRjKDB4MWYxKV0hPT0nZGlzYWJsZWRMb2cnJiZfMHg0NWY2NDgoXzB4NDhjYjE1KF8weDM4NGRkYygweDE3NyksXzB4MWY5MmEzLF8weDNlMjM3MygpLF8weDVlZmI3ZCxfMHgzZDFiMzIpKTt9LCdjb25zb2xlVHJhY2UnOihfMHgxNmQ1YSxfMHgyMjM4NTgpPT57dmFyIF8weDYxNjY0ND1fMHhmNzM1Y2UsXzB4ZGY3NjI5LF8weDdlYTkyNztfMHg0YWIxYzZbXzB4NjE2NjQ0KDB4MTY1KV1bJ2xvZyddW18weDYxNjY0NCgweDFmMSldIT09XzB4NjE2NjQ0KDB4MTE4KSYmKChfMHg3ZWE5Mjc9KF8weGRmNzYyOT1fMHg0YWIxYzZbXzB4NjE2NjQ0KDB4MWM4KV0pPT1udWxsP3ZvaWQgMHgwOl8weGRmNzYyOVsndmVyc2lvbnMnXSkhPW51bGwmJl8weDdlYTkyN1tfMHg2MTY2NDQoMHgxNDMpXSYmKF8weDRhYjFjNltfMHg2MTY2NDQoMHgxYzApXT0hMHgwKSxfMHg0NWY2NDgoXzB4NWIxNzBkKF8weDQ4Y2IxNShfMHg2MTY2NDQoMHgxYTMpLF8weDE2ZDVhLF8weDNlMjM3MygpLF8weDVlZmI3ZCxfMHgyMjM4NTgpKSkpO30sJ2NvbnNvbGVFcnJvcic6KF8weDM4ZjQ3YixfMHgzNTQyOWYpPT57XzB4NGFiMWM2WydfbmluamFJZ25vcmVOZXh0RXJyb3InXT0hMHgwLF8weDQ1ZjY0OChfMHg1YjE3MGQoXzB4NDhjYjE1KCdlcnJvcicsXzB4MzhmNDdiLF8weDNlMjM3MygpLF8weDVlZmI3ZCxfMHgzNTQyOWYpKSk7fSwnY29uc29sZVRpbWUnOl8weDRjZjczNT0+e18weGNjNzQxMihfMHg0Y2Y3MzUpO30sJ2NvbnNvbGVUaW1lRW5kJzooXzB4NTY2YzQ4LF8weDM2NGVlYSk9PntfMHgzYWViOTMoXzB4MzY0ZWVhLF8weDU2NmM0OCk7fSwnYXV0b0xvZyc6KF8weDFlYjFiMSxfMHhhODEyZjIpPT57dmFyIF8weDFhY2U1MT1fMHhmNzM1Y2U7XzB4NDVmNjQ4KF8weDQ4Y2IxNShfMHgxYWNlNTEoMHgxNzcpLF8weGE4MTJmMixfMHgzZTIzNzMoKSxfMHg1ZWZiN2QsW18weDFlYjFiMV0pKTt9LCdhdXRvTG9nTWFueSc6KF8weDU2Y2E4NixfMHg0YmFjODcpPT57dmFyIF8weDMzOTRhND1fMHhmNzM1Y2U7XzB4NDVmNjQ4KF8weDQ4Y2IxNShfMHgzMzk0YTQoMHgxNzcpLF8weDU2Y2E4NixfMHgzZTIzNzMoKSxfMHg1ZWZiN2QsXzB4NGJhYzg3KSk7fSwnYXV0b1RyYWNlJzooXzB4NDE3ODQ1LF8weDE0NTQ4NCk9Pnt2YXIgXzB4MjdhZTg4PV8weGY3MzVjZTtfMHg0NWY2NDgoXzB4NWIxNzBkKF8weDQ4Y2IxNShfMHgyN2FlODgoMHgxYTMpLF8weDE0NTQ4NCxfMHgzZTIzNzMoKSxfMHg1ZWZiN2QsW18weDQxNzg0NV0pKSk7fSwnYXV0b1RyYWNlTWFueSc6KF8weGNhMzdkNyxfMHgyNjIyNDYpPT57dmFyIF8weDI2ZjkyYz1fMHhmNzM1Y2U7XzB4NDVmNjQ4KF8weDViMTcwZChfMHg0OGNiMTUoXzB4MjZmOTJjKDB4MWEzKSxfMHhjYTM3ZDcsXzB4M2UyMzczKCksXzB4NWVmYjdkLF8weDI2MjI0NikpKTt9LCdhdXRvVGltZSc6KF8weDMyNzg5YSxfMHg1OWRlYmEsXzB4Y2MxYzJjKT0+e18weGNjNzQxMihfMHhjYzFjMmMpO30sJ2F1dG9UaW1lRW5kJzooXzB4NThiZGFiLF8weDIxY2ZkNyxfMHg1MDcwMTcpPT57XzB4M2FlYjkzKF8weDIxY2ZkNyxfMHg1MDcwMTcpO30sJ2NvdmVyYWdlJzpfMHgyMzdmYjU9Pnt2YXIgXzB4NGVjNjI4PV8weGY3MzVjZTtfMHg0NWY2NDgoeydtZXRob2QnOl8weDRlYzYyOCgweDEwZiksJ3ZlcnNpb24nOl8weDViZjNkMSwnYXJncyc6W3snaWQnOl8weDIzN2ZiNX1dfSk7fX07bGV0IF8weDQ1ZjY0OD1IKF8weDRhYjFjNixfMHgzNzcwYWYsXzB4M2NlMmZjLF8weDNmNmIzMixfMHg0NzhmMmMsXzB4M2JjMjdjLF8weDU3ZjRlNyksXzB4NWVmYjdkPV8weDRhYjFjNltfMHhmNzM1Y2UoMHgxMTYpXTtyZXR1cm4gXzB4NGFiMWM2WydfY29uc29sZV9uaW5qYSddO30pKGdsb2JhbFRoaXMsXzB4NTQ4ZjBlKDB4MTdlKSxfMHg1NDhmMGUoMHgxNTQpLFxcXCJjOlxcXFxcXFxcVXNlcnNcXFxcXFxcXHNhaWRfXFxcXFxcXFwudnNjb2RlXFxcXFxcXFxleHRlbnNpb25zXFxcXFxcXFx3YWxsYWJ5anMuY29uc29sZS1uaW5qYS0xLjAuNTAxXFxcXFxcXFxub2RlX21vZHVsZXNcXFwiLF8weDU0OGYwZSgweDEzMSksXzB4NTQ4ZjBlKDB4MWRjKSxfMHg1NDhmMGUoMHgxNDQpLF8weDU0OGYwZSgweDFiMCksXzB4NTQ4ZjBlKDB4MTUwKSxfMHg1NDhmMGUoMHgxNzYpLF8weDU0OGYwZSgweDExMSkse1xcXCJyZXNvbHZlR2V0dGVyc1xcXCI6ZmFsc2UsXFxcImRlZmF1bHRMaW1pdHNcXFwiOntcXFwicHJvcHNcXFwiOjEwMCxcXFwiZWxlbWVudHNcXFwiOjEwMCxcXFwic3RyTGVuZ3RoXFxcIjo1MTIwMCxcXFwidG90YWxTdHJMZW5ndGhcXFwiOjUxMjAwLFxcXCJhdXRvRXhwYW5kTGltaXRcXFwiOjUwMDAsXFxcImF1dG9FeHBhbmRNYXhEZXB0aFxcXCI6MTB9LFxcXCJyZWR1Y2VkTGltaXRzXFxcIjp7XFxcInByb3BzXFxcIjo1LFxcXCJlbGVtZW50c1xcXCI6NSxcXFwic3RyTGVuZ3RoXFxcIjoyNTYsXFxcInRvdGFsU3RyTGVuZ3RoXFxcIjo3NjgsXFxcImF1dG9FeHBhbmRMaW1pdFxcXCI6MzAsXFxcImF1dG9FeHBhbmRNYXhEZXB0aFxcXCI6Mn0sXFxcInJlZHVjZVBvbGljeVxcXCI6e1xcXCJwZXJMb2dwb2ludFxcXCI6e1xcXCJyZWR1Y2VPbkNvdW50XFxcIjo1MCxcXFwicmVkdWNlT25BY2N1bXVsYXRlZFByb2Nlc3NpbmdUaW1lTXNcXFwiOjEwMCxcXFwicmVzZXRXaGVuUXVpZXRNc1xcXCI6NTAwLFxcXCJyZXNldE9uUHJvY2Vzc2luZ1RpbWVBdmVyYWdlTXNcXFwiOjEwMH0sXFxcImdsb2JhbFxcXCI6e1xcXCJyZWR1Y2VPbkNvdW50XFxcIjoxMDAwLFxcXCJyZWR1Y2VPbkFjY3VtdWxhdGVkUHJvY2Vzc2luZ1RpbWVNc1xcXCI6MzAwLFxcXCJyZXNldFdoZW5RdWlldE1zXFxcIjo1MCxcXFwicmVzZXRPblByb2Nlc3NpbmdUaW1lQXZlcmFnZU1zXFxcIjoxMDB9fX0pO1wiKTt9Y2F0Y2goZSl7Y29uc29sZS5lcnJvcihlKTt9fTsvKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAqL2Z1bmN0aW9uIG9vX29vKC8qKkB0eXBle2FueX0qKi9pLC8qKkB0eXBle2FueX0qKi8uLi52KXt0cnl7b29fY20oKS5jb25zb2xlTG9nKGksIHYpO31jYXRjaChlKXt9IHJldHVybiB2fTsvKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAqL2Z1bmN0aW9uIG9vX3RyKC8qKkB0eXBle2FueX0qKi9pLC8qKkB0eXBle2FueX0qKi8uLi52KXt0cnl7b29fY20oKS5jb25zb2xlVHJhY2UoaSwgdik7fWNhdGNoKGUpe30gcmV0dXJuIHZ9Oy8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICovZnVuY3Rpb24gb29fdHgoLyoqQHR5cGV7YW55fSoqL2ksLyoqQHR5cGV7YW55fSoqLy4uLnYpe3RyeXtvb19jbSgpLmNvbnNvbGVFcnJvcihpLCB2KTt9Y2F0Y2goZSl7fSByZXR1cm4gdn07LyogaXN0YW5idWwgaWdub3JlIG5leHQgKi9mdW5jdGlvbiBvb190cygvKipAdHlwZXthbnl9Kiovdil7dHJ5e29vX2NtKCkuY29uc29sZVRpbWUodik7fWNhdGNoKGUpe30gcmV0dXJuIHY7fTsvKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAqL2Z1bmN0aW9uIG9vX3RlKC8qKkB0eXBle2FueX0qKi92LCAvKipAdHlwZXthbnl9KiovaSl7dHJ5e29vX2NtKCkuY29uc29sZVRpbWVFbmQodiwgaSk7fWNhdGNoKGUpe30gcmV0dXJuIHY7fTsvKmVzbGludCB1bmljb3JuL25vLWFidXNpdmUtZXNsaW50LWRpc2FibGU6LGVzbGludC1jb21tZW50cy9kaXNhYmxlLWVuYWJsZS1wYWlyOixlc2xpbnQtY29tbWVudHMvbm8tdW5saW1pdGVkLWRpc2FibGU6LGVzbGludC1jb21tZW50cy9uby1hZ2dyZWdhdGluZy1lbmFibGU6LGVzbGludC1jb21tZW50cy9uby1kdXBsaWNhdGUtZGlzYWJsZTosZXNsaW50LWNvbW1lbnRzL25vLXVudXNlZC1kaXNhYmxlOixlc2xpbnQtY29tbWVudHMvbm8tdW51c2VkLWVuYWJsZTosKi9cbiIsImltcG9ydCB7IGlzQnJvd3NlcklFIH0gZnJvbSAnLi9pZS1oZWxwZXJzJztcblxuY29uc3QgYmFubmVyVXRpbHMgPSB7XG4gICAgZGlzcGF0Y2hQcm9kdWN0QmFubmVyRXZlbnQ6IChwcm9kdWN0QXR0cmlidXRlcykgPT4ge1xuICAgICAgICBpZiAoIXByb2R1Y3RBdHRyaWJ1dGVzLnByaWNlIHx8IGlzQnJvd3NlcklFKSByZXR1cm47XG5cbiAgICAgICAgbGV0IHByaWNlID0gMDtcblxuICAgICAgICBpZiAoIXByb2R1Y3RBdHRyaWJ1dGVzLnByaWNlLnByaWNlX3JhbmdlKSB7XG4gICAgICAgICAgICBpZiAocHJvZHVjdEF0dHJpYnV0ZXMucHJpY2Uud2l0aG91dF90YXgpIHtcbiAgICAgICAgICAgICAgICBwcmljZSA9IHByb2R1Y3RBdHRyaWJ1dGVzLnByaWNlLndpdGhvdXRfdGF4LnZhbHVlO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAocHJvZHVjdEF0dHJpYnV0ZXMucHJpY2Uud2l0aF90YXgpIHtcbiAgICAgICAgICAgICAgICBwcmljZSA9IHByb2R1Y3RBdHRyaWJ1dGVzLnByaWNlLndpdGhfdGF4LnZhbHVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZXZ0ID0gbmV3IEN1c3RvbUV2ZW50KCdiaWdjb21tZXJjZS5wcm9kdWN0cHJpY2VjaGFuZ2UnLCB7XG4gICAgICAgICAgICBkZXRhaWw6IHtcbiAgICAgICAgICAgICAgICBhbW91bnQ6IHByaWNlLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfSk7XG5cbiAgICAgICAgd2luZG93LmRpc3BhdGNoRXZlbnQoZXZ0KTtcbiAgICB9LFxufTtcblxuZXhwb3J0IGRlZmF1bHQgYmFubmVyVXRpbHM7XG4iLCJleHBvcnQgY29uc3QgaXNCcm93c2VySUUgPSAhIWRvY3VtZW50LmRvY3VtZW50TW9kZTtcblxuZXhwb3J0IGNvbnN0IGNvbnZlcnRJbnRvQXJyYXkgPSBjb2xsZWN0aW9uID0+IEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKGNvbGxlY3Rpb24pO1xuIiwiY29uc3QgY2hhbmdlV2lzaGxpc3RQYWdpbmF0aW9uTGlua3MgPSAod2lzaGxpc3RVcmwsIC4uLnBhZ2luYXRpb25JdGVtcykgPT4gJC5lYWNoKHBhZ2luYXRpb25JdGVtcywgKF8sICRpdGVtKSA9PiB7XG4gICAgY29uc3QgcGFnaW5hdGlvbkxpbmsgPSAkaXRlbS5jaGlsZHJlbignLnBhZ2luYXRpb24tbGluaycpO1xuXG4gICAgaWYgKCRpdGVtLmxlbmd0aCAmJiAhcGFnaW5hdGlvbkxpbmsuYXR0cignaHJlZicpLmluY2x1ZGVzKCdwYWdlPScpKSB7XG4gICAgICAgIGNvbnN0IHBhZ2VOdW1iZXIgPSBwYWdpbmF0aW9uTGluay5hdHRyKCdocmVmJyk7XG4gICAgICAgIHBhZ2luYXRpb25MaW5rLmF0dHIoJ2hyZWYnLCBgJHt3aXNobGlzdFVybH1wYWdlPSR7cGFnZU51bWJlcn1gKTtcbiAgICB9XG59KTtcblxuLyoqXG4gKiBoZWxwcyB0byB3aXRoZHJhdyBkaWZmZXJlbmNlcyBpbiBzdHJ1Y3R1cmVzIGFyb3VuZCB0aGUgc3RlbmNpbCByZXNvdXJjZSBwYWdpbmF0aW9uXG4gKi9cbmV4cG9ydCBjb25zdCB3aXNobGlzdFBhZ2luYXRvckhlbHBlciA9ICgpID0+IHtcbiAgICBjb25zdCAkcGFnaW5hdGlvbkxpc3QgPSAkKCcucGFnaW5hdGlvbi1saXN0Jyk7XG5cbiAgICBpZiAoISRwYWdpbmF0aW9uTGlzdC5sZW5ndGgpIHJldHVybjtcblxuICAgIGNvbnN0ICRuZXh0SXRlbSA9ICQoJy5wYWdpbmF0aW9uLWl0ZW0tLW5leHQnLCAkcGFnaW5hdGlvbkxpc3QpO1xuICAgIGNvbnN0ICRwcmV2SXRlbSA9ICQoJy5wYWdpbmF0aW9uLWl0ZW0tLXByZXZpb3VzJywgJHBhZ2luYXRpb25MaXN0KTtcbiAgICBjb25zdCBjdXJyZW50SHJlZiA9ICQoJ1tkYXRhLXBhZ2luYXRpb24tY3VycmVudC1wYWdlLWxpbmtdJykuYXR0cignaHJlZicpO1xuICAgIGNvbnN0IHBhcnRpYWxQYWdpbmF0aW9uVXJsID0gY3VycmVudEhyZWYuc3BsaXQoJ3BhZ2U9Jykuc2hpZnQoKTtcblxuICAgIGNoYW5nZVdpc2hsaXN0UGFnaW5hdGlvbkxpbmtzKHBhcnRpYWxQYWdpbmF0aW9uVXJsLCAkcHJldkl0ZW0sICRuZXh0SXRlbSk7XG59O1xuIiwiLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuLy8gUEFQQVRIRU1FUyBTQVJBSE1BUktFVCBDVVNUT01JWkFUSU9OOlxuLy8gLSBVc2luZyBzbGljayBjYXJvdXNlbCBmb3IgaW1hZ2UgdGh1bWJuYWlscy5cbi8vIC0gVXNpbmcgYmFndWV0dGVCb3ggZm9yIGltYWdlIGxpZ2h0Ym94LlxuLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuXG5pbXBvcnQgJCBmcm9tICdqcXVlcnknO1xuaW1wb3J0IF8gZnJvbSAnbG9kYXNoJztcbmltcG9ydCAnc2xpY2stY2Fyb3VzZWwnO1xuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGltcG9ydC9uby11bnJlc29sdmVkXG5pbXBvcnQgYmFndWV0dGVCb3ggZnJvbSAnYmFndWV0dGVib3gnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBJbWFnZUdhbGxlcnkge1xuICAgIGNvbnN0cnVjdG9yKCRnYWxsZXJ5KSB7XG4gICAgICAgIHRoaXMuJGdhbGxlcnkgPSAkZ2FsbGVyeTtcbiAgICAgICAgdGhpcy4kbWFpbkNhcm91c2VsID0gJGdhbGxlcnkuZmluZCgnW2RhdGEtaW1hZ2UtZ2FsbGVyeS1tYWluXScpO1xuICAgICAgICB0aGlzLiRuYXZDYXJvdXNlbCA9ICRnYWxsZXJ5LmZpbmQoJ1tkYXRhLWltYWdlLWdhbGxlcnktbmF2XScpO1xuICAgICAgICB0aGlzLiR2aWRlb1BsYXllciA9ICRnYWxsZXJ5LmZpbmQoJ1tkYXRhLXZpZGVvLXBsYXllcl0nKTtcbiAgICAgICAgdGhpcy4kdmlkZW9QbGF5ZXJJZnJhbWUgPSB0aGlzLiR2aWRlb1BsYXllci5maW5kKCdpZnJhbWUnKTtcblxuICAgICAgICBjb25zdCAkZGVmU2xpZGUgPSB0aGlzLiRtYWluQ2Fyb3VzZWwuZmluZCgnLnNsaWNrLWN1cnJlbnQnKTtcbiAgICAgICAgY29uc3QgZGVmU2xpZGVJZHggPSAkZGVmU2xpZGUucGFyZW50KCkuY2hpbGRyZW4oKS5pbmRleCgkZGVmU2xpZGUpO1xuXG4gICAgICAgIHRoaXMuY3VycmVudFNsaWRlSW5kZXggPSBkZWZTbGlkZUlkeCA+IC0xID8gZGVmU2xpZGVJZHggOiAwO1xuXG4gICAgICAgIGNvbnN0IHVpZCA9IF8udW5pcXVlSWQoJycpO1xuXG4gICAgICAgIGlmICh0aGlzLiRtYWluQ2Fyb3VzZWwuYXR0cignaWQnKSA9PT0gJycpIHtcbiAgICAgICAgICAgIHRoaXMuJG1haW5DYXJvdXNlbC5hdHRyKCdpZCcsIGBpbWFnZUdhbGxlcnlNYWluQ2Fyb3VzZWwke3VpZH1gKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLiRuYXZDYXJvdXNlbC5hdHRyKCdpZCcpID09PSAnJykge1xuICAgICAgICAgICAgdGhpcy4kbmF2Q2Fyb3VzZWwuYXR0cignaWQnLCBgaW1hZ2VHYWxsZXJ5TmF2Q2Fyb3VzZWwke3VpZH1gKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuYmFndWV0dGVCb3hPcHRpb25zID0ge1xuICAgICAgICAgICAgb25DaGFuZ2U6IChjdXJyZW50SW5kZXgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLnN0b3BWaWRlbygpO1xuICAgICAgICAgICAgICAgIHRoaXMuJHZpZGVvUGxheWVyLnJlbW92ZUNsYXNzKCdfYmInKTtcbiAgICAgICAgICAgICAgICB0aGlzLiRnYWxsZXJ5LnJlbW92ZUNsYXNzKCdfYmInKTtcblxuICAgICAgICAgICAgICAgIGNvbnN0IHNsaWNrID0gdGhpcy4kbWFpbkNhcm91c2VsLnNsaWNrKCdnZXRTbGljaycpO1xuICAgICAgICAgICAgICAgIGNvbnN0ICRhID0gJChzbGljay4kc2xpZGVzW2N1cnJlbnRJbmRleF0pLmZpbmQoJ1tkYXRhLXZpZGVvLWlkXScpXG4gICAgICAgICAgICAgICAgICAgIC5jbG9uZShmYWxzZSlcbiAgICAgICAgICAgICAgICAgICAgLm9uKCdjbGljaycsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLiRnYWxsZXJ5LmFkZENsYXNzKCdfYmInKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuJHZpZGVvUGxheWVyLmFkZENsYXNzKCdfYmInKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc2hvd1ZpZGVvKCQoZXZlbnQuY3VycmVudFRhcmdldCkuZGF0YSgndmlkZW9VcmwnKSk7XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIGlmICgkYS5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0ICRmaWd1cmUgPSAkKCcjYmFndWV0dGVCb3gtc2xpZGVyJykuY2hpbGRyZW4oKS5lcShjdXJyZW50SW5kZXgpLmNoaWxkcmVuKCdmaWd1cmUnKTtcbiAgICAgICAgICAgICAgICAgICAgJGZpZ3VyZS5odG1sKCcnKS5hcHBlbmQoJGEpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBhZnRlckhpZGU6ICgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLnN0b3BWaWRlbygpO1xuICAgICAgICAgICAgICAgIHRoaXMuJHZpZGVvUGxheWVyLnJlbW92ZUNsYXNzKCdfYmInKTtcbiAgICAgICAgICAgICAgICB0aGlzLiRnYWxsZXJ5LnJlbW92ZUNsYXNzKCdfYmInKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICByZW1vdmVWaWRlb0NsaWNrRXZlbnQ6ICgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLiRtYWluQ2Fyb3VzZWwuZmluZCgnW2RhdGEtdmlkZW8taWRdJykuZWFjaCgoaSwgZWwpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgJGVsID0gJChlbCk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0ICRjbG9uZSA9ICRlbC5jbG9uZShmYWxzZSk7XG4gICAgICAgICAgICAgICAgICAgICRlbC5hZnRlcigkY2xvbmUpLnJlbW92ZSgpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgfTtcbiAgICB9XG5cbiAgICBzdG9wVmlkZW8oKSB7XG4gICAgICAgIHRoaXMuJHZpZGVvUGxheWVySWZyYW1lLmF0dHIoJ3NyYycsICcnKTtcbiAgICAgICAgdGhpcy4kdmlkZW9QbGF5ZXIuYWRkQ2xhc3MoJ2hpZGUnKTtcbiAgICB9XG5cbiAgICBzaG93VmlkZW8oc3JjKSB7XG4gICAgICAgIHRoaXMuJHZpZGVvUGxheWVyLnJlbW92ZUNsYXNzKCdoaWRlJyk7XG4gICAgICAgIHRoaXMuJHZpZGVvUGxheWVySWZyYW1lLmF0dHIoJ3NyYycsIHNyYyk7XG4gICAgfVxuXG4gICAgaW5pdCgpIHtcbiAgICAgICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgfVxuXG4gICAgc2V0TWFpbkltYWdlKGltZ09iaikge1xuICAgICAgICB0aGlzLmN1cnJlbnRJbWFnZSA9IF8uY2xvbmUoaW1nT2JqKTtcblxuICAgICAgICB0aGlzLnN3YXBNYWluSW1hZ2UoKTtcbiAgICB9XG5cbiAgICBzZXRBbHRlcm5hdGVJbWFnZShpbWdPYmopIHtcbiAgICAgICAgaWYgKCF0aGlzLnNhdmVkSW1hZ2UpIHtcbiAgICAgICAgICAgIHRoaXMuc2F2ZWRJbWFnZSA9IF8uY2xvbmUodGhpcy5jdXJyZW50SW1hZ2UpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2V0TWFpbkltYWdlKGltZ09iaik7XG4gICAgfVxuXG4gICAgcmVzdG9yZUltYWdlKCkge1xuICAgICAgICBpZiAodGhpcy5zYXZlZEltYWdlKSB7XG4gICAgICAgICAgICB0aGlzLnNldE1haW5JbWFnZSh0aGlzLnNhdmVkSW1hZ2UpO1xuICAgICAgICAgICAgZGVsZXRlIHRoaXMuc2F2ZWRJbWFnZTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHNldEFjdGl2ZVRodW1iKCkge1xuICAgICAgICBjb25zdCBpID0gdGhpcy4kbWFpbkNhcm91c2VsLnNsaWNrKCdzbGlja0N1cnJlbnRTbGlkZScpO1xuICAgICAgICB0aGlzLiRuYXZDYXJvdXNlbFxuICAgICAgICAgICAgLmZpbmQoJy5zbGljay1zbGlkZScpXG4gICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWN1cnJlbnQnKVxuICAgICAgICAgICAgLmVxKGkpXG4gICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWN1cnJlbnQnKTtcbiAgICB9XG5cbiAgICBzd2FwTWFpbkltYWdlKHtcbiAgICAgICAgaWdub3JlQmFndWV0dGVCb3ggPSBmYWxzZSxcbiAgICB9ID0ge30pIHtcbiAgICAgICAgLypcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHRoaXMuJG1haW5DYXJvdXNlbC5zbGljaygnc2xpY2tHb1RvJywgdGhpcy5jdXJyZW50U2xpZGVJbmRleCk7XG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgICovXG4gICAgICAgICQoJy5zbGljay1jdXJyZW50JywgdGhpcy4kbmF2Q2Fyb3VzZWwpLnJlbW92ZUNsYXNzKCdzbGljay1jdXJyZW50Jyk7XG4gICAgICAgIHRoaXMuJG1haW5DYXJvdXNlbC5maW5kKCcuc2xpY2stc2xpZGUnKS5lcSh0aGlzLmN1cnJlbnRTbGlkZUluZGV4KS5maW5kKCdpbWcnKS5hdHRyKCdzcmMnLCB0aGlzLmN1cnJlbnRJbWFnZS5tYWluSW1hZ2VVcmwpO1xuICAgICAgICB0aGlzLiRtYWluQ2Fyb3VzZWwuZmluZCgnLnNsaWNrLXNsaWRlJykuZXEodGhpcy5jdXJyZW50U2xpZGVJbmRleCkuZmluZCgnaW1nJykuYXR0cignc3Jjc2V0JywgdGhpcy5jdXJyZW50SW1hZ2UubWFpbkltYWdlU3Jjc2V0KTtcbiAgICAgICAgdGhpcy4kbWFpbkNhcm91c2VsLmZpbmQoJy5zbGljay1zbGlkZScpLmVxKHRoaXMuY3VycmVudFNsaWRlSW5kZXgpLmZpbmQoJ2EnKS5hdHRyKCdocmVmJywgdGhpcy5jdXJyZW50SW1hZ2Uuem9vbUltYWdlVXJsKTtcblxuICAgICAgICBpZiAoIWlnbm9yZUJhZ3VldHRlQm94KSB7XG4gICAgICAgICAgICAvLyBlbXB0eSBsaWdodGJveCBjb250ZW50cyBvZiBjdXJyZW50IGdhbGxleSBzbyB0aGF0IGl0IHdpbGwgYmUgY3JlYXRlZCBhZ2FpblxuICAgICAgICAgICAgJCgnI2JhZ3VldHRlQm94LXNsaWRlcicpLmh0bWwoJycpO1xuICAgICAgICAgICAgYmFndWV0dGVCb3gucnVuKGAjJHt0aGlzLiRtYWluQ2Fyb3VzZWwuYXR0cignaWQnKX1gLCB7IC4uLnRoaXMuYmFndWV0dGVCb3hPcHRpb25zIH0pOyAvLyBpbml0IGFnYWluXG4gICAgICAgICAgICB0aGlzLmJhZ3VldHRlQm94T3B0aW9ucy5yZW1vdmVWaWRlb0NsaWNrRXZlbnQoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGJpbmRFdmVudHMoKSB7XG4gICAgICAgIHRoaXMuZml4TGF5b3V0U2hpZnQoKTtcblxuICAgICAgICB0aGlzLiRtYWluQ2Fyb3VzZWxcbiAgICAgICAgICAgIC5vbignaW5pdCcsICgpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCAkaW1nID0gJChgW2RhdGEtc2xpY2staW5kZXg9XCIke3RoaXMuY3VycmVudFNsaWRlSW5kZXh9XCJdIGltZ2AsIHRoaXMuJG1haW5DYXJvdXNlbCk7XG4gICAgICAgICAgICAgICAgY29uc3QgJGEgPSAkaW1nLmNsb3Nlc3QoJ2EnKTtcblxuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudEltYWdlID0ge1xuICAgICAgICAgICAgICAgICAgICBtYWluSW1hZ2VVcmw6ICRhLmRhdGEoJ29yaWdpbmFsSW1nJykgfHwgJGltZy5hdHRyKCdzcmMnKSxcbiAgICAgICAgICAgICAgICAgICAgem9vbUltYWdlVXJsOiAkYS5kYXRhKCdvcmlnaW5hbFpvb20nKSxcbiAgICAgICAgICAgICAgICAgICAgbWFpbkltYWdlU3Jjc2V0OiAkYS5kYXRhKCdvcmlnaW5hbFNyY3NldCcpLFxuICAgICAgICAgICAgICAgICAgICAkc2VsZWN0ZWRUaHVtYjogbnVsbCxcbiAgICAgICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICAgICAgLy8gcGFwYXRoZW1lczogZml4IEFEQVxuICAgICAgICAgICAgICAgIHRoaXMuJG1haW5DYXJvdXNlbC5hdHRyKCdyb2xlJywgJ25vbmUnKTtcbiAgICAgICAgICAgICAgICB0aGlzLiRtYWluQ2Fyb3VzZWwuZmluZCgnbGknKS5hdHRyKCdyb2xlJywgJ25vbmUnKTtcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAub24oJ2JlZm9yZUNoYW5nZScsIChldmVudCwgc2xpY2ssIGN1cnJlbnRTbGlkZSwgbmV4dFNsaWRlKSA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy5jdXJyZW50U2xpZGVJbmRleCA9IG5leHRTbGlkZTtcblxuICAgICAgICAgICAgICAgIGNvbnN0ICRpbWcgPSAkKGBbZGF0YS1zbGljay1pbmRleD1cIiR7bmV4dFNsaWRlfVwiXSBpbWdgLCB0aGlzLiRtYWluQ2Fyb3VzZWwpO1xuICAgICAgICAgICAgICAgIGNvbnN0ICRhID0gJGltZy5jbG9zZXN0KCdhJyk7XG5cbiAgICAgICAgICAgICAgICB0aGlzLmN1cnJlbnRJbWFnZSA9IHtcbiAgICAgICAgICAgICAgICAgICAgbWFpbkltYWdlVXJsOiAkYS5kYXRhKCdvcmlnaW5hbEltZycpIHx8ICRpbWcuYXR0cignc3JjJyksXG4gICAgICAgICAgICAgICAgICAgIHpvb21JbWFnZVVybDogJGEuZGF0YSgnb3JpZ2luYWxab29tJyksXG4gICAgICAgICAgICAgICAgICAgIG1haW5JbWFnZVNyY3NldDogJGEuZGF0YSgnb3JpZ2luYWxTcmNzZXQnKSxcbiAgICAgICAgICAgICAgICAgICAgJHNlbGVjdGVkVGh1bWI6IG51bGwsXG4gICAgICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgICAgIC8vIERvbnQgcmUtaW5pdCBCYXF1ZXR0ZUJveCBpZiBub3QgYWN0dWFsbHkgc2xpZGUgdG8gbmV4dCBwYWdlXG4gICAgICAgICAgICAgICAgY29uc3QgaWdub3JlQmFndWV0dGVCb3ggPSB0aGlzLiRuYXZDYXJvdXNlbC5maW5kKCcuc2xpY2stY3VycmVudCcpLmxlbmd0aCA+IDAgJiYgY3VycmVudFNsaWRlID09PSBuZXh0U2xpZGU7XG4gICAgICAgICAgICAgICAgdGhpcy5zd2FwTWFpbkltYWdlKHsgaWdub3JlQmFndWV0dGVCb3ggfSk7XG5cbiAgICAgICAgICAgICAgICB0aGlzLnNhdmVkSW1hZ2UgPSBudWxsO1xuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIC5vbignYWZ0ZXJDaGFuZ2UnLCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy5zZXRBY3RpdmVUaHVtYigpO1xuICAgICAgICAgICAgICAgIHRoaXMuc3RvcFZpZGVvKCk7XG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgLnNsaWNrKHtcbiAgICAgICAgICAgICAgICBzbGlkZXNUb1Nob3c6IDEsXG4gICAgICAgICAgICAgICAgc2xpZGVzVG9TY3JvbGw6IDEsXG4gICAgICAgICAgICAgICAgaW5maW5pdGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGluaXRpYWxTbGlkZTogdGhpcy5jdXJyZW50U2xpZGVJbmRleCxcbiAgICAgICAgICAgICAgICBhc05hdkZvcjogdGhpcy4kbmF2Q2Fyb3VzZWwubGVuZ3RoID4gMCA/IGAjJHt0aGlzLiRuYXZDYXJvdXNlbC5hdHRyKCdpZCcpfWAgOiBudWxsLFxuICAgICAgICAgICAgICAgIHN3aXBlOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBhcnJvd3M6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHJlc3BvbnNpdmU6IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWtwb2ludDogODAwLFxuICAgICAgICAgICAgICAgICAgICAgICAgc2V0dGluZ3M6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzd2lwZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuJG5hdkNhcm91c2VsLm9uKCdpbml0JywgKCkgPT4ge1xuICAgICAgICAgICAgLy8gcGFwYXRoZW1lczogZml4IEFEQVxuICAgICAgICAgICAgdGhpcy4kbmF2Q2Fyb3VzZWwuYXR0cigncm9sZScsICdub25lJyk7XG4gICAgICAgICAgICB0aGlzLiRuYXZDYXJvdXNlbC5maW5kKCdsaScpLmF0dHIoJ3JvbGUnLCAnbm9uZScpO1xuICAgICAgICB9KTtcblxuICAgICAgICAvLyBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgdGhpcy4kbmF2Q2Fyb3VzZWwub24oJ3NldFBvc2l0aW9uJywgKCkgPT4ge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBzbGljayA9IHRoaXMuJG5hdkNhcm91c2VsLnNsaWNrKCdnZXRTbGljaycpO1xuICAgICAgICAgICAgICAgIGlmIChzbGljay5vcHRpb25zLnNsaWRlc1RvU2hvdyA+PSBzbGljay5zbGlkZUNvdW50KSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuJG5hdkNhcm91c2VsLmZpbmQoJy5zbGljay10cmFjaycpLmNzcygndHJhbnNmb3JtJywgJ25vbmUnKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLiRuYXZDYXJvdXNlbC5vbignaW5pdCcsICgpID0+IHtcbiAgICAgICAgICAgIHRoaXMuJG5hdkNhcm91c2VsLmZpbmQoJy5zbGljay1zbGlkZScpLm9uKCdrZXlwcmVzcycsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCBrZXlDb2RlID0gZXZlbnQua2V5Q29kZSB8fCBldmVudC53aGljaDtcbiAgICAgICAgICAgICAgICBpZiAoa2V5Q29kZSA9PT0gMTMgfHwga2V5Q29kZSA9PT0gMzIpIHtcbiAgICAgICAgICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy4kbWFpbkNhcm91c2VsLnNsaWNrKCdzbGlja0dvVG8nLCAkKGV2ZW50LnRhcmdldCkuZGF0YSgnc2xpY2tJbmRleCcpKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgaWYgKHRoaXMuJG5hdkNhcm91c2VsLmRhdGEoJ2ltYWdlR2FsbGVyeU5hdkhvcml6b250YWwnKSkge1xuICAgICAgICAgICAgdGhpcy4kbmF2Q2Fyb3VzZWxcbiAgICAgICAgICAgICAgICAuc2xpY2soe1xuICAgICAgICAgICAgICAgICAgICBzbGlkZXNUb1Nob3c6IHBhcnNlSW50KHRoaXMuJG5hdkNhcm91c2VsLmRhdGEoJ2ltYWdlLWdhbGxlcnktbmF2LXNsaWRlcycpLCAxMCksXG4gICAgICAgICAgICAgICAgICAgIHNsaWRlc1RvU2Nyb2xsOiAxLFxuICAgICAgICAgICAgICAgICAgICBpbmZpbml0ZTogZmFsc2UsXG4gICAgICAgICAgICAgICAgICAgIGluaXRpYWxTbGlkZTogdGhpcy5jdXJyZW50U2xpZGVJbmRleCxcbiAgICAgICAgICAgICAgICAgICAgYXNOYXZGb3I6IGAjJHt0aGlzLiRtYWluQ2Fyb3VzZWwuYXR0cignaWQnKX1gLFxuICAgICAgICAgICAgICAgICAgICBhcnJvd3M6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgIGZvY3VzT25TZWxlY3Q6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgIGNlbnRlclBhZGRpbmc6IDAsXG4gICAgICAgICAgICAgICAgICAgIGFkYXB0aXZlSGVpZ2h0OiB0cnVlLFxuICAgICAgICAgICAgICAgICAgICAvLyB2YXJpYWJsZVdpZHRoOiB0cnVlLFxuICAgICAgICAgICAgICAgICAgICBsYXp5TG9hZDogJ3Byb2dyZXNzaXZlJyxcbiAgICAgICAgICAgICAgICAgICAgcmVzcG9uc2l2ZTogW1xuICAgICAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrcG9pbnQ6IDU1MCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZXR0aW5nczoge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBhcnJvd3M6IGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy4kbmF2Q2Fyb3VzZWxcbiAgICAgICAgICAgICAgICAuc2xpY2soe1xuICAgICAgICAgICAgICAgICAgICBzbGlkZXNUb1Nob3c6IHBhcnNlSW50KHRoaXMuJG5hdkNhcm91c2VsLmRhdGEoJ2ltYWdlLWdhbGxlcnktbmF2LXNsaWRlcycpLCAxMCksXG4gICAgICAgICAgICAgICAgICAgIHNsaWRlc1RvU2Nyb2xsOiAxLFxuICAgICAgICAgICAgICAgICAgICBpbmZpbml0ZTogZmFsc2UsXG4gICAgICAgICAgICAgICAgICAgIGluaXRpYWxTbGlkZTogdGhpcy5jdXJyZW50U2xpZGVJbmRleCxcbiAgICAgICAgICAgICAgICAgICAgYXNOYXZGb3I6IGAjJHt0aGlzLiRtYWluQ2Fyb3VzZWwuYXR0cignaWQnKX1gLFxuICAgICAgICAgICAgICAgICAgICBhcnJvd3M6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgIHZlcnRpY2FsOiB0cnVlLFxuICAgICAgICAgICAgICAgICAgICB2ZXJ0aWNhbFN3aXBpbmc6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgIGZvY3VzT25TZWxlY3Q6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgIGNlbnRlclBhZGRpbmc6IDAsXG4gICAgICAgICAgICAgICAgICAgIGFkYXB0aXZlSGVpZ2h0OiB0cnVlLFxuICAgICAgICAgICAgICAgICAgICBsYXp5TG9hZDogJ3Byb2dyZXNzaXZlJyxcbiAgICAgICAgICAgICAgICAgICAgcmVzcG9uc2l2ZTogW1xuICAgICAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrcG9pbnQ6IDU1MCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZXR0aW5nczoge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2ZXJ0aWNhbDogZmFsc2UsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZlcnRpY2FsU3dpcGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIHNsaWRlc1RvU2hvdzogMSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gYXJyb3dzOiBmYWxzZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gdmFyaWFibGVXaWR0aDogdHJ1ZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICAvLyB9LCAyMDApO1xuXG4gICAgICAgIGJhZ3VldHRlQm94LnJ1bihgIyR7dGhpcy4kbWFpbkNhcm91c2VsLmF0dHIoJ2lkJyl9YCwgeyAuLi50aGlzLmJhZ3VldHRlQm94T3B0aW9ucyB9KTtcbiAgICAgICAgdGhpcy5iYWd1ZXR0ZUJveE9wdGlvbnMucmVtb3ZlVmlkZW9DbGlja0V2ZW50KCk7XG5cbiAgICAgICAgY29uc3Qgb25WaWRlb0NsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgdGhpcy5zaG93VmlkZW8oJChldmVudC5jdXJyZW50VGFyZ2V0KS5kYXRhKCd2aWRlb1VybCcpKTtcbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy4kbWFpbkNhcm91c2VsLm9uKCdjbGljaycsICdbZGF0YS12aWRlby1pZF0nLCBvblZpZGVvQ2xpY2spO1xuICAgIH1cblxuICAgIGZpeExheW91dFNoaWZ0KCkge1xuICAgICAgICBjb25zdCBtYWluQ2Fyb3VzZWxJbml0SGVpZ2h0ID0gdGhpcy4kbWFpbkNhcm91c2VsLmhlaWdodCgpO1xuICAgICAgICB0aGlzLiRtYWluQ2Fyb3VzZWxcbiAgICAgICAgICAgIC5vbmUoJ2luaXQnLCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy4kbWFpbkNhcm91c2VsLmNzcygnaGVpZ2h0JywgbWFpbkNhcm91c2VsSW5pdEhlaWdodCk7XG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgLm9uZSgnYnJlYWtwb2ludCBkZXN0cm95JywgKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMuJG5hdkNhcm91c2VsLmNzcygnaGVpZ2h0JywgJycpO1xuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgY29uc3QgbmF2Q2Fyb3VzZWxJbml0SGVpZ2h0ID0gdGhpcy4kbmF2Q2Fyb3VzZWwuaGVpZ2h0KCk7XG4gICAgICAgIHRoaXMuJG5hdkNhcm91c2VsXG4gICAgICAgICAgICAub25lKCdpbml0JywgKGV2ZW50LCBzbGljaykgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChzbGljayAmJiBzbGljay5vcHRpb25zICYmICFzbGljay5vcHRpb25zLnZlcnRpY2FsKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuJG5hdkNhcm91c2VsLmNzcygnaGVpZ2h0JywgbmF2Q2Fyb3VzZWxJbml0SGVpZ2h0KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgLm9uZSgnYnJlYWtwb2ludCBkZXN0cm95JywgKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMuJG5hdkNhcm91c2VsLmNzcygnaGVpZ2h0JywgJycpO1xuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgJCh3aW5kb3cpLm9uZSgncmVzaXplJywgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy4kbWFpbkNhcm91c2VsLmNzcygnaGVpZ2h0JywgJycpO1xuICAgICAgICAgICAgdGhpcy4kbmF2Q2Fyb3VzZWwuY3NzKCdoZWlnaHQnLCAnJyk7XG4gICAgICAgIH0pO1xuICAgIH1cbn1cbiIsImltcG9ydCAnZm91bmRhdGlvbi1zaXRlcyc7XG5pbXBvcnQgJ2ZvdW5kYXRpb24tc2l0ZXMvanMvZm91bmRhdGlvbi9mb3VuZGF0aW9uLnJldmVhbCc7XG5pbXBvcnQgbm9kIGZyb20gJy4vY29tbW9uL25vZCc7XG5pbXBvcnQgUGFnZU1hbmFnZXIgZnJvbSAnLi4vcGFnZS1tYW5hZ2VyJztcbmltcG9ydCB7IHdpc2hsaXN0UGFnaW5hdG9ySGVscGVyIH0gZnJvbSAnLi9jb21tb24vdXRpbHMvcGFnaW5hdGlvbi11dGlscyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFdpc2hMaXN0IGV4dGVuZHMgUGFnZU1hbmFnZXIge1xuICAgIGNvbnN0cnVjdG9yKGNvbnRleHQpIHtcbiAgICAgICAgc3VwZXIoY29udGV4dCk7XG5cbiAgICAgICAgdGhpcy5vcHRpb25zID0ge1xuICAgICAgICAgICAgdGVtcGxhdGU6ICdhY2NvdW50L2FkZC13aXNobGlzdCcsXG4gICAgICAgIH07XG5cbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQ3JlYXRlcyBhIGNvbmZpcm0gYm94IGJlZm9yZSBkZWxldGluZyBhbGwgd2lzaCBsaXN0c1xuICAgICAqL1xuICAgIHdpc2hsaXN0RGVsZXRlQ29uZmlybSgpIHtcbiAgICAgICAgJCgnYm9keScpLm9uKCdjbGljaycsICdbZGF0YS13aXNobGlzdC1kZWxldGVdJywgZXZlbnQgPT4ge1xuICAgICAgICAgICAgY29uc3QgY29uZmlybWVkID0gd2luZG93LmNvbmZpcm0odGhpcy5jb250ZXh0Lndpc2hsaXN0RGVsZXRlKTtcblxuICAgICAgICAgICAgaWYgKGNvbmZpcm1lZCkge1xuICAgICAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICByZWdpc3RlckFkZFdpc2hMaXN0VmFsaWRhdGlvbigkYWRkV2lzaGxpc3RGb3JtKSB7XG4gICAgICAgIHRoaXMuYWRkV2lzaGxpc3RWYWxpZGF0b3IgPSBub2Qoe1xuICAgICAgICAgICAgc3VibWl0OiAnLndpc2hsaXN0LWZvcm0gaW5wdXRbdHlwZT1cInN1Ym1pdFwiXScsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuYWRkV2lzaGxpc3RWYWxpZGF0b3IuYWRkKFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBzZWxlY3RvcjogJy53aXNobGlzdC1mb3JtIGlucHV0W25hbWU9XCJ3aXNobGlzdG5hbWVcIl0nLFxuICAgICAgICAgICAgICAgIHZhbGlkYXRlOiAoY2IsIHZhbCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCByZXN1bHQgPSB2YWwubGVuZ3RoID4gMDtcblxuICAgICAgICAgICAgICAgICAgICBjYihyZXN1bHQpO1xuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgZXJyb3JNZXNzYWdlOiB0aGlzLmNvbnRleHQuZW50ZXJXaXNobGlzdE5hbWVFcnJvcixcbiAgICAgICAgICAgIH0sXG4gICAgICAgIF0pO1xuXG4gICAgICAgICRhZGRXaXNobGlzdEZvcm0ub24oJ3N1Ym1pdCcsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIHRoaXMuYWRkV2lzaGxpc3RWYWxpZGF0b3IucGVyZm9ybUNoZWNrKCk7XG5cbiAgICAgICAgICAgIGlmICh0aGlzLmFkZFdpc2hsaXN0VmFsaWRhdG9yLmFyZUFsbCgndmFsaWQnKSkge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgb25SZWFkeSgpIHtcbiAgICAgICAgY29uc3QgJGFkZFdpc2hMaXN0Rm9ybSA9ICQoJy53aXNobGlzdC1mb3JtJyk7XG5cbiAgICAgICAgaWYgKCQoJ1tkYXRhLXBhZ2luYXRpb24td2lzaGxpc3RdJykubGVuZ3RoKSB7XG4gICAgICAgICAgICB3aXNobGlzdFBhZ2luYXRvckhlbHBlcigpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCRhZGRXaXNoTGlzdEZvcm0ubGVuZ3RoKSB7XG4gICAgICAgICAgICB0aGlzLnJlZ2lzdGVyQWRkV2lzaExpc3RWYWxpZGF0aW9uKCRhZGRXaXNoTGlzdEZvcm0pO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy53aXNobGlzdERlbGV0ZUNvbmZpcm0oKTtcbiAgICB9XG59XG4iXSwibmFtZXMiOlsiZSIsInQiLCJyIiwiU3ltYm9sIiwibiIsIml0ZXJhdG9yIiwibyIsInRvU3RyaW5nVGFnIiwiaSIsImMiLCJwcm90b3R5cGUiLCJHZW5lcmF0b3IiLCJ1IiwiT2JqZWN0IiwiY3JlYXRlIiwiX3JlZ2VuZXJhdG9yRGVmaW5lMiIsImYiLCJwIiwieSIsIkciLCJ2IiwiYSIsImQiLCJiaW5kIiwibGVuZ3RoIiwibCIsIlR5cGVFcnJvciIsImNhbGwiLCJkb25lIiwidmFsdWUiLCJyZXR1cm4iLCJHZW5lcmF0b3JGdW5jdGlvbiIsIkdlbmVyYXRvckZ1bmN0aW9uUHJvdG90eXBlIiwiZ2V0UHJvdG90eXBlT2YiLCJzZXRQcm90b3R5cGVPZiIsIl9fcHJvdG9fXyIsImRpc3BsYXlOYW1lIiwiX3JlZ2VuZXJhdG9yIiwidyIsIm0iLCJkZWZpbmVQcm9wZXJ0eSIsIl9yZWdlbmVyYXRvckRlZmluZSIsIl9pbnZva2UiLCJlbnVtZXJhYmxlIiwiY29uZmlndXJhYmxlIiwid3JpdGFibGUiLCJhc3luY0dlbmVyYXRvclN0ZXAiLCJQcm9taXNlIiwicmVzb2x2ZSIsInRoZW4iLCJfYXN5bmNUb0dlbmVyYXRvciIsImFyZ3VtZW50cyIsImFwcGx5IiwiX25leHQiLCJfdGhyb3ciLCJ1dGlscyIsImNvbGxhcHNpYmxlRmFjdG9yeSIsIkNvbGxhcHNpYmxlRXZlbnRzIiwiUHJvZHVjdERldGFpbHMiLCJzY3JvbGxUb0VsZW1lbnQiLCJjdXJyZW5jeUZvcm1hdCIsImV4dHJhY3RNb25leSIsImRlZmF1bHRNb2RhbCIsInN3YWwiLCJNdXN0YWNoZSIsImRlbGF5IiwibXMiLCJzZXRUaW1lb3V0IiwicHJvbWlzZVNlcmlhbCIsImZ1bmNzIiwicmVkdWNlIiwicHJvbWlzZSIsImZ1bmMiLCJyZXN1bHQiLCJBcnJheSIsImNvbmNhdCIsInJlcG9ydEZvcm1WYWxpZGl0eSIsImZvcm0iLCJ2YWxpZCIsImNoZWNrVmFsaWRpdHkiLCJyZXBvcnRWYWxpZGl0eSIsIkFsc29Cb3VnaHQiLCJwYXJlbnRQcm9kdWN0RGV0YWlscyIsIl90ZW1wIiwiX3JlZiIsIl9yZWYkdGh1bWJuYWlsVGVtcGxhdCIsInRodW1ibmFpbFRlbXBsYXRlIiwiX3JlZiRwcm9kdWN0RGV0YWlsc1RlIiwicHJvZHVjdERldGFpbHNUZW1wbGF0ZSIsIl9yZWYkcHJpY2VUZW1wbGF0ZSIsInByaWNlVGVtcGxhdGUiLCJfcmVmJHByaWNlUmFuZ2VUZW1wbGEiLCJwcmljZVJhbmdlVGVtcGxhdGUiLCJfcmVmJHRheExhYmVsVGVtcGxhdGUiLCJ0YXhMYWJlbFRlbXBsYXRlIiwiX3JlZiRyZXRhaWxQcmljZVJhbmdlIiwicmV0YWlsUHJpY2VSYW5nZVRlbXBsYXRlIiwiX3JlZiRyZXRhaWxQcmljZVRlbXBsIiwicmV0YWlsUHJpY2VUZW1wbGF0ZSIsIl9yZWYkbG9naW5QcmljZVRlbXBsYSIsImxvZ2luUHJpY2VUZW1wbGF0ZSIsIl9yZWYkb3B0aW9uc1RvZ2dsZVRlbSIsIm9wdGlvbnNUb2dnbGVUZW1wbGF0ZSIsIl9yZWYkc2ltcGxlRm9ybVRlbXBsYSIsInNpbXBsZUZvcm1UZW1wbGF0ZSIsIl9yZWYkbG9hZGluZ1RlbXBsYXRlIiwibG9hZGluZ1RlbXBsYXRlIiwiX3JlZiR0ZW1wbGF0ZUN1c3RvbVRhIiwidGVtcGxhdGVDdXN0b21UYWdzIiwiY29udGV4dCIsIm51bWJlclRleHRzIiwidHh0QWxzb0JvdWdodE51bWJlckFycmF5Iiwic3BsaXQiLCJhbGxOdW1iZXJUZXh0cyIsInR4dEFsc29Cb3VnaHRBbGxOdW1iZXJBcnJheSIsIiRhbHNvQm91Z2h0RWwiLCIkIiwiJHByb2R1Y3RWaWV3U2NvcGUiLCJjb25maWciLCJkYXRhIiwibW9uZXlXaXRoVGF4Iiwic2FtcGxlUHJpY2VXaXRoVGF4IiwibW9uZXkiLCJtb25leVdpdGhvdXRUYXgiLCJzYW1wbGVQcmljZVdpdGhvdXRUYXgiLCJtb25leUZhbGxiYWNrIiwiYWN0aXZlQ3VycmVuY3lDb2RlIiwiZGVmYXVsdEN1cnJlbmN5Q29kZSIsImdldCIsIl9tb25leSIsImVsIiwidGV4dCIsImFzc2lnbiIsImN1cnJlbmN5X3Rva2VuIiwicHJvZHVjdHMiLCJwcm9kdWN0Tm9kZXMiLCJvbkFkZEFsbEJ1dHRvbkNsaWNrIiwib25BZGRTZWxlY3RlZEJ1dHRvbkNsaWNrIiwidGh1bWJTaXplIiwiYWxzb2JvdWdodF90aHVtYm5haWxfc2l6ZSIsInRodW1ibmFpbFdpZHRoIiwiTnVtYmVyIiwidGh1bWJuYWlsSGVpZ2h0IiwicmV0cmlldmVBbHNvQm91Z2h0UHJvZHVjdHMiLCJvbiIsIl9wcm90byIsImluY2x1ZGVUYXgiLCJfdGhpcyIsIiR0aHVtYm5haWxzIiwib3B0aW9ucyIsInRlbXBsYXRlIiwiZGV0YWlscyIsInRodW1ibmFpbCIsIiRwcm9kdWN0RWxzIiwibm90IiwicHJvZHVjdElkcyIsIm1hcCIsInJlbW92ZUNsYXNzIiwiYWpheCIsInVybCIsIm1ldGhvZCIsIkpTT04iLCJzdHJpbmdpZnkiLCJxdWVyeSIsInJlcXVpcmVMb2dpbiIsInZhcmlhYmxlcyIsInByb2R1Y3RzQ291bnQiLCJjdXJyZW5jeUNvZGUiLCJpbWdXaWR0aCIsImltZ0hlaWdodCIsImhlYWRlcnMiLCJncmFwaFFMVG9rZW4iLCJ4aHJGaWVsZHMiLCJ3aXRoQ3JlZGVudGlhbHMiLCJzdWNjZXNzIiwicmVzcCIsInNpdGUiLCJlZGdlcyIsImZvckVhY2giLCJfcmVmMiIsIm5vZGUiLCJhdmFpbGFiaWxpdHlWMiIsInN0YXR1cyIsInB1c2giLCJpZCIsImVudGl0eUlkIiwibmFtZSIsInBhdGgiLCJhZGRUb0NhcnRVcmwiLCJxdHkiLCJtaW5QdXJjaGFzZVF1YW50aXR5IiwibG9hZGluZ0ltZyIsImltZyIsImRlZmF1bHRJbWFnZSIsImRlZmF1bHRQcm9kdWN0SW1hZ2UiLCIkcHJvZHVjdEVsIiwiZmlsdGVyIiwidGF4Q2xhc3NQcmVmaXgiLCJ0YXhEYXRhUHJlZml4IiwicHJpY2VMYWJlbCIsInBkcF9wcmljZV9sYWJlbCIsInNhbGVQcmljZUxhYmVsIiwicGRwX3NhbGVfcHJpY2VfbGFiZWwiLCJub25TYWxlUHJpY2VMYWJlbCIsInBkcF9ub25fc2FsZV9wcmljZV9sYWJlbCIsInJldGFpbFByaWNlTGFiZWwiLCJwZHBfcmV0YWlsX3ByaWNlX2xhYmVsIiwiY2hvb3NlT3B0aW9uc1R4dCIsImxvZ2luRm9yUHJpY2VUeHQiLCJsb2dpblVybCIsImNoZWNrZWQiLCJhbHNvYm91Z2h0X2NoZWNrZWQiLCJwcmljZSIsInByaWNlcyIsImZvcm1hdHRlZCIsIm5vblNhbGVQcmljZSIsImJhc2VQcmljZSIsInJldGFpbFByaWNlIiwicHJpY2VSYW5nZSIsIm1pbiIsIm1heCIsInJldGFpbFByaWNlUmFuZ2UiLCJsb2dpblByaWNlSHRtbCIsInJlbmRlciIsInRheExhYmVsSHRtbCIsInNob3dUYXhMYWJlbCIsInRpdGxlIiwiaW5jbHVkaW5nVGF4VHh0IiwiZXhjbHVkaW5nVGF4VHh0IiwicHJpY2VXaXRoVGF4VHh0IiwicHJpY2VXaXRob3V0VGF4VHh0IiwicmV0YWlsUHJpY2VSYW5nZUh0bWwiLCJyZXRhaWxQcmljZUh0bWwiLCJwcmljZVJhbmdlSHRtbCIsIm9wdGlvbnNUb2dnbGVIdG1sIiwicHJvZHVjdE9wdGlvbnMiLCJwcmljZUh0bWwiLCJmb3JtSHRtbCIsImRldGFpbHNIdG1sIiwidGh1bWJuYWlsSHRtbCIsImFwcGVuZCIsInByb2R1Y3QiLCJfZXh0ZW5kIiwiZW5hYmxlQWxzb0JvdWdodCIsIiRzY29wZSIsInVwZGF0ZVRvdGFsUHJpY2UiLCJjb2xsYXBzaWJsZUFycmF5IiwiJGNvbnRleHQiLCJjb2xsYXBzaWJsZSIsImZpeENvbGxhcHNpYmxlQURBIiwiJHRvZ2dsZSIsImZpbmQiLCJvbkFsc29Cb3VnaHRDaGVja2JveENoYW5nZSIsIm9wZW4iLCJvbk9wdGlvbnNPcGVuIiwidXBkYXRlQWRkU2VsZWN0ZWRUb0NhcnRCdXR0b24iLCIkcGFyZW50UHJvZHVjdEVsIiwiX3RoaXMyIiwidmFsIiwicHJpY2VCeUlkIiwiX3ByaWNlQnlJZCIsIl9ub2RlJGVudGl0eUlkIiwiX09iamVjdCRhc3NpZ24iLCJwcm9kdWN0SWQiLCJfT2JqZWN0JGFzc2lnbjIiLCJrZXlzIiwidG90YWwiLCJpbmRleE9mIiwiX3JlZjMiLCJfcmVmNCIsIl9yZWYzJHdpdGhfdGF4Iiwid2l0aF90YXgiLCJfcmVmMyR3aXRob3V0X3RheCIsIndpdGhvdXRfdGF4IiwibW9uZXlfd2l0aF90YXgiLCJtb25leV93aXRob3V0X3RheCIsIiR3aXRoVGF4IiwiJHdpdGhvdXRUYXgiLCJodG1sIiwic2hvdyIsImhpZGUiLCJpc0NvbGxhcHNlZCIsIiR0YXJnZXQiLCJhdHRyIiwicmVtb3ZlQXR0ciIsInByZXZlbnREZWZhdWx0IiwicHJvcCIsInRyaWdnZXIiLCJhZGRTZWxlY3RlZFByb2R1Y3RzVG9DYXJ0IiwiJGNiIiwidGFyZ2V0IiwiZmlyc3QiLCIkbGFiZWwiLCIkdGh1bWIiLCJhZGRDbGFzcyIsImhhc0NsYXNzIiwibG9hZFByb2R1Y3REZXRhaWxzIiwiX2xvYWRQcm9kdWN0RGV0YWlscyIsIl9jYWxsZWUiLCJfdGhpczMiLCIkY29udGVudCIsIl9jb250ZXh0IiwiYXBpIiwiZ2V0QnlJZCIsImVyciIsIl94IiwiJGFsbCIsIiRjaGVja2VkIiwiJGJ0bnMiLCJzdHIiLCIkYnRuIiwiU3RyaW5nIiwicmVwbGFjZSIsInBhcmVudFByb2R1Y3RBZGRlZFRvQ2FydCIsIl9wYXJlbnRQcm9kdWN0QWRkZWRUb0NhcnQiLCJfY2FsbGVlMyIsIl90aGlzNCIsInByb21pc2VzIiwiX2NvbnRleHQzIiwiX2NhbGxlZTIiLCJfdCIsIl9jb250ZXh0MiIsImFkZFByb2R1Y3RUb0NhcnQiLCJfYWRkU2VsZWN0ZWRQcm9kdWN0c1RvQ2FydCIsIl9jYWxsZWU0IiwicmVzdWx0cyIsIl95aWVsZCR0aGlzJHBhcmVudFBybyIsImVycm9yTXNnIiwiX3lpZWxkJHByb2R1Y3QkYWRkUHJvIiwiX2VyciIsIl9yZXNwIiwiX2Vycm9yTXNnIiwiX3Jlc3VsdHMkIiwiX3Byb2R1Y3QiLCJfcmVzcDIiLCJtb2RhbCIsIl9jb250ZXh0NCIsIiRmb3JtIiwiYWRkUHJvZHVjdFRvQ2FydEFzeW5jIiwiZXJyb3IiLCJ0eXBlIiwicHJldmlld01vZGFsIiwiY2xvc2UiLCJhZGRfdG9fY2FydF9wb3B1cCIsInVwZGF0ZUNhcnRDb250ZW50IiwiY2FydF9pdGVtIiwicmVkaXJlY3RUbyIsImNhcnRfdXJsIiwidXJscyIsImNhcnQiLCJyZWplY3QiLCIkYWRkVG9DYXJ0QnRuIiwib3JpZ2luYWxCdG5WYWwiLCJ3YWl0TWVzc2FnZSIsIiRlcnJvckJveCIsIiRlcnJvck1zZyIsIiRjaGVja2JveCIsIndpbmRvdyIsIkZvcm1EYXRhIiwidW5kZWZpbmVkIiwiJG92ZXJsYXkiLCJpdGVtQWRkIiwiZmlsdGVyRW1wdHlGaWxlc0Zyb21Gb3JtIiwicmVzcG9uc2UiLCJlcnJvck1lc3NhZ2UiLCJlbXB0eSIsImRlZmF1bHQiLCJfZm9ybWF0TW9uZXkiLCJfYW1vdW50IiwiX2RlY2ltYWxDb3VudCIsImRlY2ltYWwiLCJ0aG91c2FuZHMiLCJkZWNpbWFsQ291bnQiLCJNYXRoIiwiYWJzIiwiaXNOYU4iLCJuZWdhdGl2ZVNpZ24iLCJhbW91bnQiLCJ0b0ZpeGVkIiwicGFyc2VJbnQiLCJ0b1N0cmluZyIsImoiLCJzdWJzdHIiLCJzbGljZSIsIl9yZWYkY3VycmVuY3lfdG9rZW4iLCJfcmVmJGN1cnJlbmN5X2xvY2F0aW8iLCJjdXJyZW5jeV9sb2NhdGlvbiIsIl9yZWYkZGVjaW1hbF90b2tlbiIsImRlY2ltYWxfdG9rZW4iLCJfcmVmJGRlY2ltYWxfcGxhY2VzIiwiZGVjaW1hbF9wbGFjZXMiLCJfcmVmJHRob3VzYW5kc190b2tlbiIsInRob3VzYW5kc190b2tlbiIsIl92YWx1ZSIsInRvTG93ZXJDYXNlIiwiZGVmYXVsdE1vbmV5IiwidHJpbSIsIm1hdGNoIiwibGVmdFN5bWJvbCIsInJpZ2h0U3ltYm9sIiwiY29tbWFQb3NpdGlvbiIsImNvbW1hQ291bnQiLCJkb3RQb3NpdGlvbiIsImRvdENvdW50Iiwic2V0Q29va2llIiwiY25hbWUiLCJjdmFsdWUiLCJzZWMiLCJEYXRlIiwic2V0VGltZSIsImdldFRpbWUiLCJleHBpcmVzIiwidG9VVENTdHJpbmciLCJkb2N1bWVudCIsImNvb2tpZSIsImdldENvb2tpZSIsImRlY29kZWRDb29raWUiLCJkZWNvZGVVUklDb21wb25lbnQiLCJjYSIsImNoYXJBdCIsInN1YnN0cmluZyIsImxvYWRTdHlsZSIsImZyb20iLCJnZXRFbGVtZW50c0J5VGFnTmFtZSIsImhyZWYiLCJyZWwiLCJhcHBlbmRUbyIsIl9jcmVhdGVGb3JPZkl0ZXJhdG9ySGVscGVyTG9vc2UiLCJuZXh0IiwiaXNBcnJheSIsIl91bnN1cHBvcnRlZEl0ZXJhYmxlVG9BcnJheSIsIl9hcnJheUxpa2VUb0FycmF5IiwiY29uc3RydWN0b3IiLCJ0ZXN0IiwiZm91bmRhdGlvbiIsIkltYWdlR2FsbGVyeSIsIm1vZGFsRmFjdG9yeSIsIk1vZGFsRXZlbnRzIiwic2hvd0FsZXJ0TW9kYWwiLCJXaXNobGlzdCIsImJhbm5lclV0aWxzIiwiY3VycmVuY3lTZWxlY3RvciIsIm1lZGlhUXVlcnlMaXN0RmFjdG9yeSIsInNjcm9sbFRvcCIsIm1lZGl1bU1lZGlhUXVlcnlMaXN0Iiwic2hha2UiLCIkZWwiLCJzZXR0aW5ncyIsImludGVydmFsIiwiZGlzdGFuY2UiLCJ0aW1lcyIsImNvbXBsZXRlIiwiY3NzIiwiaXRlciIsImFuaW1hdGUiLCJsZWZ0Iiwic3VwZXJtYXJrZXRTZXJpYWxpemUiLCJhc3NvYyIsInNlcmlhbGl6ZUFycmF5IiwiX2Fzc29jIiwicGFyYW0iLCIkc2NvcGVBcmciLCJwcm9kdWN0QXR0cmlidXRlc0RhdGEiLCIkY2FyZCIsIiRjYXJkQnVsa09yZGVyT3B0aW9ucyIsImNsb3NlUXVpY2tWaWV3IiwiaW1hZ2VHYWxsZXJ5IiwiaW5pdCIsImxpc3RlblF1YW50aXR5Q2hhbmdlIiwibGlzdGVuUXVhbnRpdHlLZ0NoYW5nZSIsImluaXRSYWRpb0F0dHJpYnV0ZXMiLCJpbml0Q3VzdG9tVGFicyIsImxvYWQiLCJnZXRUYWJSZXF1ZXN0cyIsInN1cGVybWFya2V0VGhlbWVFeHRyYUNvbmZpZyIsImFsc29Cb3VnaHRPcHRpb25zIiwiYWxzb0JvdWdodCIsIl9jb25zb2xlIiwiY29uc29sZSIsIm9vX3R4IiwiJHByb2R1Y3RPcHRpb25zRWxlbWVudCIsImhhc09wdGlvbnMiLCJoYXNEZWZhdWx0T3B0aW9ucyIsInVwZGF0ZVByb2R1Y3REZXRhaWxzRGF0YSIsInRvZ2dsZVdhbGxldEJ1dHRvbnNWaXNpYmlsaXR5IiwiZXZlbnQiLCJpcyIsImNsaWNrIiwicHJvZHVjdE9wdGlvbnNDaGFuZ2VkIiwic2V0UHJvZHVjdFZhcmlhbnQiLCJhZGRQcm9kdWN0VG9DYXJ0TGF0ZXIiLCJfaXNFbXB0eSIsIiRwcm9kdWN0SWQiLCJwcm9kdWN0QXR0cmlidXRlcyIsIm9wdGlvbkNoYW5nZSIsImF0dHJpYnV0ZXNEYXRhIiwiYXR0cmlidXRlc0NvbnRlbnQiLCJjb250ZW50IiwidXBkYXRlUHJvZHVjdEF0dHJpYnV0ZXMiLCJmb3JjZVVwZGF0ZVZpZXciLCJ1cGRhdGVWaWV3IiwidXBkYXRlRGVmYXVsdEF0dHJpYnV0ZXNGb3JPT1MiLCJkaXNwYXRjaFByb2R1Y3RCYW5uZXJFdmVudCIsIiRtb2RhbCIsIm9mZiIsIm9uTW9kYWxPcGVuIiwib25Nb2RhbENsb3NlIiwib25NaW5pUHJldmlld01vZGFsT3BlbiIsIm9uTWluaVByZXZpZXdNb2RhbENsb3NlIiwiaW5pdFRhYlNjcm9sbFRvVmlld3BvcnQiLCJpbml0R29Ub1RhYiIsImhvb2tzIiwiZW1pdCIsInN3YXRjaF9vcHRpb25fZGlzcGxheV90eXBlIiwibW9kdWxlIiwiaGlkZU9yaWdpbmFsU3dhdGNoZXMiLCIkYm9keSIsIiRxdWlja1ZpZXciLCJjbG9zZXN0IiwicmVzdW1lU3RpY2t5SGVhZGVyIiwic2Nyb2xsVG9WaWV3IiwiaCIsInBvc2l0aW9uIiwidG9wIiwib2Zmc2V0UGFyZW50Iiwib2Zmc2V0IiwiZHVyYXRpb24iLCJzdGFydCIsImNsZWFyVGltZW91dCIsImNsZWFyUXVldWUiLCJhbHdheXMiLCJtYXRjaGVzIiwiY3VycmVudFRhcmdldCIsImZvcm1EYXRhIiwiX2l0ZXJhdG9yIiwiX3N0ZXAiLCJfc3RlcCR2YWx1ZSIsImtleSIsIkZpbGUiLCJzaXplIiwiZGVsZXRlIiwiX2NvbnNvbGUyIiwidW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcyIsImVhY2giLCJpbmRleCIsIm9wdGlvbkxhYmVsIiwiY2hpbGRyZW4iLCJpbm5lclRleHQiLCJvcHRpb25UaXRsZSIsInJlcXVpcmVkIiwiaW5jbHVkZXMiLCJnZXRBdHRyaWJ1dGUiLCJxdWVyeVNlbGVjdG9yIiwiaXNTYXRpc2ZpZWQiLCJxdWVyeVNlbGVjdG9yQWxsIiwiZXZlcnkiLCJzZWxlY3QiLCJzZWxlY3RlZEluZGV4IiwiZGF0ZVN0cmluZyIsIngiLCJqb2luIiwibGFiZWwiLCJsYWJlbHMiLCJwcm9kdWN0VmFyaWFudCIsInNvcnQiLCJ2aWV3IiwicHJvZHVjdE5hbWUiLCJjYXJkIiwiY3JlYXRlU2VsZWN0ZWRPcHRpb25zSHRtbCIsIiRkbCIsIl9lbCRjaGlsZHJlbiQiLCJjaGlsZE5vZGVzIiwibm9kZVZhbHVlIiwidmFsdWVMYWJlbCIsInRhZ05hbWUiLCJpbnB1dCIsImZpbGVzIiwidGV4dGFyZWEiLCJnZXRWaWV3TW9kZWwiLCIkcHJpY2VXaXRoVGF4IiwiJHByaWNlV2l0aG91dFRheCIsInJycFdpdGhUYXgiLCIkZGl2IiwiJHNwYW4iLCJycnBXaXRob3V0VGF4Iiwibm9uU2FsZVdpdGhUYXgiLCJub25TYWxlV2l0aG91dFRheCIsInByaWNlU2F2ZWQiLCJwcmljZU5vd0xhYmVsIiwiJHdlaWdodCIsIiRpbmNyZW1lbnRzIiwiJGluY3JlbWVudHNLZyIsIiRhZGRUb0NhcnQiLCIkd2lzaGxpc3RWYXJpYXRpb24iLCJzdG9jayIsIiRjb250YWluZXIiLCIkaW5wdXQiLCIkYmFkZ2UiLCJza3UiLCIkdmFsdWUiLCJ1cGMiLCJtcG4iLCJxdWFudGl0eSIsIiR0ZXh0IiwicXVhbnRpdHlLZyIsIiRidWxrUHJpY2luZyIsIiR3YWxsZXRCdXR0b25zIiwiaXNSdW5uaW5nSW5JZnJhbWUiLCJzZWxmIiwiJGNoYW5nZWRPcHRpb24iLCJwYXJlbnRzIiwicHJvZHVjdEF0dHJpYnV0ZXNDb250ZW50Iiwic2hvd1Byb2R1Y3RJbWFnZSIsImltYWdlIiwiX2lzUGxhaW5PYmplY3QiLCJ6b29tSW1hZ2VVcmwiLCJ0b29scyIsImltYWdlU3Jjc2V0IiwiZ2V0U3Jjc2V0Iiwiem9vbV9zaXplIiwibWFpbkltYWdlVXJsIiwicHJvZHVjdF9zaXplIiwibWFpbkltYWdlU3Jjc2V0IiwicHJvZHVjdF9pbWFnZV9yZXNwb25zaXZlIiwic2V0QWx0ZXJuYXRlSW1hZ2UiLCJyZXN0b3JlSW1hZ2UiLCJfdGhpczUiLCJ2aWV3TW9kZWwiLCJrZ01pbiIsImtnTWF4Iiwia2ciLCJzeW5jS2dUb1BpZWNlcyIsImtleUNvZGUiLCJfdGhpczYiLCJxdWFudGl0eU1pbiIsInF1YW50aXR5TWF4Iiwic3luY1BpZWNlc1RvS2ciLCJwaWVjZXMiLCIka2dJbnB1dCIsIiRwaWVjZXNJbnB1dCIsInJvdW5kIiwiX3RoaXM3IiwiX3gyIiwiX3RoaXM4IiwidG1wIiwiY2FydF9pZCIsImNyZWF0ZUVsZW1lbnQiLCJpbm5lckhUTUwiLCJ0ZXh0Q29udGVudCIsInJlZGlyZWN0X2NhcnQiLCJBcHBsZVBheVNlc3Npb24iLCJfeDMiLCJfeDQiLCIkY2FyZFByaWNlV2l0aFRheCIsIiRjYXJkUHJpY2VXaXRob3V0VGF4IiwiJGJvUHJpY2VGb3JtYXR0ZWQiLCIkYm9QcmljZVZhbHVlIiwicHJpY2VGb3JtYXR0ZWQiLCJwcmljZVZhbHVlIiwibWluUXR5IiwibWF4UXR5IiwiJGNhcmRRdHkiLCJfaW5kZXgiLCJnZXRDYXJ0Q29udGVudCIsImNhcnRJdGVtSWQiLCJvbkNvbXBsZXRlIiwicGFyYW1zIiwic3VnZ2VzdCIsInN1Z2dlc3Rpb25zIiwibGltaXQiLCJnZXRDb250ZW50IiwiaWZyYW1lU2RrIiwibG9jYXRpb24iLCJfdGhpczkiLCJ1cGRhdGVDb250ZW50IiwiYXBwbHlNb2RhbEF1dG9DbG9zZSIsIiRjYXJ0UXVhbnRpdHkiLCIkY2FydENvdW50ZXIiLCJzaG93TWVzc2FnZUJveCIsIm1lc3NhZ2UiLCIkbWVzc2FnZUJveCIsImNsZWFyUHJpY2luZ05vdEZvdW5kIiwidXBkYXRlUHJpY2VWaWV3IiwicnJwX3dpdGhfdGF4Iiwibm9uX3NhbGVfcHJpY2Vfd2l0aF90YXgiLCJycnBfd2l0aG91dF90YXgiLCJub25fc2FsZV9wcmljZV93aXRob3V0X3RheCIsInNhdmVkIiwic3RvY2tfbWVzc2FnZSIsInB1cmNoYXNpbmdfbWVzc2FnZSIsIndlaWdodCIsInZhcmlhbnRJZCIsImluc3RvY2siLCJwdXJjaGFzYWJsZSIsInVwZGF0ZVdhbGxldEJ1dHRvbnNWaWV3IiwiYnVsa19kaXNjb3VudF9yYXRlcyIsInNob3VsZFNob3ciLCJfdGhpczAiLCJiZWhhdmlvciIsIm91dF9vZl9zdG9ja19iZWhhdmlvciIsImluU3RvY2tJZHMiLCJpbl9zdG9ja19hdHRyaWJ1dGVzIiwib3V0T2ZTdG9ja0RlZmF1bHRNZXNzYWdlIiwib3V0T2ZTdG9ja01lc3NhZ2UiLCJvdXRfb2Zfc3RvY2tfbWVzc2FnZSIsImF0dHJpYnV0ZSIsIiRhdHRyaWJ1dGUiLCJhdHRySWQiLCJlbmFibGVBdHRyaWJ1dGUiLCJkaXNhYmxlQXR0cmlidXRlIiwiZm9ybURhdGFJdGVtcyIsInByb2R1Y3REZXRhaWxzIiwiX2l0ZXJhdG9yMiIsIl9zdGVwMiIsImZvcm1EYXRhSXRlbSIsInByb2R1Y3RPcHRpb24iLCJvcHRpb25JZCIsIm9wdGlvblZhbHVlIiwib3B0aW9uU2VsZWN0aW9ucyIsImRpc3BhdGNoRXZlbnQiLCJDdXN0b21FdmVudCIsImJ1YmJsZXMiLCJkZXRhaWwiLCJnZXRBdHRyaWJ1dGVUeXBlIiwiZGlzYWJsZVNlbGVjdE9wdGlvbkF0dHJpYnV0ZSIsIiRzZWxlY3QiLCJwYXJlbnQiLCJ0b2dnbGVPcHRpb24iLCJlbmFibGVTZWxlY3RPcHRpb25BdHRyaWJ1dGUiLCIkcGFyZW50IiwiX3RoaXMxIiwicmFkaW8iLCIkcmFkaW8iLCJoYXNoIiwiJGFjdGl2ZVRhYiIsImhhcyIsIiR0YWJDb250ZW50Iiwic2libGluZ3MiLCIkY3VzdG9tVGFicyIsIiR0YWJzIiwiJHRhYnNDb250ZW50IiwiJHRpdGxlIiwiZXhwYW5kIiwicmVtb3ZlIiwiYXV0b0Nsb3NlVGltZXIiLCJjbGVhckludGVydmFsIiwiJGF1dG9DbG9zZUVsIiwiJGNvdW50Iiwic2V0SW50ZXJ2YWwiLCJvb19jbSIsImV2YWwiLCJvb19vbyIsIl9sZW4iLCJfa2V5IiwiY29uc29sZUxvZyIsIm9vX3RyIiwiX2xlbjIiLCJfa2V5MiIsImNvbnNvbGVUcmFjZSIsIl9sZW4zIiwiX2tleTMiLCJjb25zb2xlRXJyb3IiLCJvb190cyIsImNvbnNvbGVUaW1lIiwib29fdGUiLCJjb25zb2xlVGltZUVuZCIsImlzQnJvd3NlcklFIiwicHJpY2VfcmFuZ2UiLCJldnQiLCJkb2N1bWVudE1vZGUiLCJjb252ZXJ0SW50b0FycmF5IiwiY29sbGVjdGlvbiIsImNoYW5nZVdpc2hsaXN0UGFnaW5hdGlvbkxpbmtzIiwid2lzaGxpc3RVcmwiLCJwYWdpbmF0aW9uSXRlbXMiLCJfIiwiJGl0ZW0iLCJwYWdpbmF0aW9uTGluayIsInBhZ2VOdW1iZXIiLCJ3aXNobGlzdFBhZ2luYXRvckhlbHBlciIsIiRwYWdpbmF0aW9uTGlzdCIsIiRuZXh0SXRlbSIsIiRwcmV2SXRlbSIsImN1cnJlbnRIcmVmIiwicGFydGlhbFBhZ2luYXRpb25VcmwiLCJzaGlmdCIsImJhZ3VldHRlQm94IiwiJGdhbGxlcnkiLCIkbWFpbkNhcm91c2VsIiwiJG5hdkNhcm91c2VsIiwiJHZpZGVvUGxheWVyIiwiJHZpZGVvUGxheWVySWZyYW1lIiwiJGRlZlNsaWRlIiwiZGVmU2xpZGVJZHgiLCJjdXJyZW50U2xpZGVJbmRleCIsInVpZCIsIl91bmlxdWVJZCIsImJhZ3VldHRlQm94T3B0aW9ucyIsIm9uQ2hhbmdlIiwiY3VycmVudEluZGV4Iiwic3RvcFZpZGVvIiwic2xpY2siLCIkYSIsIiRzbGlkZXMiLCJjbG9uZSIsInNob3dWaWRlbyIsIiRmaWd1cmUiLCJlcSIsImFmdGVySGlkZSIsInJlbW92ZVZpZGVvQ2xpY2tFdmVudCIsIiRjbG9uZSIsImFmdGVyIiwic3JjIiwiYmluZEV2ZW50cyIsInNldE1haW5JbWFnZSIsImltZ09iaiIsImN1cnJlbnRJbWFnZSIsIl9jbG9uZSIsInN3YXBNYWluSW1hZ2UiLCJzYXZlZEltYWdlIiwic2V0QWN0aXZlVGh1bWIiLCJfcmVmJGlnbm9yZUJhZ3VldHRlQm8iLCJpZ25vcmVCYWd1ZXR0ZUJveCIsInJ1biIsImZpeExheW91dFNoaWZ0IiwiJGltZyIsIiRzZWxlY3RlZFRodW1iIiwiY3VycmVudFNsaWRlIiwibmV4dFNsaWRlIiwic2xpZGVzVG9TaG93Iiwic2xpZGVzVG9TY3JvbGwiLCJpbmZpbml0ZSIsImluaXRpYWxTbGlkZSIsImFzTmF2Rm9yIiwic3dpcGUiLCJhcnJvd3MiLCJyZXNwb25zaXZlIiwiYnJlYWtwb2ludCIsInNsaWRlQ291bnQiLCJ3aGljaCIsImZvY3VzT25TZWxlY3QiLCJjZW50ZXJQYWRkaW5nIiwiYWRhcHRpdmVIZWlnaHQiLCJsYXp5TG9hZCIsInZlcnRpY2FsIiwidmVydGljYWxTd2lwaW5nIiwib25WaWRlb0NsaWNrIiwibWFpbkNhcm91c2VsSW5pdEhlaWdodCIsImhlaWdodCIsIm9uZSIsIm5hdkNhcm91c2VsSW5pdEhlaWdodCIsIm5vZCIsIlBhZ2VNYW5hZ2VyIiwiV2lzaExpc3QiLCJfUGFnZU1hbmFnZXIiLCJfYXNzZXJ0VGhpc0luaXRpYWxpemVkIiwiX2luaGVyaXRzTG9vc2UiLCJ3aXNobGlzdERlbGV0ZUNvbmZpcm0iLCJjb25maXJtZWQiLCJjb25maXJtIiwid2lzaGxpc3REZWxldGUiLCJyZWdpc3RlckFkZFdpc2hMaXN0VmFsaWRhdGlvbiIsIiRhZGRXaXNobGlzdEZvcm0iLCJhZGRXaXNobGlzdFZhbGlkYXRvciIsInN1Ym1pdCIsImFkZCIsInNlbGVjdG9yIiwidmFsaWRhdGUiLCJjYiIsImVudGVyV2lzaGxpc3ROYW1lRXJyb3IiLCJwZXJmb3JtQ2hlY2siLCJhcmVBbGwiLCJvblJlYWR5IiwiJGFkZFdpc2hMaXN0Rm9ybSJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9
