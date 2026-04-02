"use strict";
(self["webpackChunkpapathemes_beautify"] = self["webpackChunkpapathemes_beautify"] || []).push([["assets_js_theme_home_js"],{

/***/ "./assets/js/theme/home.js"
/*!*********************************!*\
  !*** ./assets/js/theme/home.js ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Home)
/* harmony export */ });
/* harmony import */ var lodash_debounce__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/debounce */ "./node_modules/lodash/debounce.js");
/* harmony import */ var lodash_debounce__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_debounce__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _page_manager__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../page-manager */ "./assets/js/page-manager.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");

var _excluded = ["responsive"],
  _excluded2 = ["breakpoint"],
  _excluded3 = ["breakpoint"];
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
/**
 * This file is added by Supermarket theme.
 */


var Home = /*#__PURE__*/function (_PageManager) {
  function Home() {
    return _PageManager.apply(this, arguments) || this;
  }
  _inheritsLoose(Home, _PageManager);
  var _proto = Home.prototype;
  _proto.onReady = function onReady() {
    this.fixHomeBrandsCarousel();

    // papathemes-beautify
    $('#yotpo_testimonials_btn_copy').on('click', function (event) {
      event.preventDefault();
      $('#yotpo_testimonials_btn').trigger('click');
    });
  };
  _proto.fixHomeBrandsCarousel = function fixHomeBrandsCarousel() {
    var $slick = $('[data-home-brands-slick]');
    if ($slick.length === 0) {
      return;
    }
    var _$slick$data = $slick.data('homeBrandsSlick'),
      responsive = _$slick$data.responsive,
      data = _objectWithoutPropertiesLoose(_$slick$data, _excluded);
    var breakpoints = responsive.map(function (r) {
      return Object.assign({}, data, {
        breakpoint: r.breakpoint
      }, r.settings);
    });
    var getBreakpoint = function getBreakpoint() {
      var width = $(window).innerWidth();
      return breakpoints.reduce(function (prev, current) {
        return current.breakpoint >= width ? current : prev;
      }, data);
    };
    var _getBreakpoint = getBreakpoint(),
      currentBreakpoint = _getBreakpoint.breakpoint,
      currentData = _objectWithoutPropertiesLoose(_getBreakpoint, _excluded2);
    $slick.slick(currentData);
    $(window).on('resize', lodash_debounce__WEBPACK_IMPORTED_MODULE_0___default()(function () {
      var _getBreakpoint2 = getBreakpoint(),
        newBreakpoint = _getBreakpoint2.breakpoint,
        newData = _objectWithoutPropertiesLoose(_getBreakpoint2, _excluded3);
      if (newBreakpoint !== currentBreakpoint) {
        currentBreakpoint = newBreakpoint;
        currentData = newData;
        $slick.slick('unslick').slick(currentData);
      }
    }, 500));
  };
  return Home;
}(_page_manager__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9ob21lX2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQ0E7QUFDQTs7QUFFMEM7QUFBQSxJQUdyQkMsSUFBSSwwQkFBQUMsWUFBQTtFQUFBLFNBQUFELEtBQUE7SUFBQSxPQUFBQyxZQUFBLENBQUFDLEtBQUEsT0FBQUMsU0FBQTtFQUFBO0VBQUFDLGNBQUEsQ0FBQUosSUFBQSxFQUFBQyxZQUFBO0VBQUEsSUFBQUksTUFBQSxHQUFBTCxJQUFBLENBQUFNLFNBQUE7RUFBQUQsTUFBQSxDQUNyQkUsT0FBTyxHQUFQLFNBQUFBLE9BQU9BLENBQUEsRUFBRztJQUNOLElBQUksQ0FBQ0MscUJBQXFCLENBQUMsQ0FBQzs7SUFFNUI7SUFDQUMsQ0FBQyxDQUFDLDhCQUE4QixDQUFDLENBQUNDLEVBQUUsQ0FBQyxPQUFPLEVBQUUsVUFBQ0MsS0FBSyxFQUFLO01BQ3JEQSxLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO01BQ3RCSCxDQUFDLENBQUMseUJBQXlCLENBQUMsQ0FBQ0ksT0FBTyxDQUFDLE9BQU8sQ0FBQztJQUNqRCxDQUFDLENBQUM7RUFDTixDQUFDO0VBQUFSLE1BQUEsQ0FFREcscUJBQXFCLEdBQXJCLFNBQUFBLHFCQUFxQkEsQ0FBQSxFQUFHO0lBQ3BCLElBQU1NLE1BQU0sR0FBR0wsQ0FBQyxDQUFDLDBCQUEwQixDQUFDO0lBRTVDLElBQUlLLE1BQU0sQ0FBQ0MsTUFBTSxLQUFLLENBQUMsRUFBRTtNQUNyQjtJQUNKO0lBRUEsSUFBQUMsWUFBQSxHQUFnQ0YsTUFBTSxDQUFDRyxJQUFJLENBQUMsaUJBQWlCLENBQUM7TUFBdERDLFVBQVUsR0FBQUYsWUFBQSxDQUFWRSxVQUFVO01BQUtELElBQUksR0FBQUUsNkJBQUEsQ0FBQUgsWUFBQSxFQUFBSSxTQUFBO0lBQzNCLElBQU1DLFdBQVcsR0FBR0gsVUFBVSxDQUFDSSxHQUFHLENBQUMsVUFBQUMsQ0FBQztNQUFBLE9BQUFDLE1BQUEsQ0FBQUMsTUFBQSxLQUM3QlIsSUFBSTtRQUNQUyxVQUFVLEVBQUVILENBQUMsQ0FBQ0c7TUFBVSxHQUNyQkgsQ0FBQyxDQUFDSSxRQUFRO0lBQUEsQ0FDZixDQUFDO0lBRUgsSUFBTUMsYUFBYSxHQUFHLFNBQWhCQSxhQUFhQSxDQUFBLEVBQVM7TUFDeEIsSUFBTUMsS0FBSyxHQUFHcEIsQ0FBQyxDQUFDcUIsTUFBTSxDQUFDLENBQUNDLFVBQVUsQ0FBQyxDQUFDO01BQ3BDLE9BQU9WLFdBQVcsQ0FBQ1csTUFBTSxDQUFDLFVBQUNDLElBQUksRUFBRUMsT0FBTztRQUFBLE9BQU1BLE9BQU8sQ0FBQ1IsVUFBVSxJQUFJRyxLQUFLLEdBQUdLLE9BQU8sR0FBR0QsSUFBSTtNQUFBLENBQUMsRUFBRWhCLElBQUksQ0FBQztJQUN0RyxDQUFDO0lBRUQsSUFBQWtCLGNBQUEsR0FBd0RQLGFBQWEsQ0FBQyxDQUFDO01BQXJEUSxpQkFBaUIsR0FBQUQsY0FBQSxDQUE3QlQsVUFBVTtNQUF3QlcsV0FBVyxHQUFBbEIsNkJBQUEsQ0FBQWdCLGNBQUEsRUFBQUcsVUFBQTtJQUVuRHhCLE1BQU0sQ0FBQ3lCLEtBQUssQ0FBQ0YsV0FBVyxDQUFDO0lBRXpCNUIsQ0FBQyxDQUFDcUIsTUFBTSxDQUFDLENBQUNwQixFQUFFLENBQUMsUUFBUSxFQUFFOEIsc0RBQUEsQ0FBUyxZQUFNO01BQ2xDLElBQUFDLGVBQUEsR0FBa0RiLGFBQWEsQ0FBQyxDQUFDO1FBQTdDYyxhQUFhLEdBQUFELGVBQUEsQ0FBekJmLFVBQVU7UUFBb0JpQixPQUFPLEdBQUF4Qiw2QkFBQSxDQUFBc0IsZUFBQSxFQUFBRyxVQUFBO01BQzdDLElBQUlGLGFBQWEsS0FBS04saUJBQWlCLEVBQUU7UUFDckNBLGlCQUFpQixHQUFHTSxhQUFhO1FBQ2pDTCxXQUFXLEdBQUdNLE9BQU87UUFDckI3QixNQUFNLENBQUN5QixLQUFLLENBQUMsU0FBUyxDQUFDLENBQUNBLEtBQUssQ0FBQ0YsV0FBVyxDQUFDO01BQzlDO0lBQ0osQ0FBQyxFQUFFLEdBQUcsQ0FBQyxDQUFDO0VBQ1osQ0FBQztFQUFBLE9BQUFyQyxJQUFBO0FBQUEsRUExQzZCRCxxREFBVyIsInNvdXJjZXMiOlsid2VicGFjazovL3BhcGF0aGVtZXMtYmVhdXRpZnkvLi9hc3NldHMvanMvdGhlbWUvaG9tZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKipcbiAqIFRoaXMgZmlsZSBpcyBhZGRlZCBieSBTdXBlcm1hcmtldCB0aGVtZS5cbiAqL1xuXG5pbXBvcnQgUGFnZU1hbmFnZXIgZnJvbSAnLi4vcGFnZS1tYW5hZ2VyJztcbmltcG9ydCB7IGRlYm91bmNlIH0gZnJvbSAnbG9kYXNoJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgSG9tZSBleHRlbmRzIFBhZ2VNYW5hZ2VyIHtcbiAgICBvblJlYWR5KCkge1xuICAgICAgICB0aGlzLmZpeEhvbWVCcmFuZHNDYXJvdXNlbCgpO1xuXG4gICAgICAgIC8vIHBhcGF0aGVtZXMtYmVhdXRpZnlcbiAgICAgICAgJCgnI3lvdHBvX3Rlc3RpbW9uaWFsc19idG5fY29weScpLm9uKCdjbGljaycsIChldmVudCkgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgICQoJyN5b3Rwb190ZXN0aW1vbmlhbHNfYnRuJykudHJpZ2dlcignY2xpY2snKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgZml4SG9tZUJyYW5kc0Nhcm91c2VsKCkge1xuICAgICAgICBjb25zdCAkc2xpY2sgPSAkKCdbZGF0YS1ob21lLWJyYW5kcy1zbGlja10nKTtcblxuICAgICAgICBpZiAoJHNsaWNrLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgeyByZXNwb25zaXZlLCAuLi5kYXRhIH0gPSAkc2xpY2suZGF0YSgnaG9tZUJyYW5kc1NsaWNrJyk7XG4gICAgICAgIGNvbnN0IGJyZWFrcG9pbnRzID0gcmVzcG9uc2l2ZS5tYXAociA9PiAoe1xuICAgICAgICAgICAgLi4uZGF0YSxcbiAgICAgICAgICAgIGJyZWFrcG9pbnQ6IHIuYnJlYWtwb2ludCxcbiAgICAgICAgICAgIC4uLnIuc2V0dGluZ3MsXG4gICAgICAgIH0pKTtcblxuICAgICAgICBjb25zdCBnZXRCcmVha3BvaW50ID0gKCkgPT4ge1xuICAgICAgICAgICAgY29uc3Qgd2lkdGggPSAkKHdpbmRvdykuaW5uZXJXaWR0aCgpO1xuICAgICAgICAgICAgcmV0dXJuIGJyZWFrcG9pbnRzLnJlZHVjZSgocHJldiwgY3VycmVudCkgPT4gKGN1cnJlbnQuYnJlYWtwb2ludCA+PSB3aWR0aCA/IGN1cnJlbnQgOiBwcmV2KSwgZGF0YSk7XG4gICAgICAgIH07XG5cbiAgICAgICAgbGV0IHsgYnJlYWtwb2ludDogY3VycmVudEJyZWFrcG9pbnQsIC4uLmN1cnJlbnREYXRhIH0gPSBnZXRCcmVha3BvaW50KCk7XG5cbiAgICAgICAgJHNsaWNrLnNsaWNrKGN1cnJlbnREYXRhKTtcblxuICAgICAgICAkKHdpbmRvdykub24oJ3Jlc2l6ZScsIGRlYm91bmNlKCgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHsgYnJlYWtwb2ludDogbmV3QnJlYWtwb2ludCwgLi4ubmV3RGF0YSB9ID0gZ2V0QnJlYWtwb2ludCgpO1xuICAgICAgICAgICAgaWYgKG5ld0JyZWFrcG9pbnQgIT09IGN1cnJlbnRCcmVha3BvaW50KSB7XG4gICAgICAgICAgICAgICAgY3VycmVudEJyZWFrcG9pbnQgPSBuZXdCcmVha3BvaW50O1xuICAgICAgICAgICAgICAgIGN1cnJlbnREYXRhID0gbmV3RGF0YTtcbiAgICAgICAgICAgICAgICAkc2xpY2suc2xpY2soJ3Vuc2xpY2snKS5zbGljayhjdXJyZW50RGF0YSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sIDUwMCkpO1xuICAgIH1cbn1cbiJdLCJuYW1lcyI6WyJQYWdlTWFuYWdlciIsIkhvbWUiLCJfUGFnZU1hbmFnZXIiLCJhcHBseSIsImFyZ3VtZW50cyIsIl9pbmhlcml0c0xvb3NlIiwiX3Byb3RvIiwicHJvdG90eXBlIiwib25SZWFkeSIsImZpeEhvbWVCcmFuZHNDYXJvdXNlbCIsIiQiLCJvbiIsImV2ZW50IiwicHJldmVudERlZmF1bHQiLCJ0cmlnZ2VyIiwiJHNsaWNrIiwibGVuZ3RoIiwiXyRzbGljayRkYXRhIiwiZGF0YSIsInJlc3BvbnNpdmUiLCJfb2JqZWN0V2l0aG91dFByb3BlcnRpZXNMb29zZSIsIl9leGNsdWRlZCIsImJyZWFrcG9pbnRzIiwibWFwIiwiciIsIk9iamVjdCIsImFzc2lnbiIsImJyZWFrcG9pbnQiLCJzZXR0aW5ncyIsImdldEJyZWFrcG9pbnQiLCJ3aWR0aCIsIndpbmRvdyIsImlubmVyV2lkdGgiLCJyZWR1Y2UiLCJwcmV2IiwiY3VycmVudCIsIl9nZXRCcmVha3BvaW50IiwiY3VycmVudEJyZWFrcG9pbnQiLCJjdXJyZW50RGF0YSIsIl9leGNsdWRlZDIiLCJzbGljayIsIl9kZWJvdW5jZSIsIl9nZXRCcmVha3BvaW50MiIsIm5ld0JyZWFrcG9pbnQiLCJuZXdEYXRhIiwiX2V4Y2x1ZGVkMyIsImRlZmF1bHQiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==
