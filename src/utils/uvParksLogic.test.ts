import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildTelHref,
  buildWhatsAppHref,
  calculateGateTicketTotal,
  getDirectionForLang,
  getNextSlideIndex,
  isValidPhoneNumber,
  validateContactForm,
  wrapSlideIndex,
} from './uvParksLogic';

test('getDirectionForLang maps ar to rtl and en to ltr', () => {
  assert.equal(getDirectionForLang('ar'), 'rtl');
  assert.equal(getDirectionForLang('en'), 'ltr');
});

test('carousel slide wrapping handles boundaries cleanly', () => {
  assert.equal(wrapSlideIndex(0, 6), 0);
  assert.equal(wrapSlideIndex(-1, 6), 5);
  assert.equal(wrapSlideIndex(6, 6), 0);
  assert.equal(getNextSlideIndex(5, 6, 'next'), 0);
  assert.equal(getNextSlideIndex(0, 6, 'prev'), 5);
  assert.equal(getNextSlideIndex(2, 6, 'next'), 3);
});

test('phone helper builders produce clean wa.me and tel links', () => {
  assert.equal(buildWhatsAppHref('+218 91-6461704'), 'https://wa.me/218916461704');
  assert.equal(buildTelHref('+218 91-6461704'), 'tel:+218916461704');
  assert.equal(isValidPhoneNumber('+218 91-6461704'), true);
  assert.equal(isValidPhoneNumber('0916461704'), true);
  assert.equal(isValidPhoneNumber('12345'), false);
});

test('calculateGateTicketTotal sums adult and child admissions safely', () => {
  assert.equal(calculateGateTicketTotal(2, 2, 15, 10), 50);
  assert.equal(calculateGateTicketTotal(-1, 3, 12, 7), 21);
});

test('validateContactForm rejects missing fields and accepts complete valid submissions', () => {
  const emptyAr = validateContactForm(
    { name: '', parkName: '', phone: '', message: '' },
    'ar',
  );
  assert.equal(emptyAr.isValid, false);
  assert.ok(emptyAr.errors.name);
  assert.ok(emptyAr.errors.parkName);
  assert.ok(emptyAr.errors.phone);
  assert.ok(emptyAr.errors.message);

  const badPhone = validateContactForm(
    { name: 'Tariq', parkName: 'Al-Waha Park', phone: '9123', message: 'Demo request' },
    'en',
  );
  assert.equal(badPhone.isValid, false);
  assert.equal(badPhone.errors.phone, 'Please enter a valid phone number (at least 9 digits).');

  const valid = validateContactForm(
    {
      name: 'أحمد السائح',
      parkName: 'منتزه النخيل',
      phone: '+218 91-6461704',
      message: 'نرغب في تجربة النظام داخل منتزهنا في طرابلس.',
    },
    'ar',
  );
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});
