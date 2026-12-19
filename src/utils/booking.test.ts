import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildBookingRecord,
  buildWhatsAppBookingUrl,
  maskPhoneNumber,
  validateBookingForm,
} from './booking';

test('maskPhoneNumber conceals trailing digits for domestic and international numbers', () => {
  assert.equal(maskPhoneNumber('+62', '081401610376'), '+62 8140***');
  assert.equal(maskPhoneNumber('+81', '9048219922'), '+81 9048***');
  assert.equal(maskPhoneNumber('+65', '91245678'), '+65 9124***');
});

test('validateBookingForm always requires address for panggilan bookings across location types', () => {
  const invalidErrors = validateBookingForm({
    locationType: 'Apartemen',
    serviceId: 'shinjuku-shiatsu',
    duration: 90,
    therapistId: 'auto',
    date: '',
    timeSlot: '',
    customerName: 'A',
    countryCode: '+62',
    phone: '123',
    address: 'Jl. A',
    notes: '',
  });

  assert.ok(invalidErrors.customerName);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.address);
  assert.ok(invalidErrors.date);
  assert.ok(invalidErrors.timeSlot);

  const valid = validateBookingForm({
    locationType: 'Kost',
    serviceId: 'shinjuku-shiatsu',
    duration: 60,
    therapistId: 'ayumi-sari',
    date: '2026-12-20',
    timeSlot: 'Segera (30–45 menit)',
    customerName: 'Hendra Wijaya',
    countryCode: '+62',
    phone: '081234567890',
    address: 'Kost Eksklusif Kemang Kamar 204, Jakarta Selatan',
    notes: '',
  });

  assert.equal(Object.keys(valid).length, 0);
});

test('buildBookingRecord and buildWhatsAppBookingUrl generate outcall payload without prices', () => {
  const record = buildBookingRecord(
    {
      locationType: 'Hotel',
      serviceId: 'hot-stone-botanical',
      duration: 90,
      therapistId: 'raka-pratama',
      date: '2026-12-20',
      timeSlot: '21:00 WIB',
      customerName: 'Kenji Takahashi',
      countryCode: '+81',
      phone: '9048215566',
      address: 'Hotel Kempinski Kamar 1408, Jakarta Pusat',
      notes: 'Tekanan sedang',
    },
    1234
  );

  assert.match(record.bookingCode, /^SHJ-\d{4}-2234$/);
  assert.equal(record.serviceName, 'Hot Stone Botanical Therapy');
  assert.equal(record.therapistName, 'Raka Pratama');
  assert.equal(record.maskedPhone, '+81 9048***');

  const url = buildWhatsAppBookingUrl(record);
  assert.ok(url.startsWith('https://wa.me/6281401610376?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes(record.bookingCode));
  assert.ok(decoded.includes('Panggilan Hotel'));
  assert.ok(decoded.includes('Kenji Takahashi'));
  assert.ok(decoded.includes('Hot Stone Botanical Therapy (90 menit)'));
  assert.equal(decoded.includes('Rp '), false);
});
