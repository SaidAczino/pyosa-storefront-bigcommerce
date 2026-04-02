"use strict";
(self["webpackChunkpapathemes_beautify"] = self["webpackChunkpapathemes_beautify"] || []).push([["assets_js_theme_category_js"],{

/***/ "./assets/js/papathemes/search-in-category.js"
/*!****************************************************!*\
  !*** ./assets/js/papathemes/search-in-category.js ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SearchInCategory)
/* harmony export */ });
/* harmony import */ var lodash_debounce__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/debounce */ "./node_modules/lodash/debounce.js");
/* harmony import */ var lodash_debounce__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_debounce__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var url__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! url */ "./node_modules/url/url.js");
/* harmony import */ var _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../theme/common/utils/url-utils */ "./assets/js/theme/common/utils/url-utils.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");




var SearchInCategory = /*#__PURE__*/function () {
  /**
   * Constructor
   *
   * Should be constructed after FacetedSearch object constructed
   * so that FacetedSearch `statechange` event callback can be executed.
   *
   * `options` includes:
   * - (object) `context`: from PageManager.context.
   * - (object) `facetedSearch`
   * - (function) `searchCallback`: callback to re-render search results.
   *
   * @param {object} options
   */
  function SearchInCategory(options) {
    // console.log('search-in-category constructor');
    this.doSearch = lodash_debounce__WEBPACK_IMPORTED_MODULE_0___default()(this.doSearch.bind(this), 500);
    this.onInput = this.onInput.bind(this);
    this.onFormSubmit = this.onFormSubmit.bind(this);
    this.onClear = this.onClear.bind(this);
    this.onStateChange = this.onStateChange.bind(this);
    this.options = options;
    this.$body = $('body');
    this.$input = $('[data-search-in-category]');
    this.$form = this.$input.closest('form');
    this.$clear = this.$form.find('[data-clear]').hide();
    this.originalPathname = window.location.pathname;
    if (options && options.facetedSearch) {
      this.options.facetedSearch.updateViewCallback = this.updateViewFacetedSearch.bind(this);
    }
    this.bindEvents();
    var url = url__WEBPACK_IMPORTED_MODULE_2__.parse(_theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].getUrl(), true);
    if (url.query.q) {
      this.$input.val(url.query.q);
      this.$clear.show();
      $(window).trigger('statechange');
    }
  }
  var _proto = SearchInCategory.prototype;
  _proto.destroy = function destroy() {
    // console.log('search-in-category destroy');
    this.unbindEvents();
  };
  _proto.bindEvents = function bindEvents() {
    this.$input.on('input', this.onInput);
    this.$form.on('submit', this.onFormSubmit);
    this.$clear.on('click', this.onClear);
    if ($('#facetedSearch').length === 0) {
      $(window).on('statechange', this.onStateChange);
    }
  };
  _proto.unbindEvents = function unbindEvents() {
    this.$input.off('input', this.onInput);
    this.$form.off('submit', this.onFormSubmit);
    this.$clear.off('click', this.onClear);
    $(window).off('statechange', this.onStateChange);
  };
  _proto.onFormSubmit = function onFormSubmit() {
    return false;
  };
  _proto.onClear = function onClear(event) {
    event.preventDefault();
    this.$clear.hide();
    this.$input.val('').trigger('input');
  };
  _proto.onInput = function onInput(event) {
    this.doSearch($(event.target).val());
  };
  _proto.onStateChange = function onStateChange() {
    var _this = this;
    // console.log('search-in-category statechange');
    var searchUrl = _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].getUrl();
    var url = url__WEBPACK_IMPORTED_MODULE_2__.parse(searchUrl, true);
    var searchQuery = url.query.search_query || url.query.search_query_adv || url.query.q;
    var requestOptions = {
      template: {
        productListing: 'category/product-listing',
        sidebar: 'category/sidebar'
      },
      config: {
        category: {
          shop_by_price: true
        }
      }
    };
    if (searchQuery) {
      url.query.search_query_adv = searchQuery;
      delete url.query.search_query;
      delete url.query.q;
      delete url.query.category;
      if (this.options.context.categoryId) {
        url.query['category[]'] = this.options.context.categoryId;
      } else {
        delete url.query['category[]'];
      }
      if (this.options.context.categorypage_search_subs) {
        url.query.searchsubs = 'ON';
      }
      searchUrl = "/search.php?" + _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].buildQueryString(url.query);
      requestOptions = {
        template: {
          productListing: 'supermarket/search-in-category/product-listing',
          sidebar: 'supermarket/search-in-category/sidebar'
        },
        showMore: 'search/show-more'
      };
    }
    this.$form.addClass('loading');
    this.$body.trigger('beforerequest.searchincategory');
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__.api.getPage(searchUrl, requestOptions, function (err, content) {
      _this.$form.removeClass('loading');
      if (err) {
        throw new Error(err);
      }
      _this.$body.trigger('beforeupdate.searchincategory');
      if (content && _this.options.searchCallback) {
        _this.options.searchCallback(content);
      }
      _this.$body.trigger('afterupdate.searchincategory');
    });
  };
  _proto.doSearch = function doSearch(searchQuery) {
    if (searchQuery.length === 0) {
      this.$clear.hide();
      var url = _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].removeParams(_theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].getUrl(), ['q', 'search_query', 'search_query_adv', 'category', 'page']);
      _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].goToUrl(url);
    } else if (searchQuery.length >= 3) {
      this.$clear.show();
      var _url = _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].removeParams(_theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].getUrl(), ['q', 'search_query', 'search_query_adv', 'page']);
      _url = _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].replaceParams(_url, {
        q: searchQuery
      });
      _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].goToUrl(_url);
    }
  };
  _proto.updateViewFacetedSearch = function updateViewFacetedSearch() {
    var _this2 = this;
    var facetedSearch = this.options.facetedSearch;
    var requestUrl = _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].getUrl();
    var requestOptions = facetedSearch.requestOptions;
    var url = url__WEBPACK_IMPORTED_MODULE_2__.parse(requestUrl, true);
    var searchQuery = url.query.q || url.query.search_query;

    // Check if the URL is 'Clear All', then clear the search query as well
    var stdParams = ['_bc_fsnf', 'search_query', 'q', 'sort', 'limit', 'mode', 'page'];
    var filterParams = Object.keys(url.query).filter(function (key) {
      return stdParams.indexOf(key) === -1;
    });
    var isClearAll = window.location.pathname === '/search.php' && filterParams.length === 0;
    if (isClearAll) {
      this.$input.val('');
      this.$clear.hide();
      requestUrl = _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].removeParams(requestUrl, [].concat(filterParams, ['search_query', 'q', '_bc_fsnf'])).replace('/search.php', this.originalPathname);
      window.history.replaceState({}, document.title, requestUrl);
    } else if (searchQuery) {
      // Show nice URL on the location bar
      if (window.location.pathname === '/search.php') {
        url.query.q = searchQuery;
        delete url.query.search_query;
        if (Number(url.query.category) === this.options.context.categoryId) {
          delete url.query.category;
        }
        window.history.replaceState({}, document.title, this.originalPathname + "?" + _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].buildQueryString(url.query));
      }
      delete url.query.q;
      url.query.search_query = searchQuery;
      if (!url.query.category) {
        url.query.category = this.options.context.categoryId;
      }
      requestUrl = "/search.php?" + _theme_common_utils_url_utils__WEBPACK_IMPORTED_MODULE_3__["default"].buildQueryString(url.query);
      requestOptions = {
        template: {
          productListing: 'supermarket/search-in-category/product-listing',
          sidebar: 'supermarket/search-in-category/sidebar'
        },
        showMore: 'search/show-more'
      };
    } else {
      this.$input.val('');
    }
    $(facetedSearch.options.blockerSelector).show();
    this.$form.addClass('loading');
    this.$body.trigger('beforerequest.searchincategory');
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__.api.getPage(requestUrl, requestOptions, function (err, content) {
      // Supermarket MOD
      $(facetedSearch.options.blockerSelector).hide();
      _this2.$form.removeClass('loading');
      if (err) {
        throw new Error(err);
      }
      _this2.$body.trigger('beforeupdate.searchincategory');

      // Refresh view with new content
      facetedSearch.refreshView(content);
      _this2.$body.trigger('afterupdate.searchincategory');
    });
  };
  return SearchInCategory;
}();


/***/ },

/***/ "./assets/js/theme/category.js"
/*!*************************************!*\
  !*** ./assets/js/theme/category.js ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Category)
/* harmony export */ });
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _catalog__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./catalog */ "./assets/js/theme/catalog.js");
/* harmony import */ var _papathemes_compare_products__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../papathemes/compare-products */ "./assets/js/papathemes/compare-products.js");
/* harmony import */ var _common_faceted_search__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./common/faceted-search */ "./assets/js/theme/common/faceted-search.js");
/* harmony import */ var _theme_common_utils_translations_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../theme/common/utils/translations-utils */ "./assets/js/theme/common/utils/translations-utils.js");
/* harmony import */ var _papathemes_action_bar__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../papathemes/action-bar */ "./assets/js/papathemes/action-bar.js");
/* harmony import */ var _papathemes_bulk_order__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../papathemes/bulk-order */ "./assets/js/papathemes/bulk-order.js");
/* harmony import */ var _papathemes_search_in_category__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../papathemes/search-in-category */ "./assets/js/papathemes/search-in-category.js");
/* harmony import */ var _beautify_shop_by_price_slider__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../beautify/shop-by-price-slider */ "./assets/js/beautify/shop-by-price-slider.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }


// Supermarket Mod
// import compareProducts from './global/compare-products';



 // Papathemes - Supermarket
// import { autoExpandCategoryMenu } from '../papathemes/theme-utils'; // Supermarket



var Category = /*#__PURE__*/function (_CatalogPage) {
  function Category(context) {
    var _this;
    _this = _CatalogPage.call(this, context) || this;
    _this.validationDictionary = (0,_theme_common_utils_translations_utils__WEBPACK_IMPORTED_MODULE_4__.createTranslationDictionary)(context);
    return _this;
  }
  _inheritsLoose(Category, _CatalogPage);
  var _proto = Category.prototype;
  _proto.onReady = function onReady() {
    // console.log('category onReady');
    // autoExpandCategoryMenu(this.context); // Supermarket

    // Papathemes - Bulk Order
    if (this.context && (this.context.show_bulk_order_mode || this.context.useBulkOrder)) {
      this.bulkOrder = (0,_papathemes_bulk_order__WEBPACK_IMPORTED_MODULE_6__["default"])(this.context);
    }

    // Supermarket Mod
    // compareProducts(this.context.urls);
    (0,_papathemes_compare_products__WEBPACK_IMPORTED_MODULE_2__["default"])(this.context);
    if ($('#facetedSearch').length > 0) {
      this.initFacetedSearch();
    } else {
      this.onSortBySubmit = this.onSortBySubmit.bind(this);
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_0__.hooks.on('sortBy-submitted', this.onSortBySubmit);

      // papathemes-beautify
      (0,_beautify_shop_by_price_slider__WEBPACK_IMPORTED_MODULE_8__["default"])();
      if (this.context.categorypage_search === 'show') {
        $('body').on('afterupdate.searchincategory', function () {
          return (0,_beautify_shop_by_price_slider__WEBPACK_IMPORTED_MODULE_8__["default"])();
        });
      }
    }

    // Papathemes - Supermarket
    (0,_papathemes_action_bar__WEBPACK_IMPORTED_MODULE_5__["default"])();

    // Supermarket
    if (this.context.categorypage_search === 'show') {
      this.initSearchInCategory();
    }

    // papathemes-beautify
    $('#categories-navList .navList-action--checkbox').on('click', function (event) {
      return $(event.target).toggleClass('is-selected');
    });
  }

  // Supermarket
  ;
  _proto.destroy = function destroy() {
    if (this.searchInCategory) {
      this.searchInCategory.destroy();
    }
    if (this.facetedSearch) {
      this.facetedSearch.destroy();
    } else {
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_0__.hooks.off('sortBy-submitted', this.onSortBySubmit);
    }
  }

  // Supermarket
  ;
  _proto.initSearchInCategory = function initSearchInCategory() {
    var _this2 = this;
    this.searchInCategory = new _papathemes_search_in_category__WEBPACK_IMPORTED_MODULE_7__["default"]({
      context: this.context,
      facetedSearch: this.facetedSearch,
      searchCallback: function searchCallback(content) {
        $('#product-listing-container').html(content.productListing);
        if (_this2.bulkOrder) {
          _this2.bulkOrder.reinit();
        }
        (0,_papathemes_action_bar__WEBPACK_IMPORTED_MODULE_5__["default"])();
        $('body').triggerHandler('compareReset');
        $('html, body').animate({
          scrollTop: 0
        }, 100);
      }
    });
  };
  _proto.initFacetedSearch = function initFacetedSearch() {
    var _this3 = this;
    var _this$validationDicti = this.validationDictionary,
      onMinPriceError = _this$validationDicti.price_min_evaluation,
      onMaxPriceError = _this$validationDicti.price_max_evaluation,
      minPriceNotEntered = _this$validationDicti.price_min_not_entered,
      maxPriceNotEntered = _this$validationDicti.price_max_not_entered,
      onInvalidPrice = _this$validationDicti.price_invalid_value;
    var $productListingContainer = $('#product-listing-container');
    var $facetedSearchContainer = $('#faceted-search-container');
    var productsPerPage = this.context.categoryProductsPerPage;
    var requestOptions = {
      config: {
        category: {
          shop_by_price: true,
          products: {
            limit: productsPerPage
          }
        }
      },
      template: {
        productListing: 'category/product-listing',
        sidebar: 'category/sidebar'
      },
      showMore: 'category/show-more'
    };
    this.facetedSearch = new _common_faceted_search__WEBPACK_IMPORTED_MODULE_3__["default"](requestOptions, function (content) {
      $productListingContainer.html(content.productListing);
      $facetedSearchContainer.html(content.sidebar);

      // Papathemes - Bulk Order
      if (_this3.bulkOrder) {
        _this3.bulkOrder.reinit();
      }
      $('body').triggerHandler('compareReset');
      $('html, body').animate({
        scrollTop: 0
      }, 100);
    }, {
      validationErrorMessages: {
        onMinPriceError: onMinPriceError,
        onMaxPriceError: onMaxPriceError,
        minPriceNotEntered: minPriceNotEntered,
        maxPriceNotEntered: maxPriceNotEntered,
        onInvalidPrice: onInvalidPrice
      }
    });
  };
  return Category;
}(_catalog__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9jYXRlZ29yeV9qcy5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFpRDtBQUUzQjtBQUNpQztBQUFBLElBRWxDRyxnQkFBZ0I7RUFDakM7QUFDSjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7RUFDSSxTQUFBQSxpQkFBWUMsT0FBTyxFQUFFO0lBQ2pCO0lBQ0EsSUFBSSxDQUFDQyxRQUFRLEdBQUdDLHNEQUFBLENBQVMsSUFBSSxDQUFDRCxRQUFRLENBQUNFLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRSxHQUFHLENBQUM7SUFDdkQsSUFBSSxDQUFDQyxPQUFPLEdBQUcsSUFBSSxDQUFDQSxPQUFPLENBQUNELElBQUksQ0FBQyxJQUFJLENBQUM7SUFDdEMsSUFBSSxDQUFDRSxZQUFZLEdBQUcsSUFBSSxDQUFDQSxZQUFZLENBQUNGLElBQUksQ0FBQyxJQUFJLENBQUM7SUFDaEQsSUFBSSxDQUFDRyxPQUFPLEdBQUcsSUFBSSxDQUFDQSxPQUFPLENBQUNILElBQUksQ0FBQyxJQUFJLENBQUM7SUFDdEMsSUFBSSxDQUFDSSxhQUFhLEdBQUcsSUFBSSxDQUFDQSxhQUFhLENBQUNKLElBQUksQ0FBQyxJQUFJLENBQUM7SUFDbEQsSUFBSSxDQUFDSCxPQUFPLEdBQUdBLE9BQU87SUFDdEIsSUFBSSxDQUFDUSxLQUFLLEdBQUdDLENBQUMsQ0FBQyxNQUFNLENBQUM7SUFDdEIsSUFBSSxDQUFDQyxNQUFNLEdBQUdELENBQUMsQ0FBQywyQkFBMkIsQ0FBQztJQUM1QyxJQUFJLENBQUNFLEtBQUssR0FBRyxJQUFJLENBQUNELE1BQU0sQ0FBQ0UsT0FBTyxDQUFDLE1BQU0sQ0FBQztJQUN4QyxJQUFJLENBQUNDLE1BQU0sR0FBRyxJQUFJLENBQUNGLEtBQUssQ0FBQ0csSUFBSSxDQUFDLGNBQWMsQ0FBQyxDQUFDQyxJQUFJLENBQUMsQ0FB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QUFFSDtVQUNYO1FBQ0o7TUFDSixDQUFDO01BQ0RwRixRQUFRLEVBQUU7UUFDTkMsY0FBYyxFQUFFLDBCQUEwQjtRQUMxQ0MsT0FBTyxFQUFFO01BQ2IsQ0FBQztNQUNEUyxRQUFRLEVBQUU7SUFDZCxDQUFDO0lBRUQsSUFBSSxDQUFDdkMsYUFBYSxHQUFHLElBQUl5RSw4REFBYSxDQUFDOUMsY0FBYyxFQUFFLFVBQUNnQixPQUFPLEVBQUs7TUFDaEVtRSx3QkFBd0IsQ0FBQ2pCLElBQUksQ0FBQ2xELE9BQU8sQ0FBQ2QsY0FBYyxDQUFDO01BQ3JEa0YsdUJBQXVCLENBQUNsQixJQUFJLENBQUNsRCxPQUFPLENBQUNiLE9BQU8sQ0FBQzs7TUFFN0M7TUFDQSxJQUFJb0UsTUFBSSxDQUFDWixTQUFTLEVBQUU7UUFDaEJZLE1BQUksQ0FBQ1osU0FBUyxDQUFDUSxNQUFNLENBQUMsQ0FBQztNQUMzQjtNQUVBekcsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDMEcsY0FBYyxDQUFDLGNBQWMsQ0FBQztNQUV4QzFHLENBQUMsQ0FBQyxZQUFZLENBQUMsQ0FBQzJHLE9BQU8sQ0FBQztRQUNwQkMsU0FBUyxFQUFFO01BQ2YsQ0FBQyxFQUFFLEdBQUcsQ0FBQztJQUNYLENBQUMsRUFBRTtNQUNDbUIsdUJBQXVCLEVBQUU7UUFDckJoQixlQUFlLEVBQWZBLGVBQWU7UUFDZkUsZUFBZSxFQUFmQSxlQUFlO1FBQ2ZFLGtCQUFrQixFQUFsQkEsa0JBQWtCO1FBQ2xCRSxrQkFBa0IsRUFBbEJBLGtCQUFrQjtRQUNsQkUsY0FBYyxFQUFkQTtNQUNKO0lBQ0osQ0FBQyxDQUFDO0VBQ04sQ0FBQztFQUFBLE9BQUE5QixRQUFBO0FBQUEsRUFqSWlDUCxnREFBVyIsInNvdXJjZXMiOlsid2VicGFjazovL3BhcGF0aGVtZXMtYmVhdXRpZnkvLi9hc3NldHMvanMvcGFwYXRoZW1lcy9zZWFyY2gtaW4tY2F0ZWdvcnkuanMiLCJ3ZWJwYWNrOi8vcGFwYXRoZW1lcy1iZWF1dGlmeS8uL2Fzc2V0cy9qcy90aGVtZS9jYXRlZ29yeS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBhcGkgfSBmcm9tICdAYmlnY29tbWVyY2Uvc3RlbmNpbC11dGlscyc7XG5pbXBvcnQgeyBkZWJvdW5jZSB9IGZyb20gJ2xvZGFzaCc7XG5pbXBvcnQgVXJsIGZyb20gJ3VybCc7XG5pbXBvcnQgdXJsVXRpbHMgZnJvbSAnLi4vdGhlbWUvY29tbW9uL3V0aWxzL3VybC11dGlscyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNlYXJjaEluQ2F0ZWdvcnkge1xuICAgIC8qKlxuICAgICAqIENvbnN0cnVjdG9yXG4gICAgICpcbiAgICAgKiBTaG91bGQgYmUgY29uc3RydWN0ZWQgYWZ0ZXIgRmFjZXRlZFNlYXJjaCBvYmplY3QgY29uc3RydWN0ZWRcbiAgICAgKiBzbyB0aGF0IEZhY2V0ZWRTZWFyY2ggYHN0YXRlY2hhbmdlYCBldmVudCBjYWxsYmFjayBjYW4gYmUgZXhlY3V0ZWQuXG4gICAgICpcbiAgICAgKiBgb3B0aW9uc2AgaW5jbHVkZXM6XG4gICAgICogLSAob2JqZWN0KSBgY29udGV4dGA6IGZyb20gUGFnZU1hbmFnZXIuY29udGV4dC5cbiAgICAgKiAtIChvYmplY3QpIGBmYWNldGVkU2VhcmNoYFxuICAgICAqIC0gKGZ1bmN0aW9uKSBgc2VhcmNoQ2FsbGJhY2tgOiBjYWxsYmFjayB0byByZS1yZW5kZXIgc2VhcmNoIHJlc3VsdHMuXG4gICAgICpcbiAgICAgKiBAcGFyYW0ge29iamVjdH0gb3B0aW9uc1xuICAgICAqL1xuICAgIGNvbnN0cnVjdG9yKG9wdGlvbnMpIHtcbiAgICAgICAgLy8gY29uc29sZS5sb2coJ3NlYXJjaC1pbi1jYXRlZ29yeSBjb25zdHJ1Y3RvcicpO1xuICAgICAgICB0aGlzLmRvU2VhcmNoID0gZGVib3VuY2UodGhpcy5kb1NlYXJjaC5iaW5kKHRoaXMpLCA1MDApO1xuICAgICAgICB0aGlzLm9uSW5wdXQgPSB0aGlzLm9uSW5wdXQuYmluZCh0aGlzKTtcbiAgICAgICAgdGhpcy5vbkZvcm1TdWJtaXQgPSB0aGlzLm9uRm9ybVN1Ym1pdC5iaW5kKHRoaXMpO1xuICAgICAgICB0aGlzLm9uQ2xlYXIgPSB0aGlzLm9uQ2xlYXIuYmluZCh0aGlzKTtcbiAgICAgICAgdGhpcy5vblN0YXRlQ2hhbmdlID0gdGhpcy5vblN0YXRlQ2hhbmdlLmJpbmQodGhpcyk7XG4gICAgICAgIHRoaXMub3B0aW9ucyA9IG9wdGlvbnM7XG4gICAgICAgIHRoaXMuJGJvZHkgPSAkKCdib2R5Jyk7XG4gICAgICAgIHRoaXMuJGlucHV0ID0gJCgnW2RhdGEtc2VhcmNoLWluLWNhdGVnb3J5XScpO1xuICAgICAgICB0aGlzLiRmb3JtID0gdGhpcy4kaW5wdXQuY2xvc2VzdCgnZm9ybScpO1xuICAgICAgICB0aGlzLiRjbGVhciA9IHRoaXMuJGZvcm0uZmluZCgnW2RhdGEtY2xlYXJdJykuaGlkZSgpO1xuICAgICAgICB0aGlzLm9yaWdpbmFsUGF0aG5hbWUgPSB3aW5kb3cubG9jYXRpb24ucGF0aG5hbWU7XG5cbiAgICAgICAgaWYgKG9wdGlvbnMgJiYgb3B0aW9ucy5mYWNldGVkU2VhcmNoKSB7XG4gICAgICAgICAgICB0aGlzLm9wdGlvbnMuZmFjZXRlZFNlYXJjaC51cGRhdGVWaWV3Q2FsbGJhY2sgPSB0aGlzLnVwZGF0ZVZpZXdGYWNldGVkU2VhcmNoLmJpbmQodGhpcyk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmJpbmRFdmVudHMoKTtcblxuICAgICAgICBjb25zdCB1cmwgPSBVcmwucGFyc2UodXJsVXRpbHMuZ2V0VXJsKCksIHRydWUpO1xuICAgICAgICBpZiAodXJsLnF1ZXJ5LnEpIHtcbiAgICAgICAgICAgIHRoaXMuJGlucHV0LnZhbCh1cmwucXVlcnkucSk7XG4gICAgICAgICAgICB0aGlzLiRjbGVhci5zaG93KCk7XG4gICAgICAgICAgICAkKHdpbmRvdykudHJpZ2dlcignc3RhdGVjaGFuZ2UnKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGRlc3Ryb3koKSB7XG4gICAgICAgIC8vIGNvbnNvbGUubG9nKCdzZWFyY2gtaW4tY2F0ZWdvcnkgZGVzdHJveScpO1xuICAgICAgICB0aGlzLnVuYmluZEV2ZW50cygpO1xuICAgIH1cblxuICAgIGJpbmRFdmVudHMoKSB7XG4gICAgICAgIHRoaXMuJGlucHV0Lm9uKCdpbnB1dCcsIHRoaXMub25JbnB1dCk7XG4gICAgICAgIHRoaXMuJGZvcm0ub24oJ3N1Ym1pdCcsIHRoaXMub25Gb3JtU3VibWl0KTtcbiAgICAgICAgdGhpcy4kY2xlYXIub24oJ2NsaWNrJywgdGhpcy5vbkNsZWFyKTtcblxuICAgICAgICBpZiAoJCgnI2ZhY2V0ZWRTZWFyY2gnKS5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgICQod2luZG93KS5vbignc3RhdGVjaGFuZ2UnLCB0aGlzLm9uU3RhdGVDaGFuZ2UpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgdW5iaW5kRXZlbnRzKCkge1xuICAgICAgICB0aGlzLiRpbnB1dC5vZmYoJ2lucHV0JywgdGhpcy5vbklucHV0KTtcbiAgICAgICAgdGhpcy4kZm9ybS5vZmYoJ3N1Ym1pdCcsIHRoaXMub25Gb3JtU3VibWl0KTtcbiAgICAgICAgdGhpcy4kY2xlYXIub2ZmKCdjbGljaycsIHRoaXMub25DbGVhcik7XG4gICAgICAgICQod2luZG93KS5vZmYoJ3N0YXRlY2hhbmdlJywgdGhpcy5vblN0YXRlQ2hhbmdlKTtcbiAgICB9XG5cbiAgICBvbkZvcm1TdWJtaXQoKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBvbkNsZWFyKGV2ZW50KSB7XG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuJGNsZWFyLmhpZGUoKTtcbiAgICAgICAgdGhpcy4kaW5wdXQudmFsKCcnKS50cmlnZ2VyKCdpbnB1dCcpO1xuICAgIH1cblxuICAgIG9uSW5wdXQoZXZlbnQpIHtcbiAgICAgICAgdGhpcy5kb1NlYXJjaCgkKGV2ZW50LnRhcmdldCkudmFsKCkpO1xuICAgIH1cblxuICAgIG9uU3RhdGVDaGFuZ2UoKSB7XG4gICAgICAgIC8vIGNvbnNvbGUubG9nKCdzZWFyY2gtaW4tY2F0ZWdvcnkgc3RhdGVjaGFuZ2UnKTtcbiAgICAgICAgbGV0IHNlYXJjaFVybCA9IHVybFV0aWxzLmdldFVybCgpO1xuICAgICAgICBjb25zdCB1cmwgPSBVcmwucGFyc2Uoc2VhcmNoVXJsLCB0cnVlKTtcbiAgICAgICAgY29uc3Qgc2VhcmNoUXVlcnkgPSB1cmwucXVlcnkuc2VhcmNoX3F1ZXJ5IHx8IHVybC5xdWVyeS5zZWFyY2hfcXVlcnlfYWR2IHx8IHVybC5xdWVyeS5xO1xuICAgICAgICBsZXQgcmVxdWVzdE9wdGlvbnMgPSB7XG4gICAgICAgICAgICB0ZW1wbGF0ZToge1xuICAgICAgICAgICAgICAgIHByb2R1Y3RMaXN0aW5nOiAnY2F0ZWdvcnkvcHJvZHVjdC1saXN0aW5nJyxcbiAgICAgICAgICAgICAgICBzaWRlYmFyOiAnY2F0ZWdvcnkvc2lkZWJhcicsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgY29uZmlnOiB7XG4gICAgICAgICAgICAgICAgY2F0ZWdvcnk6IHtcbiAgICAgICAgICAgICAgICAgICAgc2hvcF9ieV9wcmljZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfTtcblxuICAgICAgICBpZiAoc2VhcmNoUXVlcnkpIHtcbiAgICAgICAgICAgIHVybC5xdWVyeS5zZWFyY2hfcXVlcnlfYWR2ID0gc2VhcmNoUXVlcnk7XG5cbiAgICAgICAgICAgIGRlbGV0ZSB1cmwucXVlcnkuc2VhcmNoX3F1ZXJ5O1xuICAgICAgICAgICAgZGVsZXRlIHVybC5xdWVyeS5xO1xuICAgICAgICAgICAgZGVsZXRlIHVybC5xdWVyeS5jYXRlZ29yeTtcblxuICAgICAgICAgICAgaWYgKHRoaXMub3B0aW9ucy5jb250ZXh0LmNhdGVnb3J5SWQpIHtcbiAgICAgICAgICAgICAgICB1cmwucXVlcnlbJ2NhdGVnb3J5W10nXSA9IHRoaXMub3B0aW9ucy5jb250ZXh0LmNhdGVnb3J5SWQ7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGRlbGV0ZSB1cmwucXVlcnlbJ2NhdGVnb3J5W10nXTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHRoaXMub3B0aW9ucy5jb250ZXh0LmNhdGVnb3J5cGFnZV9zZWFyY2hfc3Vicykge1xuICAgICAgICAgICAgICAgIHVybC5xdWVyeS5zZWFyY2hzdWJzID0gJ09OJztcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgc2VhcmNoVXJsID0gYC9zZWFyY2gucGhwPyR7dXJsVXRpbHMuYnVpbGRRdWVyeVN0cmluZyh1cmwucXVlcnkpfWA7XG5cbiAgICAgICAgICAgIHJlcXVlc3RPcHRpb25zID0ge1xuICAgICAgICAgICAgICAgIHRlbXBsYXRlOiB7XG4gICAgICAgICAgICAgICAgICAgIHByb2R1Y3RMaXN0aW5nOiAnc3VwZXJtYXJrZXQvc2VhcmNoLWluLWNhdGVnb3J5L3Byb2R1Y3QtbGlzdGluZycsXG4gICAgICAgICAgICAgICAgICAgIHNpZGViYXI6ICdzdXBlcm1hcmtldC9zZWFyY2gtaW4tY2F0ZWdvcnkvc2lkZWJhcicsXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICBzaG93TW9yZTogJ3NlYXJjaC9zaG93LW1vcmUnLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuJGZvcm0uYWRkQ2xhc3MoJ2xvYWRpbmcnKTtcbiAgICAgICAgdGhpcy4kYm9keS50cmlnZ2VyKCdiZWZvcmVyZXF1ZXN0LnNlYXJjaGluY2F0ZWdvcnknKTtcblxuICAgICAgICBhcGkuZ2V0UGFnZShzZWFyY2hVcmwsIHJlcXVlc3RPcHRpb25zLCAoZXJyLCBjb250ZW50KSA9PiB7XG4gICAgICAgICAgICB0aGlzLiRmb3JtLnJlbW92ZUNsYXNzKCdsb2FkaW5nJyk7XG5cbiAgICAgICAgICAgIGlmIChlcnIpIHtcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoZXJyKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgdGhpcy4kYm9keS50cmlnZ2VyKCdiZWZvcmV1cGRhdGUuc2VhcmNoaW5jYXRlZ29yeScpO1xuXG4gICAgICAgICAgICBpZiAoY29udGVudCAmJiB0aGlzLm9wdGlvbnMuc2VhcmNoQ2FsbGJhY2spIHtcbiAgICAgICAgICAgICAgICB0aGlzLm9wdGlvbnMuc2VhcmNoQ2FsbGJhY2soY29udGVudCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHRoaXMuJGJvZHkudHJpZ2dlcignYWZ0ZXJ1cGRhdGUuc2VhcmNoaW5jYXRlZ29yeScpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBkb1NlYXJjaChzZWFyY2hRdWVyeSkge1xuICAgICAgICBpZiAoc2VhcmNoUXVlcnkubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICB0aGlzLiRjbGVhci5oaWRlKCk7XG4gICAgICAgICAgICBjb25zdCB1cmwgPSB1cmxVdGlscy5yZW1vdmVQYXJhbXModXJsVXRpbHMuZ2V0VXJsKCksIFsncScsICdzZWFyY2hfcXVlcnknLCAnc2VhcmNoX3F1ZXJ5X2FkdicsICdjYXRlZ29yeScsICdwYWdlJ10pO1xuICAgICAgICAgICAgdXJsVXRpbHMuZ29Ub1VybCh1cmwpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlYXJjaFF1ZXJ5Lmxlbmd0aCA+PSAzKSB7XG4gICAgICAgICAgICB0aGlzLiRjbGVhci5zaG93KCk7XG4gICAgICAgICAgICBsZXQgdXJsID0gdXJsVXRpbHMucmVtb3ZlUGFyYW1zKHVybFV0aWxzLmdldFVybCgpLCBbJ3EnLCAnc2VhcmNoX3F1ZXJ5JywgJ3NlYXJjaF9xdWVyeV9hZHYnLCAncGFnZSddKTtcbiAgICAgICAgICAgIHVybCA9IHVybFV0aWxzLnJlcGxhY2VQYXJhbXModXJsLCB7IHE6IHNlYXJjaFF1ZXJ5IH0pO1xuICAgICAgICAgICAgdXJsVXRpbHMuZ29Ub1VybCh1cmwpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgdXBkYXRlVmlld0ZhY2V0ZWRTZWFyY2goKSB7XG4gICAgICAgIGNvbnN0IGZhY2V0ZWRTZWFyY2ggPSB0aGlzLm9wdGlvbnMuZmFjZXRlZFNlYXJjaDtcbiAgICAgICAgbGV0IHJlcXVlc3RVcmwgPSB1cmxVdGlscy5nZXRVcmwoKTtcbiAgICAgICAgbGV0IHJlcXVlc3RPcHRpb25zID0gZmFjZXRlZFNlYXJjaC5yZXF1ZXN0T3B0aW9ucztcbiAgICAgICAgY29uc3QgdXJsID0gVXJsLnBhcnNlKHJlcXVlc3RVcmwsIHRydWUpO1xuICAgICAgICBjb25zdCBzZWFyY2hRdWVyeSA9IHVybC5xdWVyeS5xIHx8IHVybC5xdWVyeS5zZWFyY2hfcXVlcnk7XG5cbiAgICAgICAgLy8gQ2hlY2sgaWYgdGhlIFVSTCBpcyAnQ2xlYXIgQWxsJywgdGhlbiBjbGVhciB0aGUgc2VhcmNoIHF1ZXJ5IGFzIHdlbGxcbiAgICAgICAgY29uc3Qgc3RkUGFyYW1zID0gWydfYmNfZnNuZicsICdzZWFyY2hfcXVlcnknLCAncScsICdzb3J0JywgJ2xpbWl0JywgJ21vZGUnLCAncGFnZSddO1xuICAgICAgICBjb25zdCBmaWx0ZXJQYXJhbXMgPSBPYmplY3Qua2V5cyh1cmwucXVlcnkpLmZpbHRlcihrZXkgPT4gc3RkUGFyYW1zLmluZGV4T2Yoa2V5KSA9PT0gLTEpO1xuICAgICAgICBjb25zdCBpc0NsZWFyQWxsID0gd2luZG93LmxvY2F0aW9uLnBhdGhuYW1lID09PSAnL3NlYXJjaC5waHAnICYmIGZpbHRlclBhcmFtcy5sZW5ndGggPT09IDA7XG5cbiAgICAgICAgaWYgKGlzQ2xlYXJBbGwpIHtcbiAgICAgICAgICAgIHRoaXMuJGlucHV0LnZhbCgnJyk7XG4gICAgICAgICAgICB0aGlzLiRjbGVhci5oaWRlKCk7XG4gICAgICAgICAgICByZXF1ZXN0VXJsID0gdXJsVXRpbHMucmVtb3ZlUGFyYW1zKHJlcXVlc3RVcmwsIFsuLi5maWx0ZXJQYXJhbXMsICdzZWFyY2hfcXVlcnknLCAncScsICdfYmNfZnNuZiddKS5yZXBsYWNlKCcvc2VhcmNoLnBocCcsIHRoaXMub3JpZ2luYWxQYXRobmFtZSk7XG4gICAgICAgICAgICB3aW5kb3cuaGlzdG9yeS5yZXBsYWNlU3RhdGUoe30sIGRvY3VtZW50LnRpdGxlLCByZXF1ZXN0VXJsKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWFyY2hRdWVyeSkge1xuICAgICAgICAgICAgLy8gU2hvdyBuaWNlIFVSTCBvbiB0aGUgbG9jYXRpb24gYmFyXG4gICAgICAgICAgICBpZiAod2luZG93LmxvY2F0aW9uLnBhdGhuYW1lID09PSAnL3NlYXJjaC5waHAnKSB7XG4gICAgICAgICAgICAgICAgdXJsLnF1ZXJ5LnEgPSBzZWFyY2hRdWVyeTtcbiAgICAgICAgICAgICAgICBkZWxldGUgdXJsLnF1ZXJ5LnNlYXJjaF9xdWVyeTtcbiAgICAgICAgICAgICAgICBpZiAoTnVtYmVyKHVybC5xdWVyeS5jYXRlZ29yeSkgPT09IHRoaXMub3B0aW9ucy5jb250ZXh0LmNhdGVnb3J5SWQpIHtcbiAgICAgICAgICAgICAgICAgICAgZGVsZXRlIHVybC5xdWVyeS5jYXRlZ29yeTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgd2luZG93Lmhpc3RvcnkucmVwbGFjZVN0YXRlKHt9LCBkb2N1bWVudC50aXRsZSwgYCR7dGhpcy5vcmlnaW5hbFBhdGhuYW1lfT8ke3VybFV0aWxzLmJ1aWxkUXVlcnlTdHJpbmcodXJsLnF1ZXJ5KX1gKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgZGVsZXRlIHVybC5xdWVyeS5xO1xuICAgICAgICAgICAgdXJsLnF1ZXJ5LnNlYXJjaF9xdWVyeSA9IHNlYXJjaFF1ZXJ5O1xuICAgICAgICAgICAgaWYgKCF1cmwucXVlcnkuY2F0ZWdvcnkpIHtcbiAgICAgICAgICAgICAgICB1cmwucXVlcnkuY2F0ZWdvcnkgPSB0aGlzLm9wdGlvbnMuY29udGV4dC5jYXRlZ29yeUlkO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICByZXF1ZXN0VXJsID0gYC9zZWFyY2gucGhwPyR7dXJsVXRpbHMuYnVpbGRRdWVyeVN0cmluZyh1cmwucXVlcnkpfWA7XG4gICAgICAgICAgICByZXF1ZXN0T3B0aW9ucyA9IHtcbiAgICAgICAgICAgICAgICB0ZW1wbGF0ZToge1xuICAgICAgICAgICAgICAgICAgICBwcm9kdWN0TGlzdGluZzogJ3N1cGVybWFya2V0L3NlYXJjaC1pbi1jYXRlZ29yeS9wcm9kdWN0LWxpc3RpbmcnLFxuICAgICAgICAgICAgICAgICAgICBzaWRlYmFyOiAnc3VwZXJtYXJrZXQvc2VhcmNoLWluLWNhdGVnb3J5L3NpZGViYXInLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgc2hvd01vcmU6ICdzZWFyY2gvc2hvdy1tb3JlJyxcbiAgICAgICAgICAgIH07XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLiRpbnB1dC52YWwoJycpO1xuICAgICAgICB9XG5cbiAgICAgICAgJChmYWNldGVkU2VhcmNoLm9wdGlvbnMuYmxvY2tlclNlbGVjdG9yKS5zaG93KCk7XG4gICAgICAgIHRoaXMuJGZvcm0uYWRkQ2xhc3MoJ2xvYWRpbmcnKTtcblxuICAgICAgICB0aGlzLiRib2R5LnRyaWdnZXIoJ2JlZm9yZXJlcXVlc3Quc2VhcmNoaW5jYXRlZ29yeScpO1xuXG4gICAgICAgIGFwaS5nZXRQYWdlKHJlcXVlc3RVcmwsIHJlcXVlc3RPcHRpb25zLCAoZXJyLCBjb250ZW50KSA9PiB7IC8vIFN1cGVybWFya2V0IE1PRFxuICAgICAgICAgICAgJChmYWNldGVkU2VhcmNoLm9wdGlvbnMuYmxvY2tlclNlbGVjdG9yKS5oaWRlKCk7XG4gICAgICAgICAgICB0aGlzLiRmb3JtLnJlbW92ZUNsYXNzKCdsb2FkaW5nJyk7XG5cbiAgICAgICAgICAgIGlmIChlcnIpIHtcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoZXJyKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgdGhpcy4kYm9keS50cmlnZ2VyKCdiZWZvcmV1cGRhdGUuc2VhcmNoaW5jYXRlZ29yeScpO1xuXG4gICAgICAgICAgICAvLyBSZWZyZXNoIHZpZXcgd2l0aCBuZXcgY29udGVudFxuICAgICAgICAgICAgZmFjZXRlZFNlYXJjaC5yZWZyZXNoVmlldyhjb250ZW50KTtcblxuICAgICAgICAgICAgdGhpcy4kYm9keS50cmlnZ2VyKCdhZnRlcnVwZGF0ZS5zZWFyY2hpbmNhdGVnb3J5Jyk7XG4gICAgICAgIH0pO1xuICAgIH1cbn1cbiIsImltcG9ydCB7IG9uY2UgfSBmcm9tICdsb2Rhc2gnO1xuaW1wb3J0IHsgaG9va3MgfSBmcm9tICdAYmlnY29tbWVyY2Uvc3RlbmNpbC11dGlscyc7XG5pbXBvcnQgQ2F0YWxvZ1BhZ2UgZnJvbSAnLi9jYXRhbG9nJztcbi8vIFN1cGVybWFya2V0IE1vZFxuLy8gaW1wb3J0IGNvbXBhcmVQcm9kdWN0cyBmcm9tICcuL2dsb2JhbC9jb21wYXJlLXByb2R1Y3RzJztcbmltcG9ydCBjb21wYXJlUHJvZHVjdHMgZnJvbSAnLi4vcGFwYXRoZW1lcy9jb21wYXJlLXByb2R1Y3RzJztcbmltcG9ydCBGYWNldGVkU2VhcmNoIGZyb20gJy4vY29tbW9uL2ZhY2V0ZWQtc2VhcmNoJztcbmltcG9ydCB7IGNyZWF0ZVRyYW5zbGF0aW9uRGljdGlvbmFyeSB9IGZyb20gJy4uL3RoZW1lL2NvbW1vbi91dGlscy90cmFuc2xhdGlvbnMtdXRpbHMnO1xuaW1wb3J0IGFjdGlvbkJhckZhY3RvcnkgZnJvbSAnLi4vcGFwYXRoZW1lcy9hY3Rpb24tYmFyJzsgLy8gUGFwYXRoZW1lcyAtIFN1cGVybWFya2V0XG4vLyBpbXBvcnQgeyBhdXRvRXhwYW5kQ2F0ZWdvcnlNZW51IH0gZnJvbSAnLi4vcGFwYXRoZW1lcy90aGVtZS11dGlscyc7IC8vIFN1cGVybWFya2V0XG5pbXBvcnQgYnVsa09yZGVyRmFjdG9yeSBmcm9tICcuLi9wYXBhdGhlbWVzL2J1bGstb3JkZXInO1xuaW1wb3J0IFNlYXJjaEluQ2F0ZWdvcnkgZnJvbSAnLi4vcGFwYXRoZW1lcy9zZWFyY2gtaW4tY2F0ZWdvcnknO1xuaW1wb3J0IGluaXRTaG9wQnlQcmljZVNsaWRlciBmcm9tICcuLi9iZWF1dGlmeS9zaG9wLWJ5LXByaWNlLXNsaWRlcic7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENhdGVnb3J5IGV4dGVuZHMgQ2F0YWxvZ1BhZ2Uge1xuICAgIGNvbnN0cnVjdG9yKGNvbnRleHQpIHtcbiAgICAgICAgc3VwZXIoY29udGV4dCk7XG4gICAgICAgIHRoaXMudmFsaWRhdGlvbkRpY3Rpb25hcnkgPSBjcmVhdGVUcmFuc2xhdGlvbkRpY3Rpb25hcnkoY29udGV4dCk7XG4gICAgfVxuXG4gICAgb25SZWFkeSgpIHtcbiAgICAgICAgLy8gY29uc29sZS5sb2coJ2NhdGVnb3J5IG9uUmVhZHknKTtcbiAgICAgICAgLy8gYXV0b0V4cGFuZENhdGVnb3J5TWVudSh0aGlzLmNvbnRleHQpOyAvLyBTdXBlcm1hcmtldFxuXG4gICAgICAgIC8vIFBhcGF0aGVtZXMgLSBCdWxrIE9yZGVyXG4gICAgICAgIGlmICh0aGlzLmNvbnRleHQgJiYgKHRoaXMuY29udGV4dC5zaG93X2J1bGtfb3JkZXJfbW9kZSB8fCB0aGlzLmNvbnRleHQudXNlQnVsa09yZGVyKSkge1xuICAgICAgICAgICAgdGhpcy5idWxrT3JkZXIgPSBidWxrT3JkZXJGYWN0b3J5KHRoaXMuY29udGV4dCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTdXBlcm1hcmtldCBNb2RcbiAgICAgICAgLy8gY29tcGFyZVByb2R1Y3RzKHRoaXMuY29udGV4dC51cmxzKTtcbiAgICAgICAgY29tcGFyZVByb2R1Y3RzKHRoaXMuY29udGV4dCk7XG5cbiAgICAgICAgaWYgKCQoJyNmYWNldGVkU2VhcmNoJykubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgdGhpcy5pbml0RmFjZXRlZFNlYXJjaCgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5vblNvcnRCeVN1Ym1pdCA9IHRoaXMub25Tb3J0QnlTdWJtaXQuYmluZCh0aGlzKTtcbiAgICAgICAgICAgIGhvb2tzLm9uKCdzb3J0Qnktc3VibWl0dGVkJywgdGhpcy5vblNvcnRCeVN1Ym1pdCk7XG5cbiAgICAgICAgICAgIC8vIHBhcGF0aGVtZXMtYmVhdXRpZnlcbiAgICAgICAgICAgIGluaXRTaG9wQnlQcmljZVNsaWRlcigpO1xuICAgICAgICAgICAgaWYgKHRoaXMuY29udGV4dC5jYXRlZ29yeXBhZ2Vfc2VhcmNoID09PSAnc2hvdycpIHtcbiAgICAgICAgICAgICAgICAkKCdib2R5Jykub24oJ2FmdGVydXBkYXRlLnNlYXJjaGluY2F0ZWdvcnknLCAoKSA9PiBpbml0U2hvcEJ5UHJpY2VTbGlkZXIoKSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBQYXBhdGhlbWVzIC0gU3VwZXJtYXJrZXRcbiAgICAgICAgYWN0aW9uQmFyRmFjdG9yeSgpO1xuXG4gICAgICAgIC8vIFN1cGVybWFya2V0XG4gICAgICAgIGlmICh0aGlzLmNvbnRleHQuY2F0ZWdvcnlwYWdlX3NlYXJjaCA9PT0gJ3Nob3cnKSB7XG4gICAgICAgICAgICB0aGlzLmluaXRTZWFyY2hJbkNhdGVnb3J5KCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBwYXBhdGhlbWVzLWJlYXV0aWZ5XG4gICAgICAgICQoJyNjYXRlZ29yaWVzLW5hdkxpc3QgLm5hdkxpc3QtYWN0aW9uLS1jaGVja2JveCcpLm9uKCdjbGljaycsIGV2ZW50ID0+ICQoZXZlbnQudGFyZ2V0KS50b2dnbGVDbGFzcygnaXMtc2VsZWN0ZWQnKSk7XG4gICAgfVxuXG4gICAgLy8gU3VwZXJtYXJrZXRcbiAgICBkZXN0cm95KCkge1xuICAgICAgICBpZiAodGhpcy5zZWFyY2hJbkNhdGVnb3J5KSB7XG4gICAgICAgICAgICB0aGlzLnNlYXJjaEluQ2F0ZWdvcnkuZGVzdHJveSgpO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmZhY2V0ZWRTZWFyY2gpIHtcbiAgICAgICAgICAgIHRoaXMuZmFjZXRlZFNlYXJjaC5kZXN0cm95KCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBob29rcy5vZmYoJ3NvcnRCeS1zdWJtaXR0ZWQnLCB0aGlzLm9uU29ydEJ5U3VibWl0KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8vIFN1cGVybWFya2V0XG4gICAgaW5pdFNlYXJjaEluQ2F0ZWdvcnkoKSB7XG4gICAgICAgIHRoaXMuc2VhcmNoSW5DYXRlZ29yeSA9IG5ldyBTZWFyY2hJbkNhdGVnb3J5KHtcbiAgICAgICAgICAgIGNvbnRleHQ6IHRoaXMuY29udGV4dCxcbiAgICAgICAgICAgIGZhY2V0ZWRTZWFyY2g6IHRoaXMuZmFjZXRlZFNlYXJjaCxcbiAgICAgICAgICAgIHNlYXJjaENhbGxiYWNrOiAoY29udGVudCkgPT4ge1xuICAgICAgICAgICAgICAgICQoJyNwcm9kdWN0LWxpc3RpbmctY29udGFpbmVyJykuaHRtbChjb250ZW50LnByb2R1Y3RMaXN0aW5nKTtcblxuICAgICAgICAgICAgICAgIGlmICh0aGlzLmJ1bGtPcmRlcikge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmJ1bGtPcmRlci5yZWluaXQoKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBhY3Rpb25CYXJGYWN0b3J5KCk7XG5cbiAgICAgICAgICAgICAgICAkKCdib2R5JykudHJpZ2dlckhhbmRsZXIoJ2NvbXBhcmVSZXNldCcpO1xuXG4gICAgICAgICAgICAgICAgJCgnaHRtbCwgYm9keScpLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgICAgICBzY3JvbGxUb3A6IDAsXG4gICAgICAgICAgICAgICAgfSwgMTAwKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGluaXRGYWNldGVkU2VhcmNoKCkge1xuICAgICAgICBjb25zdCB7XG4gICAgICAgICAgICBwcmljZV9taW5fZXZhbHVhdGlvbjogb25NaW5QcmljZUVycm9yLFxuICAgICAgICAgICAgcHJpY2VfbWF4X2V2YWx1YXRpb246IG9uTWF4UHJpY2VFcnJvcixcbiAgICAgICAgICAgIHByaWNlX21pbl9ub3RfZW50ZXJlZDogbWluUHJpY2VOb3RFbnRlcmVkLFxuICAgICAgICAgICAgcHJpY2VfbWF4X25vdF9lbnRlcmVkOiBtYXhQcmljZU5vdEVudGVyZWQsXG4gICAgICAgICAgICBwcmljZV9pbnZhbGlkX3ZhbHVlOiBvbkludmFsaWRQcmljZSxcbiAgICAgICAgfSA9IHRoaXMudmFsaWRhdGlvbkRpY3Rpb25hcnk7XG4gICAgICAgIGNvbnN0ICRwcm9kdWN0TGlzdGluZ0NvbnRhaW5lciA9ICQoJyNwcm9kdWN0LWxpc3RpbmctY29udGFpbmVyJyk7XG4gICAgICAgIGNvbnN0ICRmYWNldGVkU2VhcmNoQ29udGFpbmVyID0gJCgnI2ZhY2V0ZWQtc2VhcmNoLWNvbnRhaW5lcicpO1xuICAgICAgICBjb25zdCBwcm9kdWN0c1BlclBhZ2UgPSB0aGlzLmNvbnRleHQuY2F0ZWdvcnlQcm9kdWN0c1BlclBhZ2U7XG4gICAgICAgIGNvbnN0IHJlcXVlc3RPcHRpb25zID0ge1xuICAgICAgICAgICAgY29uZmlnOiB7XG4gICAgICAgICAgICAgICAgY2F0ZWdvcnk6IHtcbiAgICAgICAgICAgICAgICAgICAgc2hvcF9ieV9wcmljZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICAgICAgcHJvZHVjdHM6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxpbWl0OiBwcm9kdWN0c1BlclBhZ2UsXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB0ZW1wbGF0ZToge1xuICAgICAgICAgICAgICAgIHByb2R1Y3RMaXN0aW5nOiAnY2F0ZWdvcnkvcHJvZHVjdC1saXN0aW5nJyxcbiAgICAgICAgICAgICAgICBzaWRlYmFyOiAnY2F0ZWdvcnkvc2lkZWJhcicsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgc2hvd01vcmU6ICdjYXRlZ29yeS9zaG93LW1vcmUnLFxuICAgICAgICB9O1xuXG4gICAgICAgIHRoaXMuZmFjZXRlZFNlYXJjaCA9IG5ldyBGYWNldGVkU2VhcmNoKHJlcXVlc3RPcHRpb25zLCAoY29udGVudCkgPT4ge1xuICAgICAgICAgICAgJHByb2R1Y3RMaXN0aW5nQ29udGFpbmVyLmh0bWwoY29udGVudC5wcm9kdWN0TGlzdGluZyk7XG4gICAgICAgICAgICAkZmFjZXRlZFNlYXJjaENvbnRhaW5lci5odG1sKGNvbnRlbnQuc2lkZWJhcik7XG5cbiAgICAgICAgICAgIC8vIFBhcGF0aGVtZXMgLSBCdWxrIE9yZGVyXG4gICAgICAgICAgICBpZiAodGhpcy5idWxrT3JkZXIpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmJ1bGtPcmRlci5yZWluaXQoKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgJCgnYm9keScpLnRyaWdnZXJIYW5kbGVyKCdjb21wYXJlUmVzZXQnKTtcblxuICAgICAgICAgICAgJCgnaHRtbCwgYm9keScpLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgIHNjcm9sbFRvcDogMCxcbiAgICAgICAgICAgIH0sIDEwMCk7XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHZhbGlkYXRpb25FcnJvck1lc3NhZ2VzOiB7XG4gICAgICAgICAgICAgICAgb25NaW5QcmljZUVycm9yLFxuICAgICAgICAgICAgICAgIG9uTWF4UHJpY2VFcnJvcixcbiAgICAgICAgICAgICAgICBtaW5QcmljZU5vdEVudGVyZWQsXG4gICAgICAgICAgICAgICAgbWF4UHJpY2VOb3RFbnRlcmVkLFxuICAgICAgICAgICAgICAgIG9uSW52YWxpZFByaWNlLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfSk7XG4gICAgfVxufVxuIl0sIm5hbWVzIjpbImFwaSIsIlVybCIsInVybFV0aWxzIiwiU2VhcmNoSW5DYXRlZ29yeSIsIm9wdGlvbnMiLCJkb1NlYXJjaCIsIl9kZWJvdW5jZSIsImJpbmQiLCJvbklucHV0Iiwib25Gb3JtU3VibWl0Iiwib25DbGVhciIsIm9uU3RhdGVDaGFuZ2UiLCIkYm9keSIsIiQiLCIkaW5wdXQiLCIkZm9ybSIsImNsb3Nlc3QiLCIkY2xlYXIiLCJmaW5kIiwiaGlkZSIsIm9yaWdpbmFsUGF0aG5hbWUiLCJ3aW5kb3ciLCJsb2NhdGlvbiIsInBhdGhuYW1lIiwiZmFjZXRlZFNlYXJjaCIsInVwZGF0ZVZpZXdDYWxsYmFjayIsInVwZGF0ZVZpZXdGYWNldGVkU2VhcmNoIiwiYmluZEV2ZW50cyIsInVybCIsInBhcnNlIiwiZ2V0VXJsIiwicXVlcnkiLCJxIiwidmFsIiwic2hvdyIsInRyaWdnZXIiLCJfcHJvdG8iLCJwcm90b3R5cGUiLCJkZXN0cm95IiwidW5iaW5kRXZlbnRzIiwib24iLCJsZW5ndGgiLCJvZmYiLCJldmVudCIsInByZXZlbnREZWZhdWx0IiwidGFyZ2V0IiwiX3RoaXMiLCJzZWFyY2hVcmwiLCJzZWFyY2hRdWVyeSIsInNlYXJjaF9xdWVyeSIsInNlYXJjaF9xdWVyeV9hZHYiLCJyZXF1ZXN0T3B0aW9ucyIsInRlbXBsYXRlIiwicHJvZHVjdExpc3RpbmciLCJzaWRlYmFyIiwiY29uZmlnIiwiY2F0ZWdvcnkiLCJzaG9wX2J5X3ByaWNlIiwiY29udGV4dCIsImNhdGVnb3J5SWQiLCJjYXRlZ29yeXBhZ2Vfc2VhcmNoX3N1YnMiLCJzZWFyY2hzdWJzIiwiYnVpbGRRdWVyeVN0cmluZyIsInNob3dNb3JlIiwiYWRkQ2xhc3MiLCJnZXRQYWdlIiwiZXJyIiwiY29udGVudCIsInJlbW92ZUNsYXNzIiwiRXJyb3IiLCJzZWFyY2hDYWxsYmFjayIsInJlbW92ZVBhcmFtcyIsImdvVG9VcmwiLCJyZXBsYWNlUGFyYW1zIiwiX3RoaXMyIiwicmVxdWVzdFVybCIsInN0ZFBhcmFtcyIsImZpbHRlclBhcmFtcyIsIk9iamVjdCIsImtleXMiLCJmaWx0ZXIiLCJrZXkiLCJpbmRleE9mIiwiaXNDbGVhckFsbCIsImNvbmNhdCIsInJlcGxhY2UiLCJoaXN0b3J5IiwicmVwbGFjZVN0YXRlIiwiZG9jdW1lbnQiLCJ0aXRsZSIsIk51bWJlciIsImJsb2NrZXJTZWxlY3RvciIsInJlZnJlc2hWaWV3IiwiZGVmYXVsdCIsImhvb2tzIiwiQ2F0YWxvZ1BhZ2UiLCJjb21wYXJlUHJvZHVjdHMiLCJGYWNldGVkU2VhcmNoIiwiY3JlYXRlVHJhbnNsYXRpb25EaWN0aW9uYXJ5IiwiYWN0aW9uQmFyRmFjdG9yeSIsImJ1bGtPcmRlckZhY3RvcnkiLCJpbml0U2hvcEJ5UHJpY2VTbGlkZXIiLCJDYXRlZ29yeSIsIl9DYXRhbG9nUGFnZSIsImNhbGwiLCJ2YWxpZGF0aW9uRGljdGlvbmFyeSIsIl9pbmhlcml0c0xvb3NlIiwib25SZWFkeSIsInNob3dfYnVsa19vcmRlcl9tb2RlIiwidXNlQnVsa09yZGVyIiwiYnVsa09yZGVyIiwiaW5pdEZhY2V0ZWRTZWFyY2giLCJvblNvcnRCeVN1Ym1pdCIsImNhdGVnb3J5cGFnZV9zZWFyY2giLCJpbml0U2VhcmNoSW5DYXRlZ29yeSIsInRvZ2dsZUNsYXNzIiwic2VhcmNoSW5DYXRlZ29yeSIsImh0bWwiLCJyZWluaXQiLCJ0cmlnZ2VySGFuZGxlciIsImFuaW1hdGUiLCJzY3JvbGxUb3AiLCJfdGhpczMiLCJfdGhpcyR2YWxpZGF0aW9uRGljdGkiLCJvbk1pblByaWNlRXJyb3IiLCJwcmljZV9taW5fZXZhbHVhdGlvbiIsIm9uTWF4UHJpY2VFcnJvciIsInByaWNlX21heF9ldmFsdWF0aW9uIiwibWluUHJpY2VOb3RFbnRlcmVkIiwicHJpY2VfbWluX25vdF9lbnRlcmVkIiwibWF4UHJpY2VOb3RFbnRlcmVkIiwicHJpY2VfbWF4X25vdF9lbnRlcmVkIiwib25JbnZhbGlkUHJpY2UiLCJwcmljZV9pbnZhbGlkX3ZhbHVlIiwiJHByb2R1Y3RMaXN0aW5nQ29udGFpbmVyIiwiJGZhY2V0ZWRTZWFyY2hDb250YWluZXIiLCJwcm9kdWN0c1BlclBhZ2UiLCJjYXRlZ29yeVByb2R1Y3RzUGVyUGFnZSIsInByb2R1Y3RzIiwibGltaXQiLCJ2YWxpZGF0aW9uRXJyb3JNZXNzYWdlcyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9
