/**
 * 常用校验函数集合
 * 模块类型：CommonJS（与 utils/package.json 保持一致）
 */

function isEmail(value) {
  if (typeof value !== 'string') return false;
  const pattern = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  return pattern.test(value.trim());
}

function isMobileCN(value) {
  if (typeof value !== 'string' && typeof value !== 'number') return false;
  const text = String(value).trim();
  const pattern = /^1[3-9]\d{9}$/;
  return pattern.test(text);
}

function isURL(value) {
  if (typeof value !== 'string') return false;
  try {
    // eslint-disable-next-line no-new
    new URL(value);
    return true;
  } catch (_) {
    return false;
  }
}

function isEmpty(value) {
  if (value == null) return true;
  if (typeof value === 'string') return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (value instanceof Map || value instanceof Set) return value.size === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
}

function isNumeric(value) {
  if (typeof value === 'number') return Number.isFinite(value);
  if (typeof value !== 'string') return false;
  const text = value.trim();
  if (text === '') return false;
  return /^[-+]?\d*(?:\.\d+)?$/.test(text) && Number.isFinite(Number(text));
}

function isInteger(value) {
  if (typeof value === 'number') return Number.isInteger(value);
  if (typeof value !== 'string') return false;
  const text = value.trim();
  if (!/^[-+]?\d+$/.test(text)) return false;
  const n = Number(text);
  return Number.isInteger(n);
}

function isPositiveNumber(value, includeZero = false) {
  if (!isNumeric(value)) return false;
  const n = Number(value);
  return includeZero ? n >= 0 : n > 0;
}

function isIPv4(value) {
  if (typeof value !== 'string') return false;
  const pattern = /^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}$/;
  return pattern.test(value.trim());
}

function isUUIDv4(value) {
  if (typeof value !== 'string') return false;
  const pattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return pattern.test(value.trim());
}

function isHexColor(value) {
  if (typeof value !== 'string') return false;
  const pattern = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
  return pattern.test(value.trim());
}

function isStrongPassword(value, options) {
  if (typeof value !== 'string') return false;
  const text = value;
  const {
    minLength = 8,
    requireUppercase = true,
    requireLowercase = true,
    requireDigit = true,
    requireSpecial = true,
  } = options || {};

  if (text.length < minLength) return false;
  if (requireUppercase && !/[A-Z]/.test(text)) return false;
  if (requireLowercase && !/[a-z]/.test(text)) return false;
  if (requireDigit && !/\d/.test(text)) return false;
  if (requireSpecial && !/[~`!@#$%^&*()_+\-={}\[\]|:";'<>?,.\/]/.test(text)) return false;
  return true;
}

function isDate(value) {
  if (value instanceof Date) return !Number.isNaN(value.getTime());
  if (typeof value === 'string' || typeof value === 'number') {
    const d = new Date(value);
    return !Number.isNaN(d.getTime());
  }
  return false;
}

function isISODate(value) {
  if (typeof value !== 'string') return false;
  const pattern = /^\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+\-]\d{2}:?\d{2})?)?$/;
  if (!pattern.test(value)) return false;
  const d = new Date(value);
  return !Number.isNaN(d.getTime());
}

function isJSON(value) {
  if (typeof value !== 'string') return false;
  try {
    const obj = JSON.parse(value);
    return typeof obj === 'object' && obj !== null;
  } catch (_) {
    return false;
  }
}

function luhnCheck(numberLike) {
  const s = String(numberLike).replace(/\s+/g, '');
  if (!/^\d+$/.test(s)) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let i = s.length - 1; i >= 0; i -= 1) {
    let digit = Number(s[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function isCreditCard(value) {
  return luhnCheck(value);
}

function isPostalCodeCN(value) {
  if (typeof value !== 'string' && typeof value !== 'number') return false;
  const text = String(value).trim();
  return /^\d{6}$/.test(text);
}

function isIdCardCN(value) {
  if (typeof value !== 'string') return false;
  const text = value.trim();
  const pattern = /^(\d{6})(\d{4})(\d{2})(\d{2})(\d{3})([\dXx])$/;
  const match = text.match(pattern);
  if (!match) return false;

  const year = Number(match[2]);
  const month = Number(match[3]);
  const day = Number(match[4]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() + 1 !== month ||
    date.getDate() !== day
  ) {
    return false;
  }

  const weights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
  const codes = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];
  const digits = text.toUpperCase().split('');
  let sum = 0;
  for (let i = 0; i < 17; i += 1) {
    sum += Number(digits[i]) * weights[i];
  }
  const code = codes[sum % 11];
  return code === digits[17];
}

module.exports = {
  isEmail,
  isMobileCN,
  isURL,
  isEmpty,
  isNumeric,
  isInteger,
  isPositiveNumber,
  isIPv4,
  isUUIDv4,
  isHexColor,
  isStrongPassword,
  isDate,
  isISODate,
  isJSON,
  isCreditCard,
  isPostalCodeCN,
  isIdCardCN,
};


