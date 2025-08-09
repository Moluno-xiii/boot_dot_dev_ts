"use strict";
var __awaiter =
  (this && this.__awaiter) ||
  function (thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P
        ? value
        : new P(function (resolve) {
            resolve(value);
          });
    }
    return new (P || (P = Promise))(function (resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done
          ? resolve(result.value)
          : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  };
var __generator =
  (this && this.__generator) ||
  function (thisArg, body) {
    var _ = {
        label: 0,
        sent: function () {
          if (t[0] & 1) throw t[1];
          return t[1];
        },
        trys: [],
        ops: [],
      },
      f,
      y,
      t,
      g = Object.create(
        (typeof Iterator === "function" ? Iterator : Object).prototype
      );
    return (
      (g.next = verb(0)),
      (g["throw"] = verb(1)),
      (g["return"] = verb(2)),
      typeof Symbol === "function" &&
        (g[Symbol.iterator] = function () {
          return this;
        }),
      g
    );
    function verb(n) {
      return function (v) {
        return step([n, v]);
      };
    }
    function step(op) {
      if (f) throw new TypeError("Generator is already executing.");
      while ((g && ((g = 0), op[0] && (_ = 0)), _))
        try {
          if (
            ((f = 1),
            y &&
              (t =
                op[0] & 2
                  ? y["return"]
                  : op[0]
                  ? y["throw"] || ((t = y["return"]) && t.call(y), 0)
                  : y.next) &&
              !(t = t.call(y, op[1])).done)
          )
            return t;
          if (((y = 0), t)) op = [op[0] & 2, t.value];
          switch (op[0]) {
            case 0:
            case 1:
              t = op;
              break;
            case 4:
              _.label++;
              return { value: op[1], done: false };
            case 5:
              _.label++;
              y = op[1];
              op = [0];
              continue;
            case 7:
              op = _.ops.pop();
              _.trys.pop();
              continue;
            default:
              if (
                !((t = _.trys), (t = t.length > 0 && t[t.length - 1])) &&
                (op[0] === 6 || op[0] === 2)
              ) {
                _ = 0;
                continue;
              }
              if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) {
                _.label = op[1];
                break;
              }
              if (op[0] === 6 && _.label < t[1]) {
                _.label = t[1];
                t = op;
                break;
              }
              if (t && _.label < t[2]) {
                _.label = t[2];
                _.ops.push(op);
                break;
              }
              if (t[2]) _.ops.pop();
              _.trys.pop();
              continue;
          }
          op = body.call(thisArg, _);
        } catch (e) {
          op = [6, e];
          y = 0;
        } finally {
          f = t = 0;
        }
      if (op[0] & 5) throw op[1];
      return { value: op[0] ? op[1] : void 0, done: true };
    }
  };
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeatureFlag = void 0;
exports.getFirst = getFirst;
exports.pair = pair;
exports.pluckEmails = pluckEmails;
exports.summarizeFeedback = summarizeFeedback;
function getFirst(arr) {
  var _a;
  return (_a = arr[0]) !== null && _a !== void 0 ? _a : undefined;
}
function getSomething(url) {
  return __awaiter(this, void 0, void 0, function () {
    var response, error_1;
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          _a.trys.push([0, 3, , 4]);
          return [4 /*yield*/, fetch(url)];
        case 1:
          response = _a.sent();
          if (!response.ok) {
            throw new Error("REsponse not okay");
          }
          return [4 /*yield*/, response.json()];
        case 2:
          return [2 /*return*/, _a.sent()];
        case 3:
          error_1 = _a.sent();
          console.error("Error fetching data", error_1);
          return [2 /*return*/, undefined];
        case 4:
          return [2 /*return*/];
      }
    });
  });
}
// const something = await getSomething<Array<{ name: string; value: number }>>(
//   "nothing to see here"
// );
function pair(a, b) {
  var parentList = [];
  var minLength = Math.min(a.length, b.length);
  for (var i = 0; i < minLength; i++) {
    parentList.push([a[i], b[i]]);
  }
  return parentList;
}
function pluckEmails(arr) {
  var newArray = [];
  for (var _i = 0, arr_1 = arr; _i < arr_1.length; _i++) {
    var item = arr_1[_i];
    newArray.push(item.email);
  }
  return newArray;
}
console.log(pair(["shitpost", "james"], ["lonely"]));
console.log(
  pluckEmails([
    { email: "gandalf@valinor.io" },
    { email: "aragorn@gondor.gov" },
    { email: "legolas@woodland.elves" },
  ])
);
function summarizeFeedback(data) {
  return transform(data, function (item) {
    return item.text;
  });
}
function transform(inputs, fn) {
  var result = [];
  for (var _i = 0, inputs_1 = inputs; _i < inputs_1.length; _i++) {
    var item = inputs_1[_i];
    result.push(fn(item));
  }
  return result;
}
var FeatureFlag = /** @class */ (function () {
  function FeatureFlag() {
    this.flags = new Set();
  }
  FeatureFlag.prototype.enable = function (flag) {
    this.flags.add(flag);
  };
  FeatureFlag.prototype.isEnabled = function (flag) {
    return this.flags.has(flag);
  };
  return FeatureFlag;
})();
exports.FeatureFlag = FeatureFlag;
var flags = new FeatureFlag();
flags.enable("shadowheart");
flags.isEnabled("shadowheart");
flags.isEnabled("lae'zel");
